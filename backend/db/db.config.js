import "dotenv/config";
import mysql from "mysql2/promise";

const isLocalDb =
  process.env.DB_HOST === "127.0.0.1" || process.env.DB_HOST === "localhost";

const db = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 4000),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  enableKeepAlive: true,
  ssl: isLocalDb
    ? undefined
    : { minVersion: "TLSv1.2", rejectUnauthorized: true },
});

export default db;
