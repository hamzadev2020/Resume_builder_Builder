
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { DbConfig } from "./config/config.js";
import resumeRoutes from "./routes/resumeRoutes.js";
import pdfRoutes from "./routes/pdfRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Test API
app.get("/", (req, res) => {
    res.send("Resume Builder API is running!");
});

// Resume & PDF API Routes
app.use("/api/resumes", resumeRoutes);
app.use("/api/resumes", pdfRoutes);

// Start Server
const StartServer = async () => {
    await DbConfig();

    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });
};

StartServer();
