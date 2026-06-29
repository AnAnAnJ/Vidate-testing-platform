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

function getCurrentUnixTimestamp() {
  return String(Math.floor(Date.now() / 1000));
}

function buildCheckSum(nonce, curTime) {
  if (config.neteaseMessage.appSecret) {
    return createHash("sha1")
      .update(`${config.neteaseMessage.appSecret}${nonce}${curTime}`)
      .digest("hex");
  }

  return config.neteaseMessage.checkSum;
}

export async function sendNeteaseTextMessage({ fromUuid, conversationType, toUuid, text }) {
  assertNeteaseMessageConfigured();

  const { conversationId, url } = buildConversationMessageUrl(fromUuid, conversationType, toUuid);
  const curTime = getCurrentUnixTimestamp();
  const checkSum = buildCheckSum(config.neteaseMessage.nonce, curTime);
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), config.neteaseMessage.timeoutMs);

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        AppKey: config.neteaseMessage.appKey,
        Nonce: config.neteaseMessage.nonce,
        CurTime: curTime,
        CheckSum: checkSum,
        "Content-Type": "application/json; charset=utf-8"
      },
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
    const responseBody = parseJsonResponse(responseText);
    const businessCode = getBusinessCode(responseBody);
    const businessMessage = getBusinessMessage(responseBody);

    if (!response.ok) {
      const details = responseText.trim() ? `：${responseText.slice(0, 300)}` : "";

      throw Object.assign(new Error(`文本消息发送失败，HTTP ${response.status}${details}`), {
        statusCode: 502
      });
    }

    if (businessCode && businessCode !== "200") {
      const message = businessMessage ? `，原因：${businessMessage}` : "";

      throw Object.assign(new Error(`文本消息发送失败，HTTP ${response.status}，业务码 ${businessCode}${message}`), {
        statusCode: 502
      });
    }

    if (responseBody?.success === false) {
      const message = businessMessage ? `，原因：${businessMessage}` : "";

      throw Object.assign(new Error(`文本消息发送失败，HTTP ${response.status}${message}`), {
        statusCode: 502
      });
    }

    if (!businessCode && responseBody?.success !== true) {
      const details = responseText.trim() ? `，接口返回：${responseText.slice(0, 300)}` : "";

      throw Object.assign(new Error(`文本消息发送结果无法确认，HTTP ${response.status}${details}`), {
        statusCode: 502
      });
    }

    return {
      conversationId,
      httpStatus: response.status,
      curTime,
      businessCode,
      businessMessage,
      responseText: responseText.slice(0, 300)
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
