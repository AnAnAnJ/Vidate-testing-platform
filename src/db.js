import mysql from "mysql2/promise";
import {
  config,
  getMissingDbConfigKeys,
  getMissingFakeVideoInviteCardConfigKeys,
  getMissingInviteCardConfigKeys,
  getMissingMemberEventConfigKeys,
  getMissingMongoConfigKeys,
  getMissingNeteaseMessageConfigKeys,
  walletTargets
} from "./config.js";

let pool;

const sayhiCountTarget = {
  name: "Vidate sayhi count",
  database: "vidate_test",
  table: "user_sayhi_count",
  userColumn: "user_id",
  countColumn: "count",
  refreshColumn: "refresh_at",
  createdColumn: "created_at",
  updatedColumn: "updated_at",
  deletedColumn: "deleted_at"
};

const streamerSayhiRecordTarget = {
  name: "Vidate streamer sayhi record",
  database: "vidate_test",
  table: "streamer_sayhi_record",
  userColumn: "user_id"
};

const userPayOpenTarget = {
  name: "Vidate user pay open",
  database: "vidate_test",
  table: "user_pay_open",
  userColumn: "user_id"
};

const auditStatusTarget = {
  name: "Joymeet version audit status",
  database: "joymeet_test",
  table: "version",
  appNameColumn: "appname",
  auditedAtColumn: "audited_at"
};

const memberTarget = {
  name: "Joymeet member",
  database: "joymeet_test",
  table: "member",
  userColumn: "user_id",
  durationColumn: "duration",
  startAtColumn: "start_at"
};

const memberRecordTarget = {
  name: "Joymeet member record",
  database: "joymeet_test",
  table: "member_record"
};

const userConnectionTarget = {
  name: "Vidate user connection",
  database: "vidate_test",
  table: "user_connection",
  userColumn: "user_id",
  streamerColumn: "streamer_id",
  inviteCardColumn: "invite_card_count"
};

const joymeetUserTarget = {
  name: "Joymeet user",
  database: "joymeet_test",
  table: "user",
  idColumn: "id",
  uuidColumn: "uuid",
  appNameColumn: "app_name",
  typeColumn: "type"
};

const batchConversationExcludedUuids = [
  "887088799533562084",
  "887093475050762630"
];

const datingUserTarget = {
  name: "Vidate dating user",
  database: "vidate_test",
  table: "dating_user",
  idColumn: "user_id",
  refreshColumn: "free_call_today_refresh_at"
};

const streamerPpvTarget = {
  name: "Vidate streamer ppv",
  database: "vidate_test",
  table: "streamer_ppv",
  idColumn: "id",
  userColumn: "user_id",
  statusColumn: "status"
};

const streamerDetailTarget = {
  name: "Vidate streamer detail",
  database: "vidate_test",
  table: "streamer_detail",
  userColumn: "user_id",
  facelivenessCountColumn: "faceliveness_count",
  auditStatusColumn: "audit_status"
};

const userResourceTarget = {
  name: "Vidate user resource",
  database: "vidate_test",
  table: "user_resource",
  userColumn: "user_id",
  typeColumn: "type",
  deletedColumn: "deleted_at"
};

const userAuthTarget = {
  name: "Vidate user auth",
  database: "vidate_test",
  table: "user_auth",
  userColumn: "user_id",
  typeColumn: "type",
  secretColumn: "secret"
};

const vidateUserTarget = {
  name: "Vidate user",
  database: "vidate_test",
  table: "user",
  idColumn: "id",
  uuidColumn: "uuid",
  numberColumn: "number",
  typeColumn: "type",
  nicknameColumn: "nickname",
  emailColumn: "email"
};

const userDetailTarget = {
  name: "Vidate user detail",
  database: "vidate_test",
  table: "user_detail",
  userColumn: "user_id",
  clientIdColumn: "client_id"
};

const softDeleteUserConfig = {
  normalTypes: new Set(["100", "200", "1100"]),
  systemTypes: new Set(["300", "400", "401", "800"]),
  developerTypes: new Set([])
};

const anchorPasswordConfig = {
  appName: "vida",
  type: 800,
  password: "106158",
  secret: "$2y$10$NOmr1u9s0ELr.hkWlbNk0.LOwP/e5yLE/trPFv55aX.vxzYYPHjC.",
  timestamp: 1774349346
};
const testDataQueryMaxRows = 200;

function assertIdentifier(value) {
  if (!/^[A-Za-z0-9_]+$/.test(value)) {
    throw new Error(`Unsafe SQL identifier: ${value}`);
  }

  return `\`${value}\``;
}

function tableReference(target) {
  return `${assertIdentifier(target.database)}.${assertIdentifier(target.table)}`;
}

function qualifiedIdentifier(alias, column) {
  return `${assertIdentifier(alias)}.${assertIdentifier(column)}`;
}

function getPool() {
  const missingKeys = getMissingDbConfigKeys();

  if (missingKeys.length > 0) {
    throw Object.assign(new Error(`Missing database config: ${missingKeys.join(", ")}`), {
      statusCode: 500
    });
  }

  if (!pool) {
    const poolOptions = {
      host: config.db.host,
      port: config.db.port,
      user: config.db.user,
      password: config.db.password,
      waitForConnections: true,
      connectionLimit: config.db.connectionLimit,
      namedPlaceholders: false
    };

    if (config.db.ssl) {
      poolOptions.ssl = {
        rejectUnauthorized: config.db.sslRejectUnauthorized
      };
    }

    pool = mysql.createPool(poolOptions);
  }

  return pool;
}

async function readWalletBalance(connection, target, userId) {
  const sql = [
    `SELECT ${assertIdentifier(target.userColumn)} AS userId,`,
    `${assertIdentifier(target.balanceColumn)} AS balance`,
    `FROM ${tableReference(target)}`,
    `WHERE ${assertIdentifier(target.userColumn)} = ?`,
    "LIMIT 1"
  ].join(" ");

  const [rows] = await connection.execute(sql, [userId]);
  return rows[0] ?? null;
}

async function updateWalletBalance(connection, target, userId, targetBalance) {
  const sql = [
    `UPDATE ${tableReference(target)}`,
    `SET ${assertIdentifier(target.balanceColumn)} = ?`,
    `WHERE ${assertIdentifier(target.userColumn)} = ?`
  ].join(" ");

  const [result] = await connection.execute(sql, [targetBalance, userId]);
  return result;
}

async function readSayhiCount(connection, userId) {
  const sql = [
    `SELECT ${assertIdentifier(sayhiCountTarget.userColumn)} AS userId,`,
    `${assertIdentifier(sayhiCountTarget.countColumn)} AS count`,
    `FROM ${tableReference(sayhiCountTarget)}`,
    `WHERE ${assertIdentifier(sayhiCountTarget.userColumn)} = ?`,
    "LIMIT 1"
  ].join(" ");

  const [rows] = await connection.execute(sql, [userId]);
  return rows[0] ?? null;
}

async function updateSayhiCount(connection, userId, count) {
  const sql = [
    `UPDATE ${tableReference(sayhiCountTarget)}`,
    `SET ${assertIdentifier(sayhiCountTarget.countColumn)} = ?`,
    `WHERE ${assertIdentifier(sayhiCountTarget.userColumn)} = ?`
  ].join(" ");

  const [result] = await connection.execute(sql, [count, userId]);
  return result;
}

