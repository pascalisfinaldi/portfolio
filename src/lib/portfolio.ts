import { MongoServerError } from "mongodb";
import defaultPortfolioContentJson from "@/data/portfolio-default.json";
import { getDatabase } from "@/lib/mongodb";
import type { PortfolioContent } from "@/types/portfolio";

const COLLECTION_NAME = "portfolio_content";
const defaultPortfolioContent = defaultPortfolioContentJson as PortfolioContent;

type PortfolioDocument = PortfolioContent & {
  _id?: unknown;
};

async function ensurePortfolioCollection() {
  const db = await getDatabase();

  try {
    await db.createCollection(COLLECTION_NAME);
  } catch (error) {
    if (
      !(error instanceof MongoServerError) ||
      error.codeName !== "NamespaceExists"
    ) {
      throw error;
    }
  }

  const collection = db.collection<PortfolioDocument>(COLLECTION_NAME);

  await collection.createIndex({ slug: 1 }, { unique: true });
  await collection.updateOne(
    { slug: defaultPortfolioContent.slug },
    {
      $setOnInsert: {
        ...defaultPortfolioContent,
        updatedAt: new Date().toISOString(),
      },
    },
    { upsert: true },
  );

  return collection;
}

export async function getPortfolioContent() {
  const collection = await ensurePortfolioCollection();
  const document = await collection.findOne({ slug: defaultPortfolioContent.slug });

  if (!document) {
    return defaultPortfolioContent;
  }

  const { _id, ...portfolioContent } = document;

  return portfolioContent as PortfolioContent;
}