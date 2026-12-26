const express = require("express");
const cors = require("cors"); // Import the CORS middleware
const app = express();

// Enable CORS for all routes
app.use(cors());

// Middleware to parse JSON request bodies
app.use(express.json());

let students = [
    { id: 1, name: "John Doe", age: 20 },
    { id: 2, name: "Jane Smith", age: 22 },
];

// GET all students
app.get("/students", (req, res) => {
    res.json(students);
});

// GET a single student by ID
app.get("/students/:id", (req, res) => {
    const student = students.find((s) => s.id === parseInt(req.params.id));
    if (!student) return res.status(404).json({ message: "Student not found" });
    res.json(student);
});

// POST a new student
app.post("/students", (req, res) => {
    const student = {
        id: students.length + 1,
        name: req.body.name,
        age: req.body.age,
    };
    students.push(student);
    res.status(201).json(student);
});

// PUT (update) a student by ID
app.put("/students/:id", (req, res) => {
    const student = students.find((s) => s.id === parseInt(req.params.id));
    if (!student) return res.status(404).json({ message: "Student not found" });

    student.name = req.body.name;
    student.age = req.body.age;
    res.json(student);
});

// DELETE a student by ID
app.delete("/students/:id", (req, res) => {
    const studentIndex = students.findIndex((s) => s.id === parseInt(req.params.id));
    if (studentIndex === -1) return res.status(404).json({ message: "Student not found" });

    students.splice(studentIndex, 1);
    res.status(204).send();
});

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
