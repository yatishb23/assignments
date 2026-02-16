const mysql = require("mysql2/promise");
const fs = require("fs");
require("dotenv").config();

const connetion = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

try{
    connetion.getConnection().then(() => {
        console.log("Database connected successfully");
    }).catch((error) => {
        console.error("Database Connection Error:", error);
        process.exit(1);
    });
}
catch(error){
  console.error("Database Connection Error:", error);
  process.exit(1);
}

module.exports = connetion;
