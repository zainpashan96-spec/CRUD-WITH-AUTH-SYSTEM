import nodemailer from "nodemailer";
import config from "../config/config.js";

const transporter = new nodemailer.createTransport({
  service: "gmail",
  auth: {
    type: "OAUTH2",
    user: config.GOOGLE_USER,
    clientId: config.GOOGLE_CLIENT_ID,
    clientSecret: config.GOOGLE_CLIENT_SECRET,
    refreshToken: config.GOOGLE_REFRESH_TOKEN,
  }
})

transporter.verify((error, success) => {
  if (error) {
    console.log("Error:", error);
  } else {
    console.log("OTP send successfully");
  }
})

export const sendMail = async (from, subject, text, html) => {
  try {
    const info = await transporter.sendMail({
      to: `CRUD APP <${config.GOOGLE_USER}>`,
      from,
      subject,
      text,
      html,
    })
  } catch (error) {
    console.log("Error:", error);
  }
}