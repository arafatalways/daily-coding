import express from "express";
import cors from "cors";
import cookeParser from "cookie-parser";
import router from "./app/router/index.js";
import { globalErrorHandler } from "./app/middleWare/globalErrorHandler.js";
const app = express();
// middleware
app.use(express.json());
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
}));
app.use(cookeParser());
app.get("/", (req, res) => {
    res.send("Hello World!");
});
app.use("/api/v1", router);
app.use(globalErrorHandler);
export default app;
//# sourceMappingURL=app.js.map