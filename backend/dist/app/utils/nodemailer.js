"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendOtpMail = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
const env_1 = require("../config/env");
const generateOtp_1 = require("./generateOtp");
const sendOtpMail = async () => {
    const otp = (0, generateOtp_1.generateOTP)();
    const transporter = nodemailer_1.default.createTransport({
        host: env_1.envVars.EMAIL.SMTP_HOST,
        port: env_1.envVars.EMAIL.SMTP_PORT,
        secure: false, // true for 465, false for other ports
        auth: {
            user: env_1.envVars.EMAIL.SMTP_USERNAME,
            pass: env_1.envVars.EMAIL.SMTP_PASS,
        },
    });
    const info = await transporter.sendMail({
        from: env_1.envVars.EMAIL.SMTP_USERNAME,
        to: "mdfahad19537@gmail.com",
        subject: "Reset Password OTP",
        text: `Your OTP is ${otp}`,
        html: `<b>Your OTP is ${otp}</b>`,
    });
    console.log("Message sent:", info.messageId);
};
exports.sendOtpMail = sendOtpMail;
//# sourceMappingURL=nodemailer.js.map