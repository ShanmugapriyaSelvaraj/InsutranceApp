import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

const Edit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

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
  };

  const [applicant, setApplicant] = useState(initialApplicantState);
  const [claims, setClaims] = useState([{ ...initialClaimState }]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const fetchApplicantWithClaims = async () => {
      try {
        const res = await axios.get(`http://localhost:8084/api/applicant/${id}/claims`);
        if (res.data && res.data.applicant) {
          const applicantData = res.data.applicant;
          const claimsData = res.data.claims.length > 0 ? res.data.claims : [{ ...initialClaimState }];

          setApplicant({
            name: applicantData.name || "",
            policy_number: applicantData.policy_number || "",
            dob: applicantData.dob ? applicantData.dob.split("T")[0] : "",
            contact_number: applicantData.contact_number || "",
            email: applicantData.email || "",
            incident_details: applicantData.incident_details || "",
            payee_name: applicantData.payee_name || "",
            account_number: applicantData.account_number || "",
            bank_name: applicantData.bank_name || "",
          });

          setClaims(
            claimsData.map(claim => ({
              type_of_claim: claim.type_of_claim || "",
              claim_date: claim.claim_date ? claim.claim_date.split("T")[0] : "",
              amount_claimed: claim.amount_claimed || "",
              documents: claim.documents || "",
            }))
          );
        } else {
          alert("Applicant not found!");
        }
      } catch (err) {
        console.error("Error fetching applicant:", err);
        alert("Failed to fetch applicant data");
      } finally {
        setLoading(false);
      }
    };

    fetchApplicantWithClaims();
  }, [id]);

  const handleApplicantChange = (e) => {
    setApplicant({ ...applicant, [e.target.name]: e.target.value });
  };

  const handleClaimChange = (index, e) => {
    const updatedClaims = [...claims];
    updatedClaims[index][e.target.name] = e.target.value;
    setClaims(updatedClaims);
  };

  const addClaimRow = () => setClaims([...claims, { ...initialClaimState }]);
  const removeClaimRow = (index) => setClaims(claims.filter((_, i) => i !== index));

  const handleUpdateAll = async () => {
    try {
      const payload = { ...applicant, claims };
      await axios.put(`http://localhost:8084/api/updateApplicantID/${id}`, payload);
      alert("Applicant & Claims updated successfully!");
      navigate("/view");
    } catch (err) {
      console.error("Error updating data:", err);
      alert("Failed to update applicant & claims");
    }
  };

  const handleClear = () => {
    setApplicant(initialApplicantState);
    setClaims([{ ...initialClaimState }]);
  };

  if (loading) return <p>Loading applicant data...</p>;

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4 fw-bold text-primary">Edit Applicant & Claims</h1>

      {/* Applicant Form */}
      <div className="card shadow p-4 mb-2">
        <h4 className="section-title mb-3 fw-bold">Applicant Information</h4>
        <div className="row mb-3">
          <div className="col-md-6">
            <label className="fw-semibold">Full Name</label>
            <input
              type="text"
              name="name"
              value={applicant.name}
              onChange={handleApplicantChange}
              className="form-control"
              required
            />
          </div>
          <div className="col-md-6">
            <label className="fw-semibold">Policy Number</label>
            <input
              type="text"
              name="policy_number"
              value={applicant.policy_number}
              onChange={handleApplicantChange}
              className="form-control"
              required
            />
          </div>
        </div>

        <div className="row mb-3">
          <div className="col-md-6">
            <label className="fw-semibold">DOB</label>
            <input
              type="date"
              name="dob"
              value={applicant.dob}
              onChange={handleApplicantChange}
              className="form-control"
              required
            />
          </div>
          <div className="col-md-6">
            <label className="fw-semibold">Contact Number</label>
            <input
              type="text"
              name="contact_number"
              value={applicant.contact_number}
              onChange={handleApplicantChange}
              className="form-control"
              required
            />
          </div>
        </div>

        <div className="mb-2">
          <label className="fw-semibold">Email</label>
          <input
            type="email"
            name="email"
            value={applicant.email}
            onChange={handleApplicantChange}
            className="form-control"
            required
          />
        </div>

        <div className="mb-2">
          <label className="fw-semibold">Incident Details</label>
          <textarea
            name="incident_details"
            value={applicant.incident_details}
            onChange={handleApplicantChange}
            className="form-control"
            rows="2"
          />
        </div>

        <div className="row mb-3">
          <div className="col-md-6">
            <label className="fw-semibold">Payee Name</label>
            <input
              type="text"
              name="payee_name"
              value={applicant.payee_name}
              onChange={handleApplicantChange}
              className="form-control"
              required
            />
          </div>
          <div className="col-md-6">
            <label className="fw-semibold">Account Number</label>
            <input
              type="text"
              name="account_number"
              value={applicant.account_number}
              onChange={handleApplicantChange}
              className="form-control"
              required
            />
          </div>
        </div>

        <div className="mb-3">
          <label className="fw-semibold">Bank Name</label>
          <input
            type="text"
            name="bank_name"
            value={applicant.bank_name}
            onChange={handleApplicantChange}
            className="form-control"
            required
          />
        </div>
      </div>

      {/* Claims Table */}
      <div className="card shadow p-4 mb-2">
        <h4 className="section-title mb-3">Edit Claim Details</h4>
        <div className="table-responsive">
          <table className="table table-bordered table-hover">
            <thead className="table-light">
              <tr>
                <th>Type of Claim</th>
                <th>Claim Date</th>
                <th>Amount Claimed</th>
                <th>Documents</th>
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
                      className="form-control"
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
                    <button
                      type="button"
                      className="btn btn-outline-dark me-2"
                      onClick={addClaimRow}
                    >
                      +
                    </button>
                    {claims.length > 1 && (
                      <button
                        type="button"
                        className="btn btn-outline-dark"
                        onClick={() => removeClaimRow(index)}
                      >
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

      <div className="d-flex justify-content-center mt-3">
        <button
          className="btn btn-success me-2 w-25"
          onClick={handleUpdateAll}
        >
          Update Applicant & Claims
        </button>
        <button className="btn btn-secondary w-25 me-2" onClick={handleClear}>
          Clear
        </button>
      </div>
    </div>
  );
};

export default Edit;
