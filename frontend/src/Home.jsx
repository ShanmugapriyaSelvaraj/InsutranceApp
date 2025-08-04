import React, { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

const InsurancePage = () => {
  const initialApplicantState = {
    name: "",
    policy_number: "",
    dob: "",
    contact_number: "",
    email: "",
    incident_details: "",
    payee_name: "",
    account_number: "",
    bank_name: "",
  };

  const [applicant, setApplicant] = useState(initialApplicantState);
  const [claims, setClaims] = useState([]);
  const [newClaim, setNewClaim] = useState({
    type_of_claim: "",
    claim_date: "",
    amount_claimed: "",
    documents: "",
  });

  useEffect(() => {
    fetchClaims();
  }, []);

  const fetchClaims = () => {
    axios
      .get("http://localhost:8084/api/claims")
      .then((res) => setClaims(res.data.claims || []))
      .catch((err) => console.error("Error fetching claims:", err));
  };

  const handleChange = (e) => {
    setApplicant({ ...applicant, [e.target.name]: e.target.value });
  };

  const handleClaimChange = (e) => {
    setNewClaim({ ...newClaim, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitting applicant:", applicant);

    axios
      .post("http://localhost:8084/api/applicant", applicant)
      .then(() => {
        alert("Applicant details saved successfully");
        setApplicant(initialApplicantState);
      })
      .catch((err) => console.error("Error saving applicant:", err));
  };

  const handleClear = () => {
    setApplicant(initialApplicantState); 
    setClaims(newClaim);
  }; 

  const handleAddClaim = () => {
    axios
      .post("http://localhost:8084/api/claims", newClaim)
      .then(() => {
        alert("Claim added successfully");
        setNewClaim({
          type_of_claim: "",
          claim_date: "",
          amount_claimed: "",
          documents: "",
        });
        fetchClaims();
      })
      .catch((err) => console.error("Error adding claim:", err));
  };

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4 fw-bold text-primary">
        Insurance Claim Application
      </h1>

      {/* Applicant & Payment Form */}
      <div className="card shadow p-4 mb-2">
        <h4 className="section-title mb-3">Applicant Information</h4>
        <form onSubmit={handleSubmit}>
          <div className="row mb-3">
            <div className="col-md-6">
              <label className="fw-semibold">Full Name</label>
              <input
                type="text"
                name="name"
                className="form-control"
                value={applicant.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6">
              <label className="fw-semibold">Policy Number</label>
              <input
                type="text"
                name="policy_number"
                className="form-control"
                value={applicant.policy_number}
                onChange={handleChange}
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
                value={applicant.dob}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6">
              <label className="fw-semibold">Contact Number</label>
              <input
                type="tel"
                name="contact_number"
                className="form-control"
                value={applicant.contact_number}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="mb-2">
            <label className="fw-semibold">Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              value={applicant.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-2">
            <label className="fw-semibold">Incident Details</label>
            <textarea
              name="incident_details"
              className="form-control"
              rows="2"
              value={applicant.incident_details}
              onChange={handleChange}
            ></textarea>
          </div>
          <div className="row mb-3">
            <div className="col-md-6">
              <label className="fw-semibold">Payee Name</label>
              <input
                type="text"
                name="payee_name"
                className="form-control"
                value={applicant.payee_name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6">
              <label className="fw-semibold">Bank Account Number</label>
              <input
                type="text"
                name="account_number"
                className="form-control"
                value={applicant.account_number}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="mb-3">
            <label className="fw-semibold">Bank Name</label>
            <input
              type="text"
              name="bank_name"
              className="form-control"
              value={applicant.bank_name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="text-end">
            <button type="submit" className="btn btn-primary">
              Save Applicant & Payment
            </button>
          </div>
        </form>
      </div>
      {/* Claim Table */}
      <div className="card shadow p-4 mb-2">
        <h4 className="section-title mb-3">Claim Information</h4>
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
                    <td>{c.documents}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td>
                    <input
                      type="text"
                      name="type_of_claim"
                      value={newClaim.type_of_claim}
                      onChange={handleClaimChange}
                      className="form-control"
                    />
                  </td>
                  <td>
                    <input
                      type="date"
                      name="claim_date"
                      value={newClaim.claim_date}
                      onChange={handleClaimChange}
                      className="form-control"
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      name="amount_claimed"
                      value={newClaim.amount_claimed}
                      onChange={handleClaimChange}
                      className="form-control"
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      name="documents"
                      value={newClaim.documents}
                      onChange={handleClaimChange}
                      className="form-control"
                    />
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          <div className="text-end">
            <button className="btn btn-success mt-2" onClick={handleAddClaim}>
              Add Claim
            </button>
          </div>
        </div>
      </div>
       {/* Action Buttons */}
      <div className="d-flex justify-content-center mt-3">
        <button className="btn btn-primary me-2 w-25">View</button>
        <button className="btn btn-warning me-2 w-25">Edit</button>
        <button className="btn btn-secondary w-25" onClick={handleClear}>
          Clear
        </button>
      </div>
    </div>
  );
};

export default InsurancePage;
