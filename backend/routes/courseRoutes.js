const express = require('express');
const router = express.Router();
const Course = require('../models/courseModel');

/**
 * ============================================================================
 * PEDAGOGICAL DEMONSTRATION: INLINE CONTROLLERS
 * 
 * In this file, all database queries and business logic are written directly 
 * inside the routing functions.
 * 
 * Why this is useful for explanation:
 * 1. Interns can see immediately what database operation matches which endpoint.
 * 2. It shows the "monolithic route file" style that becomes hard to maintain
 *    as the application grows (e.g. if the file grew to 50 routes, it would be 
 *    1000+ lines long!).
 * 3. It contrasts directly with studentRoutes.js which delegatesto studentController.js.
 * ============================================================================
 */

// @desc    Get all courses & Create a course
// @route   GET & POST /api/courses
router.get('/', async (req, res) => {
  try {
    const courses = await Course.find();
    res.status(200).json({
      success: true,
      count: courses.length,
      data: courses,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error: Unable to fetch courses',
      error: error.message,
    });
  }
});

router.post('/', async (req, res) => {
  try {
    const course = await Course.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Course created successfully (Inline Controller)',
      data: course,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({ success: false, errors: messages });
    }
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Duplicate key error: Course code already exists',
      });
    }
    res.status(500).json({ success: false, error: error.message });
  }
});

// @desc    Get, Update & Delete a single course
// @route   GET, PUT & DELETE /api/courses/:id
router.get('/:id', async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({
        success: false,
        message: `Course with ID ${req.params.id} not found`,
      });
    }
    res.status(200).json({ success: true, data: course });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ success: false, message: 'Invalid ID format' });
    }
    res.status(500).json({ success: false, error: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const course = await Course.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!course) {
      return res.status(404).json({
        success: false,
        message: `Course with ID ${req.params.id} not found`,
      });
    }
    res.status(200).json({
      success: true,
      message: 'Course updated successfully (Inline Controller)',
      data: course,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({ success: false, errors: messages });
    }
    res.status(500).json({ success: false, error: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);
    if (!course) {
      return res.status(404).json({
        success: false,
        message: `Course with ID ${req.params.id} not found`,
      });
    }
    res.status(200).json({
      success: true,
      message: 'Course deleted successfully (Inline Controller)',
      data: {},
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
