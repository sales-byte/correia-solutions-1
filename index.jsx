import Link from 'next/link'
import PreApprovalForm from '../components/PreApprovalForm'

export default function Home(){
  return (
    <div className="container">
      <header style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <h1>Correia Solutions</h1>
        <nav>
          <Link href="/apply">Get Pre-Approved</Link>
        </nav>
      </header>

      <main style={{marginTop:20}}>
        <section className="card">
          <h2>Get pre-approved in seconds</h2>
          <p>We match you to lenders quickly — soft credit check, no impact to your credit score for pre-approval.</p>
          <div style={{marginTop:12}}>
            <Link href="/apply"><button>Start Pre-Approval</button></Link>
          </div>
        </section>

        <section style={{marginTop:16}} className="card">
          <h3>Demo: Quick pre-approval</h3>
          <PreApprovalForm />
        </section>
      </main>

      <footer style={{marginTop:24, color:'#718096'}}>© {new Date().getFullYear()} Correia Solutions — Demo app</footer>
    </div>
  )
}
