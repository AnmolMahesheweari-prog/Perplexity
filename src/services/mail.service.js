const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    type: "OAuth2",
    user: process.env.GOOGLE_USER,
    clientId: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    refreshToken: process.env.GOOGLE_REFRESH_TOKEN,
  },
});

async function sendEmail({ to, subject, html, text }) {
  try {
    const verify = await transporter.verify();
    console.log("Transporter verified:", verify);

    const detail = await transporter.sendMail({
      from: process.env.GOOGLE_USER,
      to,
      subject,
      html,
      text,
    });

    console.log("Email accepted:", detail.accepted);
    console.log("Email rejected:", detail.rejected);
    console.log("Message ID:", detail.messageId);

    return detail;
  } catch (error) {
    console.error("MAIL ERROR:", error.message);
    console.error("ERROR CODE:", error.code);
    console.error("ERROR RESPONSE:", error.response);
    throw error;
  }
}

module.exports = sendEmail;
