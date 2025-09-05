import express from "express";
import mysql from "mysql";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(
  cors({
    origin: ["http://localhost:5173"], // frontend
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "insuranceapplication",
});

db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
    return;
  }
  console.log(" Connected to MySQL database");
});

// ✅ API: Get the last applicant_id (highest one)
app.get("/api/applicants/check", (req, res) => {
  db.query(
    "SELECT applicant_id FROM applicanttable ORDER BY applicant_id DESC LIMIT 1",
    (err, result) => {
      if (err) {
        console.error("DB Error (last-id):", err);
        return res.status(500).json({ error: err.sqlMessage });
      }
      if (result.length === 0) {
        return res.json({ lastId: "AID000" });
      }
      res.json({ lastId: result[0].applicant_id });
    }
  );
});

// ✅ Add applicant + claims
app.post("/api/applicant", (req, res) => {
  const { applicant, claims } = req.body;

  const required = [
    "applicant_id",
    "name",
    "policy_number",
    "dob",
    "contact_number",
    "email",
    "payee_name",
  ];
  for (let field of required) {
    if (!applicant?.[field]) {
      return res.status(400).json({ error: `Missing ${field}` });
    }
  }

  const applicantSql = `
    INSERT INTO applicanttable 
    (applicant_id, name, policy_number, dob, contact_number, email, incident_details, payee_name, account_number, bank_name)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(applicantSql, Object.values(applicant), (err) => {
    if (err) {
      console.error("DB Error (insert applicant):", err);
      return res
        .status(500)
        .json({ error: "Applicant insert error", details: err.sqlMessage });
    }

    if (Array.isArray(claims) && claims.length) {
      const claimSql = `
        INSERT INTO claimtable (applicant_id, type_of_claim, claim_date, amount_claimed, documents)
        VALUES ?
      `;
      const claimValues = claims.map((c) => [
        applicant.applicant_id,
        c.type_of_claim,
        c.claim_date,
        c.amount_claimed,
        c.documents || "",
      ]);

      db.query(claimSql, [claimValues], (err, result) => {
        if (err) {
          console.error("DB Error (insert claims):", err);
          return res
            .status(500)
            .json({ error: "Claim insert error", details: err.sqlMessage });
        }
        res.status(201).json({
          message: "Applicant & Claims saved",
          applicant_id: applicant.applicant_id,
          claims: result.affectedRows,
        });
      });
    } else {
      res.status(201).json({
        message: "Applicant saved (no claims)",
        applicant_id: applicant.applicant_id,
      });
    }
  });
});

// ✅ View applicant + claims
app.get("/api/applicantView/:applicant_id", (req, res) => {
  const { applicant_id } = req.params;

  const applicantSql = "SELECT * FROM applicanttable WHERE applicant_id = ?";
  const claimSql = "SELECT * FROM claimtable WHERE applicant_id = ?";

  db.query(applicantSql, [applicant_id], (err, applicantResult) => {
    if (err) {
      console.error("DB Error (fetch applicant):", err);
      return res
        .status(500)
        .json({ error: "Applicant fetch error", details: err.sqlMessage });
    }
    if (applicantResult.length === 0) {
      return res.status(404).json({ error: "Applicant not found" });
    }

    db.query(claimSql, [applicant_id], (err, claimResult) => {
      if (err) {
        console.error("DB Error (fetch claims):", err);
        return res
          .status(500)
          .json({ error: "Claims fetch error", details: err.sqlMessage });
      }

      res.json({
        applicant: applicantResult[0],
        claims: claimResult,
      });
    });
  });
});

// ✅ Update applicant + claims
app.put("/api/applicant/:applicant_id", (req, res) => {
  const { applicant_id } = req.params;
  const { applicant, claims } = req.body;

  if (!applicant_id) {
    return res.status(400).json({ error: "Applicant ID is required" });
  }

  const applicantSql = `
    UPDATE applicanttable
    SET name = ?, policy_number = ?, dob = ?, contact_number = ?, email = ?, incident_details = ?, payee_name = ?, account_number = ?, bank_name = ?
    WHERE applicant_id = ?
  `;
  const applicantValues = [
    applicant.name,
    applicant.policy_number,
    applicant.dob,
    applicant.contact_number,
    applicant.email,
    applicant.incident_details,
    applicant.payee_name,
    applicant.account_number,
    applicant.bank_name,
    applicant_id,
  ];

  db.query(applicantSql, applicantValues, (err) => {
    if (err) {
      console.error("DB Error (update applicant):", err);
      return res
        .status(500)
        .json({ error: "Applicant update error", details: err.sqlMessage });
    }

    const deleteClaimSql = "DELETE FROM claimtable WHERE applicant_id = ?";
    db.query(deleteClaimSql, [applicant_id], (err) => {
      if (err) {
        console.error("DB Error (delete claims):", err);
        return res
          .status(500)
          .json({ error: "Claim delete error", details: err.sqlMessage });
      }

      if (Array.isArray(claims) && claims.length) {
        const insertClaimSql = `
          INSERT INTO claimtable (applicant_id, type_of_claim, claim_date, amount_claimed, documents)
          VALUES ?
        `;
        const claimValues = claims.map((c) => [
          applicant_id,
          c.type_of_claim,
          c.claim_date,
          c.amount_claimed,
          c.documents || "",
        ]);

        db.query(insertClaimSql, [claimValues], (err, result) => {
          if (err) {
            console.error("DB Error (insert claims):", err);
            return res
              .status(500)
              .json({ error: "Claim insert error", details: err.sqlMessage });
          }
          res.json({
            message: "Applicant & Claims updated successfully",
            affectedClaims: result.affectedRows,
          });
        });
      } else {
        res.json({ message: "Applicant updated (no claims provided)" });
      }
    });
  });
});

// ✅ Delete applicant + claims
app.delete("/api/deleteapplicant/:applicant_id", (req, res) => {
  const { applicant_id } = req.params;

  const deleteClaimsSql = "DELETE FROM claimtable WHERE applicant_id = ?";
  db.query(deleteClaimsSql, [applicant_id], (err) => {
    if (err) {
      console.error("DB Error (delete claims):", err);
      return res
        .status(500)
        .json({ error: "Failed to delete claims", details: err.sqlMessage });
    }

    const deleteApplicantSql =
      "DELETE FROM applicanttable WHERE applicant_id = ?";
    db.query(deleteApplicantSql, [applicant_id], (err, result) => {
      if (err) {
        console.error("DB Error (delete applicant):", err);
        return res
          .status(500)
          .json({ error: "Failed to delete applicant", details: err.sqlMessage });
      }
      if (result.affectedRows === 0) {
        return res.status(404).json({ error: "Applicant not found" });
      }

      res.json({ message: `Applicant ${applicant_id} deleted successfully` });
    });
  });
});

// ✅ Run backend
const PORT = 8081;
app.listen(PORT, () => console.log(` Server running on port ${PORT}`));
