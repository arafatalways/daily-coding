import { Router } from "express";
import { BlogCntroller } from "./blog.controller.js";
const router = Router();
router.post("/create", BlogCntroller.create);
export const BlogRouter = router;
//# sourceMappingURL=blog.route.js.map