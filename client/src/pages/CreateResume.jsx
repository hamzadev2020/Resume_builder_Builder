import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import ResumeForm from "../components/ResumeForm";
import ResumePreview from "../components/ResumePreview";
import TemplateSelector from "../components/TemplateSelector";
import {
  createEmptyResume,
  createResume,
  downloadResumePdf,
  SAMPLE_INTERN_RESUME,
  updateResume,
} from "../services/resumeService";

const VALID_TEMPLATES = ["modern", "minimal", "professional"];

function CreateResume() {
  const [searchParams] = useSearchParams();
  const queryTemplate = searchParams.get("template");
  const initialTemplate = VALID_TEMPLATES.includes(queryTemplate)
    ? queryTemplate
    : "modern";

  const [resumeData, setResumeData] = useState(() =>
    createEmptyResume(initialTemplate)
  );
  const [savedResumeId, setSavedResumeId] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSelectTemplate = (template) => {
    setResumeData((prev) => ({ ...prev, template }));
  };

  const handleFillSample = () => {
    setResumeData({
      ...SAMPLE_INTERN_RESUME,
      template: resumeData.template,
    });
    setErrorMessage("");
    setSuccessMessage("Sample intern details loaded. You can edit or save now.");
  };

  const persistResume = async () => {
    if (savedResumeId) {
      const response = await updateResume(savedResumeId, resumeData);
      return response.resume;
    }
    const response = await createResume(resumeData);
    setSavedResumeId(response.resume._id);
    return response.resume;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");
    setIsSubmitting(true);

    try {
      await persistResume();
      setSuccessMessage("Resume saved successfully! You can view it in My Resumes or download PDF.");
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Failed to save resume. Please check required fields."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveAndDownload = async () => {
    setErrorMessage("");
    setSuccessMessage("");

    if (
      !resumeData.personalInfo.name.trim() ||
      !resumeData.personalInfo.email.trim() ||
      !resumeData.professionalTitle.trim()
    ) {
      setErrorMessage("Please fill in Full Name, Professional Title, and Email before downloading.");
      return;
    }

    setIsDownloading(true);
    try {
      const saved = await persistResume();
      await downloadResumePdf(
        saved._id,
        resumeData.template,
        resumeData.personalInfo.name
      );
      setSuccessMessage("Resume saved and PDF downloaded successfully!");
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Failed to generate PDF. Please try again."
      );
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="builder-page">
      <div className="container">
        <div className="page-top-bar">
          <div>
            <h1 className="page-title">Create Your Resume</h1>
            <p className="page-subtitle">
              Fill in your details on the left and watch your live resume update on the right.
            </p>
          </div>
          <div className="page-top-actions">
            <button
              type="button"
              className="btn btn-outline"
              onClick={handleFillSample}
            >
              Fill Sample Data
            </button>
            {savedResumeId && (
              <Link to="/resumes" className="btn btn-secondary">
                Go to My Resumes
              </Link>
            )}
          </div>
        </div>

        {errorMessage && <div className="alert alert-error">{errorMessage}</div>}
        {successMessage && <div className="alert alert-success">{successMessage}</div>}

        <div className="builder-layout">
          <div className="builder-left">
            <TemplateSelector
              selectedTemplate={resumeData.template}
              onSelectTemplate={handleSelectTemplate}
            />
            <ResumeForm
              resumeData={resumeData}
              onChange={setResumeData}
              onSubmit={handleSubmit}
              submitLabel={savedResumeId ? "Update Saved Resume" : "Save Resume"}
              isSubmitting={isSubmitting}
              onSaveAndDownload={handleSaveAndDownload}
              isDownloading={isDownloading}
            />
          </div>

          <aside className="builder-right">
            <div className="preview-sticky">
              <div className="preview-bar">
                <span>Live Preview</span>
                <span className="preview-template-tag">{resumeData.template}</span>
              </div>
              <ResumePreview resumeData={resumeData} />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default CreateResume;
