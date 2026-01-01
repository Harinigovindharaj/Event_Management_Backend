import express from "express";
import { getAllUsers } from "../controllers/admin.mjs";
import { authMiddleware } from "../utils/authmiddleware.mjs";
import { authorizeRoles } from "../utils/roleMiddleware.mjs";

const router = express.Router();

router.get("/users", authMiddleware, authorizeRoles("admin"), getAllUsers);


export default router;