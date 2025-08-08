import { Client } from 'pg'
const DATABASE_URL = process.env.DATABASE_URL || 'postgres://postgres:password@localhost:5432/correia'

async function query(text, params){
  const client = new Client({ connectionString: DATABASE_URL })
  await client.connect()
  try {
    const r = await client.query(text, params)
    return r
  } finally {
    await client.end()
  }
}

export default async function handler(req,res){
  // Very basic: no auth. Replace with Auth0/Clerk in production.
  const r = await query('SELECT a.id, ap.name, ap.email, a.amount, a.status, a.decision_json, a.created_at FROM applications a JOIN applicants ap ON ap.id=a.applicant_id ORDER BY a.created_at DESC LIMIT 200',[])
  res.status(200).json(r.rows)
}
