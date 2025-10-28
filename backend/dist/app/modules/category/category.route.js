import { Router } from "express";
import { CategoryController } from "./category.controller.js";
const router = Router();
router.post("/create", CategoryController.create);
router.get("/all-categories", CategoryController.allCategory);
router.get("/view-categories/:id", CategoryController.viewCategory);
export const CategoryRouter = router;
//# sourceMappingURL=category.route.js.map