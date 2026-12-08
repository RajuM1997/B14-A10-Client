import { MongoClient, Db } from 'mongodb';

const globalForMongo = globalThis as unknown as {
  _mongoClient?: MongoClient;
};

export function getMongoClient(): MongoClient {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI environment variable is required.');
  }
  if (!globalForMongo._mongoClient) {
    globalForMongo._mongoClient = new MongoClient(uri);
  }
  return globalForMongo._mongoClient;
}

export function getDb(): Db {
  return getMongoClient().db('pixelmart');
}
