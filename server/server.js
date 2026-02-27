import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { toNodeHandler } from "better-auth/node";

import chatRoutes from "./routes/ChatRoutes.js";
import messageRoutes from "./routes/MessageRoute.js";
import { connectMongoose } from "./lib/mongoose.js";
import aiRoutes from "./routes/AiRoutes.js"

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

await connectMongoose();
const { auth } = await import("./lib/auth.js");


app.get("/", (req, res) => {
  res.send("Backend running ");
});

app.all("/api/auth/*path", toNodeHandler(auth));

app.use("/api/ai", aiRoutes);


app.use("/api/chats", chatRoutes);
app.use("/api/messages", messageRoutes);

app.use((err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  console.error(`[Error] ${req.method} ${req.url}:`, err.message);

  res.status(statusCode).json({
    success: false,
    message: err.message || "An unexpected server error occurred",

    stack: process.env.NODE_ENV === "development" ? err.stack : null,
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
