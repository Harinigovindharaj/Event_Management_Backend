import express from "express";
import {createEvent, getAllEvents, registerForEvent, createFest, createSubEvents, getFestWithEvents} from "../controllers/events.mjs";
import {authMiddleware} from "../utils/authmiddleware.mjs";
import {authorizeRoles} from "../utils/roleMiddleware.mjs";
import {validate} from "../utils/validate.mjs";
import {eventSchema} from "../validators/event.mjs";

const router = express.Router();

router.post("/newEvent", authMiddleware, authorizeRoles("admin"), validate(eventSchema), createEvent);

router.get("/viewEvents", getAllEvents);

router.post("/:eventId/register",authMiddleware, registerForEvent);

router.post("/fest", authMiddleware, authorizeRoles("admin"), createFest);

router.post("/fest/:festId/event", authMiddleware, authorizeRoles("admin"), createSubEvents);

router.get("/fest/:festId", getFestWithEvents);

export default router;