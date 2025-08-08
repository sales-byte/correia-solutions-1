import { useState } from 'react'

export default function PreApprovalForm(){
  const [form, setForm] = useState({ name:'', email:'', phone:'', amount:'15000', zip:'' })
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)

  function change(e){ setForm(prev=>({...prev,[e.target.name]:e.target.value})) }

  async function submit(e){
    e.preventDefault()
    setLoading(true)
    const res = await fetch('/api/apply', {
      method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({...form, consent_soft_pull:true})
    })
    const json = await res.json()
    setLoading(false)
    if(res.ok) setResult(json)
    else alert(json.error || 'Error')
  }

  return (
    <div>
      {result ? (
        <div>
          <h4>Likely outcome</h4>
          <pre>{JSON.stringify(result,null,2)}</pre>
        </div>
      ) : (
        <form onSubmit={submit} style={{display:'grid',gap:8}}>
          <input name="name" placeholder="Full name" value={form.name} onChange={change} required />
          <input name="email" placeholder="Email" value={form.email} onChange={change} required />
          <input name="phone" placeholder="Phone" value={form.phone} onChange={change} />
          <input name="amount" placeholder="Requested amount" value={form.amount} onChange={change} />
          <input name="zip" placeholder="ZIP" value={form.zip} onChange={change} />
          <div><label><input type="checkbox" checked readOnly /> I consent to a soft credit check</label></div>
          <button type="submit" disabled={loading}>{loading ? 'Checking...' : 'See options'}</button>
        </form>
      )}
    </div>
  )
}
