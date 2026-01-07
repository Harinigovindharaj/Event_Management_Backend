import mongoose from "mongoose";

const teamSchema = new mongoose.Schema({
    event: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Event",
        required: true
    },

    leader: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    members: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        }
    ],

    teamName: {
        type: String,
        required: true
    }
},
{timestamps: true}
);

export default mongoose.model("Team", teamSchema);