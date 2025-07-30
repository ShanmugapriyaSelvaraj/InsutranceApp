import React, { useState } from 'react';
import axios from 'axios';

const InsuranceForm = () => {
  const [applicant, setApplicant] = useState({
    full_name: '', policy_number: '', date_of_birth: '', contact_number: '', email: ''
  });
  
  useEffect(() => {
    axios.get('http://localhost:8084')
      .then(res => setData(res.data))
      .catch(err => console.log(err));
  }, []);
  return (
     <form onSubmit={handleSubmit}>
      <h2>Applicant Information</h2>
      <input placeholder="Full Name" onChange={(e) => setApplicant({...applicant, full_name: e.target.value})} />
      <input placeholder="Policy Number" onChange={(e) => setApplicant({...applicant, policy_number: e.target.value})} />
      <input type="date" onChange={(e) => setApplicant({...applicant, date_of_birth: e.target.value})} />
      <input placeholder="Contact Number" onChange={(e) => setApplicant({...applicant, contact_number: e.target.value})} />
      <input placeholder="Email" onChange={(e) => setApplicant({...applicant, email: e.target.value})} />

      <h2>Claim Information</h2>
      <input placeholder="Type of Claim" onChange={(e) => setClaim({...claim, type_of_claim: e.target.value})} />
      <input type="date" onChange={(e) => setClaim({...claim, claim_date: e.target.value})} />
      <input placeholder="Amount Claimed" onChange={(e) => setClaim({...claim, amount_claimed: e.target.value})} />
      <input placeholder="Supporting Documents" onChange={(e) => setClaim({...claim, supporting_documents: e.target.value})} />

      <h2>Payment Information</h2>
      <input placeholder="Payee Name" onChange={(e) => setPayment({...payment, payee_name: e.target.value})} />
      <input placeholder="Bank Account" onChange={(e) => setPayment({...payment, bank_account: e.target.value})} />
      <input placeholder="Bank Name" onChange={(e) => setPayment({...payment, bank_name: e.target.value})} />

      <button type="submit">Submit</button>
    </form>
  )
}

export default home
