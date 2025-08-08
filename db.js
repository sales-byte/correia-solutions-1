import { Client } from 'pg'
const DATABASE_URL = process.env.DATABASE_URL || 'postgres://postgres:password@localhost:5432/correia'

export async function query(text, params){
  const client = new Client({ connectionString: DATABASE_URL })
  await client.connect()
  try {
    const r = await client.query(text, params)
    return r
  } finally {
    await client.end()
  }
}
