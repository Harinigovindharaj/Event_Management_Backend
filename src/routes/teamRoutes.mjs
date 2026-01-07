import express from "express";
import {createTeam} from "../controllers/team.mjs";
import {authMiddleware} from "../utils/authmiddleware.mjs";

const router = express.Router();

router.post("/events/:eventId/team", authMiddleware, createTeam);
