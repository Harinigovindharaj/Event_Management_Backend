export const verifyTicket = async (req, res) => {
  const { ticketId } = req.params;

  const ticket = await Ticket.findOne({ ticketId }).populate("event user");

  if (!ticket) {
    return res.status(404).json({ msg: "Invalid ticket" });
  }

  if (ticket.status !== "active") {
    return res.status(400).json({ msg: "Ticket already used" });
  }

  ticket.status = "used";
  await ticket.save();

  res.json({
    msg: "Ticket verified",
    user: ticket.user.name,
    event: ticket.event.title
  });
};
