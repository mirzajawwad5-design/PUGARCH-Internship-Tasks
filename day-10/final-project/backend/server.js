
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./db");

const app = express();

const normalizeOrigin = (value) => value.trim().replace(/\/+$/, "");

const configuredOrigins = (process.env.FRONTEND_URL || "")
  .split(",")
  .map(normalizeOrigin)
  .filter(Boolean);

const allowedOrigins = new Set([
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  ...configuredOrigins
]);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin) {
        return callback(null, true);
      }

      const normalized = normalizeOrigin(origin);
      if (allowedOrigins.has(normalized)) {
        return callback(null, true);
      }

      return callback(null, false);
    },
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type"]
  })
);

app.use(express.json());

const DB_UNAVAILABLE_CODES = new Set([
  "ECONNREFUSED",
  "ENOTFOUND",
  "ETIMEDOUT",
  "ECONNRESET",
  "PROTOCOL_CONNECTION_LOST"
]);

function handleDbError(res, error) {
  if (DB_UNAVAILABLE_CODES.has(error.code)) {
    return res.status(503).json({
      message: "Database is not connected yet. Please configure cloud MySQL."
    });
  }
  return res.status(500).json({ message: error.message });
}

app.get("/", async (req, res) => {
  try {
    await db.query("SELECT 1");
    res.json({
      message: "FacilityFlow MySQL API is running",
      database: "connected"
    });
  } catch (error) {
    res.json({
      message: "FacilityFlow MySQL API is running",
      database: "disconnected"
    });
  }
});

function createCrudRoutes(path, table, fields, baseSelect) {
  app.get(`/api/${path}`, async (req, res) => {
    try {
      const [rows] = await db.query(`${baseSelect} ORDER BY id`);
      res.json(rows);
    } catch (error) {
      handleDbError(res, error);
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

      const [rows] = await db.query(`${baseSelect} WHERE id = ?`, [
        result.insertId
      ]);

      res.status(201).json(rows[0] || { id: result.insertId });
    } catch (error) {
      handleDbError(res, error);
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

      const [rows] = await db.query(`${baseSelect} WHERE id = ?`, [
        req.params.id
      ]);

      res.json(rows[0] || { message: "Record updated successfully" });
    } catch (error) {
      handleDbError(res, error);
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
      handleDbError(res, error);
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
  "SELECT * FROM facilities"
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
  "SELECT * FROM staff"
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
   status, remarks FROM inspections`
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
   priority, status FROM complaints`
);

const PORT = process.env.PORT || 5000;

async function startServer() {
  app.listen(PORT, () => {
    console.log(`FacilityFlow API running at http://localhost:${PORT}`);
  });

  try {
    await db.query("SELECT 1");
    console.log("MySQL connected successfully");
  } catch (error) {
    console.warn(
      "MySQL not connected yet (server started in DB-pending mode):",
      error.message
    );
  }
}

startServer();
