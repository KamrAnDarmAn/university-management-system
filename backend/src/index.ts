import express from "express";
import dotenv from "dotenv";
import cors from "cors";
dotenv.config();

// Routes
import authRoutes from "./routes/auth.routes";
<<<<<<< HEAD
import universityRoutes from "./routes/admin.routes";
=======
import adminRoutes from "./routes/admin.routes";
>>>>>>> feature/admin-dashboard-data

// Middleware
const app = express();
app.use(express.json());
app.use(cors());
app.use("/api/auth", authRoutes);
<<<<<<< HEAD
app.use("/admin", universityRoutes);
=======
app.use("/admin", adminRoutes);
>>>>>>> feature/admin-dashboard-data

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log("Listening on port", PORT);
});
