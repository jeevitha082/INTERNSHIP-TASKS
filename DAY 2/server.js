import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import mongoose from 'mongoose';
import Student from './models/Student.js';

const app = express();
const router = express.Router();

app.use(cors());
app.use(helmet());
app.use(express.json());

const isValidStudentId = (id) => /^[\da-f]{24}$/i.test(id);

router.get('/students', async (req, res) => {
  const students = await Student.find();
  res.status(200).json(students);
});

router.get('/students/role/:roles', async (req, res) => {
  const { roles } = req.params;
  if (!['student', 'faculty'].includes(roles)) {
    return res.status(400).json({ message: 'Role must be either student or faculty' });
  }

  const students = await Student.find({ roles });
  res.status(200).json(students);
});

router.get('/students/:id', async (req, res) => {
  if (!isValidStudentId(req.params.id)) {
    return res.status(400).json({ message: 'Student ID must be a valid MongoDB ObjectId' });
  }

  const student = await Student.findOne({ _id: req.params.id });
  if (!student) {
    return res.status(404).json({ message: 'Student not found' });
  }
  res.status(200).json(student);
});

router.post('/students', async (req, res) => {
  const { name, age, email, roles } = req.body ?? {};
  const student = await Student.create({ name, age, email, roles });
  res.status(201).json(student);
});

router.put('/students/:id', async (req, res) => {
  if (!isValidStudentId(req.params.id)) {
    return res.status(400).json({ message: 'Student ID must be a valid MongoDB ObjectId' });
  }

  const { name, age, email, roles } = req.body ?? {};
  const updates = Object.fromEntries(
    Object.entries({ name, age, email, roles }).filter(([, value]) => value !== undefined),
  );
  if (Object.keys(updates).length === 0) {
    return res.status(400).json({ message: 'Provide at least one student field to update' });
  }

  const student = await Student.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true,
  });
  if (!student) {
    return res.status(404).json({ message: 'Student not found' });
  }
  res.status(200).json(student);
});

router.delete('/students/:id', async (req, res) => {
  if (!isValidStudentId(req.params.id)) {
    return res.status(400).json({ message: 'Student ID must be a valid MongoDB ObjectId' });
  }

  const student = await Student.findByIdAndDelete(req.params.id);
  if (!student) {
    return res.status(404).json({ message: 'Student not found' });
  }
  res.status(204).end();
});

app.use(router);
app.use('/api', router);

app.get('/', (req, res) => {
  res.status(200).json({
    message: 'College Student API is running',
    endpoints: [
      'GET /students',
      'GET /students/role/:roles',
      'GET /students/:id',
      'POST /students',
      'PUT /students/:id',
      'DELETE /students/:id',
    ],
  });
});

app.use((req, res) => {
  res.status(404).json({
    message: 'Route not found',
    hint: 'Use /students or /api/students and the matching HTTP method.',
  });
});

app.use((error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  if (error instanceof mongoose.Error.ValidationError || error instanceof mongoose.Error.CastError) {
    return res.status(400).json({ message: error.message });
  }

  if (error instanceof SyntaxError && 'body' in error) {
    return res.status(400).json({ message: 'Request body must contain valid JSON' });
  }

  console.error(error);
  res.status(500).json({ message: 'Internal server error' });
});

const port = process.env.PORT || 3000;
const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/college';

try {
  await mongoose.connect(mongoUri);
  app.listen(port, () => {
    console.log(`College Student API listening on port ${port}`);
  });
} catch (error) {
  console.error('Could not connect to MongoDB. Check that MongoDB is running and MONGODB_URI is correct.');
  console.error(error.message);
  process.exitCode = 1;
}
