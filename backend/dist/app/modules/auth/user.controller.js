import catchAsync from "../../utils/catchAsync.js";
import { User } from "./user.model.js";
const create = catchAsync(async (req, res, nex) => {
    const response = await User.insertOne(req.body);
    res.status(201).json({
        succes: "Success",
        message: "User logged in succesfully",
        response,
    });
});
export const userController = {
    create,
};
//# sourceMappingURL=user.controller.js.map