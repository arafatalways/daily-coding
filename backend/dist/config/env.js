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
        "PORT"
    ];
    requiredEnvVaras.forEach((test) => {
        if (!process.env[test])
            throw new Error(`Varriable not found ${test}`);
    });
    return {
        PORT: process.env.PORT
    };
};
exports.envVars = envVarsFn();
//# sourceMappingURL=env.js.map