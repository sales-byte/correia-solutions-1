// Vendor abstraction (mocked)
export async function softCreditCheck(applicant){
  if(process.env.USE_MOCK_VENDORS === 'true' || !process.env.CREDIT_API_KEY){
    return { score: 700, quickMessage: 'Mock soft pull - use vendor in prod' }
  }
  // Implement real credit bureau call here with your API key
  throw new Error('Credit vendor not implemented')
}

export async function bankSnapshot(token){
  if(process.env.USE_MOCK_VENDORS === 'true' || !process.env.PLAID_CLIENT_ID){
    return { linked: false, accounts: [], message: 'Mock bank snapshot' }
  }
  // Implement Plaid call here
  throw new Error('Plaid integration not implemented')
}
