import { Router } from "express";
import { userController } from "./user.controller.js";
const router = Router();
router.post("/create-user", userController.create);
export const userRoute = router;
//# sourceMappingURL=user.route.js.map