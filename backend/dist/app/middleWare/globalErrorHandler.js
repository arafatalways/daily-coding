"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.globalErrorHandler = void 0;
const http_status_codes_1 = __importDefault(require("http-status-codes"));
const globalErrorHandler = (err, req, res, next) => {
    // যদি headers আগেই পাঠানো হয়ে যায়, তাহলে আবার response দিও না
    if (res.headersSent) {
        return next(err);
    }
    const statusCode = err.statusCode || http_status_codes_1.default.INTERNAL_SERVER_ERROR;
    const responseError = {
        status: "error",
        message: "",
        errors: err,
    };
    // 🧩 Zod Error Check
    if (err.name === "ZodError") {
        try {
            const parsedErrors = JSON.parse(err.message).map((error) => ({
                path: error.path[0],
                message: error.message,
            }));
            responseError.message = "Validation Error";
            responseError.errors = parsedErrors;
        }
        catch (parseError) {
            responseError.message = "Invalid Zod Error Format";
        }
    }
    else {
        // Generic error message
        responseError.message =
            err.message || "Something went wrong on the server!";
    }
    res.status(statusCode).json(responseError);
};
exports.globalErrorHandler = globalErrorHandler;
//# sourceMappingURL=globalErrorHandler.js.map