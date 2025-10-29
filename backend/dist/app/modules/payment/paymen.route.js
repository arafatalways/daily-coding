import { Router } from "express";
import { paymentController } from "./payment.controller.js";
const router = Router();
router.post("/success", paymentController.success);
export const paymentRouter = router;
//# sourceMappingURL=paymen.route.js.map