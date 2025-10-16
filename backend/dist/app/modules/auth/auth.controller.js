"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const catchAsync_js_1 = __importDefault(require("../../utils/catchAsync.js"));
const http_status_codes_1 = __importDefault(require("http-status-codes"));
const auth_services_js_1 = require("./auth.services.js");
const login = (0, catchAsync_js_1.default)(async (req, res, next) => {
    const data = await auth_services_js_1.AuthServices.login(req.body, res);
    res.status(http_status_codes_1.default.CREATED).json({
        status: "success",
        message: "user logged in successfully",
        data,
    });
});
const me = (0, catchAsync_js_1.default)(async (req, res, next) => {
    const data = await auth_services_js_1.AuthServices.me(req, res);
    res.status(http_status_codes_1.default.CREATED).json({
        status: "success",
        message: "user is logged in",
        data,
    });
});
const logout = (0, catchAsync_js_1.default)(async (req, res, next) => {
    res.clearCookie("accessToken");
    res.status(http_status_codes_1.default.CREATED).json({
        status: "success",
        message: "user logged out successfully",
    });
});
const sendOtp = (0, catchAsync_js_1.default)(async (req, res, next) => {
    const otpSend = await auth_services_js_1.AuthServices.sendOtp(req, res);
    res.status(http_status_codes_1.default.CREATED).json({
        status: "success",
        message: "OTP sent successfully",
    });
});
const verifyOtp = (0, catchAsync_js_1.default)(async (req, res, next) => {
    const otpSend = await auth_services_js_1.AuthServices.verifyOtp(req, res);
    res.status(http_status_codes_1.default.CREATED).json({
        status: "success",
        message: "OTP verified successfully",
    });
});
const updatePassword = (0, catchAsync_js_1.default)(async (req, res, next) => {
    const otpSend = await auth_services_js_1.AuthServices.updatePassword(req, res);
    res.status(http_status_codes_1.default.CREATED).json({
        status: "success",
        message: "Password updated successfully",
    });
});
exports.AuthController = {
    login,
    me,
    logout,
    sendOtp,
    verifyOtp,
    updatePassword,
};
//# sourceMappingURL=auth.controller.js.map