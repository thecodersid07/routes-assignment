import { Router } from "express";
import jwt from "jsonwebtoken";

const router = Router();

function createAuthResponse(email) {
  const normalizedEmail = email?.trim().toLowerCase();

  if (!normalizedEmail) {
    return null;
  }

  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not configured.");
  }

  const user = {
    id: normalizedEmail,
    email: normalizedEmail,
    name: normalizedEmail.split("@")[0] || "Demo User",
  };

  const token = jwt.sign(user, process.env.JWT_SECRET, { expiresIn: "1h" });

  return { token, user };
}

router.post("/login", (req, res) => {
  let authResponse;

  try {
    authResponse = createAuthResponse(req.body.email);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }

  if (!authResponse) {
    return res.status(400).json({ message: "Email is required." });
  }

  return res.json(authResponse);
});

router.post("/register", (req, res) => {
  let authResponse;

  try {
    authResponse = createAuthResponse(req.body.email);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }

  if (!authResponse) {
    return res.status(400).json({ message: "Email is required." });
  }

  return res.status(201).json(authResponse);
});

export default router;
