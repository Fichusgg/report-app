const sqlite3 = require("sqlite3").verbose();
const db = new sqlite3.Database("./backend/db/database.sqlite");

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS reports (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT,
    report_text TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    address TEXT,
    status TEXT DEFAULT 'Pending'
  )`);
});

module.exports = db;
