"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const user_route_1 = require("../modules/user/user.route");
const auth_route_1 = require("../modules/auth/auth.route");
const router = (0, express_1.Router)();
;
const routeList = [
    {
        path: "/users",
        route: user_route_1.userRouter
    },
    {
        path: "/auth",
        route: auth_route_1.AuthRoute
    }
];
routeList.forEach(route => {
    router.use(route.path, route.route);
});
exports.default = router;
//# sourceMappingURL=index.js.map