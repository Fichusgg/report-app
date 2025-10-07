const express = require("express");
const bodyParser = require("body-parser");
require("dotenv").config();

const reportRoutes = require("./routes/reports");

const app = express();
app.use(bodyParser.json());
app.use(express.static("frontend")); // serve frontend files

// Routes
app.use("/api/reports", reportRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
