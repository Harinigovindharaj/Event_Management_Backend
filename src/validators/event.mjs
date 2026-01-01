import joi from "joi";

export const eventSchema = joi.object({
    title: joi.string().min(3).required(),
    description: joi.string().min(4).required(),
    date: joi.date().iso().required(),
    venue: joi.string().min(4).required()
});



