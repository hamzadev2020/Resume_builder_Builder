import { Link, useNavigate } from "react-router-dom";

const TEMPLATE_CARDS = [
  {
    id: "modern",
    name: "Modern Template",
    badge: "Popular for Tech Interns",
    description:
      "Features a bold navy header banner, blue section dividers, and clean skill pills that make technical skills stand out.",
  },
  {
    id: "minimal",
    name: "Minimal Template",
    badge: "Clean & Focused",
    description:
      "A crisp monochrome layout with plenty of whitespace and subtle horizontal rules for effortless readability.",
  },
  {
    id: "professional",
    name: "Professional Template",
    badge: "Executive Classic",
    description:
      "Traditional serif headings paired with structured gray section bars, ideal for corporate and engineering internships.",
  },
];

function Home() {
  const navigate = useNavigate();

  const handleUseTemplate = (templateId) => {
    navigate(`/create?template=${templateId}`);
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-content">
          <span className="hero-pill">Built for Students &amp; Interns</span>
          <h1 className="hero-title">
            Build a Clean, Job-Ready Intern Resume in Minutes
          </h1>
          <p className="hero-subtitle">
            Enter your academic background, projects, and skills once. Preview your resume live
            across three recruiter-friendly templates and export a polished PDF with one click.
          </p>
          <div className="hero-actions">
            <Link to="/create" className="btn btn-primary btn-lg">
              Create Resume
            </Link>
            <Link to="/resumes" className="btn btn-outline btn-lg">
              My Saved Resumes
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="steps-section">
        <div className="container">
          <div className="steps-grid">
            <div className="step-card">
              <span className="step-number">01</span>
              <h3>Fill Your Details</h3>
              <p>
                Add personal info, summary, skills, education, internships, and academic projects.
              </p>
            </div>
            <div className="step-card">
              <span className="step-number">02</span>
              <h3>Preview Live &amp; Style</h3>
              <p>
                Watch your resume update in real time and switch between Modern, Minimal, and
                Professional layouts.
              </p>
            </div>
            <div className="step-card">
              <span className="step-number">03</span>
              <h3>Save &amp; Export PDF</h3>
              <p>
                Store your resume securely in MongoDB, edit anytime, and download a matching PDF
                in one click.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Templates Showcase */}
      <section className="templates-section">
        <div className="container">
          <div className="section-heading-center">
            <h2>Available Resume Templates</h2>
            <p>Pick any template below to start creating your resume right away.</p>
          </div>

          <div className="home-templates-grid">
            {TEMPLATE_CARDS.map((template) => (
              <div key={template.id} className="home-template-card">
                <div className={`home-template-mockup mockup-${template.id}`}>
                  <div className="mockup-top">
                    <div className="mockup-name"></div>
                    <div className="mockup-role"></div>
                  </div>
                  <div className="mockup-body">
                    <div className="mockup-heading"></div>
                    <div className="mockup-bar"></div>
                    <div className="mockup-bar short"></div>
                    <div className="mockup-heading"></div>
                    <div className="mockup-bar"></div>
                    <div className="mockup-bar medium"></div>
                  </div>
                </div>

                <div className="home-template-details">
                  <span className="template-badge">{template.badge}</span>
                  <h3>{template.name}</h3>
                  <p>{template.description}</p>
                  <button
                    type="button"
                    className="btn btn-primary btn-full"
                    onClick={() => handleUseTemplate(template.id)}
                  >
                    Use {template.name}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
