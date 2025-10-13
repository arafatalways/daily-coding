"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validationCheck = void 0;
const validationCheck = (schema) => {
    return async (req, res, next) => {
        req.body = await schema.parseAsync(req.body);
        next();
    };
};
exports.validationCheck = validationCheck;
//# sourceMappingURL=validationCheck.js.map