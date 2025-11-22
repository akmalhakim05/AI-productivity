import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Gemini API Key from .env
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Load model
const model = genAI.getGenerativeModel({
    model: "gemini-2.0-flash",
});

// AI ENDPOINT
app.post("/api/ai", async (req, res) => {
    try {
        const { prompt } = req.body;

        const result = await model.generateContent(prompt);

        res.json({
            success: true,
            output: result.response.text()
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({
            success: false,
            message: "AI request failed"
        });
    }
});

// Start server
app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});
