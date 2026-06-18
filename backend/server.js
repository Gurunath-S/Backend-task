const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load environment variables from .env file
dotenv.config();

// Connect to MongoDB
connectDB();

// Initialize the Express application
const app = express();

// Enable CORS for cross-origin frontend communication (e.g. React running on port 5173 talking to Express on 5000)
app.use(cors());

// Middleware: Allows Express to parse incoming JSON payloads in request bodies (req.body)
app.use(express.json());

// Mount the Routers
// All requests targeting /api/students will be routed to studentRoutes
app.use('/api/students', require('./routes/studentRoutes'));

// All requests targeting /api/courses will be routed to courseRoutes (inline demo)
app.use('/api/courses', require('./routes/courseRoutes'));

// API Help Route - Welcoming interns and listing available endpoints
app.get('/api/welcome', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to the Student Management API!',
    audience: 'Interns & Beginners',
    endpoints: {
      students: {
        path: '/api/students',
        methods: ['GET', 'POST', 'GET /:id', 'PUT /:id', 'DELETE /:id'],
        architecture: 'Separated (Routes -> Controllers -> Models)',
      },
      courses: {
        path: '/api/courses',
        methods: ['GET', 'POST', 'GET /:id', 'PUT /:id', 'DELETE /:id'],
        architecture: 'Inline (Routes & Controllers combined)',
      }
    }
  });
});

// Configure the port and start the server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in development mode on port ${PORT}`);
  console.log(`Open http://localhost:${PORT} to view the welcome payload.`);
});
