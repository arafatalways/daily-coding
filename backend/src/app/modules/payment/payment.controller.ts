import { NextFunction, Request, Response } from "express";
import catchAsync from "../../utils/catchAsync.js";
import httpstatus from "http-status-codes";
import { paymentServices } from "./payment.sevices.js";

const success = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const email = req.query.email;
    const updateUserInfo = await paymentServices.success(email as string);

    res.status(httpstatus.OK).json(updateUserInfo);
  }
);

export const paymentController = {
  success,
};
