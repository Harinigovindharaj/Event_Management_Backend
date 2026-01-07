import Event from "../models/eventModel.mjs";
import User from "../models/userModel.mjs";
import Ticket from "../models/ticketModel.mjs";
import crypto from "crypto";

export const createEvent = async (req, res) => {
    try{
        const { title, description, date, venue } = req.body;

        const event = await Event.create({
            title,
            description,
            date,
            venue,
            createdBy: req.user.userId
        });

        res.status(201).json({
            msg: "Event created", event
        });
    }catch(err){
        res.status(500).json({msg: "Server error"});
    }
};

export const getAllEvents = async (req, res) => {
    try{
        const isAdmin = req.user?.role === "admin";
    
        const events = await Event.find().select(isAdmin ? "" : "-registrations").populate("createdBy", "name");
    
        res.json(events);
    }catch(err){
        res.status(500).json({msg: "Failed to fetch events"});
    }
};


export const registerForEvent = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { eventId } = req.params;

    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ msg: "Event not found" });
    }

    const existingTicket = await Ticket.findOne({
      user: userId,
      event: eventId
    });

    if (existingTicket) {
      return res.status(400).json({ msg: "Already registered" });
    }

    const ticket = await Ticket.create({
      ticketId: crypto.randomUUID(),
      user: userId,
      event: eventId
    });

    event.registrationsCount += 1;
    await event.save();

    res.status(201).json({
      msg: "Registered successfully",
      ticketId: ticket.ticketId
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Registration failed" });
  }
};

export const createFest = async (req, res) => {
  const fest = await Event.create({
    ...req.body,
    type: "MAIN",
    createdBy: req.user.userId
  });

  res.status(201).json(fest);
};

export const createSubEvents = async (req,res) => {
  const {festId} = req.params;

  const fest = await Event.findById(festId);

  if(!fest || fest.type !== "MAIN"){
    return res.status(400).json({msg: "Invalid fest"});
  }

  const subEvent = await Event.create({
    ...req.body,
    type: "SUB",
    parentEvent: festId,
    createdBy: req.user.userId
  });

  res.status(201).json(subEvent);
};

export const getFestWithEvents = async (req, res) => {
  const fest = await Event.findById(req.params.festId);

  if(!fest || fest.type !== "MAIN"){
    return res.status(400).json({msg: "Invalid fest id"});
  }

  const events = await Event.find({
    parentEvent: fest._id
  }).select("title date venue");

  res.json({fest, events});
}