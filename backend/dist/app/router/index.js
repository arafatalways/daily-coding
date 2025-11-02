import { Router } from "express";
import { userRouter } from "../modules/user/user.route.js";
import { AuthRoute } from "../modules/auth/auth.route.js";
import { paymentRouter } from "../modules/payment/paymen.route.js";
import { CategoryRouter } from "../modules/category/category.route.js";
import { BlogRouter } from "../modules/blog/blog.route.js";
const router = Router();
const routeList = [
    {
        path: "/users",
        route: userRouter,
    },
    {
        path: "/auth",
        route: AuthRoute,
    },
    {
        path: "/payment",
        route: paymentRouter,
    },
    {
        path: "/category",
        route: CategoryRouter,
    },
    {
        path: "/blog",
        route: BlogRouter,
    },
];
routeList.forEach((route) => {
    router.use(route.path, route.route);
});
export default router;
//# sourceMappingURL=index.js.map