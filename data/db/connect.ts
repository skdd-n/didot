import { drizzle } from 'drizzle-orm/node-postgres';
import 'server-only';

export const db = drizzle({
    connection: { connectionString: process.env.DATABASE_URL },
});
