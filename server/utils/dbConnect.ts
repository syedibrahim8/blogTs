import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const dbConnect = async (): Promise<void> => {
  try {
    const dbUri = process.env.DBURI;

    if (!dbUri) {
      throw new Error("❌ DBURI is not defined in environment variables");
    }

    await mongoose.connect(dbUri);
    console.log("✅ DB connected...");
  } catch (error) {
    console.error("❌ Database connection failed:", error);
    process.exit(1);
  }
};

dbConnect();
