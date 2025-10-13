"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.envVars = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const envVarsFn = () => {
    const requiredEnvVaras = [
        "PORT",
        "DB_URI",
    ];
    requiredEnvVaras.forEach((test) => {
        if (!process.env[test])
            throw new Error(`Varriable not found ${test}`);
    });
    return {
        PORT: process.env.PORT,
        DB_URI: process.env.DB_URI,
    };
};
exports.envVars = envVarsFn();
//# sourceMappingURL=env.js.map