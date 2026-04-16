import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import dataBase from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import profileRoutes from "./routes/profileRoutes.js";
import linkRoutes from "./routes/linkRoutes.js";

// 1. Load Config First
dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

// 2. Connect Database
dataBase();

// 3. Middlewares
app.use(cors({
  origin: process.env.FRONTEND_URL ? process.env.FRONTEND_URL.replace(/\/$/, "") : "*",
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

// 4. Routes
app.use('/api/auth', authRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/links', linkRoutes);

app.get("/", (req, res) => {
  res.send("Backend is Running!");
});

// 5. Server Start
app.listen(port, () => {
  console.log(`Server Connected On Port ${port}`);
});