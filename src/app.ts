import express from "express";
import cors from "cors";
import morgan from "morgan";
import { createServer } from "http";
import { config } from "dotenv";
import cookieParser from "cookie-parser";
import type { Request, Response } from "express";
import rateLimit from "express-rate-limit";
config();

// config limit
const limit = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 menit
  max: 30, // 30 hit per 15 menit
  legacyHeaders: true,
  message: "to many request",
});

const app = express();
app.use(express.json());
app.use(morgan("dev"));
app.use(
  cors({
    origin: "http://localhost:5137",
    methods: ["GET", "POST", "DELETE", "PATCH"],
    // exposedHeaders:
  }),
);
app.use(cookieParser());
app.use(limit);

app.get("/api/v1/healt", (req: Request, res: Response) => {
  return res
    .status(200)
    .json({ success: true, message: "server is alive 🎉🎉🎉" });
});

// routes
import { HandlingError } from "./utils/CustomError.utils.js";
import auth from "./router/auth.route.js";
import payment from "./router/payment.route.js";

app.use("/api/v1", auth);
app.use("/api/v1/payment", payment);

// handling error
app.use(HandlingError);

const server = createServer(app);

export default server;
