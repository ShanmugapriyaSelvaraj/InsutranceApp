import express from 'express';
import mysql from 'mysql';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

// MySQL connection 
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'insuranceapp'
});

db.connect((err) => {
  if (err) {
    console.log("Database connection failed:", err);
  } else {
    console.log("Connected to MySQL database");
  }
});

// Get all applicants
app.get('/applicant', (req, res) => {
  const sql = "SELECT * FROM applicant";
  db.query(sql, (err, result) => {
    if (err) return res.json({ Message: "Error inside the server" });
    return res.json(result);
  });
});

// Add new applicant
app.post('/applicant', (req, res) => {
  const sql = "INSERT INTO applicant (name, dob, policy_number, contact_number, email_address, incident_detail) VALUES (?, ?, ?, ?, ?, ?)";
  const values = [
    req.body.name,
    req.body.dob,
    req.body.policy_number,
    req.body.contact_number,
    req.body.email_address,
    req.body.incident_detail
  ];

  db.query(sql, values, (err, result) => {
    if (err) return res.json({ Message: "Error inserting data", error: err });
    return res.json({ Message: "Applicant added successfully", result });
  });
});

// Start server
app.listen(8084, () => {
  console.log("App is running on http://localhost:8084");
});
