const mongoose = require("mongoose");
const { MongoMemoryReplSet } = require("mongodb-memory-server");

let replicaSet;

exports.mochaHooks = {
  async beforeAll() {
    replicaSet = await MongoMemoryReplSet.create({
      replSet: { count: 1, storageEngine: "wiredTiger" }
    });

    await mongoose.connect(replicaSet.getUri(), {
      dbName: "smart_parking_test"
    });

    // Build indexes, including unique and partial unique indexes, before tests.
    await Promise.all(
      Object.values(mongoose.models).map((model) => model.init())
    );
  },

  async beforeEach() {
    const collections = Object.values(mongoose.connection.collections);
    await Promise.all(collections.map((collection) => collection.deleteMany({})));
  },

  async afterAll() {
    await mongoose.disconnect();
    if (replicaSet) await replicaSet.stop();
  }
};
