import express from "express";
import { generateResumePdf } from "../controllers/pdfController.js";

const router = express.Router();

router.post("/:id/pdf", generateResumePdf);

export default router;
