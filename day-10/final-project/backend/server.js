
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "FacilityFlow MySQL API is running" });
});

function createCrudRoutes(path, table, fields, getQuery) {
  app.get(`/api/${path}`, async (req, res) => {
    try {
      const [rows] = await db.query(getQuery);
      res.json(rows);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post(`/api/${path}`, async (req, res) => {
    try {
      const columns = fields.map(f => f.column);
      const values = fields.map(f => req.body[f.key] ?? null);
      const marks = columns.map(() => "?").join(", ");

      const [result] = await db.query(
        `INSERT INTO ${table} (${columns.join(", ")})
         VALUES (${marks})`,
        values
      );

      res.status(201).json({
        id: result.insertId,
        message: "Record created successfully"
      });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  app.put(`/api/${path}/:id`, async (req, res) => {
    try {
      const updates = fields.map(f => `${f.column} = ?`).join(", ");
      const values = fields.map(f => req.body[f.key] ?? null);

      const [result] = await db.query(
        `UPDATE ${table} SET ${updates} WHERE id = ?`,
        [...values, req.params.id]
      );

      if (!result.affectedRows) {
        return res.status(404).json({ message: "Record not found" });
      }

      res.json({ message: "Record updated successfully" });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  app.delete(`/api/${path}/:id`, async (req, res) => {
    try {
      const [result] = await db.query(
        `DELETE FROM ${table} WHERE id = ?`,
        [req.params.id]
      );

      if (!result.affectedRows) {
        return res.status(404).json({ message: "Record not found" });
      }

      res.json({ message: "Record deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });
}

createCrudRoutes(
  "facilities",
  "facilities",
  [
    { column: "name", key: "name" },
    { column: "location", key: "location" },
    { column: "score", key: "score" },
    { column: "status", key: "status" }
  ],
  "SELECT * FROM facilities ORDER BY id"
);

createCrudRoutes(
  "staff",
  "staff",
  [
    { column: "name", key: "name" },
    { column: "email", key: "email" },
    { column: "phone", key: "phone" },
    { column: "department", key: "department" },
    { column: "role", key: "role" },
    { column: "status", key: "status" }
  ],
  "SELECT * FROM staff ORDER BY id"
);

createCrudRoutes(
  "inspections",
  "inspections",
  [
    { column: "facility_id", key: "facilityId" },
    { column: "title", key: "title" },
    { column: "inspector", key: "inspector" },
    { column: "inspection_date", key: "date" },
    { column: "status", key: "status" },
    { column: "remarks", key: "remarks" }
  ],
  `SELECT id, facility_id AS facilityId, title, inspector,
   DATE_FORMAT(inspection_date, '%Y-%m-%d') AS date,
   status, remarks FROM inspections ORDER BY id`
);

createCrudRoutes(
  "complaints",
  "complaints",
  [
    { column: "facility_id", key: "facilityId" },
    { column: "title", key: "title" },
    { column: "description", key: "description" },
    { column: "reported_by", key: "reportedBy" },
    { column: "complaint_date", key: "date" },
    { column: "priority", key: "priority" },
    { column: "status", key: "status" }
  ],
  `SELECT id, facility_id AS facilityId, title, description,
   reported_by AS reportedBy,
   DATE_FORMAT(complaint_date, '%Y-%m-%d') AS date,
   priority, status FROM complaints ORDER BY id`
);

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await db.query("SELECT 1");
    console.log("MySQL connected successfully");

    app.listen(PORT, () => {
      console.log(`FacilityFlow API running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("MySQL connection failed:", error.message);
    process.exit(1);
  }
}

startServer();
