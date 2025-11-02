import catchAsync from "../../utils/catchAsync.js";
import { NextFunction, Request, Response } from "express";
import httpstatus from "http-status-codes";
import { BlogServices } from "./blog.services.js";

const create = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const data = await BlogServices.create(req);

    res.status(httpstatus.CREATED).json({
      status: "success",
      message: "Blog added in successfully",
      data,
    });
  }
);

export const BlogCntroller = {
  create,
};
