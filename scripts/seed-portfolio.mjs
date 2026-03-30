import { readFile } from "node:fs/promises";
import { MongoClient, MongoServerError } from "mongodb";

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB_NAME || "portfolio";
const collectionName = "portfolio_content";

if (!uri) {
  console.error("Missing MONGODB_URI environment variable.");
  process.exit(1);
}

const seedFilePath = new URL("../src/data/portfolio-default.json", import.meta.url);
const seedFile = await readFile(seedFilePath, "utf8");
const portfolioContent = JSON.parse(seedFile);

const client = new MongoClient(uri);

try {
  await client.connect();

  const db = client.db(dbName);

  try {
    await db.createCollection(collectionName);
  } catch (error) {
    if (
      !(error instanceof MongoServerError) ||
      error.codeName !== "NamespaceExists"
    ) {
      throw error;
    }
  }

  const collection = db.collection(collectionName);

  await collection.createIndex({ slug: 1 }, { unique: true });
  await collection.updateOne(
    { slug: portfolioContent.slug },
    {
      $set: {
        ...portfolioContent,
        updatedAt: new Date().toISOString(),
      },
    },
    { upsert: true },
  );

  console.log(`Seeded ${collectionName} in ${dbName}.`);
} finally {
  await client.close();
}