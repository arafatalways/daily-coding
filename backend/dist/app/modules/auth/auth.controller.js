import catchAsync from "../../utils/catchAsync.js";
import { User } from "../user/user.model.js";
import { createAccessToken } from "../../utils/accessToken.js";
const login = catchAsync(async (req, res, next) => {
    const isEmailExist = await User.findOne({ email: req.body.email });
    if (!isEmailExist) {
        res.status(401).json({
            status: "error",
            message: "email doesn't match",
        });
    }
    if (isEmailExist?.password != req.body.password) {
        res.status(401).json({
            status: "error",
            message: "password doesn't match",
        });
    }
    const token = createAccessToken({
        email: isEmailExist?.email,
        role: isEmailExist?.role,
    });
    res.cookie("token", token, { maxAge: 900000, httpOnly: true });
    res.status(201).json({
        statu: "success",
        message: "user login succesfully",
        token,
    });
});
export const authController = {
    login,
};
//# sourceMappingURL=auth.controller.js.map