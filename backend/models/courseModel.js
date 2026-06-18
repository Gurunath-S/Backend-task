const mongoose = require('mongoose');

/**
 * Mongoose Schema for Course.
 * Used for demonstrating inline routes & controllers in route files.
 */
const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a course title'],
    trim: true,
  },
  code: {
    type: String,
    required: [true, 'Please add a unique course code'],
    unique: true,
    uppercase: true,
    trim: true,
  },
  credits: {
    type: Number,
    required: [true, 'Please specify the course credits'],
    default: 3,
    min: [1, 'Course credits must be at least 1'],
  },
  description: {
    type: String,
    default: 'No description provided.',
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Course', courseSchema);
