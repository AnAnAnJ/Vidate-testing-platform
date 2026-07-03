import express from "express";
import { randomUUID } from "node:crypto";
import { fileURLToPath } from "node:url";
import path from "node:path";
import {
  activateMemberSubscription,
  approveStreamerPpv,
  clearWalletBalances,
  ensureUserConnection,
  getPublicRuntimeConfig,
  getVidateUserUuid,
  listJoymeetUsersForConversation,
  prepareVideoInviteCard,
  refreshFreeOneMinuteCall,
  resolveVidateUserId,
  setAuditStatus,
  setAnchorPassword,
  setSayhiCount,
  setWalletBalances
} from "./db.js";
import { config } from "./config.js";
import { deleteFakeVideoBehaviorData, deleteSayhiData, getSayhiQueryInfo, querySayhiRecords } from "./mongo.js";
import { queryIosPackageStatus } from "./appPackage.js";
import { assertMemberEventConfigured, notifyMemberBecameMember } from "./memberEvent.js";
import { assertInviteCardConfigured, sendVideoInviteCard } from "./inviteCard.js";
import { assertNeteaseMessageConfigured, sendNeteaseFakeVideoInviteCard, sendNeteaseTextMessage } from "./neteaseMessage.js";

const app = express();
const publicDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public");
const batchConversationMemberDuration = 86400;
const batchConversationMemberSyncDelayMs = 2000;
const batchConversationJobs = new Map();
const batchConversationJobTtlMs = 30 * 60 * 1000;

app.use(express.json({ limit: "16kb" }));
app.use(express.static(publicDir));

