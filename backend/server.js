
const express = require("express");
const bodyParser = require("body-parser");
const path = require('path');
const cors = require("cors");
const airdropRoute=require("./routes/airdrop")

const app = express();
const PORT =5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


//endpoints
app.use("/api/airdrop", airdropRoute)

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
