import catchAsync from "../../utils/catchAsync.js";
import httpstatus from "http-status-codes";
import { CategoryServices } from "./category.services.js";
import { CategoryModel } from "./category.model.js";
const create = catchAsync(async (req, res, next) => {
    const data = await CategoryServices.create(req);
    res.status(httpstatus.CREATED).json({
        status: "success",
        message: "user logged in successfully",
        data,
    });
});
const allCategory = catchAsync(async (req, res, next) => {
    const data = await CategoryModel.find({});
    res.status(httpstatus.CREATED).json({
        status: "success",
        message: "user logged in successfully",
        data,
    });
});
const viewCategory = catchAsync(async (req, res, next) => {
    const id = req.params.id;
    const data = await CategoryModel.findById(id);
    res.status(httpstatus.CREATED).json({
        status: "success",
        message: "Data retrieved successfully",
        data,
    });
});
export const CategoryController = {
    create,
    allCategory,
    viewCategory,
};
//# sourceMappingURL=category.controller.js.map