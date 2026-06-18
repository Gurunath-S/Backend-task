const express = require('express');
const router = express.Router();

// Import controller functions
const {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
} = require('../controllers/studentController');

/**
 * Route: /api/students
 * 
 * - GET: Fetch all students
 * - POST: Create a new student
 */
router.route('/')
  .get(getAllStudents)
  .post(createStudent);

/**
 * Route: /api/students/:id
 * 
 * - GET: Fetch a student by ID
 * - PUT: Update a student by ID
 * - DELETE: Remove a student by ID
 */
router.route('/:id')
  .get(getStudentById)
  .put(updateStudent)
  .delete(deleteStudent);

module.exports = router;
