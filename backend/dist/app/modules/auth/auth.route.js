"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthRoute = void 0;
const express_1 = require("express");
const auth_controller_1 = require("./auth.controller");
const router = (0, express_1.Router)();
router.post("/login", auth_controller_1.AuthController.login);
router.get("/me", auth_controller_1.AuthController.me);
router.get("/logout", auth_controller_1.AuthController.logout);
router.post("/send-otp", auth_controller_1.AuthController.sendOtp);
router.post("/verify-otp", auth_controller_1.AuthController.verifyOtp);
router.post("/update-password", auth_controller_1.AuthController.updatePassword);
exports.AuthRoute = router;
//# sourceMappingURL=auth.route.js.map