const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gamil",
  auth: {
    user: process.env.GOOGLE_USER,
    clientId: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    refreshToken: process.env.GOOGLE_REFRESH_TOKEN,
  },
});

transporter
  .verify()
  .then(() => {
    console.log("email, transporter ready");
  })
  .catch((err) => {
    console.error(err);
  });

export async function sendEmail({ to, subject, html, text }) {
  const mailOpation = {
    from: process.env.GOOGLE_USER,
    to,
    subject,
    html,
    text,
  };

  const detail = await transporter.sendEmail(mailOpation);
  console.log("email send", detail);
}
