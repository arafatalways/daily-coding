import catchAsync from "../../utils/catchAsync.js";
import httpstatus from "http-status-codes";
import { BlogServices } from "./blog.services.js";
const create = catchAsync(async (req, res, next) => {
    const data = await BlogServices.create(req);
    res.status(httpstatus.CREATED).json({
        status: "success",
        message: "Blog added in successfully",
        data,
    });
});
export const BlogCntroller = {
    create,
};
//# sourceMappingURL=blog.controller.js.map