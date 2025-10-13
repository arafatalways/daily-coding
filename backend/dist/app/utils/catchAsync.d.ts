import { NextFunction, Request, Response } from "express";
type IFn = (req: Request, res: Response, next: NextFunction) => Promise<void>;
declare const catchAsync: (Fn: IFn) => (req: Request, res: Response, next: NextFunction) => Promise<void>;
export default catchAsync;
//# sourceMappingURL=catchAsync.d.ts.map