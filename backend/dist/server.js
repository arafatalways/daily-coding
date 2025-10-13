"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const app_js_1 = __importDefault(require("./app.js"));
const env_js_1 = require("./app/config/env.js");
let server;
const bootsrap = async () => {
    mongoose_1.default.connect(env_js_1.envVars.DB_URI);
    console.log("DB Connected");
    server = app_js_1.default.listen(env_js_1.envVars.PORT, () => {
        console.log(`Example app listening on port ${env_js_1.envVars.PORT}`);
    });
};
bootsrap();
//# sourceMappingURL=server.js.map