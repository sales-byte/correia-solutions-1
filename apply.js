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

function simulateDecision({amount, zip, phone}) {
  let amt = parseInt((amount||'0').replace(/[^0-9]/g,''))||0
  let score = 550 + Math.min(300, Math.floor(amt/20))
  if((zip||'').length===5 && parseInt(zip[zip.length-1])%2===0) score += 15
  if((phone||'').length>=10) score += 10
  if(score>=700) return {tier:'A',rate:'6.5-9.5%',max: Math.round(Math.max(5000, amt*1.2)), score}
  if(score>=640) return {tier:'B',rate:'10-14%',max: Math.round(Math.max(3000, amt*0.9)), score}
  return {tier:'C',rate:'15-28%',max: Math.round(Math.max(1000, amt*0.5)), score}
}

export default async function handler(req,res){
  if(req.method === 'GET'){
    const id = req.query.id
    if(!id) return res.status(400).json({error:'missing id'})
    try {
      const r = await query('SELECT a.id as app_id, ap.name, ap.email, a.amount, a.decision_json FROM applications a JOIN applicants ap ON ap.id=a.applicant_id WHERE a.id=$1',[id])
      if(r.rows.length===0) return res.status(404).json({error:'not found'})
      return res.status(200).json(r.rows[0])
    } catch(e){
      console.error(e)
      return res.status(500).json({error:'db error'})
    }
  }

  if(req.method === 'POST'){
    const body = req.body
    if(!body || !body.name || !body.email || !body.amount) return res.status(400).json({error:'missing fields'})
    const client = new Client({ connectionString: DATABASE_URL })
    await client.connect()
    try {
      await client.query('BEGIN')
      const r1 = await client.query('INSERT INTO applicants(name,email,phone,zip) VALUES($1,$2,$3,$4) RETURNING id',[body.name,body.email,body.phone||null,body.zip||null])
      const applicantId = r1.rows[0].id
      const decision = simulateDecision(body)
      const r2 = await client.query('INSERT INTO applications(applicant_id,amount,business_type,revenue,decision_json,consent_soft_pull) VALUES($1,$2,$3,$4,$5,$6) RETURNING id',[applicantId, parseInt(body.amount)||0, body.businessType||null, body.revenue||null, decision, body.consent_soft_pull?true:false])
      const appId = r2.rows[0].id
      await client.query('INSERT INTO audit_logs(application_id,action,payload) VALUES($1,$2,$3)',[appId,'soft_decision', decision])
      await client.query('COMMIT')
      return res.status(200).json({applicationId: appId, decision})
    } catch(e){
      await client.query('ROLLBACK')
      console.error(e)
      return res.status(500).json({error:'server error'})
    } finally {
      await client.end()
    }
  }

  res.setHeader('Allow', 'GET,POST')
  res.status(405).end('Method not allowed')
}
