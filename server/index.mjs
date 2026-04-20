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

app.post("/api/students", async (req, res) => {
  const { fullName, studentId } = req.body;
  await Student.create({ fullName, studentId });
  res.status(201).end();
});

app.listen(process.env.PORT);
