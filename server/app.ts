import { Router, Request, Response } from 'express';
import dotenv from "dotenv";

// import "./utils/dbConnect"; // no .js in TS
// import userRouter from "./controllers/public";
// import authMiddleware from "./middleware/auth";
// import privateRouter from "./controllers/private";

dotenv.config();

const port: number = Number(process.env.PORT) || 3000;

const app: Application = express();

app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  try {
    res.status(200).json({ msg: "Welcome" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Internal Server Error" });
  }
});

app.use("/user", userRouter);
app.use(authMiddleware);
app.use("/private", privateRouter);

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
