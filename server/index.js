import express from "express";
import mysql from "mysql";
import cors from "cors";

const app = express();
app.use(express.json());

app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST"],
  credentials: true
}));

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

// 1. GET ALL APPLICANTS
app.get("/api/applicants", (req, res) => {
  const query = "SELECT * FROM applicanttable";
  db.query(query, (err, result) => {
    if (err) {
      console.error("Error fetching applicants:", err.sqlMessage || err);
      return res.status(500).json({ error: "Database error while fetching applicants" });
    }
    res.json({ applicants: result });
  });
});

// 2. ADD APPLICANT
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

  if (!name || !policy_number || !dob || !contact_number || !email || !payee_name) {
    return res.status(400).json({ error: "Missing required applicant fields" });
  }

  const sql = `
    INSERT INTO applicanttable 
    (name, policy_number, dob, contact_number, email, incident_details, payee_name, account_number, bank_name)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(sql, [name, policy_number, dob, contact_number, email, incident_details, payee_name, account_number, bank_name], (err, result) => {
    if (err) {
      console.error("Error adding applicant:", err.sqlMessage || err);
      return res.status(500).json({ error: "Database error" });
    }
    res.status(201).json({ message: "Applicant added successfully", applicant_id: result.insertId }); 
  });
});

// 3. GET ALL CLAIMS
// app.get("/api/claims", (req, res) => {
//   const query = "SELECT * FROM claimtable";
//   db.query(query, (err, result) => {
//     if (err) {
//       console.error("Error fetching claims:", err.sqlMessage || err);
//       return res.status(500).json({ error: "Database error while fetching claims" });
//     }
//     res.json({ claims: result });
//   });
// });

// 4. ADD CLAIM
app.post("/api/claims", (req, res) => {
  const { type_of_claim, claim_date, amount_claimed, documents, applicant_id } = req.body;

  if (!type_of_claim || !claim_date || !amount_claimed || !applicant_id) {
    return res.status(400).json({ error: "Missing required claim fields" });
  }

  const query = `
    INSERT INTO claimtable (type_of_claim, claim_date, amount_claimed, documents, applicant_id)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(query, [type_of_claim, claim_date, amount_claimed, documents || "", applicant_id], (err, result) => {
    if (err) {
      console.error("Failed to save claim:", err.sqlMessage || err);
      return res.status(500).json({ error: "Failed to save claim" });
    }
    res.json({ message: "Claim saved successfully", claimId: result.insertId });
  });
});

// 5. GET APPLICANT WITH CLAIMS
app.get("/api/applicant/:id", (req, res) => {
  const applicantId = req.params.id;

  const query = `
    SELECT 
      a.id AS applicant_id,
      a.name,
      a.policy_number,
      a.dob,
      a.contact_number,
      a.email,
      a.incident_details,
      a.payee_name,
      a.account_number,
      a.bank_name,
      c.id AS claim_id,
      c.type_of_claim,
      c.claim_date,
      c.amount_claimed,
      c.documents
    FROM applicanttable a
    LEFT JOIN claimtable c 
      ON a.id = c.applicant_id
    WHERE a.id = ?
  `;

  db.query(query, [applicantId], (err, result) => {
    if (err) {
      console.error("Error fetching applicant with claims:", err.sqlMessage || err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json({ data: result });
  });
});


app.listen(8084, "0.0.0.0", () => {
  console.log("Server is running on http://localhost:8084");
});
