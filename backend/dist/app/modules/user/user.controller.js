"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userController = void 0;
const http_status_codes_1 = __importDefault(require("http-status-codes"));
const user_model_1 = require("./user.model");
const user_services_1 = require("./user.services");
const catchAsync_1 = __importDefault(require("../../utils/catchAsync"));
const getUser = (0, catchAsync_1.default)(async (req, res, next) => {
    const user = await user_model_1.userModel.find({});
    res.status(http_status_codes_1.default.OK).json({
        status: "Success",
        message: "all user retrieved successfully",
        data: user
    });
});
const createUser = (0, catchAsync_1.default)(async (req, res, next) => {
    const user = await user_services_1.userServices.createUser(req, res);
    res.status(http_status_codes_1.default.CREATED).json({
        status: "success",
        message: "user create successfully",
        user: user,
    });
});
exports.userController = {
    getUser,
    createUser,
};
//# sourceMappingURL=user.controller.js.map