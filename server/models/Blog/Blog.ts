import mongoose, { Schema, Document, Model } from "mongoose";

/**
 * Blog Document Interface
 */
export interface IBlog extends Document {
  userId: string;
  blogName: string;
  blogDescription: string;
  blogContent: string;
  createdAt?: Date;
  updatedAt?: Date;
}

/**
 * Blog Schema
 */
const blogSchema: Schema<IBlog> = new Schema(
  {
    userId: {
      type: String,
      required: true,
    },
    blogName: {
      type: String,
      required: true,
      trim: true,
    },
    blogDescription: {
      type: String,
      required: true,
      trim: true,
    },
    blogContent: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

/**
 * Blog Model
 */
const blogModel: Model<IBlog> = mongoose.model<IBlog>("blogs", blogSchema);

export default blogModel;
