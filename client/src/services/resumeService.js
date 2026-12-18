import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/resumes";

export const createEmptyResume = (template = "modern") => ({
  personalInfo: {
    name: "",
    email: "",
    phone: "",
    address: "",
  },
  professionalTitle: "",
  summary: "",
  skills: [],
  education: [
    {
      institution: "",
      degree: "",
      fieldOfStudy: "",
      startYear: "",
      endYear: "",
      grade: "",
    },
  ],
  experience: [],
  projects: [],
  template,
});

export const SAMPLE_INTERN_RESUME = {
  personalInfo: {
    name: "Hamza Tariq",
    email: "hamza.tariq@example.com",
    phone: "+92 300 1234567",
    address: "Lahore, Pakistan",
  },
  professionalTitle: "Full Stack MERN Intern",
  summary:
    "Motivated Computer Science undergraduate with hands-on experience building full-stack web applications using React, Node.js, Express, and MongoDB. Eager to contribute clean code and learn production engineering practices.",
  skills: [
    "JavaScript (ES6+)",
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "REST APIs",
    "Git & GitHub",
    "HTML5 & CSS3",
  ],
  education: [
    {
      institution: "University of the Punjab (PUCIT)",
      degree: "BS",
      fieldOfStudy: "Computer Science",
      startYear: "2022",
      endYear: "2026",
      grade: "3.72 / 4.0 CGPA",
    },
  ],
  experience: [
    {
      company: "CodeCraft Labs",
      role: "Frontend Web Intern",
      duration: "Jun 2025 - Aug 2025",
      description:
        "Built reusable React UI components, integrated Axios REST endpoints, and improved mobile responsiveness across student portal pages.",
    },
  ],
  projects: [
    {
      name: "Intern Resume Builder",
      techStack: "React, Node.js, Express, MongoDB, PDFKit",
      link: "https://github.com/example/intern-resume-builder",
      description:
        "Developed a MERN resume builder with live preview, 3 customizable templates, and server-side PDF generation.",
    },
  ],
  template: "modern",
};

export const createResume = async (resumeData) => {
  const response = await axios.post(API_BASE_URL, resumeData);
  return response.data;
};

export const getAllResumes = async () => {
  const response = await axios.get(API_BASE_URL);
  return response.data;
};

export const getResumeById = async (id) => {
  const response = await axios.get(`${API_BASE_URL}/${id}`);
  return response.data;
};

export const updateResume = async (id, resumeData) => {
  const response = await axios.put(`${API_BASE_URL}/${id}`, resumeData);
  return response.data;
};

export const deleteResume = async (id) => {
  const response = await axios.delete(`${API_BASE_URL}/${id}`);
  return response.data;
};

export const downloadResumePdf = async (id, template, personName = "Resume") => {
  const response = await axios.post(
    `${API_BASE_URL}/${id}/pdf`,
    { template },
    { responseType: "blob" }
  );

  const pdfBlob = new Blob([response.data], { type: "application/pdf" });
  const blobUrl = window.URL.createObjectURL(pdfBlob);

  const safeName = personName
    .trim()
    .replace(/[^a-zA-Z0-9_-]+/g, "_")
    .replace(/^_+|_+$/g, "");

  const link = document.createElement("a");
  link.href = blobUrl;
  link.download = `${safeName || "Resume"}_Resume.pdf`;
  document.body.appendChild(link);
  link.click();
  link.remove();

  window.URL.revokeObjectURL(blobUrl);
};
