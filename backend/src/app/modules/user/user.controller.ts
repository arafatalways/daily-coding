import { NextFunction, Request, Response, Router } from "express";
import httpstatus from "http-status-codes";
import { userModel } from "./user.model.js";
import catchAsync from "../../utils/catchAsync.js";
import { userServices } from "./user.services.js";

const getUser = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const user = await userModel.find({});

    res.status(httpstatus.OK).json({
      status: "Success",
      message: "all user retrieved successfully",
      data: user,
    });
  }
);

const createUser = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const user = await userServices.createUser(req, res);
    res.status(httpstatus.CREATED).json({
      status: "success",
      message: "user create successfully",
      user: user.user,
      payment: user.payment,
    });
  }
);

export const userController = {
  getUser,
  createUser,
};
