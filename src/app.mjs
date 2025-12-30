import dotenv from "dotenv";
dotenv.config();

import express from "express";

const app = express();
const PORT = 5000 || process.env.PORT;

app.get('/', (req, res) => {
    res.send("Home page");
})

app.listen(PORT, () =>{
    console.log(`App is listening on port: ${PORT}`)
})