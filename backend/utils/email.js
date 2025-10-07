// backend/utils/email.js
const sgMail = require("@sendgrid/mail");
require("dotenv").config();

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

async function sendReport(report) {
  const msg = {
    to: process.env.COUNSEL_EMAIL,
    from: process.env.FROM_EMAIL, // must be a verified sender in SendGrid
    subject: `New Report #${report.id}`,
    text: `
        Name: ${report.name || "Anonymous"}
        Email: ${report.email || "N/A"}
        Report:
            ${report.report_text}
        Address: ${report.address || "N/A"}
        Submitted at: ${report.created_at}
        `
  };
  
  try {
    const info = await sgMail.send(msg);
    console.log("Email sent:", info);
    return info;
  } catch (err) {
    console.error("SendGrid error:", err);
    throw err; // throw error so controller can handle
  }
}

module.exports = { sendReport };
