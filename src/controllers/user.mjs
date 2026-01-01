import User from "../models/userModel.mjs";
import Ticket from "../models/ticketModel.mjs";

export const getProfile = async (req, res) => {
  try {
    const userId = req.user.userId; 

    const populateOptions = {
        path: "registeredEvents",
        select: role == "admin" ? "" : "-registrations"
    }

    const user = await User.findById(userId)
      .select("-password")
      .populate(populateOptions);

    if (!user) {
      return res.status(404).json({ msg: "User not found" });
    }

    res.json({
      msg: "Profile accessed",
      user
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Failed to fetch profile" });
  }
};

export const getRegistrations = async (req, res) => {
  const tickets = await Ticket.find({ user: req.user.userId })
    .populate("event", "title date venue");

  res.json({
    msg: "Registered events displayed",
    tickets
  });
};
