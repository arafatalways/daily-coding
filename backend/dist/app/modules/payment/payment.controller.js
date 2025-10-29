import catchAsync from "../../utils/catchAsync.js";
import httpstatus from "http-status-codes";
import { paymentServices } from "./payment.sevices.js";
const success = catchAsync(async (req, res, next) => {
    const email = req.query.email;
    const updateUserInfo = await paymentServices.success(email);
    res.status(httpstatus.OK).json(updateUserInfo);
});
export const paymentController = {
    success,
};
//# sourceMappingURL=payment.controller.js.map