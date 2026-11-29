import { Db, MongoClient } from 'mongodb';

export class MongoConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'MongoConfigError';
  }
}

declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined;
  var _mongoUriKey: string | undefined;
}

export function isMongoConfigured(): boolean {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) return false;
  if (uri.includes('YOUR_CLUSTER_HOST') || uri.includes('<cluster_host>') || uri.includes('<db_user>')) {
    return false;
  }
  return true;
}

export async function getMongoClient(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI?.trim();
  if (!isMongoConfigured() || !uri) {
    throw new MongoConfigError(
      'MONGODB_URI is not configured yet. Set your MongoDB cluster connection string in environment variables.'
    );
  }

  if (!globalThis._mongoClientPromise || globalThis._mongoUriKey !== uri) {
    const client = new MongoClient(uri, {
      serverSelectionTimeoutMS: 8000,
      connectTimeoutMS: 8000,
      maxPoolSize: 10,
      minPoolSize: 0,
      maxIdleTimeMS: 30000,
    });
    globalThis._mongoUriKey = uri;
    globalThis._mongoClientPromise = client.connect().catch((err) => {
      globalThis._mongoClientPromise = undefined;
      throw err;
    });
  }

  return globalThis._mongoClientPromise;
}

export async function getDb(): Promise<Db> {
  const client = await getMongoClient();
  const dbName = process.env.MONGODB_DB?.trim() || 'columbus_travel';
  return client.db(dbName);
}
