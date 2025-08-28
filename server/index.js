import express from "express";
import mysql from "mysql";
import cors from "cors";

const app = express();
app.use(express.json());

<<<<<<< Updated upstream
// MySQL connection 
=======

app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true
}));

// MySQL connection
>>>>>>> Stashed changes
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

<<<<<<< Updated upstream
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
=======
// GET ALL APPLICANTS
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

// ADD APPLICANT + MULTIPLE CLAIMS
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
    claims, 
  } = req.body;

  if (!name || !policy_number || !dob || !contact_number || !email || !payee_name) {
    return res.status(400).json({ error: "Missing required applicant fields" });
  }

  // Insert Applicant
  const applicantSql = `
    INSERT INTO applicanttable 
    (name, policy_number, dob, contact_number, email, incident_details, payee_name, account_number, bank_name)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    applicantSql,
    [name, policy_number, dob, contact_number, email, incident_details, payee_name, account_number, bank_name],
    (err, applicantResult) => {
      if (err) {
        console.error("Error adding applicant:", err.sqlMessage || err);
        return res.status(500).json({ error: "Database error in applicant insert" });
      }

      const applicantId = applicantResult.insertId;

      // Insert Multiple Claims (if any)
      if (Array.isArray(claims) && claims.length > 0) {
        const claimSql = `
          INSERT INTO claimtable (type_of_claim, claim_date, amount_claimed, documents, applicant_id)
          VALUES ?
        `;

        const claimValues = claims.map(c => [
          c.type_of_claim,
          c.claim_date,
          c.amount_claimed,
          c.documents || "",
          applicantId,
        ]);

        db.query(claimSql, [claimValues], (err, claimResult) => {
          if (err) {
            console.error("Error adding claims:", err.sqlMessage || err);
            return res.status(500).json({ error: "Database error in claim insert" });
          }

          res.status(201).json({
            message: "Applicant & Claims saved successfully",
            applicant_id: applicantId,
            claims_inserted: claimResult.affectedRows,
          });
        });
      } else {
        // If no claims provided
        res.status(201).json({
          message: "Applicant saved successfully (no claims added)",
          applicant_id: applicantId,
        });
      }
    }
  );
});




// GET APPLICANT WITH CLAIMS
app.get("/api/applicant/:id/claims", (req, res) => {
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

    if (result.length === 0) return res.status(404).json({ error: "Applicant not found" });

    const applicant = {
      id: result[0].applicant_id,
      name: result[0].name,
      policy_number: result[0].policy_number,
      dob: result[0].dob,
      contact_number: result[0].contact_number,
      email: result[0].email,
      incident_details: result[0].incident_details,
      payee_name: result[0].payee_name,
      account_number: result[0].account_number,
      bank_name: result[0].bank_name,
    };

    const claims = result
      .filter(r => r.claim_id != null)
      .map(r => ({
        claim_id: r.claim_id,
        type_of_claim: r.type_of_claim,
        claim_date: r.claim_date,
        amount_claimed: r.amount_claimed,
        documents: r.documents
      }));

    res.json({ applicant, claims });
  });
});

// UPDATE APPLICANT & MULTIPLE CLAIMS BY ID
app.put("/api/updateApplicantID/:id", (req, res) => {
  const { id } = req.params;
  const data = req.body; // { applicant fields + claims: [...] }

  db.beginTransaction((err) => {
    if (err) {
      console.error("Transaction error:", err);
      return res.status(500).json({ error: "Transaction start failed" });
    }

    // 1. Update applicant details
    const applicantSql = `
      UPDATE applicanttable 
      SET name = ?, policy_number = ?, dob = ?, contact_number = ?, 
          email = ?, incident_details = ?, payee_name = ?, 
          account_number = ?, bank_name = ?
      WHERE id = ?
    `;
    const applicantValues = [
      data.name,
      data.policy_number,
      data.dob,
      data.contact_number,
      data.email,
      data.incident_details,
      data.payee_name,
      data.account_number,
      data.bank_name,
      id,
    ];

    db.query(applicantSql, applicantValues, (err) => {
      if (err) {
        return db.rollback(() => {
          console.error("Applicant update failed:", err);
          res.status(500).json({ error: "Applicant update failed" });
        });
      }

      // 2. Handle multiple claims
      // For simplicity, we can delete existing claims and insert new ones
      const deleteClaimsSql = `DELETE FROM claimtable WHERE applicant_id = ?`;
      db.query(deleteClaimsSql, [id], (err) => {
        if (err) {
          return db.rollback(() => {
            console.error("Deleting old claims failed:", err);
            res.status(500).json({ error: "Deleting old claims failed" });
          });
        }

        // Insert new claims
        const insertClaimsSql = `
          INSERT INTO claimtable (applicant_id, type_of_claim, claim_date, amount_claimed, documents)
          VALUES ?
        `;
        const claimValues = data.claims.map(c => [
          id,
          c.type_of_claim,
          c.claim_date,
          c.amount_claimed,
          c.documents,
        ]);

        if (claimValues.length === 0) {
          // No claims to insert, commit only applicant
          return db.commit((err) => {
            if (err) return db.rollback(() => res.status(500).json({ error: "Commit failed" }));
            res.json({ message: "Applicant updated, no claims provided" });
          });
        }

        db.query(insertClaimsSql, [claimValues], (err) => {
          if (err) {
            return db.rollback(() => {
              console.error("Inserting claims failed:", err);
              res.status(500).json({ error: "Inserting claims failed" });
            });
          }

          // Commit transaction
          db.commit((err) => {
            if (err) {
              return db.rollback(() => {
                console.error("Commit failed:", err);
                res.status(500).json({ error: "Commit failed" });
              });
            }
            res.json({ message: "Applicant & claims updated successfully" });
          });
        });
      });
    });
  });
});
// DELETE APPLICANT & THEIR CLAIMS BY ID
app.delete("/api/deleteApplicantID/:id", (req, res) => {
  const { id } = req.params;

  db.beginTransaction(err => {
    if (err) {
      console.error("Transaction error:", err);
      return res.status(500).json({ error: "Transaction start failed" });
    }

    // 1. Delete all claims for this applicant
    const deleteClaimsSql = "DELETE FROM claimtable WHERE applicant_id = ?";
    db.query(deleteClaimsSql, [id], (err) => {
      if (err) {
        return db.rollback(() => {
          console.error("Error deleting claims:", err);
          res.status(500).json({ error: "Failed to delete claims" });
        });
      }

      // 2. Delete applicant
      const deleteApplicantSql = "DELETE FROM applicanttable WHERE id = ?";
      db.query(deleteApplicantSql, [id], (err) => {
        if (err) {
          return db.rollback(() => {
            console.error("Error deleting applicant:", err);
            res.status(500).json({ error: "Failed to delete applicant" });
          });
        }

        // Commit transaction
        db.commit(err => {
          if (err) {
            return db.rollback(() => {
              console.error("Commit failed:", err);
              res.status(500).json({ error: "Commit failed" });
            });
          }

          res.json({ message: "Applicant and all associated claims deleted successfully" });
        });
      });
    });
  });
});
// server in
app.listen(8084, "0.0.0.0", () => {
  console.log("Server is running on http://localhost:8084");
>>>>>>> Stashed changes
});
