import express from "express";
import mysql from "mysql";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());


const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "insuranceapp"
});


db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
    return;
  }
  console.log(" Connected to MySQL database");
});


app.get("/api/data", (req, res) => {
  const query = "SELECT * FROM claims";
  db.query(query, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err });
    }
    res.json({ claims: result });
  });
});


app.get("/api/applicants", (req, res) => {
  const query = "SELECT * FROM applicanttable";
  db.query(query, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err });
    }
    res.json({ applicants: result });
  });
});


app.post("/api/applicant", (req, res) => {
  const { name, policy_number, dob, email, incident_details } = req.body;

  const query = `
    INSERT INTO applicanttable (name, policy_number, dob, email, incident_details)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(query, [name, policy_number, dob, email, incident_details], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Failed to save applicant" });
    }
    res.json({ message: "Applicant saved successfully", applicantId: result.insertId });
  });
});


app.post("/api/payment", (req, res) => {
  const { applicant_id, payee_name, bank_account_number, bank_name } = req.body;

  const query = `
    INSERT INTO payment (applicant_id, payee_name, bank_account_number, bank_name)
    VALUES (?, ?, ?, ?)
  `;

  db.query(query, [applicant_id, payee_name, bank_account_number, bank_name], (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Failed to save payment" });
    }
    res.json({ message: "Payment saved successfully" });
  });
});

// Start Server
app.listen(8084, () => {
  console.log("Server is running on http://localhost:8084");
});
