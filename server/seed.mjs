import mongoose from "mongoose";
import Student from "./models/Student.mjs";

export default async function seed() {
  const Lucas = new Student({
    fullName: "Lucas Pereira dos Santos",
    studentId: "UC256100806",
  });

  const Pedro = new Student({
    fullName: "Pedro Castro Belle",
    studentId: "UC256100807",
  });

  await Student.findOneAndUpdate(
    { studentId: Lucas.studentId },
    {
      $set: {
        fullName: Lucas.fullName,
        studentId: Lucas.studentId,
      },
    },
    {
      upsert: true,
    },
  );

  await Student.findOneAndUpdate(
    { studentId: Pedro.studentId },
    {
      $set: {
        fullName: Pedro.fullName,
        studentId: Pedro.studentId,
      },
    },
    {
      upsert: true,
    },
  );
}
