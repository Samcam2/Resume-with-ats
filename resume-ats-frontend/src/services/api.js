import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Resume API calls
export const createResume = (data) => api.post('/resumes', data);
export const getAllResumes = () => api.get('/resumes');
export const getResume = (id) => api.get(`/resumes/${id}`);
export const updateResume = (id, data) => api.put(`/resumes/${id}`, data);
export const deleteResume = (id) => api.delete(`/resumes/${id}`);
export const getATSScore = (data) => api.post('/resumes/ats-score', data);

export default api;