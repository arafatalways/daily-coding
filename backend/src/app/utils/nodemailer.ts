import nodemailer from "nodemailer";
import { envVars } from "../config/env";
import { generateOTP } from "./generateOtp";

export const sendOtpMail = async () => {
  const otp = generateOTP();

  const transporter = nodemailer.createTransport({
    host: envVars.EMAIL.SMTP_HOST,
    port: envVars.EMAIL.SMTP_PORT,
    secure: false, // true for 465, false for other ports
    auth: {
      user: envVars.EMAIL.SMTP_USERNAME,
      pass: envVars.EMAIL.SMTP_PASS,
    },
  } as nodemailer.TransportOptions);

  const info = await transporter.sendMail({
    from: envVars.EMAIL.SMTP_USERNAME,
    to: "mdfahad19537@gmail.com",
    subject: "Reset Password OTP",
    text: `Your OTP is ${otp}`,
    html: `<b>Your OTP is ${otp}</b>`,
  });

  console.log("Message sent:", info.messageId);
};