async function insertSayhiCount(connection, userId, count) {
  const sql = [
    `INSERT INTO ${tableReference(sayhiCountTarget)}`,
    "(",
    [
      sayhiCountTarget.userColumn,
      sayhiCountTarget.countColumn,
      sayhiCountTarget.refreshColumn,
      sayhiCountTarget.createdColumn,
      sayhiCountTarget.updatedColumn,
      sayhiCountTarget.deletedColumn
    ]
      .map(assertIdentifier)
      .join(", "),
    ")",
    "VALUES (?, ?, UNIX_TIMESTAMP(), UNIX_TIMESTAMP(), UNIX_TIMESTAMP(), 0)"
  ].join(" ");

  const [result] = await connection.execute(sql, [userId, count]);
  return result;
}

async function deleteByUserId(connection, target, userId) {
  const sql = [
    `DELETE FROM ${tableReference(target)}`,
    `WHERE ${assertIdentifier(target.userColumn)} = ?`
  ].join(" ");

  const [result] = await connection.execute(sql, [userId]);
  return result;
}

function buildPlaceholders(values) {
  return values.map(() => "?").join(", ");
}

function getSoftDeleteUserTypeInfo(userType) {
  const typeKey = String(userType ?? "");

  if (softDeleteUserConfig.developerTypes.has(typeKey)) {
    return {
      category: "developer",
      categoryName: "开发者账号",
      suffix: "",
      selectable: false,
      reason: "开发者账号不出现在可删列表"
    };
  }

  if (softDeleteUserConfig.normalTypes.has(typeKey)) {
    return {
      category: "normal",
      categoryName: "普通可删用户",
      suffix: "_del",
      selectable: true,
      reason: ""
    };
  }

  if (softDeleteUserConfig.systemTypes.has(typeKey)) {
    return {
      category: "system",
      categoryName: "系统账号",
      suffix: "_sys",
      selectable: true,
      reason: "系统账号只改 client_id 和 secret"
    };
  }

  return {
    category: "retained",
    categoryName: "保留用户",
    suffix: "",
    selectable: false,
    reason: `未配置 user.type=${typeKey} 的软注销策略`
  };
}

function hasSoftDeleteSuffix(value) {
  const text = String(value ?? "");

  return text.endsWith("_del") || text.endsWith("_sys");
}

function mapSoftDeleteUserRow(row) {
  const typeInfo = getSoftDeleteUserTypeInfo(row.userType);
  const softDeleted = hasSoftDeleteSuffix(row.nickname)
    || hasSoftDeleteSuffix(row.email)
    || hasSoftDeleteSuffix(row.clientId);

  return {
    userId: String(row.userId),
    uuid: row.uuid ? String(row.uuid) : "",
    userType: row.userType === null || row.userType === undefined ? "" : String(row.userType),
    nickname: row.nickname ?? "",
    email: row.email ?? "",
    clientId: row.clientId ?? "",
    detailAppName: row.detailAppName ?? "",
    runAppName: row.runAppName ?? "",
    os: row.os ?? "",
    regOs: row.regOs ?? "",
    regVersion: row.regVersion ?? "",
    runVersion: row.runVersion ?? "",
    ipAddr: row.ipAddr ?? "",
    userAgent: row.userAgent ?? "",
    zAppInfo: row.zAppInfo ?? "",
    softDeleted,
    ...typeInfo
  };
}

function buildSoftDeleteUserSelect(whereSql, tailSql = "") {
  return [
    `SELECT CAST(${qualifiedIdentifier("u", vidateUserTarget.idColumn)} AS CHAR) AS userId,`,
    `CAST(${qualifiedIdentifier("u", vidateUserTarget.uuidColumn)} AS CHAR) AS uuid,`,
    `${qualifiedIdentifier("u", vidateUserTarget.typeColumn)} AS userType,`,
    `${qualifiedIdentifier("u", vidateUserTarget.nicknameColumn)} AS nickname,`,
    `${qualifiedIdentifier("u", vidateUserTarget.emailColumn)} AS email,`,
    `${qualifiedIdentifier("ud", userDetailTarget.clientIdColumn)} AS clientId,`,
    `${qualifiedIdentifier("ud", "app_name")} AS detailAppName,`,
    `${qualifiedIdentifier("ud", "run_app_name")} AS runAppName,`,
    `${qualifiedIdentifier("ud", "os")} AS os,`,
    `${qualifiedIdentifier("ud", "reg_os")} AS regOs,`,
    `${qualifiedIdentifier("ud", "reg_version")} AS regVersion,`,
    `${qualifiedIdentifier("ud", "run_version")} AS runVersion,`,
    `${qualifiedIdentifier("ud", "ip_addr")} AS ipAddr,`,
    `${qualifiedIdentifier("ud", "user_agent")} AS userAgent,`,
    `${qualifiedIdentifier("ud", "z_app_info")} AS zAppInfo`,
    `FROM ${tableReference(userDetailTarget)} AS ${assertIdentifier("ud")}`,
    `INNER JOIN ${tableReference(vidateUserTarget)} AS ${assertIdentifier("u")}`,
    `ON ${qualifiedIdentifier("u", vidateUserTarget.idColumn)} = ${qualifiedIdentifier("ud", userDetailTarget.userColumn)}`,
    `WHERE ${whereSql}`,
    tailSql
  ].filter(Boolean).join(" ");
}

function getNotSoftDeletedUserSql() {
  return [
    `RIGHT(COALESCE(${qualifiedIdentifier("u", vidateUserTarget.nicknameColumn)}, ''), 4) <> '_del'`,
    `RIGHT(COALESCE(${qualifiedIdentifier("u", vidateUserTarget.emailColumn)}, ''), 4) <> '_del'`,
    `RIGHT(COALESCE(${qualifiedIdentifier("ud", userDetailTarget.clientIdColumn)}, ''), 4) <> '_del'`
  ].join(" AND ");
}

async function readSoftDeleteSeedByUserLookup(connection, lookup) {
  const lookupText = String(lookup);
  const isUuidLookup = /^\d+$/.test(lookupText) && lookupText.length > 10;
  const whereSql = isUuidLookup
    ? `${qualifiedIdentifier("u", vidateUserTarget.uuidColumn)} = ?`
    : `${qualifiedIdentifier("u", vidateUserTarget.idColumn)} = ?`;
  const sql = buildSoftDeleteUserSelect(
    whereSql,
    `ORDER BY ${qualifiedIdentifier("u", vidateUserTarget.idColumn)} DESC LIMIT 1`
  );
  const [rows] = await connection.execute(sql, [lookupText]);
  const row = rows[0];

  if (!row) {
    throw Object.assign(new Error(isUuidLookup ? "未找到对应 uuid 的用户" : "未找到对应用户id的用户"), {
      statusCode: 404
    });
  }

  if (!row.clientId) {
    throw Object.assign(new Error("该用户未找到 client_id，无法按设备关联用户"), {
      statusCode: 404
    });
  }

  return {
    lookupType: isUuidLookup ? "uuid" : "user_id",
    seedUser: mapSoftDeleteUserRow(row),
    clientId: row.clientId
  };
}

async function readSoftDeleteUsersByClientId(connection, clientId) {
  const sql = buildSoftDeleteUserSelect(
    [
      `${qualifiedIdentifier("ud", userDetailTarget.clientIdColumn)} = ?`,
      getNotSoftDeletedUserSql()
    ].join(" AND "),
    `ORDER BY ${qualifiedIdentifier("u", vidateUserTarget.idColumn)} DESC LIMIT 200`
  );
  const [rows] = await connection.execute(sql, [clientId]);

  return rows.map(mapSoftDeleteUserRow);
}

