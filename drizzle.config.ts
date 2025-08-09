import type { Config } from 'drizzle-kit'

export default {
  schema: './src/main/db/schema.ts',
  out: './drizzle',
  dialect: 'sqlite', // <-- use 'sqlite' here
  dbCredentials: {
    url: './src/main/db/sqlite.db' // path to your local db
  },
  verbose: true,
  strict: true
} satisfies Config
