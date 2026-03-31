const Student = require('../models/Student');

let students = []; 


const addStudent = (req, res) => {
  const { id, name } = req.body;
  const newStudent = new Student(id, name);
  students.push(newStudent);
  res.json({ message: 'Student added', student: newStudent });
};


const getAllStudents = (req, res) => {
  res.json(students);
};

const getStudent = (req, res) => {
  const student = students.find(s => s.id == req.params.id);
  if (!student) return res.status(404).json({ message: 'Not found' });
  res.json(student);
};


const deleteStudent = (req, res) => {
  students = students.filter(s => s.id != req.params.id);
  res.json({ message: 'Student deleted' });
};

module.exports = {
  addStudent,
  getAllStudents,
  getStudent,
  deleteStudent
};