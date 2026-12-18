import { useState } from "react";

const EMPTY_EDUCATION = {
  institution: "",
  degree: "",
  fieldOfStudy: "",
  startYear: "",
  endYear: "",
  grade: "",
};

const EMPTY_EXPERIENCE = {
  company: "",
  role: "",
  duration: "",
  description: "",
};

const EMPTY_PROJECT = {
  name: "",
  techStack: "",
  link: "",
  description: "",
};

function ResumeForm({
  resumeData,
  onChange,
  onSubmit,
  submitLabel = "Save Resume",
  isSubmitting = false,
  onSaveAndDownload,
  isDownloading = false,
}) {
  const [skillInput, setSkillInput] = useState("");

  const handlePersonalChange = (field, value) => {
    onChange({
      ...resumeData,
      personalInfo: {
        ...resumeData.personalInfo,
        [field]: value,
      },
    });
  };

  const handleFieldChange = (field, value) => {
    onChange({
      ...resumeData,
      [field]: value,
    });
  };

  const handleAddSkill = () => {
    const trimmed = skillInput.trim();
    if (!trimmed) return;

    const newSkills = trimmed
      .split(",")
      .map((s) => s.trim())
      .filter((s) => s && !resumeData.skills.includes(s));

    if (newSkills.length > 0) {
      onChange({
        ...resumeData,
        skills: [...resumeData.skills, ...newSkills],
      });
    }
    setSkillInput("");
  };

  const handleSkillKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddSkill();
    }
  };

  const handleRemoveSkill = (indexToRemove) => {
    onChange({
      ...resumeData,
      skills: resumeData.skills.filter((_, index) => index !== indexToRemove),
    });
  };

  const handleArrayItemChange = (section, index, field, value) => {
    const updatedList = resumeData[section].map((item, i) =>
      i === index ? { ...item, [field]: value } : item
    );
    onChange({
      ...resumeData,
      [section]: updatedList,
    });
  };

  const handleAddArrayItem = (section, emptyTemplate) => {
    onChange({
      ...resumeData,
      [section]: [...resumeData[section], { ...emptyTemplate }],
    });
  };

  const handleRemoveArrayItem = (section, indexToRemove) => {
    onChange({
      ...resumeData,
      [section]: resumeData[section].filter((_, index) => index !== indexToRemove),
    });
  };

  return (
    <form onSubmit={onSubmit} className="resume-form">
      {/* 1. Personal Information */}
      <section className="card form-section">
        <h2 className="section-title">1. Personal Information</h2>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="full-name">Full Name *</label>
            <input
              id="full-name"
              type="text"
              placeholder="e.g. Hamza Tariq"
              value={resumeData.personalInfo.name}
              onChange={(e) => handlePersonalChange("name", e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="professional-title">Professional Title *</label>
            <input
              id="professional-title"
              type="text"
              placeholder="e.g. Full Stack MERN Intern"
              value={resumeData.professionalTitle}
              onChange={(e) => handleFieldChange("professionalTitle", e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address *</label>
            <input
              id="email"
              type="email"
              placeholder="e.g. hamza@example.com"
              value={resumeData.personalInfo.email}
              onChange={(e) => handlePersonalChange("email", e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input
              id="phone"
              type="text"
              placeholder="e.g. +92 300 1234567"
              value={resumeData.personalInfo.phone}
              onChange={(e) => handlePersonalChange("phone", e.target.value)}
            />
          </div>

          <div className="form-group form-group-full">
            <label htmlFor="address">Location / Address</label>
            <input
              id="address"
              type="text"
              placeholder="e.g. Lahore, Pakistan"
              value={resumeData.personalInfo.address}
              onChange={(e) => handlePersonalChange("address", e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* 2. Professional Summary */}
      <section className="card form-section">
        <h2 className="section-title">2. Professional Summary</h2>
        <div className="form-group">
          <label htmlFor="summary">About Yourself</label>
          <textarea
            id="summary"
            rows="4"
            placeholder="Write 2-4 sentences about your degree, key technical skills, and internship goals..."
            value={resumeData.summary}
            onChange={(e) => handleFieldChange("summary", e.target.value)}
          />
        </div>
      </section>

      {/* 3. Skills */}
      <section className="card form-section">
        <h2 className="section-title">3. Skills</h2>
        <div className="skill-input-row">
          <input
            type="text"
            placeholder="Type a skill (or comma-separated list) and press Add..."
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            onKeyDown={handleSkillKeyDown}
          />
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleAddSkill}
          >
            Add Skill
          </button>
        </div>

        {resumeData.skills.length > 0 ? (
          <div className="skills-chip-list">
            {resumeData.skills.map((skill, index) => (
              <span key={`${skill}-${index}`} className="skill-chip">
                {skill}
                <button
                  type="button"
                  className="skill-chip-remove"
                  onClick={() => handleRemoveSkill(index)}
                  aria-label={`Remove ${skill}`}
                >
                  &times;
                </button>
              </span>
            ))}
          </div>
        ) : (
          <p className="empty-hint">No skills added yet. Add skills like React, Node.js, MongoDB.</p>
        )}
      </section>

      {/* 4. Education */}
      <section className="card form-section">
        <div className="section-header-row">
          <h2 className="section-title">4. Education</h2>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => handleAddArrayItem("education", EMPTY_EDUCATION)}
          >
            + Add Education
          </button>
        </div>

        {resumeData.education.length === 0 ? (
          <p className="empty-hint">No education entries added. Click "+ Add Education" to add one.</p>
        ) : (
          <div className="repeatable-list">
            {resumeData.education.map((edu, index) => (
              <div key={index} className="repeatable-card">
                <div className="repeatable-card-header">
                  <span>Education #{index + 1}</span>
                  <button
                    type="button"
                    className="btn-text-danger"
                    onClick={() => handleRemoveArrayItem("education", index)}
                  >
                    Remove
                  </button>
                </div>

                <div className="form-grid">
                  <div className="form-group form-group-full">
                    <label>Institution / University</label>
                    <input
                      type="text"
                      placeholder="e.g. University of the Punjab"
                      value={edu.institution}
                      onChange={(e) =>
                        handleArrayItemChange("education", index, "institution", e.target.value)
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label>Degree</label>
                    <input
                      type="text"
                      placeholder="e.g. BS / BSc"
                      value={edu.degree}
                      onChange={(e) =>
                        handleArrayItemChange("education", index, "degree", e.target.value)
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label>Field of Study</label>
                    <input
                      type="text"
                      placeholder="e.g. Computer Science"
                      value={edu.fieldOfStudy}
                      onChange={(e) =>
                        handleArrayItemChange("education", index, "fieldOfStudy", e.target.value)
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label>Start Year</label>
                    <input
                      type="text"
                      placeholder="e.g. 2022"
                      value={edu.startYear}
                      onChange={(e) =>
                        handleArrayItemChange("education", index, "startYear", e.target.value)
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label>End Year</label>
                    <input
                      type="text"
                      placeholder="e.g. 2026"
                      value={edu.endYear}
                      onChange={(e) =>
                        handleArrayItemChange("education", index, "endYear", e.target.value)
                      }
                    />
                  </div>

                  <div className="form-group form-group-full">
                    <label>Grade / CGPA</label>
                    <input
                      type="text"
                      placeholder="e.g. 3.7 / 4.0 CGPA"
                      value={edu.grade}
                      onChange={(e) =>
                        handleArrayItemChange("education", index, "grade", e.target.value)
                      }
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 5. Work Experience */}
      <section className="card form-section">
        <div className="section-header-row">
          <h2 className="section-title">5. Work Experience</h2>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => handleAddArrayItem("experience", EMPTY_EXPERIENCE)}
          >
            + Add Experience
          </button>
        </div>

        {resumeData.experience.length === 0 ? (
          <p className="empty-hint">
            No work or internship experience added yet. Click "+ Add Experience" if applicable.
          </p>
        ) : (
          <div className="repeatable-list">
            {resumeData.experience.map((exp, index) => (
              <div key={index} className="repeatable-card">
                <div className="repeatable-card-header">
                  <span>Experience #{index + 1}</span>
                  <button
                    type="button"
                    className="btn-text-danger"
                    onClick={() => handleRemoveArrayItem("experience", index)}
                  >
                    Remove
                  </button>
                </div>

                <div className="form-grid">
                  <div className="form-group">
                    <label>Role / Position</label>
                    <input
                      type="text"
                      placeholder="e.g. Frontend Web Intern"
                      value={exp.role}
                      onChange={(e) =>
                        handleArrayItemChange("experience", index, "role", e.target.value)
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label>Company / Organization</label>
                    <input
                      type="text"
                      placeholder="e.g. TechSoft Solutions"
                      value={exp.company}
                      onChange={(e) =>
                        handleArrayItemChange("experience", index, "company", e.target.value)
                      }
                    />
                  </div>

                  <div className="form-group form-group-full">
                    <label>Duration</label>
                    <input
                      type="text"
                      placeholder="e.g. Jun 2025 - Aug 2025"
                      value={exp.duration}
                      onChange={(e) =>
                        handleArrayItemChange("experience", index, "duration", e.target.value)
                      }
                    />
                  </div>

                  <div className="form-group form-group-full">
                    <label>Key Responsibilities &amp; Achievements</label>
                    <textarea
                      rows="3"
                      placeholder="Describe what you built, improved, or learned..."
                      value={exp.description}
                      onChange={(e) =>
                        handleArrayItemChange("experience", index, "description", e.target.value)
                      }
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 6. Projects */}
      <section className="card form-section">
        <div className="section-header-row">
          <h2 className="section-title">6. Projects</h2>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => handleAddArrayItem("projects", EMPTY_PROJECT)}
          >
            + Add Project
          </button>
        </div>

        {resumeData.projects.length === 0 ? (
          <p className="empty-hint">No projects added yet. Click "+ Add Project" to showcase your work.</p>
        ) : (
          <div className="repeatable-list">
            {resumeData.projects.map((proj, index) => (
              <div key={index} className="repeatable-card">
                <div className="repeatable-card-header">
                  <span>Project #{index + 1}</span>
                  <button
                    type="button"
                    className="btn-text-danger"
                    onClick={() => handleRemoveArrayItem("projects", index)}
                  >
                    Remove
                  </button>
                </div>

                <div className="form-grid">
                  <div className="form-group">
                    <label>Project Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Intern Resume Builder"
                      value={proj.name}
                      onChange={(e) =>
                        handleArrayItemChange("projects", index, "name", e.target.value)
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label>Tech Stack</label>
                    <input
                      type="text"
                      placeholder="e.g. React, Node.js, MongoDB"
                      value={proj.techStack}
                      onChange={(e) =>
                        handleArrayItemChange("projects", index, "techStack", e.target.value)
                      }
                    />
                  </div>

                  <div className="form-group form-group-full">
                    <label>Project Link (GitHub / Live Demo)</label>
                    <input
                      type="text"
                      placeholder="e.g. https://github.com/username/project"
                      value={proj.link}
                      onChange={(e) =>
                        handleArrayItemChange("projects", index, "link", e.target.value)
                      }
                    />
                  </div>

                  <div className="form-group form-group-full">
                    <label>Description</label>
                    <textarea
                      rows="3"
                      placeholder="Summarize what the project does and your contribution..."
                      value={proj.description}
                      onChange={(e) =>
                        handleArrayItemChange("projects", index, "description", e.target.value)
                      }
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Form Submit Actions */}
      <div className="form-actions">
        <button
          type="submit"
          className="btn btn-primary"
          disabled={isSubmitting || isDownloading}
        >
          {isSubmitting ? "Saving..." : submitLabel}
        </button>

        {onSaveAndDownload && (
          <button
            type="button"
            className="btn btn-dark"
            onClick={onSaveAndDownload}
            disabled={isSubmitting || isDownloading}
          >
            {isDownloading ? "Generating PDF..." : "Save & Download PDF"}
          </button>
        )}
      </div>
    </form>
  );
}

export default ResumeForm;
