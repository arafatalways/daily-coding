import { Router } from "express";
import { authCheck } from "../../middleWare/authCheck.js";
import { userController } from "./user.controller.js";
import { validationCheck } from "../../middleWare/validationCheck.js";
import { createUserValidation } from "./user.validation.js";
const router = Router();
router.get("/all-users", authCheck, userController.getUser);
router.post("/create-user", validationCheck(createUserValidation), userController.createUser);
export const userRouter = router;
//# sourceMappingURL=user.route.js.map