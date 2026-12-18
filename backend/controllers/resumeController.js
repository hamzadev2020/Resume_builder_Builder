import mongoose from "mongoose";
import Resume from "../models/Resume.js";

const ALLOWED_TEMPLATES = ["modern", "minimal", "professional"];

// Validate required resume fields before saving or updating
const validateResumeData = (body) => {
  const errors = [];
  const personalInfo = body.personalInfo || {};

  if (!personalInfo.name || !personalInfo.name.trim()) {
    errors.push("Full name is required.");
  }

  if (!personalInfo.email || !personalInfo.email.trim()) {
    errors.push("Email address is required.");
  } else {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(personalInfo.email.trim())) {
      errors.push("Please provide a valid email address.");
    }
  }

  if (!body.professionalTitle || !body.professionalTitle.trim()) {
    errors.push("Professional title is required.");
  }

  if (body.template && !ALLOWED_TEMPLATES.includes(body.template)) {
    errors.push("Invalid template selected. Choose modern, minimal, or professional.");
  }

  return errors;
};

// Clean empty items from arrays so only meaningful entries are stored
const cleanResumePayload = (body) => {
  const personalInfo = body.personalInfo || {};

  const skills = Array.isArray(body.skills)
    ? body.skills.map((skill) => String(skill).trim()).filter(Boolean)
    : [];

  const education = Array.isArray(body.education)
    ? body.education.filter(
        (item) =>
          item &&
          (item.institution?.trim() ||
            item.degree?.trim() ||
            item.fieldOfStudy?.trim() ||
            item.startYear?.trim() ||
            item.endYear?.trim() ||
            item.grade?.trim())
      )
    : [];

  const experience = Array.isArray(body.experience)
    ? body.experience.filter(
        (item) =>
          item &&
          (item.company?.trim() ||
            item.role?.trim() ||
            item.duration?.trim() ||
            item.description?.trim())
      )
    : [];

  const projects = Array.isArray(body.projects)
    ? body.projects.filter(
        (item) =>
          item &&
          (item.name?.trim() ||
            item.techStack?.trim() ||
            item.link?.trim() ||
            item.description?.trim())
      )
    : [];

  return {
    personalInfo: {
      name: personalInfo.name?.trim() || "",
      email: personalInfo.email?.trim() || "",
      phone: personalInfo.phone?.trim() || "",
      address: personalInfo.address?.trim() || "",
    },
    professionalTitle: body.professionalTitle?.trim() || "",
    summary: body.summary?.trim() || "",
    skills,
    education,
    experience,
    projects,
    template: ALLOWED_TEMPLATES.includes(body.template) ? body.template : "modern",
  };
};

// POST /api/resumes - Create a new resume
export const createResume = async (req, res) => {
  try {
    const errors = validateResumeData(req.body);
    if (errors.length > 0) {
      return res.status(400).json({
        message: errors[0],
        errors,
      });
    }

    const cleanData = cleanResumePayload(req.body);
    const resume = await Resume.create(cleanData);

    return res.status(201).json({
      message: "Resume created successfully.",
      resume,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to create resume.",
      error: error.message,
    });
  }
};

// GET /api/resumes - Get all saved resumes (newest first)
export const getAllResumes = async (req, res) => {
  try {
    const resumes = await Resume.find().sort({ createdAt: -1 });
    return res.status(200).json({
      count: resumes.length,
      resumes,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch resumes.",
      error: error.message,
    });
  }
};

// GET /api/resumes/:id - Get a single resume by ID
export const getResumeById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid resume ID format." });
    }

    const resume = await Resume.findById(id);
    if (!resume) {
      return res.status(404).json({ message: "Resume not found." });
    }

    return res.status(200).json({ resume });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch resume.",
      error: error.message,
    });
  }
};

// PUT /api/resumes/:id - Update an existing resume
export const updateResume = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid resume ID format." });
    }

    const errors = validateResumeData(req.body);
    if (errors.length > 0) {
      return res.status(400).json({
        message: errors[0],
        errors,
      });
    }

    const cleanData = cleanResumePayload(req.body);
    const updatedResume = await Resume.findByIdAndUpdate(id, cleanData, {
      new: true,
      runValidators: true,
    });

    if (!updatedResume) {
      return res.status(404).json({ message: "Resume not found." });
    }

    return res.status(200).json({
      message: "Resume updated successfully.",
      resume: updatedResume,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to update resume.",
      error: error.message,
    });
  }
};

// DELETE /api/resumes/:id - Delete a resume
export const deleteResume = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid resume ID format." });
    }

    const deletedResume = await Resume.findByIdAndDelete(id);
    if (!deletedResume) {
      return res.status(404).json({ message: "Resume not found." });
    }

    return res.status(200).json({
      message: "Resume deleted successfully.",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to delete resume.",
      error: error.message,
    });
  }
};
