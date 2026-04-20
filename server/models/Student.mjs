import { model, Schema } from "mongoose";

const Student = new Schema({
  fullName: String,
  studentId: String,
});

export default model("Student", Student);
