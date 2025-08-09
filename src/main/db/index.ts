import { app } from 'electron'
import path from 'path'
import { drizzle } from 'drizzle-orm/better-sqlite3'
import { migrate } from 'drizzle-orm/better-sqlite3/migrator'
import Database, { Database as SQLiteDatabase } from 'better-sqlite3'
import * as schema from './schema'

const dbPath =
  process.env.NODE_ENV === 'development'
    ? path.join(process.cwd(), 'src/main/db/sqlite.db')
    : path.join(app.getPath('userData'), 'sqlite.db')

const sqlite = new Database(dbPath)

// In development, we use `drizzle-kit push` to update the schema.
// In production, we run migrations on startup.
if (process.env.NODE_ENV !== 'development') {
  migrate(drizzle(sqlite), {
    migrationsFolder: path.join(process.resourcesPath, 'drizzle')
  })
}

export const db = drizzle(sqlite, { schema })
export const rawDb: SQLiteDatabase = sqlite