function delay(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

function getBatchConversationJobPayload(job) {
  return {
    ok: job.status === "completed" && job.failureCount === 0,
    jobId: job.id,
    status: job.status,
    currentStep: job.currentStep,
    toUuid: job.toUuid,
    toUserId: job.toUserId,
    requestedCount: job.requestedCount,
    totalCount: job.totalCount,
    completedCount: job.completedCount,
    successCount: job.successCount,
    failureCount: job.failureCount,
    memberDuration: batchConversationMemberDuration,
    memberSyncDelayMs: batchConversationMemberSyncDelayMs,
    memberSuccessCount: job.memberSuccessCount,
    connectionSuccessCount: job.connectionSuccessCount,
    messageSuccessCount: job.messageSuccessCount,
    error: job.error,
    results: job.results
  };
}

function scheduleBatchConversationJobCleanup(jobId) {
  setTimeout(() => {
    batchConversationJobs.delete(jobId);
  }, batchConversationJobTtlMs).unref?.();
}

async function runBatchCreateConversationJob(job, senders) {
  try {
    for (const sender of senders) {
      let step = "开通会员";
      let memberOk = false;
      let connectionOk = false;

      job.currentStep = `UID ${sender.userId}：${step}`;

      try {
        const member = await activateMemberSubscription(sender.userId, batchConversationMemberDuration);
        memberOk = true;
        job.memberSuccessCount += 1;

        step = "会员回调";
        job.currentStep = `UID ${sender.userId}：${step}`;
        const callback = await notifyMemberBecameMember(sender.userId);

        await delay(batchConversationMemberSyncDelayMs);

        step = "创建业务会话";
        job.currentStep = `UID ${sender.userId}：${step}`;
        const connection = await ensureUserConnection(sender.userId, job.toUserId);
        connectionOk = true;
        job.connectionSuccessCount += 1;

        step = "发送文本消息";
        job.currentStep = `UID ${sender.userId}：${step}`;
        const delivery = await sendNeteaseTextMessage({
          fromUuid: sender.uuid,
          conversationType: "1",
          toUuid: job.toUuid,
          text: "hi"
        });

        job.messageSuccessCount += 1;
        job.successCount += 1;
        job.results.push({
          ok: true,
          userId: sender.userId,
          fromUuid: sender.uuid,
          toUserId: job.toUserId,
          memberOk,
          connectionOk,
          messageOk: true,
          memberDuration: batchConversationMemberDuration,
          memberAction: member.result.action,
          connectionAction: connection.result.action,
          connectionAffectedRows: connection.result.affectedRows,
          callbackHttpStatus: callback.httpStatus,
          conversationId: delivery.conversationId,
          httpStatus: delivery.httpStatus,
          businessCode: delivery.businessCode,
          businessMessage: delivery.businessMessage,
          responseText: delivery.responseText
        });
      } catch (error) {
        job.failureCount += 1;
        job.results.push({
          ok: false,
          userId: sender.userId,
          fromUuid: sender.uuid,
          toUserId: job.toUserId,
          memberOk,
          connectionOk,
          messageOk: false,
          memberDuration: batchConversationMemberDuration,
          failedStep: step,
          error: error.message || `${step}失败`
        });
      } finally {
        job.completedCount += 1;
      }
    }

    job.status = "completed";
    job.currentStep = "执行完成";
    job.finishedAt = Date.now();
  } catch (error) {
    job.status = "failed";
    job.error = error.message || "批量创建会话失败";
    job.currentStep = "执行失败";
    job.finishedAt = Date.now();
  }
}

function normalizeUserId(value) {
  const userId = String(value ?? "").trim();

  if (!/^\d{1,32}$/.test(userId)) {
    throw Object.assign(new Error("用户id只能包含数字"), {
      statusCode: 400
    });
  }

  return userId;
}

function normalizeUserIds(value) {
  const rawValue = Array.isArray(value) ? value.join(",") : value;
  const userIds = String(rawValue ?? "")
    .split(/[,\n\r\t ，]+/)
    .map((userId) => userId.trim())
    .filter(Boolean);

  if (userIds.length === 0) {
    throw Object.assign(new Error("请输入用户id"), {
      statusCode: 400
    });
  }

  if (userIds.length > 200) {
    throw Object.assign(new Error("一次最多提交 200 个用户id"), {
      statusCode: 400
    });
  }

  for (const userId of userIds) {
    normalizeUserId(userId);
  }

  return userIds;
}

async function resolveUserIdInput(value) {
  return resolveVidateUserId(normalizeUserId(value));
}

async function resolveUserIdsInput(value) {
  const userIds = normalizeUserIds(value);
  const resolvedUserIds = [];

  for (const userId of userIds) {
    resolvedUserIds.push(await resolveVidateUserId(userId));
  }

  return resolvedUserIds;
}

function normalizeBalance(value) {
  const balanceText = String(value ?? "").trim();

  if (!/^\d{1,12}$/.test(balanceText)) {
    throw Object.assign(new Error("目标余额只能填写 0 到 999999999999 之间的整数"), {
      statusCode: 400
    });
  }

  return Number(balanceText);
}

function normalizePositiveCount(value) {
  const countText = String(value ?? "").trim();

  if (!/^\d{1,12}$/.test(countText) || Number(countText) <= 0) {
    throw Object.assign(new Error("sayhi次数只能填写 1 到 999999999999 之间的整数"), {
      statusCode: 400
    });
  }

  return Number(countText);
}

function normalizeDuration(value) {
  const durationText = String(value ?? "").trim();

  if (!/^\d{1,12}$/.test(durationText) || Number(durationText) <= 0) {
    throw Object.assign(new Error("时长只能填写 1 到 999999999999 秒之间的整数"), {
      statusCode: 400
    });
  }

  return Number(durationText);
}

function normalizeUuid(value) {
  const uuid = String(value ?? "").trim();

  if (!/^[A-Za-z0-9_-]{1,128}$/.test(uuid)) {
    throw Object.assign(new Error("UUID 只能包含字母、数字、下划线或中划线，长度不能超过 128"), {
      statusCode: 400
    });
  }

  return uuid;
}

function normalizeAppName(value) {
  const appName = String(value ?? "").trim();

  if (!/^[\p{L}\p{N} ._-]{1,128}$/u.test(appName)) {
    throw Object.assign(new Error("app_name 只能包含字母、数字、空格、点、下划线或中划线，长度不能超过 128"), {
      statusCode: 400
    });
  }

  return appName;
}

function normalizeAuditedAt(value) {
  const auditedAt = Number(String(value ?? "").trim());

  if (!Number.isInteger(auditedAt) || ![0, 1].includes(auditedAt)) {
    throw Object.assign(new Error("防审核状态只能选择审核模式或非审核模式"), {
      statusCode: 400
    });
  }

  return auditedAt;
}

function normalizeAuthToken(value) {
  const token = String(value ?? "").trim();

  if (token === "" || token.length > 4096) {
    throw Object.assign(new Error("主播 token 不能为空且长度不能超过 4096"), {
      statusCode: 400
    });
  }

  return token;
}

function normalizeStreamerPpvStatus(value) {
  const status = Number(String(value ?? "").trim());

  if (!Number.isInteger(status) || ![200, 300].includes(status)) {
    throw Object.assign(new Error("审核状态只能选择审核通过或审核拒绝"), {
      statusCode: 400
    });
  }

  return status;
}

function normalizeReviewCount(value) {
  const countText = String(value ?? "").trim();

  if (!/^\d{1,6}$/.test(countText) || Number(countText) <= 0) {
    throw Object.assign(new Error("审核数量只能填写 1 到 999999 之间的整数"), {
      statusCode: 400
    });
  }

  return Number(countText);
}

function normalizeOptionalBatchCount(value) {
  const countText = String(value ?? "").trim();

  if (countText === "") {
    return 1000;
  }

  if (!/^\d{1,4}$/.test(countText) || Number(countText) <= 0 || Number(countText) > 1000) {
    throw Object.assign(new Error("批量数量只能填写 1 到 1000 之间的整数"), {
      statusCode: 400
    });
  }

  return Number(countText);
}

function normalizeConversationType(value) {
  const conversationType = String(value ?? "1").trim() || "1";

  if (!/^\d{1,4}$/.test(conversationType)) {
    throw Object.assign(new Error("会话类型只能包含数字"), {
      statusCode: 400
    });
  }

  return conversationType;
}

function normalizeMessageText(value) {
  const text = String(value ?? "").trim();

  if (text === "") {
    throw Object.assign(new Error("请输入消息内容"), {
      statusCode: 400
    });
  }

  if (text.length > 1000) {
    throw Object.assign(new Error("消息内容不能超过 1000 个字符"), {
      statusCode: 400
    });
  }

  return text;
}

app.get("/api/config", (_request, response) => {
  response.json(getPublicRuntimeConfig());
});

app.get("/api/sayhi-records/query-info", (request, response, next) => {
  try {
    response.json(getSayhiQueryInfo());
  } catch (error) {
    next(error);
  }
});

app.get("/api/sayhi-records", async (request, response, next) => {
  try {
    const userId = await resolveUserIdInput(request.query.userId ?? request.query.uid);
    const uuid = await getVidateUserUuid(userId);
    const result = await querySayhiRecords(uuid);

    response.json({
      ok: true,
      userId,
      uuid,
      ...result
    });
  } catch (error) {
    next(error);
  }
});

app.post("/api/sayhi-records/delete", async (request, response, next) => {
  try {
    if (request.body?.confirm !== true) {
      throw Object.assign(new Error("执行前必须确认删除操作"), {
        statusCode: 400
      });
    }

    const userId = await resolveUserIdInput(request.body?.userId);
    const uuid = await getVidateUserUuid(userId);
    const result = await deleteSayhiData(uuid);

    response.json({
      ok: true,
      userId,
      ...result
    });
  } catch (error) {
    next(error);
  }
});

app.get("/api/app-package/info", async (request, response, next) => {
  try {
    const appName = normalizeAppName(request.query.app_name ?? request.query.appName);
    const result = await queryIosPackageStatus(appName);

    response.json({
      ok: true,
      ...result
    });
  } catch (error) {
    next(error);
  }
});

app.post("/api/wallets/set-balance", async (request, response, next) => {
  try {
    if (request.body?.confirm !== true) {
      throw Object.assign(new Error("执行前必须确认更新操作"), {
        statusCode: 400
      });
    }

    const userId = await resolveUserIdInput(request.body?.userId);
    const targetBalance = normalizeBalance(request.body?.balance);
    const result = await setWalletBalances(userId, targetBalance);

    response.json({
      ok: true,
      ...result
    });
  } catch (error) {
    next(error);
  }
});

app.post("/api/wallets/clear-balance", async (request, response, next) => {
  try {
    if (request.body?.confirm !== true) {
      throw Object.assign(new Error("执行前必须确认更新操作"), {
        statusCode: 400
      });
    }

    const userId = await resolveUserIdInput(request.body?.userId);
    const result = await clearWalletBalances(userId);

    response.json({
      ok: true,
      ...result
    });
  } catch (error) {
    next(error);
  }
});

app.post("/api/sayhi-count/set", async (request, response, next) => {
  try {
    if (request.body?.confirm !== true) {
      throw Object.assign(new Error("执行前必须确认更新操作"), {
        statusCode: 400
      });
    }

    const userId = await resolveUserIdInput(request.body?.userId);
    const count = normalizePositiveCount(request.body?.count);
    const result = await setSayhiCount(userId, count);

    response.json({
      ok: true,
      ...result
    });
  } catch (error) {
    next(error);
  }
});

app.post("/api/member-subscription/activate", async (request, response, next) => {
  try {
    if (request.body?.confirm !== true) {
      throw Object.assign(new Error("执行前必须确认更新操作"), {
        statusCode: 400
      });
    }

    assertMemberEventConfigured();

    const userIds = await resolveUserIdsInput(request.body?.uid ?? request.body?.userId ?? request.body?.uids);
    const duration = normalizeDuration(request.body?.duration);
    const results = [];

    for (const userId of userIds) {
      try {
        const result = await activateMemberSubscription(userId, duration);
        const callback = await notifyMemberBecameMember(userId);

        results.push({
          ok: true,
          ...result,
          callback
        });
      } catch (error) {
        results.push({
          ok: false,
          userId,
          duration,
          error: error.message || "执行失败"
        });
      }
    }

    const successCount = results.filter((item) => item.ok).length;
    const failureCount = results.length - successCount;
    const firstSuccess = results.find((item) => item.ok);

    response.json({
      ok: failureCount === 0,
      userId: firstSuccess?.userId ?? userIds[0],
      duration,
      totalCount: userIds.length,
      successCount,
      failureCount,
      results,
      result: firstSuccess?.result ?? null,
      callback: firstSuccess?.callback ?? null
    });
  } catch (error) {
    next(error);
  }
});

app.post("/api/video-invite-card/send", async (request, response, next) => {
  try {
    if (request.body?.confirm !== true) {
      throw Object.assign(new Error("执行前必须确认下发操作"), {
        statusCode: 400
      });
    }

    assertInviteCardConfigured();

    const userId = await resolveUserIdInput(request.body?.userId);
    const streamerId = await resolveUserIdInput(request.body?.streamerId);
    const streamerToken = normalizeAuthToken(request.body?.streamerToken);
    const prepared = await prepareVideoInviteCard(userId, streamerId);
    const delivery = await sendVideoInviteCard(prepared.toUuid, streamerToken);

    response.json({
      ok: true,
      userId: prepared.userId,
      streamerId: prepared.streamerId,
      result: prepared.result,
      delivery
    });
  } catch (error) {
    next(error);
  }
});

app.post("/api/fake-video-invite-card/send", async (request, response, next) => {
  try {
    if (request.body?.confirm !== true) {
      throw Object.assign(new Error("执行前必须确认发送操作"), {
        statusCode: 400
      });
    }

    const senderId = normalizeUuid(request.body?.senderId ?? request.body?.sender_id ?? request.body?.streamerUuid ?? request.body?.streamer_uuid);
    const receiverId = normalizeUuid(request.body?.receiverId ?? request.body?.receiver_id ?? request.body?.userUuid ?? request.body?.user_uuid);
    const delivery = await sendNeteaseFakeVideoInviteCard({
      senderId,
      receiverId
    });

    response.json({
      ok: true,
      senderId,
      receiverId,
      delivery
    });
  } catch (error) {
    next(error);
  }
});

app.post("/api/fake-video-invite-card/delete-behavior", async (request, response, next) => {
  try {
    if (request.body?.confirm !== true) {
      throw Object.assign(new Error("执行前必须确认删除操作"), {
        statusCode: 400
      });
    }

    const userId = await resolveUserIdInput(request.body?.userId ?? request.body?.user_id);
    const result = await deleteFakeVideoBehaviorData(userId);

    response.json({
      ok: true,
      ...result
    });
  } catch (error) {
    next(error);
  }
});

app.post("/api/messages/send-text", async (request, response, next) => {
  try {
    if (request.body?.confirm !== true) {
      throw Object.assign(new Error("执行前必须确认发送操作"), {
        statusCode: 400
      });
    }

    assertNeteaseMessageConfigured();

    const fromUuid = normalizeUuid(request.body?.fromUuid ?? request.body?.from_uuid);
    const toUuid = normalizeUuid(request.body?.toUuid ?? request.body?.to_uuid);
    const conversationType = normalizeConversationType(request.body?.conversationType ?? request.body?.conversation_type);
    const text = normalizeMessageText(request.body?.text);
    const delivery = await sendNeteaseTextMessage({
      fromUuid,
      conversationType,
      toUuid,
      text
    });

    response.json({
      ok: true,
      fromUuid,
      conversationType,
      toUuid,
      textLength: text.length,
      delivery
    });
  } catch (error) {
    next(error);
  }
});

app.post("/api/messages/batch-create-conversations", async (request, response, next) => {
  try {
    if (request.body?.confirm !== true) {
      throw Object.assign(new Error("执行前必须确认创建操作"), {
        statusCode: 400
      });
    }

    assertMemberEventConfigured();
    assertNeteaseMessageConfigured();

    const toUuid = normalizeUuid(request.body?.toUuid ?? request.body?.to_uuid);
    const toUserId = await resolveVidateUserId(toUuid);
    const limit = normalizeOptionalBatchCount(request.body?.count);
    const senders = await listJoymeetUsersForConversation(limit, toUserId);
    const job = {
      id: randomUUID(),
      status: "running",
      currentStep: "准备执行",
      toUuid,
      toUserId,
      requestedCount: limit,
      totalCount: senders.length,
      completedCount: 0,
      successCount: 0,
      failureCount: 0,
      memberSuccessCount: 0,
      connectionSuccessCount: 0,
      messageSuccessCount: 0,
      error: "",
      results: [],
      createdAt: Date.now(),
      finishedAt: null
    };

    batchConversationJobs.set(job.id, job);
    scheduleBatchConversationJobCleanup(job.id);
    void runBatchCreateConversationJob(job, senders);

    response.status(202).json(getBatchConversationJobPayload(job));
  } catch (error) {
    next(error);
  }
});

app.get("/api/messages/batch-create-conversations/:jobId", (request, response, next) => {
  try {
    const job = batchConversationJobs.get(String(request.params.jobId ?? ""));

    if (!job) {
      throw Object.assign(new Error("未找到批量创建任务或任务已过期"), {
        statusCode: 404
      });
    }

    response.json(getBatchConversationJobPayload(job));
  } catch (error) {
    next(error);
  }
});

app.post("/api/free-one-minute-call/refresh", async (request, response, next) => {
  try {
    if (request.body?.confirm !== true) {
      throw Object.assign(new Error("执行前必须确认更新操作"), {
        statusCode: 400
      });
    }

    const userId = await resolveUserIdInput(request.body?.userId);
    const result = await refreshFreeOneMinuteCall(userId);

    response.json({
      ok: true,
      ...result
    });
  } catch (error) {
    next(error);
  }
});

app.post("/api/streamer-ppv/approve", async (request, response, next) => {
  try {
    if (request.body?.confirm !== true) {
      throw Object.assign(new Error("执行前必须确认更新操作"), {
        statusCode: 400
      });
    }

    const userId = await resolveUserIdInput(request.body?.userId);
    const status = normalizeStreamerPpvStatus(request.body?.status);
    const count = normalizeReviewCount(request.body?.count);
    const result = await approveStreamerPpv(userId, status, count);

    response.json({
      ok: true,
      ...result
    });
  } catch (error) {
    next(error);
  }
});

app.post("/api/anchor-password/set", async (request, response, next) => {
  try {
    if (request.body?.confirm !== true) {
      throw Object.assign(new Error("执行前必须确认设置操作"), {
        statusCode: 400
      });
    }

    const userId = await resolveUserIdInput(request.body?.userId);
    const result = await setAnchorPassword(userId);

    response.json({
      ok: true,
      ...result
    });
  } catch (error) {
    next(error);
  }
});

app.post("/api/audit-status/set", async (request, response, next) => {
  try {
    if (request.body?.confirm !== true) {
      throw Object.assign(new Error("执行前必须确认更新操作"), {
        statusCode: 400
      });
    }

    const appName = normalizeAppName(request.body?.appName ?? request.body?.appname);
    const auditedAt = normalizeAuditedAt(request.body?.auditedAt);
    const result = await setAuditStatus(appName, auditedAt);

    response.json({
      ok: true,
      ...result
    });
  } catch (error) {
    next(error);
  }
});

app.use((error, _request, response, _next) => {
  const statusCode = error.statusCode ?? 500;

  response.status(statusCode).json({
    ok: false,
    error: error.message
  });
});

app.listen(config.port, config.host, () => {
  console.log(`Test data platform listening on http://${config.host}:${config.port}`);
  console.log(`Local access: http://localhost:${config.port}`);
});
