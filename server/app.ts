import express, { Request, Response } from "express";
import dotenv from "dotenv";
import "./utils/dbConnect.ts"
import userRouter from "./controllers/public/index.ts"
import authMiddleware from "./middleware/auth.ts";
import privateRouter from "./controllers/private/index.ts"
dotenv.config();
const app = express();
const port = process.env.PORT

app.get("/", (req: Request, res: Response) => {
  res.send("Hello World");
});

app.use("/user",userRouter);
app.use(authMiddleware);
app.use("/private",privateRouter)

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});