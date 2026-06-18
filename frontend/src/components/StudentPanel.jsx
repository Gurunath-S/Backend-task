import React, { useState, useEffect } from 'react';

/**
 * StudentPanel implements student CRUD. It references a separated controller backend.
 * 
 * Props:
 * - backendUrl: Base URL for backend server (e.g. http://localhost:5000)
 * - logNetwork: Function to append network logs to the console.
 */
export default function StudentPanel({ backendUrl, logNetwork }) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);

  // Form Fields State
  const [studentId, setStudentId] = useState('');
  const [name, setName] = useState('');
  const [rollNumber, setRollNumber] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const [course, setCourse] = useState('');

  const API_URL = `${backendUrl}/api/students`;

  // Fetch student list on component mount
  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      
      logNetwork('GET', '/api/students', null, res.status, data);

      if (data.success) {
        setStudents(data.data);
      } else {
        setStudents([]);
      }
    } catch (error) {
      setStudents([]);
      logNetwork('GET', '/api/students', null, 500, { success: false, message: error.message });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      name,
      rollNumber,
      email,
      age: parseInt(age),
      course
    };

    const isEdit = !!studentId;
    const url = isEdit ? `${API_URL}/${studentId}` : API_URL;
    const method = isEdit ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();

      logNetwork(method, isEdit ? `/api/students/${studentId}` : '/api/students', payload, res.status, data);

      if (res.ok && data.success) {
        resetForm();
        fetchStudents();
      } else {
        alert(data.message || 'Error occurred while saving student details.');
      }
    } catch (error) {
      logNetwork(method, isEdit ? `/api/students/${studentId}` : '/api/students', payload, 500, { success: false, message: error.message });
      alert('Failed to connect to backend.');
    }
  };

  const handleEdit = (student) => {
    setStudentId(student._id);
    setName(student.name);
    setRollNumber(student.rollNumber);
    setEmail(student.email);
    setAge(student.age);
    setCourse(student.course);
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this student?')) return;

    try {
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      const data = await res.json();

      logNetwork('DELETE', `/api/students/${id}`, null, res.status, data);

      if (res.ok && data.success) {
        fetchStudents();
        if (studentId === id) resetForm();
      } else {
        alert(data.message || 'Error deleting student.');
      }
    } catch (error) {
      logNetwork('DELETE', `/api/students/${id}`, null, 500, { success: false, message: error.message });
      alert('Failed to delete student.');
    }
  };

  const resetForm = () => {
    setStudentId('');
    setName('');
    setRollNumber('');
    setEmail('');
    setAge('');
    setCourse('');
  };

  return (
    <div className="dashboard-grid">
      {/* Form Panel */}
      <div className="card form-card">
        <div className="card-header">
          <h2>{studentId ? 'Edit Student Details' : 'Add New Student'}</h2>
          <p className="text-muted">Sends a {studentId ? 'PUT' : 'POST'} request to <code>/api/students{studentId && `/${studentId}`}</code></p>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input 
              type="text" 
              placeholder="e.g. Alice Smith" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              required 
            />
          </div>
          <div className="form-group">
            <label>Roll Number</label>
            <input 
              type="text" 
              placeholder="e.g. CS202" 
              value={rollNumber}
              onChange={(e) => setRollNumber(e.target.value)}
              required 
            />
          </div>
          <div className="form-group">
            <label>Email Address</label>
            <input 
              type="email" 
              placeholder="e.g. alice@example.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
          </div>
          <div className="form-group">
            <label>Age</label>
            <input 
              type="number" 
              min="5" 
              placeholder="e.g. 20" 
              value={age}
              onChange={(e) => setAge(e.target.value)}
              required 
            />
          </div>
          <div className="form-group">
            <label>Course Enrolled</label>
            <input 
              type="text" 
              placeholder="e.g. Computer Science" 
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              required 
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              {studentId ? 'Update Student' : 'Save Student'}
            </button>
            {studentId && (
              <button type="button" className="btn btn-secondary" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* List Panel */}
      <div className="card list-card">
        <div className="card-header list-header">
          <div>
            <h2>Registered Students</h2>
            <p className="text-muted">Loads dynamically using <code>GET /api/students</code></p>
          </div>
          <button className="btn btn-icon" onClick={fetchStudents}>🔄 Refresh</button>
        </div>
        <div className="list-container">
          {loading ? (
            <div className="loading-state">Loading students...</div>
          ) : students.length === 0 ? (
            <div className="empty-state">No students found. Add one on the left!</div>
          ) : (
            students.map(student => (
              <div key={student._id} className="entity-card student-card">
                <div className="entity-info">
                  <h3>{student.name}</h3>
                  <div className="info-item">
                    <span className="label">Roll No:</span>
                    <span className="value">{student.rollNumber}</span>
                  </div>
                  <div className="info-item">
                    <span className="label">Email:</span>
                    <span className="value">{student.email}</span>
                  </div>
                  <div className="info-item">
                    <span className="label">Age:</span>
                    <span className="value">{student.age}</span>
                  </div>
                  <div className="info-item">
                    <span className="label">Course:</span>
                    <span className="value">{student.course}</span>
                  </div>
                </div>
                <div className="entity-actions">
                  <button className="btn btn-edit-outline" onClick={() => handleEdit(student)}>Edit</button>
                  <button className="btn btn-danger-outline" onClick={() => handleDelete(student._id)}>Delete</button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
