import mongoose from "mongoose";
import PDFDocument from "pdfkit";
import Resume from "../models/Resume.js";

const TEMPLATE_THEMES = {
  modern: {
    fontRegular: "Helvetica",
    fontBold: "Helvetica-Bold",
    fontItalic: "Helvetica-Oblique",
    primary: "#1e3a8a",
    accent: "#1d4ed8",
    text: "#1f2937",
    muted: "#4b5563",
    border: "#cbd5e1",
    pillBg: "#eff6ff",
    pillBorder: "#bfdbfe",
  },
  minimal: {
    fontRegular: "Helvetica",
    fontBold: "Helvetica-Bold",
    fontItalic: "Helvetica-Oblique",
    primary: "#111827",
    accent: "#374151",
    text: "#111827",
    muted: "#6b7280",
    border: "#e5e7eb",
    pillBg: "#f9fafb",
    pillBorder: "#d1d5db",
  },
  professional: {
    fontRegular: "Times-Roman",
    fontBold: "Times-Bold",
    fontItalic: "Times-Italic",
    primary: "#111827",
    accent: "#1f2937",
    text: "#111827",
    muted: "#4b5563",
    border: "#9ca3af",
    sectionBg: "#f3f4f6",
  },
};

// Move to a new page if remaining vertical space is smaller than neededHeight
const ensureSpace = (doc, neededHeight = 60) => {
  const bottomLimit = doc.page.height - doc.page.margins.bottom;
  if (doc.y + neededHeight > bottomLimit) {
    doc.addPage();
  }
};

// Build clean contact string from available personal info fields
const formatContactLine = (personalInfo = {}) => {
  return [personalInfo.email, personalInfo.phone, personalInfo.address]
    .map((value) => (value ? value.trim() : ""))
    .filter(Boolean)
    .join("   |   ");
};

// Draw the header block based on the chosen template
const renderHeader = (doc, resume, template, theme) => {
  const pageWidth = doc.page.width;
  const left = doc.page.margins.left;
  const contentWidth = pageWidth - doc.page.margins.left - doc.page.margins.right;
  const name = resume.personalInfo?.name || "Unnamed Candidate";
  const title = resume.professionalTitle || "";
  const contactLine = formatContactLine(resume.personalInfo);

  if (template === "modern") {
    const bannerHeight = contactLine ? 98 : 78;
    doc.rect(0, 0, pageWidth, bannerHeight).fill(theme.primary);

    doc
      .font(theme.fontBold)
      .fontSize(22)
      .fillColor("#ffffff")
      .text(name, left, 24, { width: contentWidth });

    if (title) {
      doc
        .font(theme.fontRegular)
        .fontSize(12)
        .fillColor("#bfdbfe")
        .text(title, left, doc.y + 2, { width: contentWidth });
    }

    if (contactLine) {
      doc
        .font(theme.fontRegular)
        .fontSize(9.5)
        .fillColor("#e2e8f0")
        .text(contactLine, left, doc.y + 6, { width: contentWidth });
    }

    doc.y = bannerHeight + 18;
    return;
  }

  if (template === "minimal") {
    doc
      .font(theme.fontBold)
      .fontSize(22)
      .fillColor(theme.primary)
      .text(name, left, 38, { width: contentWidth });

    if (title) {
      doc
        .font(theme.fontRegular)
        .fontSize(11.5)
        .fillColor(theme.muted)
        .text(title, left, doc.y + 3, { width: contentWidth });
    }

    if (contactLine) {
      doc
        .font(theme.fontRegular)
        .fontSize(9.5)
        .fillColor(theme.muted)
        .text(contactLine, left, doc.y + 6, { width: contentWidth });
    }

    doc.y += 10;
    doc
      .moveTo(left, doc.y)
      .lineTo(left + contentWidth, doc.y)
      .strokeColor(theme.border)
      .lineWidth(1)
      .stroke();

    doc.y += 14;
    return;
  }

  // Professional template header
  doc.rect(left, 34, contentWidth, 4).fill(theme.primary);

  doc
    .font(theme.fontBold)
    .fontSize(22)
    .fillColor(theme.primary)
    .text(name, left, 46, { width: contentWidth, align: "center" });

  if (title) {
    doc
      .font(theme.fontItalic)
      .fontSize(12)
      .fillColor(theme.muted)
      .text(title, left, doc.y + 2, { width: contentWidth, align: "center" });
  }

  if (contactLine) {
    doc
      .font(theme.fontRegular)
      .fontSize(9.5)
      .fillColor(theme.text)
      .text(contactLine, left, doc.y + 5, { width: contentWidth, align: "center" });
  }

  doc.y += 10;
  doc
    .moveTo(left, doc.y)
    .lineTo(left + contentWidth, doc.y)
    .strokeColor(theme.primary)
    .lineWidth(1)
    .stroke();

  doc.y += 14;
};

