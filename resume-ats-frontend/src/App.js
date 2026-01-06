import React, { useState, useEffect } from 'react';
import './App.css';
import ResumeForm from './components/ResumeForm';
import { getAllResumes, deleteResume } from './services/api';

function App() {
  const [resumes, setResumes] = useState([]);
  const [selectedResume, setSelectedResume] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchResumes();
  }, []);

  const fetchResumes = async () => {
    try {
      const response = await getAllResumes();
      setResumes(response.data.data);
    } catch (error) {
      console.error('Error fetching resumes:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this resume?')) {
      try {
        await deleteResume(id);
        fetchResumes();
      } catch (error) {
        console.error('Error deleting resume:', error);
      }
    }
  };

  const handleEdit = (resume) => {
    setSelectedResume(resume);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setSelectedResume(null);
    fetchResumes();
  };

  const getScoreClass = (score) => {
    if (score >= 80) return 'excellent';
    if (score >= 60) return 'good';
    return 'needs-improvement';
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>Resume Builder & ATS Score</h1>
        <button 
          className="btn-primary" 
          onClick={() => setShowForm(true)}
        >
          Create New Resume
        </button>
      </header>

      {showForm ? (
        <ResumeForm 
          resume={selectedResume} 
          onClose={handleFormClose} 
        />
      ) : (
        <div className="resume-list">
          <h2>Your Resumes</h2>
          {resumes.length === 0 ? (
            <p className="no-resumes">No resumes yet. Create your first one!</p>
          ) : (
            <div className="resume-grid">
              {resumes.map((resume) => (
                <div key={resume._id} className="resume-card">
                  <h3>{resume.fullName}</h3>
                  <p className="email">{resume.email}</p>
                  <div className="ats-score">
                    <span>ATS Score:</span>
                    <span className={`score ${getScoreClass(resume.atsScore)}`}>
                      {resume.atsScore}/100
                    </span>
                  </div>
                  <div className="card-actions">
                    <button onClick={() => handleEdit(resume)}>Edit</button>
                    <button 
                      className="btn-delete" 
                      onClick={() => handleDelete(resume._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;