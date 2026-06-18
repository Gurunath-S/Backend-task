const mongoose = require('mongoose');

/**
 * Mongoose Schema for Student.
 * A Schema defines the structure of the document, default values, validators, etc.
 */
const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a student name'],
    trim: true,
  },
  rollNumber: {
    type: String,
    required: [true, 'Please add a roll number'],
    unique: true,
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Please add an email address'],
    unique: true,
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
      'Please add a valid email address',
    ],
  },
  age: {
    type: Number,
    required: [true, 'Please add student age'],
    min: [5, 'Age must be at least 5'],
  },
  course: {
    type: String,
    required: [true, 'Please specify a course name'],
  },
}, {
  timestamps: true, // Automatically creates 'createdAt' and 'updatedAt' fields
});

// Create and export the Model based on the Schema
// The model is a class with which we construct documents (records) to save to MongoDB
module.exports = mongoose.model('Student', studentSchema);
