import React from 'react';

const ResumePreview = ({ resume, onClose }) => {
  if (!resume) return null;

  return (
    <div style={{
      maxWidth: '800px',
      margin: '20px auto',
      padding: '30px',
      background: '#fff',
      color: '#333',
      fontFamily: 'Arial, sans-serif',
      borderRadius: '10px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
      position: 'relative'
    }}>
      <button 
        onClick={onClose}
        style={{
          position: 'absolute',
          top: '10px',
          right: '10px',
          background: '#dc3545',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          padding: '6px 12px',
          cursor: 'pointer'
        }}
      >
        Close
      </button>

      {/* HEADER */}
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <h1>{resume.fullName}</h1>
        <p>{resume.email} | {resume.phone} | {resume.location}</p>
        {resume.linkedin && <p>LinkedIn: {resume.linkedin}</p>}
        {resume.portfolio && <p>Portfolio: {resume.portfolio}</p>}
        {resume.atsScore !== undefined && <p>ATS Score: {resume.atsScore}%</p>}
      </div>

      {/* SUMMARY */}
      {resume.summary && (
        <div style={{ marginBottom: '20px' }}>
          <h2>Summary</h2>
          <p>{resume.summary}</p>
        </div>
      )}

      {/* EXPERIENCE */}
      {resume.experience.length > 0 && (
        <div style={{ marginBottom: '20px' }}>
          <h2>Experience</h2>
          {resume.experience.map((exp, i) => (
            <div key={i} style={{ marginBottom: '10px' }}>
              <h3>{exp.jobTitle} - {exp.company}</h3>
              <p>{exp.location} | {exp.startDate} - {exp.current ? 'Present' : exp.endDate}</p>
              <ul>
                {exp.responsibilities.map((r, j) => <li key={j}>{r}</li>)}
              </ul>
            </div>
          ))}
        </div>
      )}

      {/* EDUCATION */}
      {resume.education.length > 0 && (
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

      {/* SKILLS */}
      {resume.skills.length > 0 && (
        <div style={{ marginBottom: '20px' }}>
          <h2>Skills</h2>
          <p>{resume.skills.join(', ')}</p>
        </div>
      )}

      {/* CERTIFICATIONS */}
      {resume.certifications.length > 0 && (
        <div style={{ marginBottom: '20px' }}>
          <h2>Certifications</h2>
          <ul>
            {resume.certifications.map((cert, i) => (
              <li key={i}>{cert.name} - {cert.issuer} ({cert.date})</li>
            ))}
          </ul>
        </div>
      )}

      {/* PROJECTS */}
      {resume.projects.length > 0 && (
        <div style={{ marginBottom: '20px' }}>
          <h2>Projects</h2>
          {resume.projects.map((proj, i) => (
            <div key={i}>
              <h3>{proj.name}</h3>
              <p>{proj.description}</p>
              {proj.technologies.length > 0 && <p>Technologies: {proj.technologies.join(', ')}</p>}
              {proj.link && <p>Link: {proj.link}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ResumePreview;
