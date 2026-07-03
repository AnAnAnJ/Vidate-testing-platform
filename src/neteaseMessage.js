import { createHash } from "node:crypto";

import { config, getMissingNeteaseMessageConfigKeys } from "./config.js";

export function assertNeteaseMessageConfigured() {
  const missingKeys = getMissingNeteaseMessageConfigKeys();

  if (missingKeys.length > 0) {
    throw Object.assign(new Error(`Missing NetEase message config: ${missingKeys.join(", ")}`), {
      statusCode: 500
    });
  }
}

function buildConversationMessageUrl(fromUuid, conversationType, toUuid) {
  const baseUrl = config.neteaseMessage.baseUrl.replace(/\/+$/, "");
  const conversationId = `${fromUuid}|${conversationType}|${toUuid}`;

  return {
    conversationId,
    url: `${baseUrl}/im/v2/conversations/${encodeURIComponent(conversationId)}/messages`
  };
}

function buildCustomNotificationUrl() {
  const baseUrl = config.neteaseMessage.baseUrl.replace(/\/+$/, "");

  return `${baseUrl}/im/v2/custom_notification`;
}

function parseJsonResponse(responseText) {
  const text = responseText.trim();

  if (text === "") {
    return null;
  }

  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

function getBusinessCode(payload) {
  if (!payload || typeof payload !== "object") {
    return "";
  }

  if (payload.code !== undefined) {
    return String(payload.code);
  }

  if (payload.status !== undefined) {
    return String(payload.status);
  }

  return "";
}

function getBusinessMessage(payload) {
  if (!payload || typeof payload !== "object") {
    return "";
  }

  return String(payload.msg ?? payload.message ?? payload.desc ?? payload.error ?? "").trim();
}

function findFailureDetail(value, path = "") {
  if (!value || typeof value !== "object") {
    return "";
  }

  const failureListKeys = new Set([
    "fail_list",
    "failed_list",
    "failure_list",
    "failList",
    "failedList",
    "failureList",
    "fail_id_list",
    "failed_id_list",
    "failIds",
    "failedIds",
    "invalid_list",
    "invalidList"
  ]);
  const failureCountKeys = new Set([
    "fail_count",
    "failed_count",
    "failure_count",
    "failCount",
    "failedCount",
    "failureCount"
  ]);

  for (const [key, nestedValue] of Object.entries(value)) {
    const nextPath = path ? `${path}.${key}` : key;

    if (failureListKeys.has(key) && Array.isArray(nestedValue) && nestedValue.length > 0) {
      return `${nextPath} 返回 ${nestedValue.length} 条失败记录`;
    }

    if (failureCountKeys.has(key) && Number(nestedValue) > 0) {
      return `${nextPath} 返回失败数量 ${nestedValue}`;
    }

    const nestedDetail = findFailureDetail(nestedValue, nextPath);

    if (nestedDetail) {
      return nestedDetail;
    }
  }

  return "";
}

function getCurrentUnixTimestamp() {
  return String(Math.floor(Date.now() / 1000));
}

function buildSignature() {
  const curTime = getCurrentUnixTimestamp();
  const nonce = createHash("md5").update(curTime).digest("hex");
  const checkSum = createHash("sha1")
    .update(`${config.neteaseMessage.appSecret}${nonce}${curTime}`)
    .digest("hex");

  return {
    nonce,
    curTime,
    checkSum
  };
}

function buildSignedHeaders() {
  const { nonce, curTime, checkSum } = buildSignature();

  return {
    curTime,
    headers: {
      AppKey: config.neteaseMessage.appKey,
      Nonce: nonce,
      CurTime: curTime,
      CheckSum: checkSum,
      "Content-Type": "application/json; charset=utf-8"
    }
  };
}

function assertNeteaseResponseOk(response, responseText, actionName) {
  const responseBody = parseJsonResponse(responseText);
  const businessCode = getBusinessCode(responseBody);
  const businessMessage = getBusinessMessage(responseBody);

  if (!response.ok) {
    const details = responseText.trim() ? `：${responseText.slice(0, 300)}` : "";

    throw Object.assign(new Error(`${actionName}失败，HTTP ${response.status}${details}`), {
      statusCode: 502
    });
  }

  if (businessCode && businessCode !== "200") {
    const message = businessMessage ? `，原因：${businessMessage}` : "";

    throw Object.assign(new Error(`${actionName}失败，HTTP ${response.status}，业务码 ${businessCode}${message}`), {
      statusCode: 502
    });
  }

  if (responseBody?.success === false) {
    const message = businessMessage ? `，原因：${businessMessage}` : "";

    throw Object.assign(new Error(`${actionName}失败，HTTP ${response.status}${message}`), {
      statusCode: 502
    });
  }

  const failureDetail = findFailureDetail(responseBody);

  if (failureDetail) {
    const message = businessMessage ? `，原因：${businessMessage}` : "";

    throw Object.assign(new Error(`${actionName}失败，HTTP ${response.status}${message}，${failureDetail}`), {
      statusCode: 502
    });
  }

  if (!businessCode && responseBody?.success !== true) {
    const details = responseText.trim() ? `，接口返回：${responseText.slice(0, 300)}` : "";

    throw Object.assign(new Error(`${actionName}结果无法确认，HTTP ${response.status}${details}`), {
      statusCode: 502
    });
  }

  return {
    businessCode,
    businessMessage,
    responseText: responseText.slice(0, 300)
  };
}

function buildFakeVideoResource() {
  return {
    cover_url: "https://1v1-app.s3.amazonaws.com/uploads/admin_asset/82861d1a974b4b0ccc10256c178921a2.png",
    duration: 40,
    resource_id: 1730,
    video_url: "https://1v1-app.s3.amazonaws.com/uploads/admin_asset/9621c8a13ea773f0492b1ad422193f56.mp4"
  };
}

function buildFakeVideoCustomNotificationBody(senderId, receiverId) {
  const videoResource = buildFakeVideoResource();
  const pushImageUrl = "https://1v1-app.s3.amazonaws.com/uploads/admin_asset/444190b281e47d31d327fde9bf26c82a_thumb.jpg";
  const pushContent = {
    streamer: {
      uuid: senderId
    },
    video_resource: videoResource
  };

  return {
    type: 1,
    sender_id: senderId,
    receiver_id: receiverId,
    content: JSON.stringify({
      type: "strategy_send_fake_video_call",
      content: JSON.stringify(pushContent),
      to_uuid: receiverId
    }),
    notification_config: {
      unread_enabled: false
    },
    route_config: {
      route_enabled: true,
      route_environment: "vidate_local_lsa"
    },
    push_config: {
      push_enabled: false,
      push_nick_enabled: true,
      push_content: JSON.stringify(pushContent),
      push_payload: JSON.stringify({
        pushTitle: "测试假主播",
        fcmFieldV1: {
          message: {
            needNotification: true,
            android: {
              notification: {
                channel_id: "important",
                image: pushImageUrl,
                sound: "default",
                default_sound: false
              }
            }
          }
        },
        apsField: {
          sound: "default",
          "mutable-content": 1
        },
        image: pushImageUrl
      })
    }
  };
}

export async function sendNeteaseTextMessage({ fromUuid, conversationType, toUuid, text }) {
  assertNeteaseMessageConfigured();

  const { conversationId, url } = buildConversationMessageUrl(fromUuid, conversationType, toUuid);
  const { curTime, headers } = buildSignedHeaders();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), config.neteaseMessage.timeoutMs);

  try {
    const response = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify({
        message: {
          message_type: 0,
          text
        },
        extension: JSON.stringify({
          msg_tips_type: "1",
          strategy_id: "1",
          apn: "vidate",
          scene: "strategy_auto_reply"
        }),
        message_config: {
          unread_enabled: true
        },
        route_config: {
          route_enabled: true,
          route_environment: "vidate_local_lsa"
        },
        push_config: {
          push_enabled: true,
          push_nick_enabled: true
        }
      }),
      signal: controller.signal
    });
    const responseText = await response.text();
    const result = assertNeteaseResponseOk(response, responseText, "文本消息发送");

    return {
      conversationId,
      httpStatus: response.status,
      curTime,
      ...result
    };
  } catch (error) {
    if (error.name === "AbortError") {
      throw Object.assign(new Error("文本消息发送超时"), {
        statusCode: 504
      });
    }

    throw error;
  } finally {
    clearTimeout(timeout);
  }
}

export async function sendNeteaseFakeVideoInviteCard({ senderId, receiverId }) {
  assertNeteaseMessageConfigured();

  const url = buildCustomNotificationUrl();
  const { curTime, headers } = buildSignedHeaders();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), config.neteaseMessage.timeoutMs);

  try {
    const response = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify(buildFakeVideoCustomNotificationBody(senderId, receiverId)),
      signal: controller.signal
    });
    const responseText = await response.text();
    const result = assertNeteaseResponseOk(response, responseText, "假视频邀请卡发送");

    return {
      httpStatus: response.status,
      curTime,
      ...result
    };
  } catch (error) {
    if (error.name === "AbortError") {
      throw Object.assign(new Error("假视频邀请卡发送超时"), {
        statusCode: 504
      });
    }

    throw error;
  } finally {
    clearTimeout(timeout);
  }
}
