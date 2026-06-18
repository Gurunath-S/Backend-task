import React, { useState, useEffect } from 'react';

/**
 * CoursePanel implements course CRUD. It references an inline route controller backend.
 * 
 * Props:
 * - backendUrl: Base URL for backend server (e.g. http://localhost:5000)
 * - logNetwork: Function to append network logs to the console.
 */
export default function CoursePanel({ backendUrl, logNetwork }) {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);

  // Form Fields State
  const [courseId, setCourseId] = useState('');
  const [title, setTitle] = useState('');
  const [code, setCode] = useState('');
  const [credits, setCredits] = useState('');
  const [description, setDescription] = useState('');

  const API_URL = `${backendUrl}/api/courses`;

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    setLoading(true);
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      
      logNetwork('GET', '/api/courses', null, res.status, data);

      if (data.success) {
        setCourses(data.data);
      } else {
        setCourses([]);
      }
    } catch (error) {
      setCourses([]);
      logNetwork('GET', '/api/courses', null, 500, { success: false, message: error.message });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      title,
      code,
      credits: parseInt(credits),
      description
    };

    const isEdit = !!courseId;
    const url = isEdit ? `${API_URL}/${courseId}` : API_URL;
    const method = isEdit ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();

      logNetwork(method, isEdit ? `/api/courses/${courseId}` : '/api/courses', payload, res.status, data);

      if (res.ok && data.success) {
        resetForm();
        fetchCourses();
      } else {
        alert(data.message || 'Error occurred while saving course details.');
      }
    } catch (error) {
      logNetwork(method, isEdit ? `/api/courses/${courseId}` : '/api/courses', payload, 500, { success: false, message: error.message });
      alert('Failed to connect to backend.');
    }
  };

  const handleEdit = (course) => {
    setCourseId(course._id);
    setTitle(course.title);
    setCode(course.code);
    setCredits(course.credits);
    setDescription(course.description || '');
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this course?')) return;

    try {
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      const data = await res.json();

      logNetwork('DELETE', `/api/courses/${id}`, null, res.status, data);

      if (res.ok && data.success) {
        fetchCourses();
        if (courseId === id) resetForm();
      } else {
        alert(data.message || 'Error deleting course.');
      }
    } catch (error) {
      logNetwork('DELETE', `/api/courses/${id}`, null, 500, { success: false, message: error.message });
      alert('Failed to delete course.');
    }
  };

  const resetForm = () => {
    setCourseId('');
    setTitle('');
    setCode('');
    setCredits('');
    setDescription('');
  };

  return (
    <div className="dashboard-grid">
      {/* Form Panel */}
      <div className="card form-card">
        <div className="card-header">
          <h2>{courseId ? 'Edit Course Details' : 'Create New Course'}</h2>
          <p className="text-muted">Sends a {courseId ? 'PUT' : 'POST'} request to <code>/api/courses{courseId && `/${courseId}`}</code> (Inline Route)</p>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Course Title</label>
            <input 
              type="text" 
              placeholder="e.g. Intro to Programming" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required 
            />
          </div>
          <div className="form-group">
            <label>Course Code</label>
            <input 
              type="text" 
              placeholder="e.g. CS101" 
              value={code}
              onChange={(e) => setCode(e.target.value)}
              required 
            />
          </div>
          <div className="form-group">
            <label>Credits</label>
            <input 
              type="number" 
              min="1" 
              placeholder="e.g. 4" 
              value={credits}
              onChange={(e) => setCredits(e.target.value)}
              required 
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea 
              rows="3" 
              placeholder="Brief details about the course..." 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              {courseId ? 'Update Course' : 'Create Course'}
            </button>
            {courseId && (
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
            <h2>Available Courses</h2>
            <p className="text-muted">Loads dynamically using <code>GET /api/courses</code></p>
          </div>
          <button className="btn btn-icon" onClick={fetchCourses}>🔄 Refresh</button>
        </div>
        <div className="list-container">
          {loading ? (
            <div className="loading-state">Loading courses...</div>
          ) : courses.length === 0 ? (
            <div className="empty-state">No courses available. Create one on the left!</div>
          ) : (
            courses.map(course => (
              <div key={course._id} className="entity-card course-card">
                <div className="entity-info">
                  <h3>{course.title}</h3>
                  <div className="info-item">
                    <span className="label">Code:</span>
                    <span className="value"><code>{course.code}</code></span>
                  </div>
                  <div className="info-item">
                    <span className="label">Credits:</span>
                    <span className="value">{course.credits}</span>
                  </div>
                  <div className="course-desc-text">
                    {course.description || 'No description provided.'}
                  </div>
                </div>
                <div className="entity-actions">
                  <button className="btn btn-edit-outline" onClick={() => handleEdit(course)}>Edit</button>
                  <button className="btn btn-danger-outline" onClick={() => handleDelete(course._id)}>Delete</button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
