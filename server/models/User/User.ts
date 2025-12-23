import mongoose, { Schema, Document, Model } from "mongoose";

/**
 * User Document Interface
 */
export interface IUser extends Document {
  fullName: string;
  email: string;
  password: string;
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

/**
 * User Schema
 */
const userSchema: Schema<IUser> = new Schema(
  {
    fullName: {
      type: String,
      trim: true,
      required: true,
    },
    email: {
      type: String,
      trim: true,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
      trim: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

/**
 * User Model
 */
const userModel: Model<IUser> = mongoose.model<IUser>("users", userSchema);

export default userModel;
