import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import axios from "axios";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

function InsurancePage() {
  const initialApplicant = {
    applicant_id: "",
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

  const initialClaim = {
    type_of_claim: "",
    claim_date: "",
    amount_claimed: "",
    documents: "",
  };

  const [applicant, setApplicant] = useState(initialApplicant);
  const [claims, setClaims] = useState([initialClaim]);

  const [viewMode, setViewMode] = useState(false);
  const [updateMode, setUpdateMode] = useState(false);
  const [updateStep, setUpdateStep] = useState("idle"); // idle → awaitingId → editing
  const [deleteMode, setDeleteMode] = useState(false);

  // ---------- Inline Validation State ----------
  const [errors, setErrors] = useState({});

  // ---------------- Generate Applicant ID ----------------
  const generateApplicantId = async () => {
    try {
      const res = await axios.get("http://localhost:8081/api/applicants/check");
      let lastId = res.data.lastId || "AID000";
      let lastNumber = parseInt(lastId.replace("AID", ""), 10) || 0;
      const newId = `AID${String(lastNumber + 1).padStart(3, "0")}`;
      setApplicant((prev) => ({ ...prev, applicant_id: newId }));
    } catch (error) {
      console.error("Error generating applicant ID:", error);
    }
  };

  useEffect(() => {
    generateApplicantId();
  }, []);

  // ---------------- Validation ----------------
  const validateApplicantId = (value) => {
    const match = /^AID\d{3}$/.test(value);
    if (!match) {
      setErrors((prev) => ({
        ...prev,
        applicant_id: "Please enter a valid Applicant ID (Format: AID001)",
      }));
      return null;
    } else {
      setErrors((prev) => ({ ...prev, applicant_id: "" }));
    }
    return value;
  };
const validateApplicantFields = () => {
  let tempErrors = {};

  if (!applicant.name) tempErrors.name = "Full Name is required";

  if (!applicant.policy_number)
    tempErrors.policy_number = "Policy Number is required";
    if (!applicant.dob)
      tempErrors.dob = "Date of birth is required";
  if (!applicant.contact_number) {
    tempErrors.contact_number = "Contact Number is required";
  } else if (!/^\d{10}$/.test(applicant.contact_number)) {
    tempErrors.contact_number = "Contact Number must be exactly 10 digits";
  }

  if (!applicant.email) {
    tempErrors.email = "Email is required";
  } else if (!/\S+@\S+\.\S+/.test(applicant.email)) {
    tempErrors.email = "Email is invalid";
  }

  if (!applicant.incident_details)
    tempErrors.incident_details = "Incident Details are required";

  if (!applicant.payee_name) tempErrors.payee_name = "Payee Name is required";

  if (!applicant.account_number)
    tempErrors.account_number = "Account Number is required";

  if (!applicant.bank_name) tempErrors.bank_name = "Bank Name is required";

  setErrors(tempErrors);

  return Object.keys(tempErrors).length === 0;
};

  // ---------------- ReadOnly Helper ----------------
  const isReadOnly = viewMode || (updateMode && updateStep !== "editing");

  // ---------------- Handlers ----------------
  const handleApplicantChange = (e) => {
    const { name, value } = e.target;
    setApplicant({ ...applicant, [name]: value });
  };

  const handleClaimChange = (index, e) => {
    const newClaims = [...claims];
    newClaims[index][e.target.name] = e.target.value;
    setClaims(newClaims);
  };

  const addClaimRow = () => setClaims([...claims, initialClaim]);
  const removeClaimRow = (index) => {
    const newClaims = [...claims];
    newClaims.splice(index, 1);
    setClaims(newClaims);
  };

  // ---------------- Submit ----------------
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateApplicantFields()) return;

    try {
      const res = await axios.post("http://localhost:8081/api/applicant", {
        applicant,
        claims,
      });
      alert(res.data.message);
      resetForm();
    } catch (err) {
      console.error("Submit failed:", err);
      alert("Failed to submit applicant");
    }
  };

  // ---------------- Reset / Clear ----------------
  const resetForm = () => {
    setApplicant(initialApplicant);
    setClaims([initialClaim]);
    setViewMode(false);
    setUpdateMode(false);
    setUpdateStep("idle");
    setDeleteMode(false);
    setErrors({});
    generateApplicantId();
  };

  // ---------------- View ----------------
  const handleView = () => {
    setApplicant({ ...initialApplicant, applicant_id: "" });
    setViewMode(true);
    setUpdateMode(false);
    setDeleteMode(false);
    alert("Enter Applicant ID to fetch data for viewing.");
  };

  const handleViewChange = async (e) => {
    const { name, value } = e.target;
    setApplicant({ ...applicant, [name]: value });

    if (name === "applicant_id" && value.length === 6) {
      const formattedId = validateApplicantId(value);
      if (!formattedId) return;

      try {
        const res = await axios.get(
          `http://localhost:8081/api/applicantView/${formattedId}`
        );
        if (res.data?.applicant) {
          setApplicant(res.data.applicant);
          setClaims(res.data.claims?.length ? res.data.claims : [initialClaim]);
          alert("Applicant data fetched successfully!");
        } else {
          alert("Please enter valid Applicant ID");
        }
      } catch (err) {
        console.error("Error fetching applicant:", err);
        alert("Please enter valid Applicant ID");
      }
    }
  };

  // ---------------- Update ----------------
  const handleUpdate = async () => {
    if (updateStep === "idle") {
      setApplicant({ ...initialApplicant, applicant_id: "" });
      setUpdateStep("awaitingId");
      setUpdateMode(true);
      setViewMode(false);
      setDeleteMode(false);
      alert("Enter Applicant ID to fetch data for update.");
    } else if (updateStep === "editing") {
      if (!validateApplicantFields()) return;

      try {
        const res = await axios.put(
          `http://localhost:8081/api/applicant/${applicant.applicant_id}`,
          { applicant, claims }
        );
        alert(res.data.message || "Applicant updated successfully");
        resetForm();
      } catch (err) {
        console.error("Update failed:", err);
        alert("Failed to update applicant");
      }
    }
  };

  const handleUpdateChange = async (e) => {
    const { name, value } = e.target;
    setApplicant({ ...applicant, [name]: value });

    if (name === "applicant_id" && updateStep === "awaitingId" && value.length === 6) {
      const formattedId = validateApplicantId(value);
      if (!formattedId) return;

      try {
        const res = await axios.get(
          `http://localhost:8081/api/applicantView/${formattedId}`
        );
        if (res.data?.applicant) {
          setApplicant(res.data.applicant);
          setClaims(res.data.claims?.length ? res.data.claims : [initialClaim]);
          setUpdateStep("editing");
          alert("Applicant data fetched. You can now edit and save changes.");
        } else {
          alert("Please enter valid Applicant ID");
        }
      } catch (err) {
        console.error("Error fetching applicant for update:", err);
        alert("Please enter valid Applicant ID");
      }
    }
  };

  // ---------------- Delete ----------------
  const handleDelete = () => {
    setApplicant({ ...initialApplicant, applicant_id: "" });
    setDeleteMode(true);
    setViewMode(false);
    setUpdateMode(false);
    alert("Enter Applicant ID to delete.");
  };

  const handleDeleteChange = async (e) => {
    const { name, value } = e.target;
    setApplicant({ ...applicant, [name]: value });

    if (name === "applicant_id" && value.startsWith("AID") && value.length === 6) {
      const formattedId = validateApplicantId(value);
      if (!formattedId) return;

      try {
        const res = await axios.get(
          `http://localhost:8081/api/applicantView/${formattedId}`
        );

        if (!res.data || res.data.length === 0) {
          alert("No applicant found with this ID");
          return;
        }

        const confirmDelete = window.confirm(
          `Are you sure you want to delete Applicant: ${res.data.name} (ID: ${formattedId})?`
        );

        if (!confirmDelete) return;

        await axios.delete(
          `http://localhost:8081/api/deleteapplicant/${formattedId}`
        );

        alert(`Applicant ${formattedId} deleted successfully`);
        resetForm();
        setDeleteMode(false);
      } catch (err) {
        console.error("Delete failed:", err);
        alert("Please enter a valid Applicant ID");
      }
    }
  };

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4 fw-bold text-primary">
        Insurance Claim Application
      </h1>

      <div className="card shadow p-4 mb-4">
        <h4 className="fw-bold mb-3">Applicant Information</h4>
        <div className="row g-3">
          {/* Applicant ID */}
          <div className="col-md-4">
            <label className="fw-semibold">Applicant ID</label>
            <input
              type="text"
              name="applicant_id"
              value={applicant.applicant_id || ""}
              onChange={
                viewMode
                  ? handleViewChange
                  : updateMode
                  ? handleUpdateChange
                  : deleteMode
                  ? handleDeleteChange
                  : handleApplicantChange
              }
              className="form-control"
              readOnly={
                !(viewMode || updateStep === "awaitingId" || deleteMode)
              }
            />
            {errors.applicant_id && (
              <small className="text-danger">{errors.applicant_id}</small>
            )}
          </div>

          {/* Name */}
          <div className="col-md-4">
            <label className="fw-semibold">Full Name</label>
            <input
              type="text"
              name="name"
              value={applicant.name || ""}
              onChange={handleApplicantChange}
              className="form-control"
              readOnly={isReadOnly}
            />
            {errors.name && <small className="text-danger">{errors.name}</small>}
          </div>

          {/* Policy Number */}
          <div className="col-md-4">
            <label className="fw-semibold">Policy Number</label>
            <input
              type="text"
              name="policy_number"
              value={applicant.policy_number || ""}
              onChange={handleApplicantChange}
              className="form-control"
              readOnly={isReadOnly}
            />
            {errors.policy_number && (
              <small className="text-danger">{errors.policy_number}</small>
            )}
          </div>

          {/* DOB */}
          <div className="col-md-4 d-flex flex-column">
            <label className="fw-semibold">Date of Birth</label>
            <DatePicker
              selected={applicant.dob ? new Date(applicant.dob) : null}
              onChange={(date) => {
                if (isReadOnly) return;
                if (date)
                  setApplicant({
                    ...applicant,
                    dob: date.toISOString().split("T")[0],
                  });
              }}
              dateFormat="dd/MM/yyyy"
              placeholderText="Select date of birth"
              className="form-control shadow-sm"
              showMonthDropdown
              showYearDropdown
              dropdownMode="select"
              disabled={isReadOnly}
            />
             {errors.dob && (
              <small className="text-danger">{errors.dob}</small>
            )}
          </div>

          {/* Contact Number */}
          <div className="col-md-4">
            <label className="fw-semibold">Contact Number</label>
            <input
              type="text"
              name="contact_number"
              value={applicant.contact_number || ""}
              onChange={handleApplicantChange}
              className="form-control"
              readOnly={isReadOnly}
            />
            {errors.contact_number && (
              <small className="text-danger">{errors.contact_number}</small>
            )}
          </div>

          {/* Email */}
          <div className="col-md-4">
            <label className="fw-semibold">Email Address</label>
            <input
              type="email"
              name="email"
              value={applicant.email || ""}
              onChange={handleApplicantChange}
              className="form-control"
              readOnly={isReadOnly}
            />
            {errors.email && <small className="text-danger">{errors.email}</small>}
          </div>

          {/* Incident */}
          <div className="col-md-12">
            <label className="fw-semibold">Incident Details</label>
            <textarea
              type="text"
              name="incident_details"
              value={applicant.incident_details || ""}
              onChange={handleApplicantChange}
              className="form-control"
              readOnly={isReadOnly}
            />
            {errors.incident_details && (
              <small className="text-danger">{errors.incident_details}</small>
            )}
          </div>

          {/* Payee */}
          <div className="col-md-4">
            <label className="fw-semibold">Payee Name</label>
            <input
              type="text"
              name="payee_name"
              value={applicant.payee_name || ""}
              onChange={handleApplicantChange}
              className="form-control"

              readOnly={isReadOnly}
            />
            {errors.payee_name && (
              <small className="text-danger">{errors.payee_name}</small>
            )}
          </div>

          {/* Bank */}
          <div className="col-md-4">
            <label className="fw-semibold">Bank Name</label>
            <input
              type="text"
              name="bank_name"
              value={applicant.bank_name || ""}
              onChange={handleApplicantChange}
              className="form-control"
              readOnly={isReadOnly}
            />
            {errors.bank_name && (
              <small className="text-danger">{errors.bank_name}</small>
            )}
          </div>

          {/* Account */}
          <div className="col-md-4">
            <label className="fw-semibold">Account Number</label>
            <input
              type="text"
              name="account_number"
              value={applicant.account_number || ""}
              onChange={handleApplicantChange}
              className="form-control"
              readOnly={isReadOnly}
            />
            {errors.account_number && (
              <small className="text-danger">{errors.account_number}</small>
            )}
          </div>
        </div>
      </div>

      {/* Claim Details */}
      <div className="card shadow p-4 mb-4">
        <h4 className="fw-bold mb-3">Add Claim Details</h4>
        <table className="table table-bordered">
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
                    value={claim.type_of_claim || ""}
                    onChange={(e) => handleClaimChange(index, e)}
                    className="form-control"
                    readOnly={isReadOnly}
                  />
                </td>
                <td>
                  <DatePicker
                    selected={
                      claim.claim_date ? new Date(claim.claim_date) : null
                    }
                    onChange={(date) => {
                      if (isReadOnly) return;
                      if (date) {
                        const newClaims = [...claims];
                        newClaims[index].claim_date =
                          date.toISOString().split("T")[0];
                        setClaims(newClaims);
                      }
                    }}
                    dateFormat="dd/MM/yyyy"
                    className="form-control claim_date"
                    placeholderText="Select Claim date"
                    disabled={isReadOnly}
                  />
                </td>
                <td>
                  <input
                    type="number"
                    name="amount_claimed"
                    value={claim.amount_claimed || ""}
                    onChange={(e) => handleClaimChange(index, e)}
                    className="form-control"
                    readOnly={isReadOnly}
                  />
                </td>
                <td>
                  <input
                    type="text"
                    name="documents"
                    value={claim.documents || ""}
                    onChange={(e) => handleClaimChange(index, e)}
                    className="form-control"
                    readOnly={isReadOnly}
                  />
                </td>
                <td>
                  <button
                    type="button"
                    className="btn btn-outline-dark me-2"
                    onClick={addClaimRow}
                    disabled={isReadOnly}
                  >
                    +
                  </button>
                  {claims.length > 1 && (
                    <button
                      type="button"
                      className="btn btn-outline-dark"
                      onClick={() => removeClaimRow(index)}
                      disabled={isReadOnly}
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

      {/* Action Buttons */}
      <div className="d-flex justify-content-center mb-3 mt-3">
        <button
          className="btn btn-success me-2 w-25"
          onClick={handleSubmit}
          disabled={viewMode || updateMode || deleteMode}
        >
          Save All Applicant
        </button>
        <button
          className="btn btn-primary me-2 w-25"
          onClick={handleView}
          disabled={updateMode || deleteMode}
        >
          View
        </button>
        <button
          className="btn btn-warning me-2 w-25"
          onClick={handleUpdate}
          disabled={viewMode || deleteMode}
        >
          {updateStep === "idle" ? "Update" : "Save Changes"}
        </button>
        <button
          className="btn btn-danger me-2 w-25"
          onClick={handleDelete}
          disabled={viewMode || updateMode}
        >
          Delete
        </button>
        <button className="btn btn-secondary me-2 w-25" onClick={resetForm}>
          Back
        </button>
      </div>
    </div>
  );
}

export default InsurancePage;
 