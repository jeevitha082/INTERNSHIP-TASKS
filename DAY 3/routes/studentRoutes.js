const express = require('express');
const Student = require('../models/student');

const router = express.Router();
const allowedFields = new Set(['name', 'email', 'age', 'course']);

function getStudentFields(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    const error = new Error('Request body must be a JSON object.');
    error.status = 400;
    throw error;
  }

  const unknownFields = Object.keys(body).filter(
    (field) => !allowedFields.has(field)
  );
  if (unknownFields.length > 0) {
    const error = new Error(
      `Unsupported student field(s): ${unknownFields.join(', ')}.`
    );
    error.status = 400;
    throw error;
  }

  if (Object.keys(body).length === 0) {
    const error = new Error('Provide at least one student field.');
    error.status = 400;
    throw error;
  }

  return body;
}

router.post('/', async (req, res) => {
  const student = await Student.create(getStudentFields(req.body));
  res.status(201).json(student);
});

router.get('/', async (req, res) => {
  const students = await Student.find().sort({ name: 1 });
  res.json(students);
});

router.get('/:id', async (req, res) => {
  const student = await Student.findById(req.params.id);
  if (!student) {
    return res.status(404).json({ error: 'Student not found.' });
  }
  res.json(student);
});

router.put('/:id', async (req, res) => {
  const student = await Student.findByIdAndUpdate(
    req.params.id,
    { $set: getStudentFields(req.body) },
    { new: true, runValidators: true }
  );
  if (!student) {
    return res.status(404).json({ error: 'Student not found.' });
  }
  res.json(student);
});

router.delete('/:id', async (req, res) => {
  const student = await Student.findByIdAndDelete(req.params.id);
  if (!student) {
    return res.status(404).json({ error: 'Student not found.' });
  }
  res.json({ message: 'Student deleted successfully.', student });
});

module.exports = router;
