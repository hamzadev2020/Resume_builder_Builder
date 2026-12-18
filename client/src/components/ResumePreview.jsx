function ResumePreview({ resumeData }) {
  const {
    personalInfo = {},
    professionalTitle = "",
    summary = "",
    skills = [],
    education = [],
    experience = [],
    projects = [],
    template = "modern",
  } = resumeData || {};

  const activeTemplate = ["modern", "minimal", "professional"].includes(template)
    ? template
    : "modern";

  const contactItems = [
    personalInfo.email?.trim(),
    personalInfo.phone?.trim(),
    personalInfo.address?.trim(),
  ].filter(Boolean);

  const visibleEducation = education.filter(
    (item) =>
      item.institution?.trim() ||
      item.degree?.trim() ||
      item.fieldOfStudy?.trim() ||
      item.startYear?.trim() ||
      item.endYear?.trim() ||
      item.grade?.trim()
  );

  const visibleExperience = experience.filter(
    (item) =>
      item.company?.trim() ||
      item.role?.trim() ||
      item.duration?.trim() ||
      item.description?.trim()
  );

  const visibleProjects = projects.filter(
    (item) =>
      item.name?.trim() ||
      item.techStack?.trim() ||
      item.link?.trim() ||
      item.description?.trim()
  );

  return (
    <div className={`resume-paper template-${activeTemplate}`}>
      {/* Header */}
      <div className="resume-header">
        <h1 className="resume-name">
          {personalInfo.name?.trim() || "Your Full Name"}
        </h1>
        <p className="resume-title">
          {professionalTitle?.trim() || "Your Professional Title"}
        </p>
        <p className="resume-contact">
          {contactItems.length > 0
            ? contactItems.join("   |   ")
            : "email@example.com   |   +92 300 0000000   |   City, Country"}
        </p>
      </div>

      {/* Body */}
      <div className="resume-body">
        {/* Professional Summary */}
        {summary?.trim() && (
          <div className="resume-section">
            <h2 className="resume-section-heading">Professional Summary</h2>
            <p className="resume-paragraph">{summary}</p>
          </div>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <div className="resume-section">
            <h2 className="resume-section-heading">Skills</h2>
            {activeTemplate === "modern" ? (
              <div className="resume-skills-pills">
                {skills.map((skill, index) => (
                  <span key={`${skill}-${index}`} className="resume-skill-pill">
                    {skill}
                  </span>
                ))}
              </div>
            ) : (
              <p className="resume-skills-inline">{skills.join("   •   ")}</p>
            )}
          </div>
        )}

        {/* Education */}
        {visibleEducation.length > 0 && (
          <div className="resume-section">
            <h2 className="resume-section-heading">Education</h2>
            {visibleEducation.map((edu, index) => {
              const degreeLine = [edu.degree, edu.fieldOfStudy]
                .filter((val) => val && val.trim())
                .join(" in ");
              const dateRange = [edu.startYear, edu.endYear]
                .filter((val) => val && val.trim())
                .join(" - ");
              const subDetails = [
                edu.institution?.trim(),
                edu.grade?.trim() ? `Grade: ${edu.grade.trim()}` : "",
              ]
                .filter(Boolean)
                .join("  •  ");

              return (
                <div key={index} className="resume-item">
                  <div className="resume-item-row">
                    <strong className="resume-item-title">
                      {degreeLine || edu.institution || "Degree"}
                    </strong>
                    {dateRange && <span className="resume-item-right">{dateRange}</span>}
                  </div>
                  {subDetails && <p className="resume-item-sub">{subDetails}</p>}
                </div>
              );
            })}
          </div>
        )}

        {/* Work Experience */}
        {visibleExperience.length > 0 && (
          <div className="resume-section">
            <h2 className="resume-section-heading">Work Experience</h2>
            {visibleExperience.map((exp, index) => (
              <div key={index} className="resume-item">
                <div className="resume-item-row">
                  <strong className="resume-item-title">
                    {exp.role?.trim() || exp.company?.trim() || "Role"}
                  </strong>
                  {exp.duration?.trim() && (
                    <span className="resume-item-right">{exp.duration}</span>
                  )}
                </div>
                {exp.company?.trim() && (
                  <p className="resume-item-sub">{exp.company}</p>
                )}
                {exp.description?.trim() && (
                  <p className="resume-paragraph">{exp.description}</p>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Projects */}
        {visibleProjects.length > 0 && (
          <div className="resume-section">
            <h2 className="resume-section-heading">Projects</h2>
            {visibleProjects.map((proj, index) => (
              <div key={index} className="resume-item">
                <div className="resume-item-row">
                  <strong className="resume-item-title">
                    {proj.name?.trim() || "Project Title"}
                  </strong>
                  {proj.techStack?.trim() && (
                    <span className="resume-item-right">{proj.techStack}</span>
                  )}
                </div>
                {proj.link?.trim() && <p className="resume-link">{proj.link}</p>}
                {proj.description?.trim() && (
                  <p className="resume-paragraph">{proj.description}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ResumePreview;
