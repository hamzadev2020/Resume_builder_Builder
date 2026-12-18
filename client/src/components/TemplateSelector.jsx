const TEMPLATES = [
  {
    id: "modern",
    name: "Modern",
    description: "Blue header banner, bold headings, and pill skill badges.",
  },
  {
    id: "minimal",
    name: "Minimal",
    description: "Clean monochrome typography with crisp divider lines.",
  },
  {
    id: "professional",
    name: "Professional",
    description: "Classic executive layout with shaded section bars.",
  },
];

function TemplateSelector({ selectedTemplate, onSelectTemplate }) {
  return (
    <div className="card template-selector-card">
      <div className="section-header-row">
        <div>
          <h2 className="card-title">Choose Resume Template</h2>
          <p className="card-subtitle">
            Switch templates anytime &mdash; your preview and PDF match automatically.
          </p>
        </div>
      </div>

      <div className="template-grid">
        {TEMPLATES.map((template) => {
          const isSelected = selectedTemplate === template.id;
          return (
            <button
              key={template.id}
              type="button"
              onClick={() => onSelectTemplate(template.id)}
              className={`template-option ${isSelected ? "selected" : ""}`}
            >
              <div className={`template-thumb thumb-${template.id}`}>
                <div className="thumb-header"></div>
                <div className="thumb-line short"></div>
                <div className="thumb-line"></div>
                <div className="thumb-line"></div>
              </div>
              <div className="template-option-info">
                <span className="template-option-name">{template.name}</span>
                <span className="template-option-desc">{template.description}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default TemplateSelector;
