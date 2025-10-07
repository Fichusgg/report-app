const express = require("express");
const router = express.Router();
const reportController = require("../controllers/reportController");

// Routes
router.post("/", reportController.createReport);        // Submit new report
router.get("/", reportController.getReports);           // List all reports
router.post("/:id/email", reportController.emailReport); // Send email
router.put("/:id", reportController.updateReport);      // Update report
router.delete("/:id", reportController.deleteReport);   // Delete report

module.exports = router;
