import express from "express";
import dotenv from "dotenv";
dotenv.config();
import { prisma } from "./lib/prisma";

// Routes
import userRoutes from "./routes/user.routes";
import {generateUniquePredectableId} from "./constants";

// Middleware
const app = express();
app.use(express.json());
app.use("/api/auth", userRoutes);

app.get("/", (req, res) => {
  res.send("Hello World");
});

const PORT = (process.env.PORT || 4000);

console.log('ID: ', generateUniquePredectableId('STUDENT'))
async function bootstrap() {
  await prisma.$connect();
  console.log("Connected to database.");
  app.listen(PORT, () => {
    console.log(`Listening on port ${PORT}`);
  });
}

bootstrap().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
