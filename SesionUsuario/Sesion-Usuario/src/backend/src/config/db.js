import mysql from "mysql2/promise";
import "dotenv/config";
import dotenv from "dotenv";

dotenv.config({
  path: "src/backend/.env"
});

// Realizar la coneccion con la base de datos de ususarios y solo con esa basse de datos
// Cada 
const db_users = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,

  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});


export default db_users;


