const db = require("../db/dataBase");
const email = require("../utils/email");

// Create new report
exports.createReport = (req, res) => {
  const { name, email: reporterEmail, report_text, address } = req.body;
  
  db.run(
    "INSERT INTO reports (name, email, address, report_text) VALUES (?, ?, ?, ?)",
    [name || null, reporterEmail || null, address || null, report_text],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ id: this.lastID });
    }
  );
};


// Get all reports
exports.getReports = (req, res) => {
  db.all("SELECT * FROM reports ORDER BY created_at DESC", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
};

// Send email for a report
exports.emailReport = (req, res) => {
  const reportId = req.params.id;
  db.get("SELECT * FROM reports WHERE id = ?", [reportId], (err, report) => {
    if (err || !report) return res.status(404).json({ error: "Report not found" });

    email.sendReport(report, (err) => {
      if (err) return res.status(500).json({ error: "Email failed" });
      res.json({ success: true, message: "Email sent" });
    });
  });
};

// Update report (name, email, address, report_text, status)
exports.updateReport = (req, res) => {
  const reportId = req.params.id;
  const { name, email: reporterEmail, address, report_text, status } = req.body;

  db.run(
    "UPDATE reports SET name = ?, email = ?, address = ?, report_text = ?, status = ? WHERE id = ?",
    [name || null, reporterEmail || null, address || null, report_text || null, status || 'Pending', reportId],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      if (this.changes === 0) return res.status(404).json({ error: "Report not found" });
      res.json({ success: true, message: "Report updated" });
    }
  );
};

// Delete report
exports.deleteReport = (req, res) => {
  const reportId = req.params.id;

  db.run("DELETE FROM reports WHERE id = ?", [reportId], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0) return res.status(404).json({ error: "Report not found" });
    res.json({ success: true, message: "Report deleted" });
  });
};
