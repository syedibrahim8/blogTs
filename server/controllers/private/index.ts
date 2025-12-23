import express, { Request, Response } from "express";
import blogModel from "../../models/Blog/Blog.ts";
import userModel from "../../models/User/User.ts";
import { AuthRequest } from "../../middleware/auth.ts"; // your typed auth middleware

const router = express.Router();

/**
 * Create Blog
 */
router.post("/createBlog", async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { blogName, blogDescription, blogContent } = req.body;

    if (blogName.length > 100) {
      res.status(400).json({ msg: "Blog name letter count exceeded 100" });
      return;
    }
    if (blogDescription.length > 200) {
      res.status(400).json({ msg: "Blog description letter count exceeded 200" });
      return;
    }
    if (blogContent.length > 1500) {
      res.status(400).json({ msg: "Content letter count exceeded 1500" });
      return;
    }

    const doc = {
      userId: (req.user as any)?.id,
      blogName,
      blogDescription,
      blogContent,
    };

    await blogModel.create(doc);

    res.status(201).json({ msg: "Successfully created blog" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Internal server error" });
  }
});

/**
 * Update Blog
 */
router.post("/updateBlog/:blogId", async (req: Request, res: Response): Promise<void> => {
  try {
    const { blogId } = req.params;

    await blogModel.updateOne(
      { _id: blogId },
      { $set: req.body }
    );

    res.status(200).json({ msg: "Blog successfully updated" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Internal server error" });
  }
});

/**
 * Get Blog By ID
 */
router.get("/getBlogById/:blogId", async (req: Request, res: Response): Promise<void> => {
  try {
    const { blogId } = req.params;

    const blog = await blogModel.findOne(
      { _id: blogId },
      { _id: 0, blogName: 1, blogDescription: 1 }
    );

    res.status(200).json({ blog });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Internal server error" });
  }
});

/**
 * Get All Blogs of Logged-in User
 */
router.get("/getAllBlogs", async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const result = await blogModel
      .find(
        { userId: (req.user as any)?.id },
        { blogName: 1, _id: 0 }
      )
      .sort({ blogName: 1 });

    res.status(200).json({ blogs: result, count: result.length });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Internal server error" });
  }
});

/**
 * Delete Blog
 */
router.delete("/deleteBlog/:blogId", async (req: Request, res: Response): Promise<void> => {
  try {
    const { blogId } = req.params;

    await blogModel.deleteOne({ _id: blogId });

    res.status(200).json({ msg: "Blog successfully deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Internal server error" });
  }
});

/**
 * Delete All Blogs of Logged-in User
 */
router.delete("/deleteAllBlogs", async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    await blogModel.deleteMany({ userId: (req.user as any)?.id });

    res.status(200).json({ msg: "Blogs successfully deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Internal server error" });
  }
});

/**
 * Delete User
 */
router.delete("/deleteUser/:userId", async (req: Request, res: Response): Promise<void> => {
  try {
    const { userId } = req.params;

    await userModel.deleteOne({ _id: userId });

    res.status(200).json({ msg: "User successfully deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Internal server error" });
  }
});

/**
 * Get User By ID
 */
router.get("/getUserById/:id", async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const user = await userModel.findOne(
      { _id: id },
      { fullName: 1, email: 1, _id: 0 }
    );

    res.status(200).json({ user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Internal server error" });
  }
});

/**
 * Get All Users
 */
router.get("/getAllUsers", async (_req: Request, res: Response): Promise<void> => {
  try {
    const users = await userModel.find().sort({ fullName: 1 });

    res.status(200).json({ users, count: users.length });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Internal server error" });
  }
});

export default router;
