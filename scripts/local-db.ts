/**
 * Runs a local MongoDB for development, with data kept in .data/mongo.
 * For real environments use MongoDB Atlas and set MONGODB_URI.
 */
import { mkdirSync } from "node:fs";
import { MongoMemoryServer } from "mongodb-memory-server";

async function main() {
  mkdirSync(".data/mongo", { recursive: true });
  const server = await MongoMemoryServer.create({ instance: { port: 27018, dbName: "pgink", dbPath: ".data/mongo", storageEngine: "wiredTiger" } });
  console.log(`Local MongoDB is running. Use this in .env.local:\nMONGODB_URI=mongodb://127.0.0.1:27018/pgink`);
  const stop = async () => {
    await server.stop({ doCleanup: false });
    process.exit(0);
  };
  process.on("SIGINT", stop);
  process.on("SIGTERM", stop);
}
main().catch((error) => {
  console.error(error);
  process.exit(1);
});
