import { betterAuth } from 'better-auth';
import { mongodbAdapter } from 'better-auth/adapters/mongodb';
import { getDb, getMongoClient } from './mongodb';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let authInstance: any = null;

export function getAuth() {
  if (authInstance) return authInstance;

  const client = getMongoClient();
  const db = getDb();

  authInstance = betterAuth({
    database: mongodbAdapter(db, { client }),
    secret: process.env.BETTER_AUTH_SECRET,
    baseURL: process.env.NEXT_PUBLIC_AUTH_URL || 'http://localhost:3000',
    emailAndPassword: {
      enabled: true,
      minPasswordLength: 6,
      requireEmailVerification: false,
    },
    socialProviders:
      process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
        ? {
          google: {
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
          },
        }
        : undefined,
    databaseHooks: {
      user: {
        create: {
          after: async (user) => {
            const email = user.email.toLowerCase();
            const existing = await db.collection('users').findOne({ email });
            if (!existing) {
              const now = new Date();
              await db.collection('users').insertOne({
                authUserId: user.id,
                name: user.name || 'PixelMart User',
                email,
                image: user.image || undefined,
                role: 'buyer',
                status: 'active',
                createdAt: now,
                updatedAt: now,
              });
            }
          },
        },
      },
    },
  });

  return authInstance;
}
