import mongoose from "mongoose";
import app from "./app.js";
import { envVars } from "./app/config/env.js";
let server;
const bootsrap = async () => {
    mongoose.connect(envVars.DB_URI);
    console.log("DB Connected");
    server = app.listen(envVars.PORT, () => {
        console.log(`Example app listening on port ${envVars.PORT}`);
    });
};
bootsrap();
//# sourceMappingURL=server.js.map