import express from "express";
import {createEvent, getAllEvents, registerForEvent} from "../controllers/events.mjs";
import {authMiddleware} from "../utils/authmiddleware.mjs";
import {authorizeRoles} from "../utils/roleMiddleware.mjs";
import {validate} from "../utils/validate.mjs";
import {eventSchema} from "../validators/event.mjs";

const router = express.Router();

router.post("/newEvent", authMiddleware, authorizeRoles("admin"), validate(eventSchema), createEvent);

router.get("/viewEvents", getAllEvents);

router.post("/:eventId/register",authMiddleware, registerForEvent);

export default router;