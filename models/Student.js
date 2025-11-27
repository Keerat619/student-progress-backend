const mongoose = require('mongoose');

const markSchema = new mongoose.Schema({
  subject: { type: String, required: true },
  marks: { type: Number, required: true },
  maxMarks: { type: Number, default: 100 }
});

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    rollNo: { type: String, required: true, unique: true },
    className: { type: String, required: true },
    email: { type: String },
    attendancePercentage: { type: Number, default: 0 },
    marks: [markSchema]
  },
  { timestamps: true }
);

module.exports = mongoose.model('Student', studentSchema);
