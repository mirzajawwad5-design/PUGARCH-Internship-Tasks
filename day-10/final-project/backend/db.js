
const mysql = require("mysql2/promise");
require("dotenv").config();

const host = process.env.DB_HOST || "localhost";
const useSsl = process.env.DB_SSL === "true";
const isLocalHost = host === "localhost" || host === "127.0.0.1";

const pool = mysql.createPool({
  host,
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || "facilityflow_db",
  port: Number(process.env.DB_PORT) || 3306,
  ...(useSsl
    ? {
        ssl: {
          minVersion: "TLSv1.2",
          rejectUnauthorized: process.env.DB_SSL_REJECT_UNAUTHORIZED !== "false"
        }
      }
    : isLocalHost
      ? { allowPublicKeyRetrieval: true }
      : {}),
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

module.exports = pool;
