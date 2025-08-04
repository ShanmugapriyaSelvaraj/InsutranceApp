import express from "express";
import mysql from "mysql";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "insuranceapp",
});

db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
    return;
  }
  console.log("Connected to MySQL database");
});

// Get all applicants
app.get("/api/applicants", (req, res) => {
  const query = "SELECT * FROM applicanttable";
  db.query(query, (err, result) => {
    if (err) return res.status(500).json({ error: "Database error while fetching applicants" });
    res.json({ applicants: result });
  });
});

// Add applicant
app.post("/api/applicant", (req, res) => {
  const {
    name,
    policy_number,
    dob,
    contact_number,
    email,
    incident_details,
    payee_name,
    account_number,
    bank_name,
  } = req.body;

  if (!name || !policy_number || !dob || !contact_number || !email) {
    return res.status(400).json({ error: "Missing required applicant fields" });
  }

  const query = `
    INSERT INTO applicanttable 
    (name, policy_number, dob, contact_number, email, incident_details, payee_name, account_number, bank_name)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    query,
    [name, policy_number, dob, contact_number, email, incident_details, payee_name, account_number, bank_name],
    (err, result) => {
      if (err) return res.status(500).json({ error: "Failed to save applicant" });
      res.json({ message: "Applicant saved successfully", applicantId: result.insertId });
    }
  );
});

// Get all claims
// app.get("/api/claims", (req, res) => {
//   const query = "SELECT * FROM claimtable";  // singular now
//   db.query(query, (err, result) => {
//     if (err) {
//       console.error("Database error while fetching claims:", err);
//       return res.status(500).json({ error: "Database error while fetching claims" });
//     }
//     res.json({ claims: result });
//   });
// });

// Add claim
app.post("/api/claims", (req, res) => {
  const { type_of_claim, claim_date, amount_claimed, documents } = req.body;

  if (!type_of_claim || !claim_date || !amount_claimed) {
    return res.status(400).json({ error: "Missing required claim fields" });
  }

  const query = `
    INSERT INTO claimtable (type_of_claim, claim_date, amount_claimed, documents)
    VALUES (?, ?, ?, ?)
  `;

  db.query(query, [type_of_claim, claim_date, amount_claimed, documents || ""], (err, result) => {
    if (err) {
      console.error("Failed to save claim:", err);
      return res.status(500).json({ error: "Failed to save claim" });
    }
    res.json({ message: "Claim saved successfully", claimId: result.insertId });
  });
});

// Start server
app.listen(8084, () => console.log("Server is running on http://localhost:8084"));
