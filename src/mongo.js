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

export async function deleteSayhiData(uuid) {
  const mongoClient = getClient();

  await mongoClient.connect();

  const database = mongoClient.db(config.mongo.database);
  const filter = {
    from_uuid: uuid
  };
  const recordResult = await database.collection(config.mongo.sayhiCollection).deleteMany(filter);

  return {
    uuid,
    totalDeleted: recordResult.deletedCount,
    results: [
      {
        name: "sayhi记录",
        deletedCount: recordResult.deletedCount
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
