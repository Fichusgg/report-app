const sgMail = require("@sendgrid/mail");
require("dotenv").config();

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

async function testSend() {
  const msg = {
    to: process.env.COUNSEL_EMAIL,
    from: { email: process.env.FROM_EMAIL, name: "Report System" }, // verified sender
    subject: "Test Report Email",
    text: "This is a test email to check SendGrid integration."
  };

  try {
    const res = await sgMail.send(msg);
    console.log("SendGrid response:", res);
  } catch (err) {
    console.error("SendGrid full error:", err.response ? err.response.body : err);
  }
}

testSend();
