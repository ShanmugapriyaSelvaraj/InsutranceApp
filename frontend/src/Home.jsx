import React, { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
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

  const initialClaimState = {
    type_of_claim: "",
    claim_date: "",
    amount_claimed: "",
    documents: "",
    applicant_id: "",
  };

  const [applicant, setApplicant] = useState(initialApplicantState);
  const [claims, setClaims] = useState([]);
  const [newClaim, setNewClaim] = useState(initialClaimState);
  const [applicantId, setApplicantId] = useState("");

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
      .then((res) => {
        alert("Applicant details saved successfully");

        if (res.data?.applicant_id) {
          setApplicantId(res.data.applicant_id);
          setNewClaim({ ...initialClaimState, applicant_id: res.data.applicant_id });
        }

        setApplicant(initialApplicantState);
      })
      .catch((err) => console.error("Error saving applicant:", err));
  };

  const handleClear = () => {
    setApplicant(initialApplicantState);
    setNewClaim(initialClaimState);
    setApplicantId("");
  };

  const handleAddClaim = () => {
    if (!applicantId) {
      alert("Please save applicant details first.");
      return;
    }

    if (!newClaim.type_of_claim || !newClaim.claim_date || !newClaim.amount_claimed) {
      alert("Please fill in all claim fields before submitting.");
      return;
    }

    const claimPayload = { ...newClaim, applicant_id: applicantId };
    console.log("Payload sent to backend:", claimPayload);

    axios
      .post("http://localhost:8084/api/claims", claimPayload)
      .then(() => {
        alert("Claim added successfully");
        setNewClaim({ ...initialClaimState, applicant_id: applicantId });
        fetchClaims();
      })
      .catch((err) => console.error("Error adding claims:", err.response?.data || err));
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
                <th>Applicant ID</th>
                <th>Type of Claim</th>
                <th>Claim Date</th>
                <th>Amount Claimed</th>
                <th>Supporting Documents</th>

              </tr>
            </thead>
            <tbody>
              {claims.map((c) => (
                <tr key={c.id}>
                  <td>{c.applicant_id}</td>
                  <td>{c.type_of_claim}</td>
                  <td>{c.claim_date}</td>
                  <td>{c.amount_claimed}</td>
                  <td>{c.documents}</td>
                </tr>
              ))}
              <tr>
                <td>{applicantId }</td>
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
        <Link to={`/View/${applicantId}`} className="btn btn-primary me-2 w-25">
          View
        </Link>
        <Link to={`/Edit/${applicantId}`}>Edit</Link>
        <button className="btn btn-secondary w-25" onClick={handleClear}>
          Clear
        </button>
      </div>
    </div>
  );
};

export default InsurancePage;
