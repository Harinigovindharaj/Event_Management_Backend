import Team from "../models/teamModel.mjs";
import Event from "../models/eventModel.mjs";

export const createTeam = async (req, res) => {
    const {eventId} = req.params;
    const {teamName, members} = req.body;
    const userId = req.user.userId;

    const event = await Event.findById(eventId);
    if(!event || !event.isTeamEvent) {
        return res.status(400).json()
    }
}