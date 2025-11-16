import { Router } from "express";
import { userController } from "./user.controller.js";
const router = Router();
router.post("/create-user", userController.create);
router.post("/update/:id", userController.update);
export const userRoute = router;
//# sourceMappingURL=user.route.js.map