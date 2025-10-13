import express, { Application, Request, Response } from "express";
import router from "./app/router";
import { globalErrorHandler } from "./app/middleWare/globalErrorHandler";
import cors from "cors"
import cookeParser from "cookie-parser"

const app:Application = express();


// middleware
app.use(express.json());
app.use(cors(
  {
    origin: 'http://localhost:5173',
    credentials: true
  }
));
app.use(cookeParser())

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!')
  
});

app.use("/api/v1", router)

app.use(globalErrorHandler)

export default app;
