import React, { useState } from 'react';
import ResumePreview from './ResumePreview';

const ResumeForm = ({ resume, onClose }) => {
  const [formData, setFormData] = useState(
    resume || {
      fullName: '',
      email: '',
      phone: '',
      location: '',
      linkedin: '',
      portfolio: '',
      summary: '',
      experience: [],
      education: [],
      skills: [],
      certifications: [],
      projects: [],
      atsScore: 0,
    }
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleArrayChange = (field, index, key, value) => {
    const updatedArray = [...formData[field]];
    updatedArray[index][key] = value;
    setFormData({ ...formData, [field]: updatedArray });
  };

  const handleArrayAdd = (field, defaultItem) => {
    setFormData({ ...formData, [field]: [...formData[field], defaultItem] });
  };

  const handleArrayRemove = (field, index) => {
    const updatedArray = [...formData[field]];
    updatedArray.splice(index, 1);
    setFormData({ ...formData, [field]: updatedArray });
  };

  const handleSave = () => {
    console.log('Saved Resume:', formData);
    onClose();
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'row',
      gap: '20px',
      maxWidth: '1200px',
      margin: '20px auto',
      padding: '20px',
      background: '#f8f9fa',
      borderRadius: '12px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
      minHeight: '80vh',
    }}>
      {/* Left side - form */}
      <div style={{ flex: 1, overflowY: 'auto', maxHeight: '80vh' }}>
        <h2 style={{ color: '#333' }}>Resume Builder</h2>

        {/* Basic Info */}
        <h3>Basic Information</h3>
        {['fullName', 'email', 'phone', 'location', 'linkedin', 'portfolio'].map(field => (
          <input
            key={field}
            name={field}
            value={formData[field]}
            onChange={handleChange}
            placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
            style={{ width: '100%', padding: '10px', marginBottom: '10px', borderRadius: '6px', border: '1px solid #ccc' }}
          />
        ))}

        {/* Summary */}
        <h3>Summary</h3>
        <textarea
          name="summary"
          value={formData.summary}
          onChange={handleChange}
          placeholder="Professional Summary"
          style={{ width: '100%', padding: '10px', marginBottom: '20px', borderRadius: '6px', border: '1px solid #ccc' }}
        />

        {/* Experience */}
        <SectionEditor
          title="Experience"
          items={formData.experience}
          fields={['jobTitle', 'company', 'location', 'startDate', 'endDate', 'current']}
          labels={{ current: 'Currently Working?' }}
          onAdd={() => handleArrayAdd('experience', { jobTitle:'', company:'', location:'', startDate:'', endDate:'', current:false, responsibilities:[] })}
          onRemove={(i) => handleArrayRemove('experience', i)}
          onChange={(i, key, val) => handleArrayChange('experience', i, key, val)}
          textareaFields={['responsibilities']}
        />

        {/* Education */}
        <SectionEditor
          title="Education"
          items={formData.education}
          fields={['degree', 'major', 'university', 'location', 'graduationDate', 'gpa']}
          onAdd={() => handleArrayAdd('education', { degree:'', major:'', university:'', location:'', graduationDate:'', gpa:'' })}
          onRemove={(i) => handleArrayRemove('education', i)}
          onChange={(i, key, val) => handleArrayChange('education', i, key, val)}
        />

        {/* Skills */}
        <h3>Skills</h3>
        <input
          value={formData.skills.join(', ')}
          onChange={(e) => setFormData({ ...formData, skills: e.target.value.split(',').map(s => s.trim()) })}
          placeholder="Comma separated skills"
          style={{ width: '100%', padding: '10px', marginBottom: '20px', borderRadius: '6px', border: '1px solid #ccc' }}
        />

        {/* Certifications */}
        <SectionEditor
          title="Certifications"
          items={formData.certifications}
          fields={['name','issuer','date']}
          onAdd={() => handleArrayAdd('certifications', { name:'', issuer:'', date:'' })}
          onRemove={(i) => handleArrayRemove('certifications', i)}
          onChange={(i, key, val) => handleArrayChange('certifications', i, key, val)}
        />

        {/* Projects */}
        <SectionEditor
          title="Projects"
          items={formData.projects}
          fields={['name','description','link']}
          extraArrayFields={{ technologies: [] }}
          onAdd={() => handleArrayAdd('projects', { name:'', description:'', technologies:[], link:'' })}
          onRemove={(i) => handleArrayRemove('projects', i)}
          onChange={(i, key, val) => handleArrayChange('projects', i, key, val)}
          textareaFields={['technologies']}
        />

        {/* ATS Score */}
        <h3>ATS Score</h3>
        <input
          type="number"
          value={formData.atsScore}
          onChange={(e) => setFormData({ ...formData, atsScore: e.target.value })}
          style={{ width: '100%', padding: '10px', marginBottom: '20px', borderRadius: '6px', border: '1px solid #ccc' }}
        />

        <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
          <button onClick={handleSave} style={{ flex: 1, padding: '12px', background: '#28a745', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Save Resume</button>
          <button onClick={onClose} style={{ flex: 1, padding: '12px', background: '#dc3545', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Close</button>
        </div>
      </div>

      {/* Right side - live preview */}
      <div style={{ flex: 1, overflowY: 'auto', maxHeight: '80vh', paddingLeft: '20px' }}>
        <h3 style={{ marginBottom: '10px', color: '#333' }}>Live Preview</h3>
        <ResumePreview resume={formData} />
      </div>
    </div>
  );
};

// Reusable Section Editor Component
const SectionEditor = ({ title, items, fields, textareaFields=[], extraArrayFields={}, onAdd, onRemove, onChange, labels={} }) => (
  <div style={{ marginBottom: '20px' }}>
    <h3>{title}</h3>
    {items.map((item, i) => (
      <div key={i} style={{ marginBottom: '10px', borderBottom: '1px dashed #ccc', paddingBottom: '10px' }}>
        {fields.map(key => (
          <React.Fragment key={key}>
            {textareaFields.includes(key) ? (
              <textarea
                value={Array.isArray(item[key]) ? item[key].join('\n') : item[key]}
                placeholder={labels[key] || key.charAt(0).toUpperCase() + key.slice(1)}
                onChange={(e) => onChange(i, key, e.target.value.split('\n'))}
                style={{ width: '100%', marginBottom: '5px', padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }}
              />
            ) : (
              <input
                value={item[key] || ''}
                placeholder={labels[key] || key.charAt(0).toUpperCase() + key.slice(1)}
                onChange={(e) => onChange(i, key, e.target.value)}
                style={{ width: '100%', marginBottom: '5px', padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }}
              />
            )}
          </React.Fragment>
        ))}
        <button onClick={() => onRemove(i)} style={{ padding: '6px 12px', background: '#dc3545', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Remove</button>
      </div>
    ))}
    <button onClick={onAdd} style={{ padding: '8px 16px', background: '#667eea', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>+ Add {title}</button>
  </div>
);

export default ResumeForm;
