import { NextFunction, Request, Response, Router } from "express";

type IFn = (req:Request, res: Response, next: NextFunction) => Promise<void>

const catchAsync = (Fn: IFn) =>
    async (req:Request, res: Response, next: NextFunction) =>{
        try {
         await Fn(req, res, next)   
        } catch (err: any) {
            next(err)

        }  };       //   res.json({
                    //     status: "error",
                    //     message: err?.message
                    //   }) 
        
   

export default catchAsync;


