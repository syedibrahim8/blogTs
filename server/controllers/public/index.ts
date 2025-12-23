import express, { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import userModel, { IUser } from "../../models/User/User";

dotenv.config();

const router = express.Router();

/**
 * Register
 */
router.post("/register", async (req: Request, res: Response): Promise<void> => {
  try {
    const userInput = req.body as IUser;
    userInput.password = await bcrypt.hash(userInput.password, 10);
    await userModel.create(userInput);
    res.status(201).json({ msg: "Registration successful" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: error });
  }
});

/**
 * Login
 */
router.post("/login", async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body as {
      email: string;
      password: string;
    };

    const user = await userModel.findOne({ email });

    if (!user) {
      res.status(400).json({ msg: "No user found" });
      return;
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      res.status(400).json({ msg: "Invalid credentials" });
      return;
    }

    const secretKey = process.env.SEC_KEY;
    if (!secretKey) {
      res.status(500).json({ msg: "JWT secret key not configured" });
      return;
    }

    const payload = {
      id: user._id.toString(),
    };

    const token = jwt.sign(payload, secretKey, {
      expiresIn: "1d",
    });

    res.status(200).json({
      msg: "Login successful",
      token,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: error });
  }
});

export default router;