// Draw a section heading styled per template
const renderSectionHeading = (doc, label, template, theme) => {
  ensureSpace(doc, 52);

  const left = doc.page.margins.left;
  const contentWidth = doc.page.width - doc.page.margins.left - doc.page.margins.right;

  if (template === "modern") {
    doc
      .font(theme.fontBold)
      .fontSize(11.5)
      .fillColor(theme.accent)
      .text(label.toUpperCase(), left, doc.y);

    doc.y += 3;
    doc
      .moveTo(left, doc.y)
      .lineTo(left + contentWidth, doc.y)
      .strokeColor(theme.accent)
      .lineWidth(1.2)
      .stroke();

    doc.y += 8;
    return;
  }

  if (template === "minimal") {
    doc
      .font(theme.fontBold)
      .fontSize(10.5)
      .fillColor(theme.accent)
      .text(label.toUpperCase(), left, doc.y);

    doc.y += 3;
    doc
      .moveTo(left, doc.y)
      .lineTo(left + contentWidth, doc.y)
      .strokeColor(theme.border)
      .lineWidth(0.75)
      .stroke();

    doc.y += 8;
    return;
  }

  // Professional template section bar
  const barY = doc.y;
  doc.rect(left, barY, contentWidth, 18).fill(theme.sectionBg);
  doc
    .font(theme.fontBold)
    .fontSize(11)
    .fillColor(theme.primary)
    .text(label.toUpperCase(), left + 6, barY + 4, { width: contentWidth - 12 });

  doc.y = barY + 24;
};

// Draw skills section matching each template style
const renderSkills = (doc, skills, template, theme) => {
  if (!skills || skills.length === 0) return;

  renderSectionHeading(doc, "Skills", template, theme);

  const left = doc.page.margins.left;
  const contentWidth = doc.page.width - doc.page.margins.left - doc.page.margins.right;

  if (template === "modern") {
    let cursorX = left;
    let cursorY = doc.y;
    const pillHeight = 18;
    const gapX = 6;
    const gapY = 6;

    doc.font(theme.fontRegular).fontSize(9.5);

    for (const skill of skills) {
      const textWidth = doc.widthOfString(skill);
      const pillWidth = textWidth + 16;

      if (cursorX + pillWidth > left + contentWidth) {
        cursorX = left;
        cursorY += pillHeight + gapY;
        if (cursorY + pillHeight > doc.page.height - doc.page.margins.bottom) {
          doc.addPage();
          cursorY = doc.page.margins.top;
        }
      }

      doc
        .roundedRect(cursorX, cursorY, pillWidth, pillHeight, 4)
        .fillAndStroke(theme.pillBg, theme.pillBorder);

      doc
        .fillColor(theme.primary)
        .text(skill, cursorX + 8, cursorY + 4.5, { lineBreak: false });

      cursorX += pillWidth + gapX;
    }

    doc.y = cursorY + pillHeight + 14;
    return;
  }

  // Minimal and Professional render a clean separated skills line
  doc
    .font(theme.fontRegular)
    .fontSize(10)
    .fillColor(theme.text)
    .text(skills.join("   •   "), left, doc.y, {
      width: contentWidth,
      lineGap: 3,
    });

  doc.y += 12;
};

// Draw a two-part row (left bold title + right muted date/duration)
const renderItemHeaderRow = (doc, titleText, rightText, theme) => {
  const left = doc.page.margins.left;
  const contentWidth = doc.page.width - doc.page.margins.left - doc.page.margins.right;
  const startY = doc.y;

  if (rightText) {
    doc.font(theme.fontRegular).fontSize(9.5);
    const rightWidth = Math.min(doc.widthOfString(rightText) + 10, 160);
    const titleWidth = contentWidth - rightWidth - 8;

    doc
      .font(theme.fontBold)
      .fontSize(10.5)
      .fillColor(theme.primary)
      .text(titleText, left, startY, { width: titleWidth });

    const afterTitleY = doc.y;

    doc
      .font(theme.fontRegular)
      .fontSize(9.5)
      .fillColor(theme.muted)
      .text(rightText, left + titleWidth + 8, startY + 1, {
        width: rightWidth,
        align: "right",
      });

    doc.y = Math.max(afterTitleY, doc.y);
  } else {
    doc
      .font(theme.fontBold)
      .fontSize(10.5)
      .fillColor(theme.primary)
      .text(titleText, left, startY, { width: contentWidth });
  }
};

