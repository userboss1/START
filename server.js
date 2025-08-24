import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import {connect } from "./mongoDb/mongoConfig.js";
import authRoute from "./routes/authRoute.js";

dotenv.config();
const app = express();

app.use(express.json());
app.use(cookieParser());

await connect() // connect DB before handling routes

app.use("/api/auth", authRoute);

app.get("/", (req, res) => res.send("API running"));

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`🚀 Server running on port ${port}`));
