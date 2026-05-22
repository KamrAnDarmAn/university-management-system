import express from "express";
import dotenv from "dotenv";
import cors from "cors";
dotenv.config();

// Routes
import authRoutes from "./routes/auth.routes";
import adminRoutes from "./routes/admin.routes";

// Middleware
const app = express();
app.use(express.json());
app.use(cors({ credentials: true }));
app.use("/api/auth", authRoutes);
app.use("/admin", adminRoutes);

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log("Listening on port", PORT);
});
