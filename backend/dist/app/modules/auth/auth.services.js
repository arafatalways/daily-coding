"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthServices = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const user_model_js_1 = require("../user/user.model.js");
const accessToken_js_1 = require("../../utils/accessToken.js");
const generateOtp_js_1 = require("../../utils/generateOtp.js");
const password_js_1 = require("../../utils/password.js");
const nodemailer_js_1 = require("../../utils/nodemailer.js");
const login = async (payload, res) => {
    const { email, password } = payload;
    const isUserExist = await user_model_js_1.userModel.findOne({ email });
    if (!isUserExist) {
        res.status(400).json({
            status: "error",
            // message: "user doesn't exist",
            message: "email doesn't match",
        });
    }
    const isPasswordMatch = await bcryptjs_1.default.compare(password, isUserExist?.password);
    if (!isPasswordMatch) {
        res.status(400).json({
            status: "error",
            // message: "user doesn't exist",
            message: "password doesn't match",
        });
    }
    const tokenPayload = {
        name: isUserExist?.name,
        email: isUserExist?.email,
        avatar: isUserExist?.avatar,
        isVerified: isUserExist?.isVerified,
        isPremium: isUserExist?.isPremium,
    };
    const accessToken = (0, accessToken_js_1.createAccessToken)(tokenPayload);
    res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: false,
    });
    return {
        accessToken,
    };
};
const me = async (req, res) => {
    const isAccessToken = req.cookies.accessToken;
    if (!isAccessToken) {
        res.status(401).json({
            status: "error",
            message: "user is not logged in",
        });
    }
    const isVerified = (0, accessToken_js_1.verifyAccessToken)(isAccessToken);
    return isVerified;
};
const sendOtp = async (req, res) => {
    console.log(req.body);
    const user = await user_model_js_1.userModel.findOne({ email: req.body.email });
    const otp = (0, generateOtp_js_1.generateOTP)();
    if (!user) {
        res.status(401).json({
            status: "error",
            message: "user doesn't exist",
        });
    }
    // Send Email to this user;
    const updateUser = await user_model_js_1.userModel.updateOne({ email: user?.email }, { $set: { otp } });
    const accessToken = (0, accessToken_js_1.createShortAccessToken)({
        email: user?.email,
    });
    (0, nodemailer_js_1.sendOtpMail)();
    res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: false,
    });
};
const verifyOtp = async (req, res) => {
    const isAccessToken = req.cookies.accessToken;
    if (!isAccessToken) {
        res.status(401).json({
            status: "error",
            message: "Invalid User",
        });
    }
    const isVerified = (0, accessToken_js_1.verifyAccessToken)(isAccessToken);
    if (!isVerified) {
        res.status(401).json({
            status: "error",
            message: "Unauthorize user",
        });
    }
    const user = await user_model_js_1.userModel.findOne({
        email: isVerified.email,
    });
    if (!user) {
        res.status(401).json({
            status: "error",
            message: "user doesn't exist",
        });
    }
    if (user?.otp != req.body.otp) {
        res.status(401).json({
            status: "error",
            message: "OTP does not match",
        });
    }
    const tokenPayload = {
        name: user?.name,
        email: user?.email,
        avatar: user?.avatar,
        isVerified: user?.isVerified,
        isPremium: user?.isPremium,
        role: user?.role,
    };
    const accessToken = (0, accessToken_js_1.createAccessToken)(tokenPayload);
    res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: false,
    });
};
const updatePassword = async (req, res) => {
    const isAccessToken = req.cookies.accessToken;
    if (!isAccessToken) {
        res.status(401).json({
            status: "error",
            message: "Invalid User",
        });
    }
    const isVerified = (0, accessToken_js_1.verifyAccessToken)(isAccessToken);
    if (!isVerified) {
        res.status(401).json({
            status: "error",
            message: "Unauthorize user",
        });
    }
    const user = await user_model_js_1.userModel.findOne({
        email: isVerified.email,
    });
    if (!user) {
        res.status(401).json({
            status: "error",
            message: "user doesn't exist",
        });
    }
    await user_model_js_1.userModel.findByIdAndUpdate(user?._id, {
        password: await (0, password_js_1.encryptPassword)(req.body.password),
        otp: null,
    });
    res.clearCookie("accessToken");
};
exports.AuthServices = {
    login,
    me,
    sendOtp,
    verifyOtp,
    updatePassword,
};
//# sourceMappingURL=auth.services.js.map