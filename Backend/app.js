import express from "express";
import cors from "cors";

import userRoutes from "./src/routes/user.route.js";


const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
  res.send("Server is running successfully");
});

// API Routes
app.use("/api/users", userRoutes);


export default app;