async function readSoftDeleteUsersByClientIdAndIds(connection, clientId, userIds) {
  const placeholders = buildPlaceholders(userIds);
  const sql = buildSoftDeleteUserSelect(
    [
      `${qualifiedIdentifier("ud", userDetailTarget.clientIdColumn)} = ?`,
      `${qualifiedIdentifier("u", vidateUserTarget.idColumn)} IN (${placeholders})`,
      getNotSoftDeletedUserSql()
    ].join(" AND "),
    `ORDER BY ${qualifiedIdentifier("u", vidateUserTarget.idColumn)} DESC`
  );
  const [rows] = await connection.execute(sql, [clientId, ...userIds]);

  return rows.map(mapSoftDeleteUserRow);
}

async function executeSoftDeleteUpdate(connection, sql, params, target, suffix) {
  const [result] = await connection.execute(sql, params);

  return {
    target,
    suffix,
    affectedRows: result.affectedRows,
    changedRows: result.changedRows ?? 0
  };
}

async function updateDeletedAtByUserId(connection, target, userColumn, userId) {
  const sql = [
    `UPDATE ${tableReference(target)}`,
    "SET `deleted_at` = 1",
    `WHERE ${assertIdentifier(userColumn)} = ?`
  ].join(" ");
  const [result] = await connection.execute(sql, [userId]);

  return {
    target: `${target.database}.${target.table}`,
    affectedRows: result.affectedRows,
    changedRows: result.changedRows ?? 0
  };
}

async function updateUserResourceDeletedAtByType(connection, userId, type) {
  const sql = [
    `UPDATE ${tableReference(userResourceTarget)}`,
    `SET ${assertIdentifier(userResourceTarget.deletedColumn)} = UNIX_TIMESTAMP()`,
    `WHERE ${assertIdentifier(userResourceTarget.userColumn)} = ?`,
    `AND ${assertIdentifier(userResourceTarget.typeColumn)} = ?`
  ].join(" ");
  const [result] = await connection.execute(sql, [userId, type]);

  return {
    target: `${userResourceTarget.database}.${userResourceTarget.table}`,
    type,
    affectedRows: result.affectedRows,
    changedRows: result.changedRows ?? 0
  };
}

async function updateNormalSoftDeleteUsers(connection, userIds) {
  if (userIds.length === 0) {
    return [];
  }

  const suffix = "_del";
  const placeholders = buildPlaceholders(userIds);
  const userSql = [
    `UPDATE ${tableReference(vidateUserTarget)}`,
    `SET ${assertIdentifier(vidateUserTarget.nicknameColumn)} = CONCAT(COALESCE(${assertIdentifier(vidateUserTarget.nicknameColumn)}, ''), ?),`,
    `${assertIdentifier(vidateUserTarget.emailColumn)} = CONCAT(COALESCE(${assertIdentifier(vidateUserTarget.emailColumn)}, ''), ?)`,
    `WHERE ${assertIdentifier(vidateUserTarget.idColumn)} IN (${placeholders})`
  ].join(" ");
  const authSql = [
    `UPDATE ${tableReference(userAuthTarget)}`,
    `SET ${assertIdentifier(userAuthTarget.secretColumn)} = CONCAT(COALESCE(${assertIdentifier(userAuthTarget.secretColumn)}, ''), ?)`,
    `WHERE ${assertIdentifier(userAuthTarget.userColumn)} IN (${placeholders})`,
    `AND ${assertIdentifier(userAuthTarget.typeColumn)} <> ?`
  ].join(" ");
  const detailSql = [
    `UPDATE ${tableReference(userDetailTarget)}`,
    `SET ${assertIdentifier(userDetailTarget.clientIdColumn)} = CONCAT(COALESCE(${assertIdentifier(userDetailTarget.clientIdColumn)}, ''), ?)`,
    `WHERE ${assertIdentifier(userDetailTarget.userColumn)} IN (${placeholders})`
  ].join(" ");

  return [
    await executeSoftDeleteUpdate(
      connection,
      userSql,
      [suffix, suffix, ...userIds],
      "vidate_test.user.nickname/email",
      suffix
    ),
    await executeSoftDeleteUpdate(
      connection,
      authSql,
      [suffix, ...userIds, 100],
      "vidate_test.user_auth.secret(type<>100)",
      suffix
    ),
    await executeSoftDeleteUpdate(
      connection,
      detailSql,
      [suffix, ...userIds],
      "vidate_test.user_detail.client_id",
      suffix
    )
  ];
}

async function updateSystemSoftDeleteUsers(connection, userIds) {
  if (userIds.length === 0) {
    return [];
  }

  const suffix = "_sys";
  const placeholders = buildPlaceholders(userIds);
  const detailSql = [
    `UPDATE ${tableReference(userDetailTarget)}`,
    `SET ${assertIdentifier(userDetailTarget.clientIdColumn)} = CONCAT(COALESCE(${assertIdentifier(userDetailTarget.clientIdColumn)}, ''), ?)`,
    `WHERE ${assertIdentifier(userDetailTarget.userColumn)} IN (${placeholders})`
  ].join(" ");
  const authSql = [
    `UPDATE ${tableReference(userAuthTarget)}`,
    `SET ${assertIdentifier(userAuthTarget.secretColumn)} = CONCAT(COALESCE(${assertIdentifier(userAuthTarget.secretColumn)}, ''), ?)`,
    `WHERE ${assertIdentifier(userAuthTarget.userColumn)} IN (${placeholders})`,
    `AND ${assertIdentifier(userAuthTarget.typeColumn)} <> ?`
  ].join(" ");

  return [
    await executeSoftDeleteUpdate(
      connection,
      detailSql,
      [suffix, ...userIds],
      "vidate_test.user_detail.client_id",
      suffix
    ),
    await executeSoftDeleteUpdate(
      connection,
      authSql,
      [suffix, ...userIds, 100],
      "vidate_test.user_auth.secret(type<>100)",
      suffix
    )
  ];
}

export async function getSoftDeleteUserCandidates(lookup) {
  const connection = await getPool().getConnection();

  try {
    const lookupText = String(lookup).trim();
    const resolved = /^\d+$/.test(lookupText)
      ? await readSoftDeleteSeedByUserLookup(connection, lookupText)
      : {
        lookupType: "client_id",
        seedUser: null,
        clientId: lookupText
      };
    const users = await readSoftDeleteUsersByClientId(connection, resolved.clientId);
    const selectableUsers = users.filter((user) => user.selectable);
    const retainedUsers = users.filter((user) => !user.selectable);

    return {
      lookupType: resolved.lookupType,
      lookupValue: lookupText,
      clientId: resolved.clientId,
      seedUser: resolved.seedUser,
      users: selectableUsers,
      retainedUsers,
      totalCount: users.length,
      selectableCount: selectableUsers.length,
      retainedCount: retainedUsers.length
    };
  } finally {
    connection.release();
  }
}

