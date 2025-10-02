import type { Document } from 'mongodb';
import { Db, MongoClient } from 'mongodb';

const defaultUri = process.env.NODE_ENV === 'development' ? 'mongodb://localhost:27017/Web-clone-nike' : undefined;
const uri = process.env.MONGODB_URI ?? defaultUri;

if (!uri) {
  throw new Error('Missing MONGODB_URI environment variable');
}

const options = {};

let client: MongoClient;
let clientPromise: Promise<MongoClient>;

declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

if (process.env.NODE_ENV === 'development') {
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri, options);
    global._mongoClientPromise = client.connect();
  }
  clientPromise = global._mongoClientPromise;
} else {
  client = new MongoClient(uri, options);
  clientPromise = client.connect();
}

export async function getDb(): Promise<Db> {
  const dbName = process.env.MONGODB_DB ?? 'Web-clone-nike';
  const client = await clientPromise;
  return client.db(dbName);
}

export async function getCollection<TSchema extends Document = Document>(name: string) {
  const db = await getDb();
  return db.collection<TSchema>(name);
}
