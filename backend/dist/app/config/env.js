import dotenv from "dotenv";
dotenv.config();
const envVarsFn = () => {
    const requiredEnvVaras = [
        "PORT",
        "DB_URI",
        "SMTP_HOST",
        "SMTP_PORT",
        "SMTP_USERNAME",
        "SMTP_PASS",
    ];
    requiredEnvVaras.forEach((test) => {
        if (!process.env[test])
            throw new Error(`Varriable not found ${test}`);
    });
    return {
        PORT: process.env.PORT,
        DB_URI: process.env.DB_URI,
        EMAIL: {
            SMTP_HOST: process.env.SMTP_HOST,
            SMTP_PORT: process.env.SMTP_PORT,
            SMTP_USERNAME: process.env.SMTP_USERNAME,
            SMTP_PASS: process.env.SMTP_PASS,
        },
    };
};
export const envVars = envVarsFn();
//# sourceMappingURL=env.js.map