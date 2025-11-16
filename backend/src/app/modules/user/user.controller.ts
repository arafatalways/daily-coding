import { NextFunction, Request, request, Response } from "express";
import catchAsync from "../../utils/catchAsync.js";
import { User } from "./user.model.js";

const create = catchAsync(
  async (req: Request, res: Response, nex: NextFunction) => {
    const response = await User.insertOne(req.body);
    res.status(201).json({
      succes: "Success",
      message: "User logged in succesfully",
      response,
    });
  }
);

const update = catchAsync(
  async (req: Request, res: Response, nex: NextFunction) => {
    const id = req.params.id;

    const isCookeExist = req.cookies.token;
    console.log(isCookeExist);

    const response = await User.findByIdAndUpdate(id, req.body);

    res.status(201).json({
      status: "success",
      message: "user updated successfully",
      response,
    });
  }
);
export const userController = {
  create,
  update,
};
