import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getAllResumes, deleteResume } from '../services/api';
import ResumeForm from './ResumeForm';

// New component for resume preview
const ResumePreview = ({ resume, onClose }) => {
  if (!resume) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(0,0,0,0.6)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      overflowY: 'auto',
      padding: '20px',
      zIndex: 1000
    }}>
      <div style={{
        maxWidth: '800px',
        width: '100%',
        background: '#fff',
        borderRadius: '12px',
        padding: '30px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
        position: 'relative',
        color: '#333',
        fontFamily: 'Arial, sans-serif'
      }}>
        <button onClick={onClose} style={{
          position: 'absolute',
          top: '15px',
          right: '15px',
          background: '#dc3545',
          color: '#fff',
          border: 'none',
          padding: '8px 12px',
          borderRadius: '6px',
          cursor: 'pointer'
        }}>Close</button>

        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <h1>{resume.fullName}</h1>
          <p>{resume.email} | {resume.phone || ''} | {resume.location || ''}</p>
          {resume.linkedin && <p>LinkedIn: {resume.linkedin}</p>}
          {resume.portfolio && <p>Portfolio: {resume.portfolio}</p>}
          {resume.atsScore !== undefined && <p>ATS Score: {resume.atsScore}%</p>}
        </div>

        {resume.summary && (
          <div style={{ marginBottom: '20px' }}>
            <h2>Summary</h2>
            <p>{resume.summary}</p>
          </div>
        )}

        {resume.experience?.length > 0 && (
          <div style={{ marginBottom: '20px' }}>
            <h2>Experience</h2>
            {resume.experience.map((exp, i) => (
              <div key={i} style={{ marginBottom: '10px' }}>
                <h3>{exp.jobTitle} - {exp.company}</h3>
                <p>{exp.location} | {exp.startDate} - {exp.current ? 'Present' : exp.endDate}</p>
                <ul>
                  {exp.responsibilities?.map((r, j) => <li key={j}>{r}</li>)}
                </ul>
              </div>
            ))}
          </div>
        )}

        {resume.education?.length > 0 && (
          <div style={{ marginBottom: '20px' }}>
            <h2>Education</h2>
            {resume.education.map((edu, i) => (
              <div key={i} style={{ marginBottom: '10px' }}>
                <h3>{edu.degree} in {edu.major}</h3>
                <p>{edu.university}, {edu.location} | {edu.graduationDate} | GPA: {edu.gpa}</p>
              </div>
            ))}
          </div>
        )}

        {resume.skills?.length > 0 && (
          <div style={{ marginBottom: '20px' }}>
            <h2>Skills</h2>
            <p>{resume.skills.join(', ')}</p>
          </div>
        )}

        {resume.projects?.length > 0 && (
          <div style={{ marginBottom: '20px' }}>
            <h2>Projects</h2>
            {resume.projects.map((proj, i) => (
              <div key={i}>
                <h3>{proj.name}</h3>
                <p>{proj.description}</p>
                {proj.technologies?.length > 0 && <p>Technologies: {proj.technologies.join(', ')}</p>}
                {proj.link && <p>Link: {proj.link}</p>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const ResumeList = () => {
  const [resumes, setResumes] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedResume, setSelectedResume] = useState(null);
  const [previewResume, setPreviewResume] = useState(null);
  const { user, logout } = useAuth();

  useEffect(() => {
    fetchResumes();
  }, []);

  const fetchResumes = async () => {
    try {
      const response = await getAllResumes();
      setResumes(response.data);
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

  const handleCloseForm = () => {
    setShowForm(false);
    setSelectedResume(null);
    fetchResumes();
  };

  return (
    <div style={{ padding: '20px', minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      {/* Header */}
      <div style={{ 
        background: 'rgba(255, 255, 255, 0.1)', 
        backdropFilter: 'blur(10px)',
        padding: '30px', 
        borderRadius: '12px', 
        marginBottom: '30px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        color: 'white'
      }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '32px' }}>Resume Builder & ATS Score</h1>
          <p style={{ margin: '5px 0 0 0' }}>Welcome back, {user?.name || 'User'}! 👋</p>
        </div>
        <button onClick={logout} style={{
          background: 'rgba(255, 255, 255, 0.2)',
          color: 'white',
          border: '2px solid white',
          padding: '10px 24px',
          borderRadius: '6px',
          fontWeight: '600',
          cursor: 'pointer',
          fontSize: '16px'
        }}>Logout</button>
      </div>

      {/* Create Button */}
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <button onClick={() => setShowForm(true)} style={{
          background: 'white',
          color: '#667eea',
          border: 'none',
          padding: '16px 40px',
          borderRadius: '8px',
          fontSize: '18px',
          fontWeight: '600',
          cursor: 'pointer',
          boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
        }}>
          + Create New Resume
        </button>
      </div>

      {/* Resume Cards */}
      {resumes.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '80px 20px',
          background: 'rgba(255, 255, 255, 0.9)',
          borderRadius: '12px',
          color: '#333'
        }}>
          <div style={{ fontSize: '80px', marginBottom: '20px' }}>📄</div>
          <h2>No resumes yet. Create your first one!</h2>
          <p>Click the button above to get started</p>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '20px'
        }}>
          {resumes.map((resume) => (
            <div key={resume._id} style={{
              background: 'white',
              padding: '24px',
              borderRadius: '12px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
            }}>
              <h3 style={{ margin: '0 0 10px 0', color: '#333' }}>
                {resume.fullName || 'Untitled Resume'}
              </h3>
              <p style={{ margin: '0 0 15px 0', color: '#666' }}>
                {resume.email || 'No email'}
              </p>

              {resume.atsScore !== undefined && (
                <div style={{
                  padding: '8px 12px',
                  borderRadius: '6px',
                  marginBottom: '15px',
                  background: resume.atsScore >= 80 ? '#d4edda' :
                             resume.atsScore >= 60 ? '#fff3cd' : '#f8d7da',
                  color: resume.atsScore >= 80 ? '#155724' :
                         resume.atsScore >= 60 ? '#856404' : '#721c24',
                  fontWeight: '600'
                }}>
                  ATS Score: {resume.atsScore}%
                </div>
              )}

              <div style={{ display: 'flex', gap: '10px' }}>
                <button onClick={() => handleEdit(resume)} style={{
                  flex: 1, background: '#667eea', color: 'white',
                  border: 'none', padding: '10px', borderRadius: '6px', cursor: 'pointer', fontWeight: '600'
                }}>Edit</button>

                <button onClick={() => setPreviewResume(resume)} style={{
                  flex: 1, background: '#28a745', color: 'white',
                  border: 'none', padding: '10px', borderRadius: '6px', cursor: 'pointer', fontWeight: '600'
                }}>Preview</button>

                <button onClick={() => handleDelete(resume._id)} style={{
                  flex: 1, background: '#dc3545', color: 'white',
                  border: 'none', padding: '10px', borderRadius: '6px', cursor: 'pointer', fontWeight: '600'
                }}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Form Modal */}
      {showForm && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          overflowY: 'auto',
          padding: '20px'
        }}>
          <ResumeForm resume={selectedResume} onClose={handleCloseForm} />
        </div>
      )}

      {/* Preview Modal */}
      {previewResume && (
        <ResumePreview resume={previewResume} onClose={() => setPreviewResume(null)} />
      )}
    </div>
  );
};

export default ResumeList;
