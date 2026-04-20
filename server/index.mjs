import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import seed from "./seed.mjs";
import Student from "./models/Student.mjs";

mongoose.connect(process.env.MONGO_URI);

await seed();

const app = express();

app.use(express.json());

app.get("/api/students", async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

app.listen(process.env.PORT);
