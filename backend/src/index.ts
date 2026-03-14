import express from "express";
import { config } from "dotenv";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import connectDB from "./config/connectDB.js";
import mainRouter from "./routes/mainRoute/main.route.js";
import cors from 'cors'

config();
const app = express();
const PORT = process.env.PORT;

// Connect Database
connectDB();

// middleware
app.use(cors({
    origin:process.env.CLIENT_URL,
    credentials:true
}))
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json({ limit: "10kb" }));
app.use(express.json());
app.use(cookieParser());

// Routes
app.use("/api/v1", mainRouter);

app.listen(PORT, () => console.log(`server running at ${PORT} port`));
