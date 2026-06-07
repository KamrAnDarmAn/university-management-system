import express from "express";
import dotenv from "dotenv";
import cors from "cors";
dotenv.config();

// Routes
import authRoutes from "./routes/auth.routes";
import adminRoutes from "./routes/admin.routes";
import resourceRoutes from "./routes/resource.routes";
import facultyRoutes from "./routes/faculty.routes";
import studentRoutes from "./routes/student.routes";

// Middleware
const app = express();
app.use(express.json());
app.use(cors());
app.use("/api/auth", authRoutes);
app.use("/api", resourceRoutes);
app.use("/api/faculty", facultyRoutes);
app.use("/api/student", studentRoutes);
app.use("/admin", adminRoutes);

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log("Listening on port", PORT);
});
