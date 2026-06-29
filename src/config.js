import dotenv from "dotenv";

dotenv.config();

function readPositiveInteger(name, fallback) {
  const rawValue = process.env[name] ?? String(fallback);
  const value = Number(rawValue);

  if (!Number.isInteger(value) || value <= 0) {
    throw new Error(`${name} must be a positive integer`);
  }

  return value;
}

function readNonNegativeInteger(name, fallback) {
  const rawValue = process.env[name] ?? String(fallback);
  const value = Number(rawValue);

  if (!Number.isInteger(value) || value < 0) {
    throw new Error(`${name} must be a non-negative integer`);
  }

  return value;
}

function readBoolean(name, fallback = false) {
  const rawValue = process.env[name];

  if (rawValue === undefined || rawValue === "") {
    return fallback;
  }

  if (["1", "true", "yes", "on"].includes(rawValue.toLowerCase())) {
    return true;
  }

  if (["0", "false", "no", "off"].includes(rawValue.toLowerCase())) {
    return false;
  }

  throw new Error(`${name} must be a boolean`);
}

export const config = {
  host: process.env.HOST ?? "0.0.0.0",
  port: readPositiveInteger("PORT", 3000),
  db: {
    host: process.env.DB_HOST ?? "10.10.12.20",
    port: readPositiveInteger("DB_PORT", 3306),
    user: process.env.DB_USER ?? "root",
    password: process.env.DB_PASSWORD,
    connectionLimit: readPositiveInteger("DB_CONNECTION_LIMIT", 4),
    ssl: readBoolean("DB_SSL", false),
    sslRejectUnauthorized: readBoolean("DB_SSL_REJECT_UNAUTHORIZED", true)
  },
  mongo: {
    uri: process.env.MONGO_URI,
    database: process.env.MONGO_DB_NAME,
    tls: readBoolean("MONGO_TLS", false),
    tlsAllowInvalidCertificates: readBoolean("MONGO_TLS_ALLOW_INVALID_CERTIFICATES", false),
    sayhiCollection: process.env.MONGO_SAYHI_COLLECTION ?? "user_sayhi_record",
    sayhiStrategyCollection: process.env.MONGO_SAYHI_STRATEGY_COLLECTION ?? "user_message_strategy",
    fakeVideoBehaviorCollection: process.env.MONGO_FAKE_VIDEO_BEHAVIOR_COLLECTION ?? "user_behavior_record",
    sayhiLimit: readPositiveInteger("SAYHI_QUERY_LIMIT", 50),
    sayhiSkip: readNonNegativeInteger("SAYHI_QUERY_SKIP", 0)
  },
  memberEvent: {
    url: process.env.MEMBER_EVENT_URL ?? "https://test-api.vidatee.com/vidate/callback/eventhub/event",
    authToken: process.env.MEMBER_EVENT_AUTH_TOKEN,
    timeoutMs: readPositiveInteger("MEMBER_EVENT_TIMEOUT_MS", 10000)
  },
  inviteCard: {
    url: process.env.INVITE_CARD_URL ?? "https://test-api.vidatee.com/vidate/streamer/v1/conversation/invite_card/send",
    authToken: process.env.INVITE_CARD_AUTH_TOKEN,
    clientId: process.env.INVITE_CARD_CLIENT_ID ?? "dev_a4972fc116bc84376ce4f2ecb1f48337",
    timeoutMs: readPositiveInteger("INVITE_CARD_TIMEOUT_MS", 10000)
  },
  fakeVideoInviteCard: {
    url: process.env.FAKE_VIDEO_INVITE_CARD_URL ?? "https://test-api.vidatee.com/vidate/v1/fake_video/send_call_notify",
    timeoutMs: readPositiveInteger("FAKE_VIDEO_INVITE_CARD_TIMEOUT_MS", 10000)
  },
  neteaseMessage: {
    baseUrl: process.env.NETEASE_MESSAGE_BASE_URL ?? "https://open-sg.yunxinapi.com",
    appKey: process.env.NETEASE_APP_KEY ?? "424a76147467f73a24bd0e056d2b2214",
    nonce: process.env.NETEASE_NONCE ?? "3f0b3053dfdd7618cb246c33a477b964",
    appSecret: process.env.NETEASE_APP_SECRET,
    checkSum: process.env.NETEASE_CHECKSUM ?? "aaafe4f96f129bdf22f802fb92c4843abb375064",
    timeoutMs: readPositiveInteger("NETEASE_MESSAGE_TIMEOUT_MS", 10000)
  }
};

export const walletTargets = [
  {
    name: "Vidate coin wallet",
    database: "vidate_test",
    table: "coin_wallet",
    userColumn: "user_id",
    balanceColumn: "balance"
  },
  {
    name: "Joymeet wallet",
    database: "joymeet_test",
    table: "wallet",
    userColumn: "user_id",
    balanceColumn: "balance"
  }
];

export function getMissingDbConfigKeys() {
  return [
    ["DB_HOST", config.db.host],
    ["DB_PORT", config.db.port],
    ["DB_USER", config.db.user],
    ["DB_PASSWORD", config.db.password]
  ]
    .filter(([, value]) => value === undefined || value === "")
    .map(([key]) => key);
}

export function getMissingMongoConfigKeys() {
  return [
    ["MONGO_URI", config.mongo.uri],
    ["MONGO_DB_NAME", config.mongo.database]
  ]
    .filter(([, value]) => value === undefined || value === "")
    .map(([key]) => key);
}

export function getMissingMemberEventConfigKeys() {
  return [
    ["MEMBER_EVENT_URL", config.memberEvent.url],
    ["MEMBER_EVENT_AUTH_TOKEN", config.memberEvent.authToken]
  ]
    .filter(([, value]) => value === undefined || value === "")
    .map(([key]) => key);
}

export function getMissingInviteCardConfigKeys() {
  return [
    ["INVITE_CARD_URL", config.inviteCard.url],
    ["INVITE_CARD_CLIENT_ID", config.inviteCard.clientId]
  ]
    .filter(([, value]) => value === undefined || value === "")
    .map(([key]) => key);
}

export function getMissingFakeVideoInviteCardConfigKeys() {
  return [
    ["FAKE_VIDEO_INVITE_CARD_URL", config.fakeVideoInviteCard.url]
  ]
    .filter(([, value]) => value === undefined || value === "")
    .map(([key]) => key);
}

export function getMissingNeteaseMessageConfigKeys() {
  const missingKeys = [
    ["NETEASE_MESSAGE_BASE_URL", config.neteaseMessage.baseUrl],
    ["NETEASE_APP_KEY", config.neteaseMessage.appKey],
    ["NETEASE_NONCE", config.neteaseMessage.nonce]
  ]
    .filter(([, value]) => value === undefined || value === "")
    .map(([key]) => key);

  if (!config.neteaseMessage.appSecret && !config.neteaseMessage.checkSum) {
    missingKeys.push("NETEASE_APP_SECRET or NETEASE_CHECKSUM");
  }

  return missingKeys;
}
