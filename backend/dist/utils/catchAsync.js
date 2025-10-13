"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const catchAsync = (Fn) => async (req, res, next) => {
    try {
        await Fn(req, res, next);
    }
    catch (err) {
        next(err);
        //   res.json({
        //     status: "error",
        //     message: err?.message
        //   }) 
    }
};
exports.default = catchAsync;
//# sourceMappingURL=catchAsync.js.map