export async function softDeleteUsersByClientId(clientId, userIds) {
  const uniqueUserIds = [...new Set(userIds.map(String))];
  const connection = await getPool().getConnection();

  if (uniqueUserIds.length === 0) {
    throw Object.assign(new Error("请选择需要软注销的用户"), {
      statusCode: 400
    });
  }

  try {
    await connection.beginTransaction();

    const selectedUsers = await readSoftDeleteUsersByClientIdAndIds(connection, clientId, uniqueUserIds);
    const foundUserIds = new Set(selectedUsers.map((user) => user.userId));
    const missingUserIds = uniqueUserIds.filter((userId) => !foundUserIds.has(userId));

    if (missingUserIds.length > 0) {
      throw Object.assign(new Error(`部分用户不属于当前 client_id 或不存在：${missingUserIds.join(", ")}`), {
        statusCode: 400
      });
    }

    const blockedUsers = selectedUsers.filter((user) => !user.selectable);

    if (blockedUsers.length > 0) {
      throw Object.assign(
        new Error(`存在不可软注销用户：${blockedUsers.map((user) => `${user.userId}(${user.reason})`).join(", ")}`),
        { statusCode: 400 }
      );
    }

    const normalUserIds = selectedUsers.filter((user) => user.category === "normal").map((user) => user.userId);
    const systemUserIds = selectedUsers.filter((user) => user.category === "system").map((user) => user.userId);
    const operations = [
      ...(await updateNormalSoftDeleteUsers(connection, normalUserIds)),
      ...(await updateSystemSoftDeleteUsers(connection, systemUserIds))
    ];

    await connection.commit();

    return {
      status: "数据库软注销成功",
      clientId,
      totalCount: selectedUsers.length,
      normalCount: normalUserIds.length,
      systemCount: systemUserIds.length,
      users: selectedUsers,
      operations,
      cache: {
        target: "delUserInfoHashData",
        status: "跳过",
        reason: "当前项目未配置 Redis 连接，未执行用户缓存删除"
      }
    };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

async function readJoymeetUsersByAppNames(connection, limit, toUserId) {
  const excludedPlaceholders = batchConversationExcludedUuids.map(() => "?").join(", ");
  const sql = [
    `SELECT CAST(${qualifiedIdentifier("u", joymeetUserTarget.idColumn)} AS CHAR) AS userId,`,
    `CAST(${qualifiedIdentifier("u", joymeetUserTarget.uuidColumn)} AS CHAR) AS uuid`,
    `FROM ${tableReference(joymeetUserTarget)} AS ${assertIdentifier("u")}`,
    `WHERE ${qualifiedIdentifier("u", joymeetUserTarget.appNameColumn)} IN (?, ?)`,
    `AND ${qualifiedIdentifier("u", joymeetUserTarget.typeColumn)} = ?`,
    `AND ${qualifiedIdentifier("u", joymeetUserTarget.uuidColumn)} IS NOT NULL`,
    `AND ${qualifiedIdentifier("u", joymeetUserTarget.uuidColumn)} != ''`,
    `AND CAST(${qualifiedIdentifier("u", joymeetUserTarget.uuidColumn)} AS CHAR) NOT IN (${excludedPlaceholders})`,
    "AND NOT EXISTS (",
    `SELECT 1 FROM ${tableReference(userConnectionTarget)} AS ${assertIdentifier("uc")}`,
    `WHERE ${qualifiedIdentifier("uc", userConnectionTarget.userColumn)} = ${qualifiedIdentifier("u", joymeetUserTarget.idColumn)}`,
    `AND ${qualifiedIdentifier("uc", userConnectionTarget.streamerColumn)} = ?`,
    `AND ${qualifiedIdentifier("uc", "deleted_at")} = 0`,
    ")",
    "LIMIT ?"
  ].join(" ");

  const [rows] = await connection.execute(sql, [
    "vidate",
    "vola",
    100,
    ...batchConversationExcludedUuids,
    toUserId,
    limit
  ]);

  return rows.map((row) => ({
    userId: String(row.userId),
    uuid: String(row.uuid)
  }));
}

async function readAuditStatus(connection, appName) {
  const sql = [
    `SELECT ${assertIdentifier(auditStatusTarget.appNameColumn)} AS appName,`,
    `${assertIdentifier(auditStatusTarget.auditedAtColumn)} AS auditedAt`,
    `FROM ${tableReference(auditStatusTarget)}`,
    `WHERE ${assertIdentifier(auditStatusTarget.appNameColumn)} = ?`,
    "LIMIT 1"
  ].join(" ");

  const [rows] = await connection.execute(sql, [appName]);
  return rows[0] ?? null;
}

async function updateAuditStatus(connection, appName, auditedAt) {
  const sql = [
    `UPDATE ${tableReference(auditStatusTarget)}`,
    `SET ${assertIdentifier(auditStatusTarget.auditedAtColumn)} = ?`,
    `WHERE ${assertIdentifier(auditStatusTarget.appNameColumn)} = ?`
  ].join(" ");

  const [result] = await connection.execute(sql, [auditedAt, appName]);
  return result;
}

async function readMember(connection, userId) {
  const sql = [
    `SELECT ${assertIdentifier(memberTarget.userColumn)} AS userId,`,
    `${assertIdentifier(memberTarget.durationColumn)} AS duration,`,
    `${assertIdentifier(memberTarget.startAtColumn)} AS startAt`,
    `FROM ${tableReference(memberTarget)}`,
    `WHERE ${assertIdentifier(memberTarget.userColumn)} = ?`,
    "LIMIT 1"
  ].join(" ");

  const [rows] = await connection.execute(sql, [userId]);
  return rows[0] ?? null;
}

async function updateMember(connection, userId, duration) {
  const sql = [
    `UPDATE ${tableReference(memberTarget)}`,
    `SET ${assertIdentifier(memberTarget.durationColumn)} = ?,`,
    `${assertIdentifier(memberTarget.startAtColumn)} = UNIX_TIMESTAMP()`,
    `WHERE ${assertIdentifier(memberTarget.userColumn)} = ?`
  ].join(" ");

  const [result] = await connection.execute(sql, [duration, userId]);
  return result;
}

async function insertMember(connection, userId, duration) {
  const sql = [
    `INSERT INTO ${tableReference(memberTarget)}`,
    "(",
    "`user_id`, `card_id`, `continuous`, `start_at`, `duration`, `created_at`, `updated_at`, `deleted_at`",
    ")",
    "VALUES (",
    "?, 0, 0, UNIX_TIMESTAMP(), ?, UNIX_TIMESTAMP(), UNIX_TIMESTAMP(), 0",
    ")"
  ].join(" ");

  const [result] = await connection.execute(sql, [userId, duration]);
  return result;
}

async function insertMemberRecord(connection, userId, duration) {
  const sql = [
    `INSERT INTO ${tableReference(memberRecordTarget)}`,
    "(",
    "`type`, `user_id`, `pay_id`, `first_start_at`, `duration`, `expired_at`,",
    "`next_cycle_at`, `status`, `certificate`, `created_at`, `updated_at`, `deleted_at`",
    ")",
    "VALUES (",
    "100, ?, 0, UNIX_TIMESTAMP(), ?, UNIX_TIMESTAMP() + ?,",
    "0, 0, '', UNIX_TIMESTAMP(), UNIX_TIMESTAMP(), 0",
    ")"
  ].join(" ");

  const [result] = await connection.execute(sql, [userId, duration, duration]);
  return result;
}

async function readUserConnection(connection, userId, streamerId) {
  const sql = [
    `SELECT ${assertIdentifier(userConnectionTarget.userColumn)} AS userId,`,
    `${assertIdentifier(userConnectionTarget.streamerColumn)} AS streamerId,`,
    `${assertIdentifier(userConnectionTarget.inviteCardColumn)} AS inviteCardCount`,
    `FROM ${tableReference(userConnectionTarget)}`,
    `WHERE ${assertIdentifier(userConnectionTarget.userColumn)} = ?`,
    `AND ${assertIdentifier(userConnectionTarget.streamerColumn)} = ?`,
    "LIMIT 1"
  ].join(" ");

  const [rows] = await connection.execute(sql, [userId, streamerId]);
  return rows[0] ?? null;
}

async function insertUserConnection(connection, userId, streamerId) {
  const sql = [
    `INSERT INTO ${tableReference(userConnectionTarget)}`,
    "(",
    "`user_id`, `streamer_id`, `streamer_type`, `invite_card_count`,",
    "`user_send_msg_count`, `user_pp_count`, `user_unlock_pp_count`, `user_unlock_pv_count`,",
    "`streamer_pp_count`, `streamer_pv_count`, `created_at`, `updated_at`, `deleted_at`",
    ")",
    "VALUES (",
    "?, ?, 'video', 10, 20, 1, 2, 0, 2, 0, UNIX_TIMESTAMP(), UNIX_TIMESTAMP(), 0",
    ")"
  ].join(" ");

  const [result] = await connection.execute(sql, [userId, streamerId]);
  return result;
}

async function updateUserConnectionInviteCard(connection, userId, streamerId) {
  const sql = [
    `UPDATE ${tableReference(userConnectionTarget)}`,
    `SET ${assertIdentifier(userConnectionTarget.inviteCardColumn)} = 20,`,
    "`updated_at` = UNIX_TIMESTAMP()",
    `WHERE ${assertIdentifier(userConnectionTarget.userColumn)} = ?`,
    `AND ${assertIdentifier(userConnectionTarget.streamerColumn)} = ?`
  ].join(" ");

  const [result] = await connection.execute(sql, [userId, streamerId]);
  return result;
}

async function insertUserConnectionForMessage(connection, userId, streamerId) {
  const sql = [
    `INSERT INTO ${tableReference(userConnectionTarget)}`,
    "(",
    "`user_id`, `streamer_id`, `streamer_type`, `user_send_msg_count`,",
    "`created_at`, `updated_at`, `deleted_at`",
    ")",
    "VALUES (?, ?, 'video', 1, UNIX_TIMESTAMP(), UNIX_TIMESTAMP(), 0)"
  ].join(" ");

  const [result] = await connection.execute(sql, [userId, streamerId]);
  return result;
}

async function updateUserConnectionForMessage(connection, userId, streamerId) {
  const sql = [
    `UPDATE ${tableReference(userConnectionTarget)}`,
    "SET `user_send_msg_count` = `user_send_msg_count` + 1,",
    "`updated_at` = UNIX_TIMESTAMP()",
    `WHERE ${assertIdentifier(userConnectionTarget.userColumn)} = ?`,
    `AND ${assertIdentifier(userConnectionTarget.streamerColumn)} = ?`
  ].join(" ");

  const [result] = await connection.execute(sql, [userId, streamerId]);
  return result;
}

async function readJoymeetUserUuid(connection, userId) {
  const sql = [
    `SELECT CAST(${assertIdentifier(joymeetUserTarget.uuidColumn)} AS CHAR) AS uuid`,
    `FROM ${tableReference(joymeetUserTarget)}`,
    `WHERE ${assertIdentifier(joymeetUserTarget.idColumn)} = ?`,
    "LIMIT 1"
  ].join(" ");

  const [rows] = await connection.execute(sql, [userId]);
  return rows[0]?.uuid ?? null;
}

async function readVidateUserUuid(connection, userId) {
  const sql = [
    `SELECT CAST(${assertIdentifier(vidateUserTarget.uuidColumn)} AS CHAR) AS uuid`,
    `FROM ${tableReference(vidateUserTarget)}`,
    `WHERE ${assertIdentifier(vidateUserTarget.idColumn)} = ?`,
    `ORDER BY ${assertIdentifier(vidateUserTarget.idColumn)} DESC`,
    "LIMIT 10"
  ].join(" ");

  const [rows] = await connection.execute(sql, [userId]);
  return rows[0]?.uuid ?? null;
}

async function readVidateUserIdByUuid(connection, uuid) {
  const { sql, params } = buildReadVidateUserIdByUuidQuery(uuid);

  const [rows] = await connection.execute(sql, params);
  return rows[0]?.userId ?? null;
}

function buildReadVidateUserIdByUuidQuery(uuid) {
  return {
    sql: [
      `SELECT CAST(${assertIdentifier(vidateUserTarget.idColumn)} AS CHAR) AS userId`,
      `FROM ${tableReference(vidateUserTarget)}`,
      `WHERE ${assertIdentifier(vidateUserTarget.uuidColumn)} = ?`,
      `ORDER BY ${assertIdentifier(vidateUserTarget.idColumn)} DESC`,
      "LIMIT 10"
    ].join(" "),
    params: [uuid]
  };
}

function buildReadStreamerFacelivenessCountQuery(userId) {
  return {
    sql: [
      `SELECT ${assertIdentifier(streamerDetailTarget.facelivenessCountColumn)} AS facelivenessCount`,
      `FROM ${tableReference(streamerDetailTarget)}`,
      `WHERE ${assertIdentifier(streamerDetailTarget.userColumn)} = ?`,
      "LIMIT 1"
    ].join(" "),
    params: [userId]
  };
}

function buildUpdateStreamerFacelivenessCountQuery(userId, count) {
  return {
    sql: [
      `UPDATE ${tableReference(streamerDetailTarget)}`,
      `SET ${assertIdentifier(streamerDetailTarget.facelivenessCountColumn)} = ?`,
      `WHERE ${assertIdentifier(streamerDetailTarget.userColumn)} = ?`
    ].join(" "),
    params: [count, userId]
  };
}

function buildReadStreamerAuditStatusQuery(userId) {
  return {
    sql: [
      `SELECT ${assertIdentifier(streamerDetailTarget.auditStatusColumn)} AS auditStatus`,
      `FROM ${tableReference(streamerDetailTarget)}`,
      `WHERE ${assertIdentifier(streamerDetailTarget.userColumn)} = ?`,
      "LIMIT 1"
    ].join(" "),
    params: [userId]
  };
}

function buildUpdateStreamerAuditStatusQuery(userId, auditStatus) {
  return {
    sql: [
      `UPDATE ${tableReference(streamerDetailTarget)}`,
      `SET ${assertIdentifier(streamerDetailTarget.auditStatusColumn)} = ?`,
      `WHERE ${assertIdentifier(streamerDetailTarget.userColumn)} = ?`
    ].join(" "),
    params: [auditStatus, userId]
  };
}

function createSqlDebug(label, query) {
  return {
    label,
    sql: query.sql,
    params: query.params
  };
}

async function readVidateUserIdByUuidWithDebug(connection, uuid) {
  const query = buildReadVidateUserIdByUuidQuery(uuid);
  const [rows] = await connection.execute(query.sql, query.params);

  return {
    userId: rows[0]?.userId ?? null,
    sqlDebug: [createSqlDebug("UUID 反查 user_id", query)]
  };
}

async function resolveVidateUserIdWithDebug(connection, userIdentifier) {
  const value = String(userIdentifier ?? "").trim();

  if (value.length <= 10) {
    return {
      userId: value,
      sqlDebug: []
    };
  }

  const result = await readVidateUserIdByUuidWithDebug(connection, value);

  if (!result.userId) {
    throw Object.assign(new Error("未找到用户 id"), {
      statusCode: 404,
      sqlDebug: result.sqlDebug
    });
  }

  return result;
}

async function readFreeCallRefreshAt(connection, userId) {
  const sql = [
    `SELECT ${assertIdentifier(datingUserTarget.idColumn)} AS userId,`,
    `${assertIdentifier(datingUserTarget.refreshColumn)} AS refreshAt`,
    `FROM ${tableReference(datingUserTarget)}`,
    `WHERE ${assertIdentifier(datingUserTarget.idColumn)} = ?`,
    "LIMIT 1"
  ].join(" ");

  const [rows] = await connection.execute(sql, [userId]);
  return rows[0] ?? null;
}

async function updateFreeCallRefreshAt(connection, userId) {
  const sql = [
    `UPDATE ${tableReference(datingUserTarget)}`,
    `SET ${assertIdentifier(datingUserTarget.refreshColumn)} = UNIX_TIMESTAMP()`,
    `WHERE ${assertIdentifier(datingUserTarget.idColumn)} = ?`
  ].join(" ");

  const [result] = await connection.execute(sql, [userId]);
  return result;
}

function getStreamerPpvStatusName(status) {
  return {
    100: "待审核",
    200: "已审核",
    300: "已拒绝"
  }[status] ?? "未知";
}

async function selectStreamerPpvIdsForTarget(connection, userId, targetStatus, count) {
  const sql = [
    `SELECT ${assertIdentifier(streamerPpvTarget.idColumn)} AS id`,
    `FROM ${tableReference(streamerPpvTarget)}`,
    `WHERE ${assertIdentifier(streamerPpvTarget.userColumn)} = ?`,
    `AND ${assertIdentifier(streamerPpvTarget.statusColumn)} != ?`,
    "AND `deleted_at` = 0",
    `ORDER BY ${assertIdentifier(streamerPpvTarget.idColumn)} ASC`,
    `LIMIT ${count}`
  ].join(" ");
  const params = [userId, targetStatus];

  const [rows] = await connection.execute(sql, params);

  return {
    ids: rows.map((row) => row.id),
    sql,
    params
  };
}

async function updateStreamerPpvStatusByIds(connection, ids, targetStatus) {
  if (ids.length === 0) {
    return {
      result: {
        affectedRows: 0,
        changedRows: 0,
        info: ""
      },
      sql: "",
      params: []
    };
  }

  const placeholders = ids.map(() => "?").join(", ");
  const sql = [
    `UPDATE ${tableReference(streamerPpvTarget)}`,
    `SET ${assertIdentifier(streamerPpvTarget.statusColumn)} = ?`,
    `WHERE ${assertIdentifier(streamerPpvTarget.idColumn)} IN (${placeholders})`
  ].join(" ");
  const params = [targetStatus, ...ids];

  const [result] = await connection.execute(sql, params);

  return {
    result,
    sql,
    params
  };
}

async function readStreamerFacelivenessCount(connection, userId) {
  const { sql, params } = buildReadStreamerFacelivenessCountQuery(userId);

  const [rows] = await connection.execute(sql, params);
  return rows[0] ?? null;
}

async function updateStreamerFacelivenessCount(connection, userId, count) {
  const query = buildUpdateStreamerFacelivenessCountQuery(userId, count);

  const [result] = await connection.execute(query.sql, query.params);
  return {
    result,
    sqlDebug: [createSqlDebug("更新人脸审核次数", query)]
  };
}

async function readStreamerAuditStatus(connection, userId) {
  const { sql, params } = buildReadStreamerAuditStatusQuery(userId);

  const [rows] = await connection.execute(sql, params);
  return rows[0] ?? null;
}

async function updateStreamerAuditStatus(connection, userId, auditStatus) {
  const query = buildUpdateStreamerAuditStatusQuery(userId, auditStatus);

  const [result] = await connection.execute(query.sql, query.params);
  return {
    result,
    sqlDebug: [createSqlDebug("更新主播状态", query)]
  };
}

async function insertAnchorPassword(connection, userId) {
  const sql = [
    `INSERT INTO ${tableReference(userAuthTarget)}`,
    "(",
    "`app_name`, `user_id`, `type`, `secret`, `created_at`, `updated_at`, `deleted_at`",
    ")",
    "VALUES (?, ?, ?, ?, ?, ?, 0)"
  ].join(" ");

  const [result] = await connection.execute(sql, [
    anchorPasswordConfig.appName,
    userId,
    anchorPasswordConfig.type,
    anchorPasswordConfig.secret,
    anchorPasswordConfig.timestamp,
    anchorPasswordConfig.timestamp
  ]);
  return result;
}

async function readVidateUserNumber(connection, userId) {
  const sql = [
    `SELECT CAST(${assertIdentifier(vidateUserTarget.numberColumn)} AS CHAR) AS number`,
    `FROM ${tableReference(vidateUserTarget)}`,
    `WHERE ${assertIdentifier(vidateUserTarget.idColumn)} = ?`,
    "LIMIT 1"
  ].join(" ");

  const [rows] = await connection.execute(sql, [userId]);
  return rows[0]?.number ?? null;
}

export async function setWalletBalances(userId, targetBalance) {
  const connection = await getPool().getConnection();

  try {
    await connection.beginTransaction();

    const results = [];

    for (const target of walletTargets) {
      const before = await readWalletBalance(connection, target, userId);
      const updateResult = await updateWalletBalance(connection, target, userId, targetBalance);
      const after = await readWalletBalance(connection, target, userId);

      results.push({
        name: target.name,
        target: `${target.database}.${target.table}`,
        affectedRows: updateResult.affectedRows,
        changedRows: updateResult.changedRows,
        beforeBalance: before?.balance ?? null,
        afterBalance: after?.balance ?? null
      });
    }

    await connection.commit();

    return {
      userId,
      targetBalance,
      results
    };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

export async function clearWalletBalances(userId) {
  return setWalletBalances(userId, 0);
}

export async function setSayhiCount(userId, count) {
  const connection = await getPool().getConnection();

  try {
    await connection.beginTransaction();

    const before = await readSayhiCount(connection, userId);
    const writeResult = before
      ? await updateSayhiCount(connection, userId, count)
      : await insertSayhiCount(connection, userId, count);
    const after = await readSayhiCount(connection, userId);

    await connection.commit();

    return {
      userId,
      targetCount: count,
      result: {
        name: sayhiCountTarget.name,
        target: "sayhi次数",
        action: before ? "更新sayhi次数" : "新增sayhi次数",
        affectedRows: writeResult.affectedRows,
        changedRows: writeResult.changedRows ?? null,
        insertedId: writeResult.insertId ?? null,
        beforeCount: before?.count ?? null,
        afterCount: after?.count ?? null
      }
    };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

export async function deleteSayhiMysqlData(userId) {
  const connection = await getPool().getConnection();

  try {
    await connection.beginTransaction();

    const countResult = await deleteByUserId(connection, sayhiCountTarget, userId);
    const recordResult = await deleteByUserId(connection, streamerSayhiRecordTarget, userId);
    const payOpenResult = await deleteByUserId(connection, userPayOpenTarget, userId);

    await connection.commit();

    return {
      userId,
      totalDeleted: countResult.affectedRows + recordResult.affectedRows + payOpenResult.affectedRows,
      results: [
        {
          type: "MySQL",
          source: `${sayhiCountTarget.database}.${sayhiCountTarget.table}`,
          name: "用户sayhi次数",
          deletedCount: countResult.affectedRows
        },
        {
          type: "MySQL",
          source: `${streamerSayhiRecordTarget.database}.${streamerSayhiRecordTarget.table}`,
          name: "主播sayhi记录",
          deletedCount: recordResult.affectedRows
        },
        {
          type: "MySQL",
          source: `${userPayOpenTarget.database}.${userPayOpenTarget.table}`,
          name: "用户付费开启记录",
          deletedCount: payOpenResult.affectedRows
        }
      ]
    };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

export async function getVidateUserUuid(userId) {
  const connection = await getPool().getConnection();

  try {
    const uuid = await readVidateUserUuid(connection, userId);

    if (!uuid) {
      throw Object.assign(new Error("未找到用户 uuid"), {
        statusCode: 404
      });
    }

    return uuid;
  } finally {
    connection.release();
  }
}

export async function resolveVidateUserId(userIdentifier) {
  const value = String(userIdentifier ?? "").trim();

  if (value.length <= 10) {
    return value;
  }

  const connection = await getPool().getConnection();

  try {
    const userId = await readVidateUserIdByUuid(connection, value);

    if (!userId) {
      throw Object.assign(new Error("未找到用户 id"), {
        statusCode: 404
      });
    }

    return userId;
  } finally {
    connection.release();
  }
}

export async function resolveVidateUserIdWithSqlDebug(userIdentifier) {
  const connection = await getPool().getConnection();

  try {
    return await resolveVidateUserIdWithDebug(connection, userIdentifier);
  } finally {
    connection.release();
  }
}

export async function setAuditStatus(appName, auditedAt) {
  const connection = await getPool().getConnection();

  try {
    await connection.beginTransaction();

    const before = await readAuditStatus(connection, appName);
    const updateResult = await updateAuditStatus(connection, appName, auditedAt);
    const after = await readAuditStatus(connection, appName);

    await connection.commit();

    return {
      appName,
      targetAuditedAt: auditedAt,
      modeName: auditedAt === 0 ? "审核模式" : "非审核模式",
      result: {
        name: auditStatusTarget.name,
        target: `${auditStatusTarget.database}.${auditStatusTarget.table}`,
        affectedRows: updateResult.affectedRows,
        changedRows: updateResult.changedRows,
        beforeAuditedAt: before?.auditedAt ?? null,
        afterAuditedAt: after?.auditedAt ?? null
      }
    };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

export async function activateMemberSubscription(userId, duration) {
  const connection = await getPool().getConnection();

  try {
    await connection.beginTransaction();

    const before = await readMember(connection, userId);
    const memberResult = before
      ? await updateMember(connection, userId, duration)
      : await insertMember(connection, userId, duration);
    const recordResult = await insertMemberRecord(connection, userId, duration);
    const after = await readMember(connection, userId);

    await connection.commit();

    return {
      userId,
      duration,
      result: {
        name: memberTarget.name,
        target: "会员订阅",
        action: before ? "更新会员主记录" : "新增会员主记录",
        affectedRows: memberResult.affectedRows,
        changedRows: memberResult.changedRows ?? null,
        insertedRows: recordResult.affectedRows,
        recordId: recordResult.insertId,
        beforeDuration: before?.duration ?? null,
        afterDuration: after?.duration ?? null,
        beforeStartAt: before?.startAt ?? null,
        afterStartAt: after?.startAt ?? null
      }
    };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

export async function prepareVideoInviteCard(userId, streamerId) {
  const connection = await getPool().getConnection();

  try {
    await connection.beginTransaction();

    const before = await readUserConnection(connection, userId, streamerId);
    const connectionResult = before
      ? await updateUserConnectionInviteCard(connection, userId, streamerId)
      : await insertUserConnection(connection, userId, streamerId);
    const toUuid = await readJoymeetUserUuid(connection, userId);

    if (!toUuid) {
      throw Object.assign(new Error("未找到用户 uuid，无法下发视频邀请卡"), {
        statusCode: 404
      });
    }

    await connection.commit();

    return {
      userId,
      streamerId,
      toUuid,
      result: {
        action: before ? "更新会话" : "新增会话",
        affectedRows: connectionResult.affectedRows,
        changedRows: connectionResult.changedRows ?? null,
        insertedId: connectionResult.insertId ?? null
      }
    };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

export async function ensureUserConnection(userId, streamerId) {
  const connection = await getPool().getConnection();

  try {
    await connection.beginTransaction();

    const before = await readUserConnection(connection, userId, streamerId);
    const connectionResult = before
      ? await updateUserConnectionForMessage(connection, userId, streamerId)
      : await insertUserConnectionForMessage(connection, userId, streamerId);

    await connection.commit();

    return {
      userId,
      streamerId,
      result: {
        action: before ? "更新会话" : "新增会话",
        affectedRows: connectionResult.affectedRows,
        changedRows: connectionResult.changedRows ?? null,
        insertedId: connectionResult.insertId ?? null
      }
    };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

export async function refreshFreeOneMinuteCall(userId) {
  const connection = await getPool().getConnection();

  try {
    await connection.beginTransaction();

    const before = await readFreeCallRefreshAt(connection, userId);

    if (!before) {
      throw Object.assign(new Error("未找到 user_id 对应的免费一分钟记录"), {
        statusCode: 404
      });
    }

    const updateResult = await updateFreeCallRefreshAt(connection, userId);
    const after = await readFreeCallRefreshAt(connection, userId);

    await connection.commit();

    return {
      userId,
      result: {
        name: datingUserTarget.name,
        target: "免费一分钟通话",
        affectedRows: updateResult.affectedRows,
        changedRows: updateResult.changedRows,
        beforeRefreshAt: before?.refreshAt ?? null,
        afterRefreshAt: after?.refreshAt ?? null
      }
    };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

export async function approveStreamerPpv(userId, targetStatus, count) {
  const connection = await getPool().getConnection();

  try {
    await connection.beginTransaction();

    const selection = await selectStreamerPpvIdsForTarget(connection, userId, targetStatus, count);
    const update = await updateStreamerPpvStatusByIds(connection, selection.ids, targetStatus);
    const updateResult = update.result;
    const successCount = Number(updateResult.changedRows ?? 0);
    const failureCount = Math.max(count - successCount, 0);
    const resultStatus = failureCount === 0 ? "成功" : "失败";
    const targetStatusName = getStreamerPpvStatusName(targetStatus);
    const failureReason =
      failureCount === 0
        ? ""
        : selection.ids.length === 0
          ? `未找到可设置为${targetStatusName}的 pp 记录`
          : `选中 ${selection.ids.length} 张，实际变更 ${successCount} 张，未达到请求数量 ${count}`;

    await connection.commit();

    return {
      userId,
      targetStatus,
      targetStatusName,
      count,
      result: {
        name: streamerPpvTarget.name,
        target: "主播pp审核",
        status: resultStatus,
        successCount,
        failureCount,
        failureReason,
        affectedRows: updateResult.affectedRows,
        changedRows: updateResult.changedRows,
        selectedIds: selection.ids,
        sqlDebug: {
          select: {
            sql: selection.sql,
            params: selection.params
          },
          update: {
            sql: update.sql,
            params: update.params
          },
          updateInfo: updateResult.info ?? ""
        }
      }
    };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

export async function setStreamerFacelivenessCount(userId, count) {
  const connection = await getPool().getConnection();
  const sqlDebug = [];

  try {
    await connection.beginTransaction();

    const beforeQuery = buildReadStreamerFacelivenessCountQuery(userId);
    const before = await readStreamerFacelivenessCount(connection, userId);
    sqlDebug.push(createSqlDebug("读取更新前次数", beforeQuery));

    if (!before) {
      throw Object.assign(new Error("未找到主播详情记录"), {
        statusCode: 404,
        userId,
        sqlDebug
      });
    }

    const update = await updateStreamerFacelivenessCount(connection, userId, count);
    sqlDebug.push(...update.sqlDebug);

    const afterQuery = buildReadStreamerFacelivenessCountQuery(userId);
    const after = await readStreamerFacelivenessCount(connection, userId);
    sqlDebug.push(createSqlDebug("读取更新后次数", afterQuery));

    await connection.commit();

    return {
      userId,
      targetCount: count,
      result: {
        name: streamerDetailTarget.name,
        target: "主播人脸审核次数",
        status: update.result.affectedRows > 0 ? "成功" : "失败",
        affectedRows: update.result.affectedRows,
        changedRows: update.result.changedRows ?? 0,
        beforeCount: before.facelivenessCount,
        afterCount: after?.facelivenessCount ?? null
      },
      sqlDebug
    };
  } catch (error) {
    await connection.rollback();
    if (!error.sqlDebug && sqlDebug.length > 0) {
      error.sqlDebug = sqlDebug;
    }
    throw error;
  } finally {
    connection.release();
  }
}

export async function setStreamerAuditStatus(userId, auditStatus) {
  const connection = await getPool().getConnection();
  const sqlDebug = [];

  try {
    await connection.beginTransaction();

    const beforeQuery = buildReadStreamerAuditStatusQuery(userId);
    const before = await readStreamerAuditStatus(connection, userId);
    sqlDebug.push(createSqlDebug("读取更新前状态", beforeQuery));

    if (!before) {
      throw Object.assign(new Error("未找到主播详情记录"), {
        statusCode: 404,
        userId,
        sqlDebug
      });
    }

    const update = await updateStreamerAuditStatus(connection, userId, auditStatus);
    sqlDebug.push(...update.sqlDebug);

    const afterQuery = buildReadStreamerAuditStatusQuery(userId);
    const after = await readStreamerAuditStatus(connection, userId);
    sqlDebug.push(createSqlDebug("读取更新后状态", afterQuery));

    await connection.commit();

    return {
      userId,
      targetAuditStatus: auditStatus,
      result: {
        name: streamerDetailTarget.name,
        target: "主播状态变更",
        status: update.result.affectedRows > 0 ? "成功" : "失败",
        affectedRows: update.result.affectedRows,
        changedRows: update.result.changedRows ?? 0,
        beforeAuditStatus: before.auditStatus,
        afterAuditStatus: after?.auditStatus ?? null
      },
      sqlDebug
    };
  } catch (error) {
    await connection.rollback();
    if (!error.sqlDebug && sqlDebug.length > 0) {
      error.sqlDebug = sqlDebug;
    }
    throw error;
  } finally {
    connection.release();
  }
}

export async function listJoymeetUsersForConversation(limit, toUserId) {
  const connection = await getPool().getConnection();

  try {
    return await readJoymeetUsersByAppNames(connection, limit, toUserId);
  } finally {
    connection.release();
  }
}

export async function setAnchorPassword(userId) {
  const connection = await getPool().getConnection();

  try {
    await connection.beginTransaction();

    const insertResult = await insertAnchorPassword(connection, userId);
    const number = await readVidateUserNumber(connection, userId);

    if (!number) {
      throw Object.assign(new Error("未找到主播 number"), {
        statusCode: 404
      });
    }

    await connection.commit();

    return {
      userId,
      number,
      password: anchorPasswordConfig.password,
      result: {
        name: userAuthTarget.name,
        target: "主播账户密码",
        status: insertResult.affectedRows === 1 ? "成功" : "失败",
        affectedRows: insertResult.affectedRows,
        insertedId: insertResult.insertId
      }
    };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

export async function deleteStreamerUser(userId) {
  const connection = await getPool().getConnection();

  try {
    await connection.beginTransaction();

    const uuid = await readVidateUserUuid(connection, userId);

    if (!uuid) {
      throw Object.assign(new Error("未找到主播用户"), {
        statusCode: 404
      });
    }

    const results = [
      await updateDeletedAtByUserId(connection, userAuthTarget, userAuthTarget.userColumn, userId),
      await updateDeletedAtByUserId(connection, vidateUserTarget, vidateUserTarget.idColumn, userId),
      await updateDeletedAtByUserId(connection, userDetailTarget, userDetailTarget.userColumn, userId)
    ];
    const affectedRows = results.reduce((total, item) => total + Number(item.affectedRows ?? 0), 0);

    await connection.commit();

    return {
      userId,
      uuid,
      result: {
        target: "删除主播",
        status: affectedRows > 0 ? "成功" : "失败",
        affectedRows,
        results
      }
    };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

export async function deleteStreamerInterviewVideo(userId) {
  const connection = await getPool().getConnection();
  const interviewVideoType = 600;

  try {
    await connection.beginTransaction();

    const result = await updateUserResourceDeletedAtByType(connection, userId, interviewVideoType);

    await connection.commit();

    return {
      userId,
      result: {
        target: `${userResourceTarget.database}.${userResourceTarget.table}`,
        type: interviewVideoType,
        status: result.affectedRows > 0 ? "成功" : "失败",
        affectedRows: result.affectedRows,
        changedRows: result.changedRows
      }
    };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

export async function queryTestDataSql(sql) {
  const connection = await getPool().getConnection();

  try {
    const [rows, fields] = await connection.query(sql);
    const resultRows = Array.isArray(rows) ? rows : [];
    const columns = Array.isArray(fields) && fields.length > 0
      ? fields.map((field) => field.name)
      : Object.keys(resultRows[0] ?? {});
    const limitedRows = resultRows.slice(0, testDataQueryMaxRows);

    return {
      sql,
      columns,
      rows: limitedRows,
      totalRows: resultRows.length,
      displayedRows: limitedRows.length,
      maxRows: testDataQueryMaxRows,
      truncated: resultRows.length > limitedRows.length
    };
  } finally {
    connection.release();
  }
}

export function getPublicRuntimeConfig() {
  const missingKeys = getMissingDbConfigKeys();

  return {
    dbHost: config.db.host,
    dbPort: config.db.port,
    dbUser: config.db.user,
    configured: missingKeys.length === 0,
    missingKeys,
    sayhiQuery: {
      mongoConfigured: getMissingMongoConfigKeys().length === 0,
      missingMongoKeys: getMissingMongoConfigKeys()
    },
    memberEvent: {
      configured: getMissingMemberEventConfigKeys().length === 0,
      missingKeys: getMissingMemberEventConfigKeys()
    },
    inviteCard: {
      configured: getMissingInviteCardConfigKeys().length === 0,
      missingKeys: getMissingInviteCardConfigKeys()
    },
    fakeVideoInviteCard: {
      configured: getMissingFakeVideoInviteCardConfigKeys().length === 0,
      missingKeys: getMissingFakeVideoInviteCardConfigKeys()
    },
    neteaseMessage: {
      configured: getMissingNeteaseMessageConfigKeys().length === 0,
      missingKeys: getMissingNeteaseMessageConfigKeys()
    },
    batch: {
      memberSubscriptionConcurrency: config.batch.memberSubscriptionConcurrency,
      conversationConcurrency: config.batch.conversationConcurrency,
      conversationMemberDuration: config.batch.conversationMemberDuration,
      conversationMemberSyncDelayMs: config.batch.conversationMemberSyncDelayMs
    }
  };
}
