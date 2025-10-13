"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userRouter = void 0;
const express_1 = require("express");
const user_controller_1 = require("./user.controller");
const validationCheck_1 = require("../../middleWare/validationCheck");
const user_validation_1 = require("./user.validation");
const authCheck_1 = require("../../middleWare/authCheck");
const router = (0, express_1.Router)();
router.get("/all-users", authCheck_1.authCheck, user_controller_1.userController.getUser);
router.post("/create-user", (0, validationCheck_1.validationCheck)(user_validation_1.createUserValidation), user_controller_1.userController.createUser);
exports.userRouter = router;
//# sourceMappingURL=user.route.js.map