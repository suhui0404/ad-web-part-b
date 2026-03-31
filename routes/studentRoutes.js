const express = require('express');
const router = express.Router();
const controller = require('../controllers/studentController');

router.post('/students', controller.addStudent);
router.get('/students', controller.getAllStudents);
router.get('/students/:id', controller.getStudent);
router.delete('/students/:id', controller.deleteStudent);

module.exports = router;