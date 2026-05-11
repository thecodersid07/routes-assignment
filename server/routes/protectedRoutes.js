import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/profile", authMiddleware, (req, res) => {
  return res.json({
    message: "Protected profile loaded successfully.",
    user: req.user,
  });
});

export default router;
