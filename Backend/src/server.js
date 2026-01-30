import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import ratelimiter from "../src/Middleware/rateLimiter.js";
import notesRoutes from "../src/Routes/notesroutes.js"
import { connectDB } from "./configurations/db.js";
//const express = require("express");

const app = express();
const PORT = process.env.PORT || 5001

dotenv.config();
app.use(cors({
    origin:"http://localhost:5173",
}));
app.use(express.json());//middleware
app.use(ratelimiter);//ratelimits


app.use("/api/notes", notesRoutes);//Routes

connectDB().then(() => {
    app.listen(5001, () => {
        console.log("Server is running on port 5001")
    });
})
