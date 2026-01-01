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
        }
    },
    {timestamps: true} 
);

export default mongoose.model("Event", eventSchema);