import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true 
        },
        description: {
            type: String 
        },
        date: {
            type: Date,
            required: true 
        },
        venue: {
            type: String,
            required: true 
        },
        type: {
            type: String,
            enum: ["MAIN", "SUB"],
            default: "SUB"
        },
        parentEvent: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Event",
            default: null
        },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true 
        },
        registrations: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User" 
            }
        ],
        registrationsCount: {
            type: Number,
            default: 0
        },
        isTeamEvent: {
            type: Boolean,
            default: false
        },
        minTeamSize: {
            type: Number,
            default: 1
        },
        maxTeamSize: {
            type: Number,
            default: 1
        }
    },
    {timestamps: true} 
);

export default mongoose.model("Event", eventSchema);