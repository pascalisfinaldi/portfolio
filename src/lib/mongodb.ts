import { MongoClient } from "mongodb";

declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

function getMongoClientPromise() {
  const uri = process.env.MONGODB_URI;

  console.log('p-log uri', uri)

  if (!uri) {
    throw new Error("Missing MONGODB_URI environment variable.");
  }
  console.log('p-log global._mongoClientPromise', global._mongoClientPromise)
  if (!global._mongoClientPromise) {
    global._mongoClientPromise = new MongoClient(uri).connect();
  }

  return global._mongoClientPromise;
}

export async function getDatabase() {
  const mongoClient = await getMongoClientPromise();
  console.log('p-log mongoClient', mongoClient)
  return mongoClient.db(process.env.MONGODB_DB_NAME || "portfolio");
}