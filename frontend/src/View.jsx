import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const ViewPage = () => {
  const [ applicantId, setApplicantId] = useState("");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchApplicantData = () => {
    if (!applicantId) {
      setError("Please enter an applicant ID");
      return;
    }

    setLoading(true);
    setError("");
    axios
      .get(`http://localhost:8084/api/applicant/${applicantId}`)
      .then((res) => {
        if (res.data.data.length > 0) {
          setData(res.data.data);
        } else {
          setData([]);
          setError("No applicant found for this ID");
        }
        setLoading(false);
      })
      .catch(() => {
        setError("Error fetching data");
        setLoading(false);
      });
  };

  const applicant = data[0] || {};
  const claims = data.filter((c) => c.claim_id);

  return (
    <div className="container mt-4">
      <h2 className="mb-4">View Applicant Details</h2>

      {/* Search input */}
      <div className="input-group mb-3">
        <input
          type="number"
          className="form-control"
          placeholder="Enter Applicant ID"
          value={applicantId}
          onChange={(e) => setApplicantId(e.target.value)}
        />
        <button className="btn btn-primary" onClick={fetchApplicantData}>
          Search
        </button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="text-danger">{error}</p>}

      {!loading && data.length > 0 && (
        <>
          <div className="card p-3 mb-4">
            <p><strong>Name:</strong> {applicant.name}</p>
            <p><strong>Policy Number:</strong> {applicant.policy_number}</p>
            <p><strong>Email:</strong> {applicant.email}</p>
            <p><strong>Contact:</strong> {applicant.contact_number}</p>
            <p><strong>DOB:</strong> {applicant.dob}</p>
            <p><strong>Bank:</strong> {applicant.bank_name}</p>
            <p><strong>Account:</strong> {applicant.account_number}</p>
            <p><strong>Payee Name:</strong> {applicant.payee_name}</p>
            <p><strong>Incident Details:</strong> {applicant.incident_details}</p>
          </div>

          <h4>Claim Records</h4>
          {claims.length > 0 ? (
            <table className="table table-bordered table-hover">
              <thead>
                <tr>
                  <th>Type of Claim</th>
                  <th>Claim Date</th>
                  <th>Amount Claimed</th>
                  <th>Documents</th>
                </tr>
              </thead>
              <tbody>
                {claims.map((claim) => (
                  <tr key={claim.claim_id}>
                    <td>{claim.type_of_claim}</td>
                    <td>{claim.claim_date}</td>
                    <td>{claim.amount_claimed}</td>
                    <td>{claim.documents}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p>No claims found for this applicant.</p>
          )}
        </>
      )}

      <div className="mt-3">
        <Link to="/" className="btn btn-secondary">Back</Link>
        <Link to="/" className="btn btn-secondary">Edit</Link>
      </div>
    </div>
  );
};

export default ViewPage;
