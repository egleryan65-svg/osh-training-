import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  certificateNo: { type: String, required: true },
  courseName: { type: String, required: true },
  date: { type: String, required: true },
  cnic: { type: String, required: true },
  institute: { type: String, required: true },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "Admin", required: true }
});

export const Student = mongoose.models.Student || mongoose.model('Student', studentSchema);
