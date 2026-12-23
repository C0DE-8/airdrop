const pool = require("../db/connectDb");
// Middleware to verify the token
const verifyToken = (req, res, next) => {
    // Get token from the Authorization header
    const token = req.headers["authorization"]?.split(" ")[1];  // Authorization: Bearer <token>
    console.log(token)

    if (!token) {
        return res.status(401).json({ message: "Token is missing." });
    }

    // Query the database to check if the token exists
    pool.query("SELECT * FROM user_tokens WHERE token = ?", [token], (err, result) => {
    if (err) {
        console.log(token)
        console.error("Database error:", err);
        return res.status(500).json({ message: "Error verifying token." });
    }

    console.log("Query result:", result);  // Log the result to see what's returned
    if (!result || result.length === 0) {
        return res.status(401).json({ message: "Unauthorized access. Invalid token." });
    }

    next();
});

};


module.exports=verifyToken