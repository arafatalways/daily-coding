import catchAsync from "../../utils/catchAsync.js";
import { NextFunction, Request, Response } from "express";
import httpstatus from "http-status-codes";
import { CategoryServices } from "./category.services.js";
import { CategoryModel } from "./category.model.js";

const create = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const data = await CategoryServices.create(req);

    res.status(httpstatus.CREATED).json({
      status: "success",
      message: "user logged in successfully",
      data,
    });
  }
);

const allCategory = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const data = await CategoryModel.find({});

    res.status(httpstatus.CREATED).json({
      status: "success",
      message: "user logged in successfully",
      data,
    });
  }
);

const viewCategory = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const id = req.params.id;
    const data = await CategoryModel.findById(id);

    res.status(httpstatus.CREATED).json({
      status: "success",
      message: "Data retrieved successfully",
      data,
    });
  }
);

export const CategoryController = {
  create,
  allCategory,
  viewCategory,
};
