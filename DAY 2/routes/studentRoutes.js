import express from "express";

const router = express.Router();

let students = [
    { id: 1, name: "Arun", department: "CSE" },
    { id: 2, name: "Rahul", department: "ECE" },
    { id: 3, name: "Priya", department: "IT" }
];


router.get("/", (req, res) => {
    res.json(students);
});

router.post("/", (req, res) => {
    const newStudent = {
        id: students.length + 1,
        name: req.body.name,
        department: req.body.department
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    });
});


router.put("/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    student.name = req.body.name;
    student.department = req.body.department;

    res.json({
        message: "Student updated successfully",
        student: student
    });
});



router.delete("/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    students = students.filter(s => s.id !== id);

    res.json({
        message: "Student deleted successfully"
    });
});

export default router;