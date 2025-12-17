import 'dotenv/config'
import { defineConfig } from 'prisma/config'

// Garantir que DATABASE_URL exista
const databaseUrl = process.env.DATABASE_URL
if (!databaseUrl) throw new Error('DATABASE_URL not defined in .env')

export default defineConfig({
  datasource: {
    url: databaseUrl,
  },
})
