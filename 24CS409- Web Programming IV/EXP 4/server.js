import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import Food from "./models/Food.js";

const app = express();
const port = Number(process.env.PORT) || 4100;
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/foodexpress-lab")
  .then(() => console.log("MongoDB connected"))
  .catch((error) => console.error("MongoDB connection error:", error.message));

app.get("/api/health", (req, res) => res.json({ ok: true }));

app.get("/api/foods", async (req, res, next) => {
  try {
    res.json(await Food.find().sort({ createdAt: -1 }));
  } catch (error) {
    next(error);
  }
});

app.get("/api/foods/:id", async (req, res, next) => {
  try {
    const food = await Food.findById(req.params.id);
    if (!food) return res.status(404).json({ error: "Food not found" });
    res.json(food);
  } catch (error) {
    next(error);
  }
});

app.post("/api/foods", async (req, res, next) => {
  try {
    const food = await Food.create(req.body);
    res.status(201).json(food);
  } catch (error) {
    next(error);
  }
});

app.put("/api/foods/:id", async (req, res, next) => {
  try {
    const food = await Food.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!food) return res.status(404).json({ error: "Food not found" });
    res.json(food);
  } catch (error) {
    next(error);
  }
});

app.delete("/api/foods/:id", async (req, res, next) => {
  try {
    const food = await Food.findByIdAndDelete(req.params.id);
    if (!food) return res.status(404).json({ error: "Food not found" });
    res.json({ deleted: true });
  } catch (error) {
    next(error);
  }
});

app.use((error, req, res, next) => {
  const status = error.name === "ValidationError" || error.name === "CastError" ? 400 : 500;
  res.status(status).json({ error: error.message });
});

app.listen(port, () => console.log(`API running at http://localhost:${port}`));
