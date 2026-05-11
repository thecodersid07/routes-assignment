import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { createPost, getPostsByUser } from "../models/Post.js";

const router = Router();

function getUserId(req) {
  return req.user?._id || req.user?.id;
}

router.post("/", authMiddleware, (req, res) => {
  try {
    const { title, description, content, body } = req.body;
    const postDescription = description || content || body;
    const userId = getUserId(req);

    if (!title?.trim() || !postDescription?.trim()) {
      return res.status(400).json({
        message: "Title and description are required.",
      });
    }

    if (!userId) {
      return res.status(401).json({
        message: "Authenticated user data is missing from the token.",
      });
    }

    const post = createPost({
      title,
      description: postDescription,
      createdBy: userId,
    });

    return res.status(201).json({
      message: "Post created successfully.",
      data: post,
    });
  } catch {
    return res.status(500).json({
      message: "Unable to create post.",
    });
  }
});

router.get("/", authMiddleware, (req, res) => {
  try {
    const page = Math.max(Number.parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.max(Number.parseInt(req.query.limit, 10) || 5, 1);
    const userId = getUserId(req);

    if (!userId) {
      return res.status(401).json({
        message: "Authenticated user data is missing from the token.",
      });
    }

    const result = getPostsByUser({ userId, page, limit });

    return res.json(result);
  } catch {
    return res.status(500).json({
      message: "Unable to fetch posts.",
    });
  }
});

export default router;
