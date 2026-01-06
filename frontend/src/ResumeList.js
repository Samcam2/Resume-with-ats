import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ResumeList.css";

const ResumeList = () => {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Replace with your backend URL
    axios
      .get("http://localhost:5000/api/resumes")
      .then((res) => {
        setResumes(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p style={{ textAlign: "center" }}>Loading...</p>;

  return (
    <div className="resume-container">
      {resumes.map((resume, index) => (
        <div key={index} className="resume-content">
          <h1>{resume.name}</h1>
          <p>Email: {resume.email}</p>
          <p>Phone: {resume.phone}</p>

          <h2>Education</h2>
          <ul>
            {resume.education.map((edu, idx) => (
              <li key={idx}>
                {edu.degree} - {edu.college} ({edu.year})
              </li>
            ))}
          </ul>

          <h2>Experience</h2>
          <ul>
            {resume.experience.map((exp, idx) => (
              <li key={idx}>
                {exp.role} at {exp.company} ({exp.years})
              </li>
            ))}
          </ul>

          <h2>Skills</h2>
          <ul>
            {resume.skills.map((skill, idx) => (
              <li key={idx}>{skill}</li>
            ))}
          </ul>

          <hr />
          <h2>ATS Score: {resume.atsScore}%</h2>
        </div>
      ))}
    </div>
  );
};

export default ResumeList;
