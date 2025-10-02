import { ObjectId, type WithId } from 'mongodb';
import { getCollection } from './mongodb';
import type { PublicUser, User, UserRole } from '@/lib/types';

const COLLECTION_NAME = 'users';

type UserDocument = {
  _id?: ObjectId;
  fullName: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
};

function mapUser(doc: WithId<UserDocument>): User {
  return {
    id: doc._id.toHexString(),
    fullName: doc.fullName,
    email: doc.email,
    passwordHash: doc.passwordHash,
    role: doc.role,
    createdAt: doc.createdAt.toISOString(),
    updatedAt: doc.updatedAt.toISOString(),
  };
}

export function toPublicUser(user: User): PublicUser {
  const { passwordHash, ...rest } = user;
  return rest;
}

export async function findUserByEmail(email: string): Promise<User | null> {
  const collection = await getCollection<UserDocument>(COLLECTION_NAME);
  const normalizedEmail = email.trim().toLowerCase();
  const doc = await collection.findOne({ email: normalizedEmail });
  if (!doc) {
    return null;
  }
  return mapUser(doc as WithId<UserDocument>);
}

export async function createUser({
  fullName,
  email,
  passwordHash,
  role = 'customer',
}: {
  fullName: string;
  email: string;
  passwordHash: string;
  role?: UserRole;
}): Promise<User> {
  const collection = await getCollection<UserDocument>(COLLECTION_NAME);
  await collection.createIndex({ email: 1 }, { unique: true });

  const now = new Date();
  const normalizedEmail = email.trim().toLowerCase();
  const doc: UserDocument = {
    fullName,
    email: normalizedEmail,
    passwordHash,
    role,
    createdAt: now,
    updatedAt: now,
  };

  const result = await collection.insertOne(doc);
  return mapUser({ _id: result.insertedId, ...doc } as WithId<UserDocument>);
}

export async function updateUserPassword(userId: string, passwordHash: string): Promise<void> {
  const collection = await getCollection<UserDocument>(COLLECTION_NAME);
  await collection.updateOne(
    { _id: new ObjectId(userId) },
    { $set: { passwordHash, updatedAt: new Date() } },
  );
}
