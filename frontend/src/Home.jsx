import React, { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

const InsurancePage = () => {
  const [applicant, setApplicant] = useState({
    name: "",
    policy_number: "",
    dob: "",
    email: "",
    incident_details: "",
  });

  const [payment, setPayment] = useState({
    applicant_id: "",
    payee_name: "",
    bank_account_number: "",
    bank_name: "",
  });

  const [claims, setClaims] = useState([]);
  const [applicants, setApplicants] = useState([]); 

  useEffect(() => {
    axios
      .get("http://localhost:8084/api/data")
      .then((res) => setClaims(res.data.claims))
      .catch((err) => console.error(err));

    fetchApplicants();
  }, []);

  const fetchApplicants = () => {
    axios
      .get("http://localhost:8084/api/applicants")
      .then((res) => setApplicants(res.data.applicants))
      .catch((err) => console.error(err));
  };

  const handleApplicantChange = (e) => {
    setApplicant({ ...applicant, [e.target.name]: e.target.value });
  };

  const handlePaymentChange = (e) => {
    setPayment({ ...payment, [e.target.name]: e.target.value });
  };

  const handleApplicantSubmit = (e) => {
  e.preventDefault();
  axios
    .post("http://localhost:8084/api/applicant", applicant)
    .then(() => {
      alert("Applicant saved successfully");
      setApplicant({
        name: "",
        policy_number: "",
        dob: "",
        email: "",
        incident_details: "",
      }); // Clear form
      fetchApplicants(); // Refresh applicant list if needed
    })
    .catch((err) => console.error(err));
};

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    axios
      .post("http://localhost:8084/api/payment", payment)
      .then(() => alert("Payment saved successfully"))
      .catch((err) => console.error(err));
  };

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4 fw-bold text-primary">
        Insurance Claim Application
      </h1>

      {/* Applicant Form */}
      <div className="card shadow p-4 mb-2">
        <h4 className="section-title  mb-3">Applicant Information</h4>
        <form onSubmit={handleApplicantSubmit}>
          <div className="row mb-3">
            <div className="col-md-6">
              <label className="fw-semibold">Full Name</label>
              <input
                type="text"
                name="name"
                className="form-control"
                onChange={handleApplicantChange}
                required
              />
            </div>
            <div className="col-md-6">
              <label className="fw-semibold">Policy Number</label>
              <input
                type="text"
                name="policy_number"
                className="form-control"
                onChange={handleApplicantChange}
                required
              />  
            </div>
          </div>

          <div className="row mb-2">
            <div className="col-md-6">
              <label className="fw-semibold">Date of Birth</label>
              <input
                type="date"
                name="dob"
                className="form-control"
                onChange={handleApplicantChange}
                required
              />           </div>
            <div className="col-md-6">
              <label className="fw-semibold">Email</label>
              <input
                type="email"
                name="email"
                className="form-control"
                onChange={handleApplicantChange}
                required
              />
            </div>
          </div>

          <div className="mb-2">
            <label className="fw-semibold">Incident Details</label>
            <textarea
              name="incident_details"
              className="form-control"
              rows="2"
              onChange={handleApplicantChange}
            ></textarea>
          </div>

          <div className="text-end">
            <button className="btn btn-primary">Save Applicant</button>
          </div>
        </form>
      </div>

      {/* Claim Table */}
      <div className="card shadow p-4 mb-2">
        <h4 className="section-title  mb-3">Claim Information</h4>
        <div className="table-responsive">
          <table className="table table-bordered table-hover">
            <thead className="table-light">
              <tr>
                <th>Type of Claim</th>
                <th>Claim Date</th>
                <th>Amount Claimed</th>
                <th>Supporting Documents</th>
              </tr>
            </thead>
            <tbody>
              {claims.length > 0 ? (
                claims.map((c) => (
                  <tr key={c.id}>
                    <td>{c.type_of_claim}</td>
                    <td>{c.claim_date}</td>
                    <td>{c.amount_claimed}</td>
                    <td>{c.documents_submitted}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="text-center text-muted">
                   No Records Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payment Form */}
      <div className="card shadow p-4">
        <h4 className="section-title  mb-3">Payment Information</h4>
        <form onSubmit={handlePaymentSubmit}>
          <div className="row mb-3">
            <div className="col-md-6">
              <label className="fw-semibold">Applicant ID</label>
              <input
                type="number"
                name="applicant_id"
                className="form-control"
                onChange={handlePaymentChange}
                required
              />
            </div>
            <div className="col-md-6">
              <label className="fw-semibold">Payee Name</label>
              <input
                type="text"
                name="payee_name"
                className="form-control"
                onChange={handlePaymentChange}
                required
              />
            </div>
          </div>

          <div className="row mb-3">
            <div className="col-md-6">
              <label className="fw-semibold">Bank Account Number</label>
              <input
                type="text"
                name="bank_account_number"
                className="form-control"
                onChange={handlePaymentChange}
                required
              />
            </div>
            <div className="col-md-6">
              <label className="fw-semibold">Bank Name</label>
              <input
                type="text"
                name="bank_name"
                className="form-control"
                onChange={handlePaymentChange}
                required
              />
            </div>
          </div>

          <div className="text-end">
            <button className="btn btn-success">Save Payment</button>
          </div>
        </form>
      </div>
      <div class="d-flex gap-2 mt-4">
  <button class="btn btn-primary w-100 me-4">Submit</button>
  <button class="btn btn-info w-100 me-4">View</button>
  <button class="btn btn-warning w-100 me-4">Edit</button>
  <button class="btn btn-secondary w-100 me-4">Clear</button>
  <button class="btn btn-danger w-100  me-3">Cancel</button>
  </div>                                                                     
   </div>
);
};

export default InsurancePage;
