import express from "express";
import { getProfile } from "../controllers/user.mjs";
import { authMiddleware } from "../utils/authmiddleware.mjs";

const router = express.Router();

router.get("/profile", authMiddleware, getProfile);

export default router;