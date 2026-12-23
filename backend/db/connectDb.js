const mysql = require("mysql");

// Create a connection pool
const pool = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "",
    database: "airdropDb",
    port: 3306,
    connectionLimit: 10, // Number of connections in the pool
});

// Test the connection pool
pool.getConnection((err, connection) => {
    if (err) {
        console.error('Database connection failed:', err.message);
    } else {
        console.log('Connected to the MySQL database.');
        connection.release(); // Release the connection back to the pool
    }
});

// Export the pool for queries
module.exports = pool;
