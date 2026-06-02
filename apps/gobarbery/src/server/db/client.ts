import { neon } from '@neondatabase/serverless';
import { drizzle as drizzleNeon, type NeonHttpDatabase } from 'drizzle-orm/neon-http';
import { drizzle as drizzlePostgres, type PostgresJsDatabase } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

type DbInstance = NeonHttpDatabase<typeof schema> | PostgresJsDatabase<typeof schema>;

let _db: DbInstance | null = null;

function isLocalDatabase(url: string) {
  return /localhost|127\.0\.0\.1/.test(url);
}

export function createDb(): DbInstance {
  if (_db) return _db;

  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error('DATABASE_URL no está definida');
  }

  if (isLocalDatabase(url)) {
    const client = postgres(url);
    _db = drizzlePostgres(client, { schema });
  } else {
    const sql = neon(url);
    _db = drizzleNeon(sql, { schema });
  }

  return _db;
}
