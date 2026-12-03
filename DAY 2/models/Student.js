import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  age: {
    type: Number,
    required: true,
    min: 0,
    validate: {
      validator: Number.isInteger,
      message: 'Age must be a whole number',
    },
  },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    match: [ 'Email must be valid'],
  },
  roles: {
    type: String,
    required: true,
    enum: ['student', 'faculty'],
  },
});

const Student = mongoose.models.Student || mongoose.model('Student', studentSchema);

export default Student;
