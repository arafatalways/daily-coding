"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userServices = void 0;
const user_model_1 = require("./user.model");
const password_1 = require("../../utils/password");
const createUser = async (req, res) => {
    const createdUser = await user_model_1.userModel.insertOne({
        ...req.body,
        password: await (0, password_1.encryptPassword)(req.body.password)
    });
    return createdUser;
};
exports.userServices = {
    createUser,
};
//# sourceMappingURL=user.services.js.map