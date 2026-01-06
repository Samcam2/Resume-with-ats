const calculateATSScore = (resume) => {
  let score = 0;
  const maxScore = 100;

  // Required fields (30 points)
  if (resume.fullName && resume.fullName.length > 2) score += 5;
  if (resume.email && resume.email.includes('@')) score += 5;
  if (resume.phone) score += 5;
  if (resume.summary && resume.summary.length > 50) score += 10;
  if (resume.location) score += 5;

  // Work Experience (25 points)
  if (resume.experience && resume.experience.length > 0) {
    score += 10;
    resume.experience.forEach(exp => {
      if (exp.responsibilities && exp.responsibilities.length >= 3) {
        score += Math.min(5, exp.responsibilities.length);
      }
    });
  }

  // Education (15 points)
  if (resume.education && resume.education.length > 0) {
    score += 10;
    if (resume.education[0].gpa) score += 5;
  }

  // Skills (15 points)
  if (resume.skills && resume.skills.length > 0) {
    score += Math.min(15, resume.skills.length * 2);
  }

  // Additional sections (15 points)
  if (resume.certifications && resume.certifications.length > 0) score += 5;
  if (resume.projects && resume.projects.length > 0) score += 5;
  if (resume.linkedin) score += 5;

  return Math.min(score, maxScore);
};

module.exports = calculateATSScore;
