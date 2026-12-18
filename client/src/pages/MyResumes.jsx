import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ResumePreview from "../components/ResumePreview";
import {
  deleteResume,
  downloadResumePdf,
  getAllResumes,
} from "../services/resumeService";

function MyResumes() {
  const [resumes, setResumes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [downloadingId, setDownloadingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [viewingResume, setViewingResume] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const fetchResumes = async () => {
      try {
        const data = await getAllResumes();
        if (isMounted) {
          setResumes(data.resumes || []);
        }
      } catch (error) {
        if (isMounted) {
          setErrorMessage(
            error.response?.data?.message || "Failed to load saved resumes."
          );
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchResumes();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleDelete = async (id, name) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${name || "this resume"}"?`
    );
    if (!confirmed) return;

    setDeletingId(id);
    setErrorMessage("");
    try {
      await deleteResume(id);
      setResumes((prev) => prev.filter((item) => item._id !== id));
      if (viewingResume?._id === id) {
        setViewingResume(null);
      }
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Failed to delete resume."
      );
    } finally {
      setDeletingId(null);
    }
  };

  const handleDownloadPdf = async (resume) => {
    setDownloadingId(resume._id);
    setErrorMessage("");
    try {
      await downloadResumePdf(
        resume._id,
        resume.template,
        resume.personalInfo?.name
      );
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Failed to generate PDF."
      );
    } finally {
      setDownloadingId(null);
    }
  };

  const formatDate = (dateValue) => {
    if (!dateValue) return "";
    return new Date(dateValue).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="my-resumes-page">
      <div className="container">
        <div className="page-top-bar">
          <div>
            <h1 className="page-title">My Resumes</h1>
            <p className="page-subtitle">
              Manage your saved resumes, preview them, make edits, or export as PDF.
            </p>
          </div>
          <Link to="/create" className="btn btn-primary">
            + Create New Resume
          </Link>
        </div>

        {errorMessage && <div className="alert alert-error">{errorMessage}</div>}

        {isLoading ? (
          <div className="card page-state-box">
            <p>Loading your saved resumes...</p>
          </div>
        ) : resumes.length === 0 ? (
          <div className="card empty-resumes-box">
            <h2>No resumes saved yet</h2>
            <p>Create your first intern resume and save it to MongoDB to access it here anytime.</p>
            <Link to="/create" className="btn btn-primary">
              Create Your First Resume
            </Link>
          </div>
        ) : (
          <div className="resumes-grid">
            {resumes.map((resume) => (
              <article key={resume._id} className="card resume-card">
                <div className="resume-card-top">
                  <span className={`template-pill pill-${resume.template || "modern"}`}>
                    {resume.template || "modern"}
                  </span>
                  <span className="resume-date">{formatDate(resume.createdAt)}</span>
                </div>

                <h2 className="resume-card-name">
                  {resume.personalInfo?.name || "Unnamed Candidate"}
                </h2>
                <p className="resume-card-title">{resume.professionalTitle}</p>
                <p className="resume-card-email">{resume.personalInfo?.email}</p>

                {resume.skills?.length > 0 && (
                  <div className="resume-card-skills">
                    {resume.skills.slice(0, 4).map((skill, idx) => (
                      <span key={idx} className="mini-skill-badge">
                        {skill}
                      </span>
                    ))}
                    {resume.skills.length > 4 && (
                      <span className="mini-skill-more">
                        +{resume.skills.length - 4} more
                      </span>
                    )}
                  </div>
                )}

                <div className="resume-card-actions">
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => setViewingResume(resume)}
                  >
                    View
                  </button>

                  <Link
                    to={`/edit/${resume._id}`}
                    className="btn btn-secondary btn-sm"
                  >
                    Edit
                  </Link>

                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => handleDownloadPdf(resume)}
                    disabled={downloadingId === resume._id}
                  >
                    {downloadingId === resume._id ? "Downloading..." : "Download PDF"}
                  </button>

                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={() =>
                      handleDelete(resume._id, resume.personalInfo?.name)
                    }
                    disabled={deletingId === resume._id}
                  >
                    {deletingId === resume._id ? "Deleting..." : "Delete"}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* View Resume Modal */}
      {viewingResume && (
        <div
          className="modal-backdrop"
          onClick={() => setViewingResume(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <h3>{viewingResume.personalInfo?.name}</h3>
                <p>{viewingResume.professionalTitle}</p>
              </div>
              <div className="modal-actions">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => handleDownloadPdf(viewingResume)}
                  disabled={downloadingId === viewingResume._id}
                >
                  {downloadingId === viewingResume._id
                    ? "Downloading..."
                    : "Download PDF"}
                </button>
                <Link
                  to={`/edit/${viewingResume._id}`}
                  className="btn btn-outline btn-sm"
                >
                  Edit
                </Link>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setViewingResume(null)}
                >
                  Close
                </button>
              </div>
            </div>

            <div className="modal-body">
              <ResumePreview resumeData={viewingResume} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MyResumes;
