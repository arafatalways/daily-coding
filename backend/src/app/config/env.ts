 import dotenv from "dotenv"
 dotenv.config();
 

 type EnvType ={
    PORT: string;
    DB_URI: string;
 }

 const envVarsFn = (): EnvType =>{
    const requiredEnvVaras: string[] = [
         "PORT",
         "DB_URI",
    ];

    requiredEnvVaras.forEach((test: string) => {
        if(!process.env[test])
            throw new Error(`Varriable not found ${test}`)
    })

    return{
        PORT: process.env.PORT as string,
        DB_URI: process.env.DB_URI as string,
    }
 };

 export const envVars = envVarsFn()