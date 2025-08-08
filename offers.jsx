import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'

export default function Offers(){
  const r = useRouter()
  const [data,setData] = useState(null)
  useEffect(()=>{ if(r.query.appId){ fetch('/api/apply?id='+r.query.appId).then(r=>r.json()).then(setData) } },[r.query])
  return (
    <div className="container">
      <h2>Offers</h2>
      <div className="card">{data ? <pre>{JSON.stringify(data,null,2)}</pre> : 'No data (demo)'}</div>
    </div>
  )
}
