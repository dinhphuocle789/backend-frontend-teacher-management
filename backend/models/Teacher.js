import mongoose from 'mongoose';

const teacherSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  isActive: { type: Boolean, default: true },
  isDeleted: { type: Boolean, default: false },
  code: { type: String, required: true, unique: true }, // Mã định danh ngẫu nhiên 10 chữ số
  startDate: { type: Date },
  endDate: { type: Date },
  teacherPositions: [{ type: mongoose.Schema.Types.ObjectId, ref: 'TeacherPosition' }],
  degrees: {
    type: { type: String },
    school: { type: String },
    major: { type: String },
    year: { type: Number },
    isGraduated: { type: Boolean, default: false }
  }
});

export default mongoose.model('Teacher', teacherSchema);