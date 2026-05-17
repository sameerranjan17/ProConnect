import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import postRoutes from "./routes/posts.routes.js";
import userRoutes from "./routes/user.routes.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static("uploads"));

// Routes
app.use(postRoutes);
app.use(userRoutes);

const start = async () => {
  try {
    // Pulling the URI from process.env
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    app.listen(9090, () => {
      console.log("🚀 Server is running on port 9090");
    });
  } catch (error) {
    console.error("❌ Database connection failed:", error.message);
  }
};

start();