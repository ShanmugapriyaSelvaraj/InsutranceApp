<<<<<<< Updated upstream
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

const Home = () => {
  const [name, setName] = useState('');
  const [dob, setDob] = useState('');
  const [policy_number, setPolicyNumber] = useState('');
  const [contact_number, setContactNumber] = useState('');
  const [email_address, setEmailAddress] = useState('');
  const [incident_detail, setIncidentDetail] = useState('');

  const [records, setRecords] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:8084/applicant', {
        name,
        dob,
        policy_number,
        contact_number,
        email_address,
        incident_detail,
      });

      // Clear form after submission
      setName('');
      setDob('');
      setPolicyNumber('');
      setContactNumber('');
      setEmailAddress('');
      setIncidentDetail('');

      fetchRecords();
    } catch (error) {
      console.error('Error submitting form:', error);
    }
  };

  const fetchRecords = async () => {
    try {
      const res = await axios.get('http://localhost:8084');
      setRecords(res.data);
    } catch (error) {
      console.error('Error fetching records:', error);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, []);

=======
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaEye, FaEdit, FaTrash } from "react-icons/fa"; 
import "bootstrap/dist/js/bootstrap.bundle.min.js";

const InsurancePage = () => {
  const [applicantId, setApplicantId] = useState("");
  const [applicant, setApplicant] = useState({
    name: "",
    policy_number: "",
    dob: "",
    contact_number: "",
    email: "",
    incident_details: "",
    payee_name: "",
    account_number: "",
    bank_name: "",
  });

  const [claims, setClaims] = useState([
    { type_of_claim: "", claim_date: "", amount_claimed: "", documents: "" },
  ]);

  const handleChange = (e) => {
    setApplicant({ ...applicant, [e.target.name]: e.target.value });
  };

  const handleClaimChange = (index, e) => {
    const newClaims = [...claims];
    newClaims[index][e.target.name] = e.target.value;
    setClaims(newClaims);
  };

  const addClaimRow = () => {
    setClaims([...claims, { type_of_claim: "", claim_date: "", amount_claimed: "", documents: "" }]);
  };

  const removeClaimRow = (index) => {
    const newClaims = [...claims];
    newClaims.splice(index, 1);
    setClaims(newClaims);
  };

  const handleSubmitAll = (e) => {
    e.preventDefault();
    console.log("Submitting:", { applicantId, applicant, claims });
  };

  const handleClear = () => {
    setApplicant({
      name: "",
      policy_number: "",
      dob: "",
      contact_number: "",
      email: "",
      incident_details: "",
      payee_name: "",
      account_number: "",
      bank_name: "",
    });
    setApplicantId("");
    setClaims([{ type_of_claim: "", claim_date: "", amount_claimed: "", documents: "" }]);
  };

>>>>>>> Stashed changes
  return (
    <div className="container mt-4">
        <h1 className="text-center mb-4 fw-bold text-primary">
        Insurance Claim Application
      </h1>

<<<<<<< Updated upstream
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Name</label>
=======
      {/* Applicant & Payment Form */}
      <div className="card shadow p-4 mb-2">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h4 className="section-title fw-bold">Applicant Information</h4>

          {/* Applicant ID + Actions */}
          <div className="d-flex align-items-center">
            <input
              type="text"
              className="form-control me-2"
              placeholder="Enter Applicant ID"
              value={applicantId}
              onChange={(e) => setApplicantId(e.target.value)}
              style={{ width: "200px" }}
            />
            <FaEye className="text-primary me-3" style={{ cursor: "pointer" }} title="View" />
            <FaEdit className="text-success me-3" style={{ cursor: "pointer" }} title="Edit" />
            <FaTrash className="text-danger" style={{ cursor: "pointer" }} title="Delete" />
          </div>
        </div>

        <form>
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
>>>>>>> Stashed changes
            <input
              type="email"
              name="email"
              className="form-control"
              value={applicant.email}
              onChange={handleChange}
              required
            />
          </div>

<<<<<<< Updated upstream
          <div className="mb-3">
            <label className="form-label">Date of Birth</label>
            <input
              type="date"
              className="form-control"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Policy Number</label>
=======
          <div className="mb-2">
            <label className="fw-semibold">Incident Details</label>
            <textarea
              name="incident_details"
              className="form-control"
              rows="2"
              value={applicant.incident_details}
              onChange={handleChange}
            />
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
>>>>>>> Stashed changes
            <input
              type="text"
              name="bank_name"
              className="form-control"
              value={applicant.bank_name}
              onChange={handleChange}
              required
            />
          </div>
        </form>
<<<<<<< Updated upstream
              <div>
   <table>
         <thead>
          <tr>
            <th>S.No</th>
            <th>Name</th>
            <th>DOB</th>
            <th>Place</th>
            <th>Actions</th>
          </tr>
        </thead>
   </table>
</div>
         
=======
      </div>

      {/* Claim Table */}
      <div className="card shadow p-4 mb-2">
        <h4 className="section-title mb-3">Add Claim Details</h4>
        <div className="table-responsive">
          <table className="table table-bordered table-hover">
            <thead className="table-light">
              <tr>
                <th>Type of Claim</th>
                <th>Claim Date</th>
                <th>Amount Claimed</th>
                <th>Supporting Documents</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {claims.map((claim, index) => (
                <tr key={index}>
                  <td>
                    <input
                      type="text"
                      name="type_of_claim"
                      value={claim.type_of_claim}
                      onChange={(e) => handleClaimChange(index, e)}
                      className="form-control "
                    />
                  </td>
                  <td>
                    <input
                      type="date"
                      name="claim_date"
                      value={claim.claim_date}
                      onChange={(e) => handleClaimChange(index, e)}
                      className="form-control"
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      name="amount_claimed"
                      value={claim.amount_claimed}
                      onChange={(e) => handleClaimChange(index, e)}
                      className="form-control"
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      name="documents"
                      value={claim.documents}
                      onChange={(e) => handleClaimChange(index, e)}
                      className="form-control"
                    />
                  </td>
                  <td>
                    <button className="btn btn-outline-dark me-2" onClick={addClaimRow}>
                      +
                    </button>
                    {claims.length > 1 && (
                      <button className="btn btn-outline-dark" onClick={() => removeClaimRow(index)}>
                        -
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Footer Buttons */}
      <div className="d-flex justify-content-center mb-3 mt-3">
        <button className="btn btn-success me-2 w-25" onClick={handleSubmitAll}>
          Submit Application & Claims
        </button>
        <Link to={`/View`} className="btn btn-primary me-2 w-25" disabled={!applicantId}>
          View
        </Link>
        <button className="btn btn-secondary w-25 me-2" onClick={handleClear}>
          Clear
        </button>
>>>>>>> Stashed changes
      </div>
    </div>
  );
};

export default InsurancePage;