import express from "express";
import dotenv from "dotenv";
dotenv.config();
import { prisma } from "./lib/prisma";
import cors from "cors";

// Routes
import authRoutes from "./routes/auth.routes";

// Middleware
const app = express();
app.use(express.json());
app.use(cors({ credentials: true }));
app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log('Listening on port', PORT);
})
