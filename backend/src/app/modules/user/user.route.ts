import { Router } from "express";
import { userController } from "./user.controller";
import { validationCheck } from "../../middleWare/validationCheck";
import { createUserValidation } from "./user.validation";
import { authCheck } from "../../middleWare/authCheck";
const router = Router();

router.get ("/all-users", authCheck, userController.getUser);
router.post ("/create-user", validationCheck(createUserValidation), userController.createUser);



export const userRouter = router;