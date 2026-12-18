import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ResumeForm from "../components/ResumeForm";
import ResumePreview from "../components/ResumePreview";
import TemplateSelector from "../components/TemplateSelector";
import {
  createEmptyResume,
  downloadResumePdf,
  getResumeById,
  updateResume,
} from "../services/resumeService";

function EditResume() {
  const { id } = useParams();
  const [resumeData, setResumeData] = useState(() => createEmptyResume("modern"));
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    const fetchResume = async () => {
      setIsLoading(true);
      setErrorMessage("");

      try {
        const data = await getResumeById(id);
        const fetched = data.resume;

        setResumeData({
          personalInfo: {
            name: fetched.personalInfo?.name || "",
            email: fetched.personalInfo?.email || "",
            phone: fetched.personalInfo?.phone || "",
            address: fetched.personalInfo?.address || "",
          },
          professionalTitle: fetched.professionalTitle || "",
          summary: fetched.summary || "",
          skills: Array.isArray(fetched.skills) ? fetched.skills : [],
          education: Array.isArray(fetched.education) ? fetched.education : [],
          experience: Array.isArray(fetched.experience) ? fetched.experience : [],
          projects: Array.isArray(fetched.projects) ? fetched.projects : [],
          template: fetched.template || "modern",
        });
      } catch (error) {
        setErrorMessage(
          error.response?.data?.message || "Could not load resume for editing."
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchResume();
  }, [id]);

  const handleSelectTemplate = (template) => {
    setResumeData((prev) => ({ ...prev, template }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");
    setIsSubmitting(true);

    try {
      await updateResume(id, resumeData);
      setSuccessMessage("Resume updated successfully!");
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Failed to update resume."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveAndDownload = async () => {
    setErrorMessage("");
    setSuccessMessage("");
    setIsDownloading(true);

    try {
      await updateResume(id, resumeData);
      await downloadResumePdf(
        id,
        resumeData.template,
        resumeData.personalInfo.name
      );
      setSuccessMessage("Changes saved and PDF downloaded successfully!");
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Failed to save or download PDF."
      );
    } finally {
      setIsDownloading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="container page-state-box">
        <p>Loading resume...</p>
      </div>
    );
  }

  return (
    <div className="builder-page">
      <div className="container">
        <div className="page-top-bar">
          <div>
            <h1 className="page-title">Edit Resume</h1>
            <p className="page-subtitle">
              Update your resume details or switch templates and download the latest PDF.
            </p>
          </div>
          <div className="page-top-actions">
            <Link to="/resumes" className="btn btn-outline">
              &larr; Back to My Resumes
            </Link>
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
              submitLabel="Update Resume"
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

export default EditResume;
