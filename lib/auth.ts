import { betterAuth } from 'better-auth';
import { drizzleAdapter } from '@better-auth/drizzle-adapter';
import { db } from '@/data/db/connect';
import * as schema from '@/data/db/schema';

export const auth = betterAuth({
    baseURL: process.env.BETTER_AUTH_URL,
    secret: process.env.BETTER_AUTH_SECRET,
    database: drizzleAdapter(db, {
        provider: 'pg',
        schema,
    }),
    emailAndPassword: {
        enabled: true,
        requireEmailVerification: false,
        autoSignIn: true,
    },
    trustedOrigins: [process.env.BETTER_AUTH_URL, 'http://100.98.113.171:3000'].filter(
        (origin): origin is string => Boolean(origin)
    ),
});
