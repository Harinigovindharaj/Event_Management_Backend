import express from "express";
import {register, login, refreshAccessToken, logout} from "../controllers/auth.mjs";
import {validate} from "../utils/validate.mjs";
import {registerSchema, loginSchema} from "../validators/auth.mjs";

const router = express.Router();

router.post("/register" ,validate(registerSchema), register);
router.post("/login" , validate(loginSchema), login);
router.post("/refresh" , refreshAccessToken);
router.post("/logout", logout);

export default router;