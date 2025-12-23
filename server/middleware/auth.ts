import { Request, Response, NextFunction } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

/**
 * Extend Express Request to include user
 */
export interface AuthRequest extends Request {
  user?: string | JwtPayload;
}

const authMiddleware = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): void => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader?.split(" ")[1];

    if (!token) {
      res.status(401).json({ msg: "Invalid token or login again" });
      return;
    }

    const secretKey = process.env.SEC_KEY;
    if (!secretKey) {
      res.status(500).json({ msg: "JWT secret key not configured" });
      return;
    }

    const decoded = jwt.verify(token, secretKey);
    req.user = decoded;

    next();
  } catch (error) {
    console.error("Auth error:", error);
    res.status(401).json({ msg: "Unauthorized" });
  }
};

export default authMiddleware;