// POST /api/resumes/:id/pdf - Generate and stream resume PDF
export const generateResumePdf = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid resume ID format." });
    }

    const resume = await Resume.findById(id);
    if (!resume) {
      return res.status(404).json({ message: "Resume not found." });
    }

    const requestedTemplate = req.body?.template;
    const template = TEMPLATE_THEMES[requestedTemplate]
      ? requestedTemplate
      : TEMPLATE_THEMES[resume.template]
        ? resume.template
        : "modern";

    const theme = TEMPLATE_THEMES[template];

    const safeName = (resume.personalInfo?.name || "Resume")
      .replace(/[^a-zA-Z0-9_-]+/g, "_")
      .replace(/^_+|_+$/g, "");
    const fileName = `${safeName || "Resume"}_Resume.pdf`;

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename="${fileName}"`);

    const doc = new PDFDocument({
      size: "A4",
      margins: { top: 42, bottom: 42, left: 45, right: 45 },
    });

    doc.on("error", (err) => {
      if (!res.headersSent) {
        res.status(500).json({
          message: "Error generating PDF document.",
          error: err.message,
        });
      }
    });

    doc.pipe(res);

    const left = doc.page.margins.left;
    const contentWidth = doc.page.width - doc.page.margins.left - doc.page.margins.right;

    // 1. Header
    renderHeader(doc, resume, template, theme);

    // 2. Professional Summary
    if (resume.summary) {
      renderSectionHeading(doc, "Professional Summary", template, theme);
      doc
        .font(theme.fontRegular)
        .fontSize(10)
        .fillColor(theme.text)
        .text(resume.summary, left, doc.y, {
          width: contentWidth,
          lineGap: 3,
        });
      doc.y += 12;
    }

    // 3. Skills
    renderSkills(doc, resume.skills, template, theme);

    // 4. Education
    if (resume.education && resume.education.length > 0) {
      renderSectionHeading(doc, "Education", template, theme);

      for (const edu of resume.education) {
        ensureSpace(doc, 48);
        const degreeLine = [edu.degree, edu.fieldOfStudy].filter(Boolean).join(" in ");
        const dateRange = [edu.startYear, edu.endYear].filter(Boolean).join(" - ");

        renderItemHeaderRow(doc, degreeLine || edu.institution || "Education", dateRange, theme);

        const subDetails = [edu.institution, edu.grade ? `Grade: ${edu.grade}` : ""]
          .filter(Boolean)
          .join("  •  ");

        if (subDetails) {
          doc
            .font(theme.fontItalic)
            .fontSize(9.5)
            .fillColor(theme.muted)
            .text(subDetails, left, doc.y + 1, { width: contentWidth });
        }

        doc.y += 10;
      }

      doc.y += 4;
    }

    // 5. Work Experience
    if (resume.experience && resume.experience.length > 0) {
      renderSectionHeading(doc, "Work Experience", template, theme);

      for (const exp of resume.experience) {
        ensureSpace(doc, 58);
        renderItemHeaderRow(doc, exp.role || exp.company || "Experience", exp.duration, theme);

        if (exp.company) {
          doc
            .font(theme.fontItalic)
            .fontSize(9.5)
            .fillColor(theme.muted)
            .text(exp.company, left, doc.y + 1, { width: contentWidth });
        }

        if (exp.description) {
          doc
            .font(theme.fontRegular)
            .fontSize(9.8)
            .fillColor(theme.text)
            .text(exp.description, left, doc.y + 3, {
              width: contentWidth,
              lineGap: 2.5,
            });
        }

        doc.y += 10;
      }

      doc.y += 4;
    }

    // 6. Projects
    if (resume.projects && resume.projects.length > 0) {
      renderSectionHeading(doc, "Projects", template, theme);

      for (const proj of resume.projects) {
        ensureSpace(doc, 55);
        renderItemHeaderRow(doc, proj.name || "Project", proj.techStack, theme);

        if (proj.link) {
          doc
            .font(theme.fontRegular)
            .fontSize(9)
            .fillColor(theme.accent)
            .text(proj.link, left, doc.y + 1, { width: contentWidth });
        }

        if (proj.description) {
          doc
            .font(theme.fontRegular)
            .fontSize(9.8)
            .fillColor(theme.text)
            .text(proj.description, left, doc.y + 3, {
              width: contentWidth,
              lineGap: 2.5,
            });
        }

        doc.y += 10;
      }
    }

    doc.end();
  } catch (error) {
    if (!res.headersSent) {
      return res.status(500).json({
        message: "Failed to generate PDF.",
        error: error.message,
      });
    }
  }
};
