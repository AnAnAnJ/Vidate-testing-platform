import { MongoClient } from "mongodb";
import { config, getMissingMongoConfigKeys } from "./config.js";

let client;

function getClient() {
  const missingKeys = getMissingMongoConfigKeys();

  if (missingKeys.length > 0) {
    throw Object.assign(new Error(`Missing Mongo config: ${missingKeys.join(", ")}`), {
      statusCode: 500
    });
  }

  if (!client) {
    const clientOptions = {
      maxPoolSize: 4
    };

    if (config.mongo.tls) {
      clientOptions.tls = true;
      clientOptions.tlsAllowInvalidCertificates = config.mongo.tlsAllowInvalidCertificates;
    }

    client = new MongoClient(config.mongo.uri, clientOptions);
  }

  return client;
}

export function getSayhiQueryInfo(uuid = "<uuid>") {
  return {
    configured: getMissingMongoConfigKeys().length === 0,
    missingKeys: getMissingMongoConfigKeys(),
    filter: {
      from_uuid: uuid
    },
    limit: config.mongo.sayhiLimit,
    skip: config.mongo.sayhiSkip
  };
}

export async function querySayhiRecords(uuid) {
  const mongoClient = getClient();

  await mongoClient.connect();

  const database = mongoClient.db(config.mongo.database);
  const collection = database.collection(config.mongo.sayhiCollection);
  const filter = {
    from_uuid: uuid
  };
  const records = await collection
    .find(filter)
    .limit(config.mongo.sayhiLimit)
    .skip(config.mongo.sayhiSkip)
    .toArray();

  return {
    ...getSayhiQueryInfo(uuid),
    records,
    count: records.length
  };
}

export async function deleteSayhiData(userId, uuid) {
  const mongoClient = getClient();

  await mongoClient.connect();

  const database = mongoClient.db(config.mongo.database);
  const recordFilter = {
    from_uuid: uuid
  };
  const strategyFilter = {
    user_id: {
      $in: [Number(userId), String(userId)]
    }
  };
  const [recordResult, strategyResult] = await Promise.all([
    database.collection(config.mongo.sayhiCollection).deleteMany(recordFilter),
    database.collection(config.mongo.sayhiStrategyCollection).deleteMany(strategyFilter)
  ]);

  return {
    userId,
    uuid,
    totalDeleted: recordResult.deletedCount + strategyResult.deletedCount,
    results: [
      {
        type: "Mongo",
        source: config.mongo.sayhiCollection,
        name: "sayhi记录",
        deletedCount: recordResult.deletedCount
      },
      {
        type: "Mongo",
        source: config.mongo.sayhiStrategyCollection,
        name: "消息策略",
        deletedCount: strategyResult.deletedCount
      }
    ]
  };
}

export async function deleteFakeVideoBehaviorData(userId) {
  const mongoClient = getClient();

  await mongoClient.connect();

  const database = mongoClient.db(config.mongo.database);
  const filter = {
    user_id: {
      $in: [Number(userId), String(userId)]
    }
  };
  const result = await database.collection(config.mongo.fakeVideoBehaviorCollection).deleteMany(filter);

  return {
    userId,
    collection: config.mongo.fakeVideoBehaviorCollection,
    totalDeleted: result.deletedCount
  };
}
