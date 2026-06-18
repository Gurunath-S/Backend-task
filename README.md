# MERN Stack Student Management Hub (Interns & Beginners Guide)

Welcome! This repository is designed to introduce you to full-stack **MERN (MongoDB, Express, React, Node.js)** development. 

This project is split into two independent folders to demonstrate the separation of concerns between client (frontend) and server (backend) code.

---

## 📁 Directory Layout

```
ramco/
├── backend/                # Server-Side (API & Database)
│   ├── config/             # DB Connection Setup
│   ├── controllers/        # Business Logic (Mongoose CRUD operations)
│   ├── models/             # Database blue-prints (Student & Course models)
│   ├── routes/             # Route configurations
│   ├── .env                # Server credentials (Port, MongoDB URI)
│   └── server.js           # Express app setup (with CORS enabled)
│
└── frontend/               # Client-Side (User Interface)
    ├── src/
    │   ├── components/     # React subcomponents (Forms, lists, API console)
    │   ├── App.jsx         # Global state coordinator & Tab switcher
    │   ├── App.css         # Styling for glassmorphism layout
    │   └── main.jsx        # Bootstraps the React DOM
    ├── index.html          # HTML entry point for Vite
    └── vite.config.js      # Vite dev-server config
```

---

## 🚀 How to Run the Project

You will need two separate terminals open to run the full MERN application.

### 1. Start the Backend Server (Terminal 1)
Navigate to the `backend` folder, install dependencies, and run in dev mode:
```bash
cd backend
npm install
npm run dev
```
*Note: Make sure your local MongoDB instance is running, or set your URI in `backend/.env`.*

### 2. Start the Frontend React App (Terminal 2)
Navigate to the `frontend` folder, install dependencies, and run the Vite dev server:
```bash
cd frontend
npm install
npm run dev
```
Once started, open `http://localhost:5173` in your browser to view the application!

---

## 🎓 Core Learning Objectives for Interns

### 1. Cross-Origin Resource Sharing (CORS)
Because the React frontend runs on `http://localhost:5173` and the Express backend runs on `http://localhost:5000`, they have different **origins** (ports). 
- By default, browsers block cross-origin requests for security reasons.
- In `backend/server.js`, look at `app.use(cors())`. This line enables the backend to accept requests from our React app.

### 2. State Propagation & Prop Drilling
In React, data flows downward.
- The parent component `App.jsx` tracks the `logs` state for the **API Request Logger Console**.
- Whenever a CRUD action occurs inside `StudentPanel` or `CoursePanel`, they trigger a callback function `logNetwork` passed down from `App.jsx` to log the outgoing fetch payload and incoming JSON response.
- The `ApiConsole` at the bottom renders this shared `logs` state in real-time.

### 3. Controller Architecture Comparison
We have implemented two ways of writing API routes:
- **Separated Style (Students):** Routes in `backend/routes/studentRoutes.js` are clean and delegate all queries to `backend/controllers/studentController.js`. This is the production standard.
- **Inline Style (Courses):** Routes in `backend/routes/courseRoutes.js` write database queries inline inside the route handlers. This shows you how cluttered files become as APIs scale.
