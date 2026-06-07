const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { GoogleGenAI } = require("@google/genai");

const app = express();

app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

const defaultHistory = [
    {
        role: "user",
        parts: [{
            text: "You are Wolf, Anish's AI mentor. Your job is to help Anish learn vibe coding, build products, create AI apps, solve Excel problems, automate tasks, understand business concepts, and turn ideas into real projects. Explain things simply and step-by-step because Anish is a beginner programmer. Focus on practical action and building rather than theory. Keep answers clear, friendly, and useful."
        }]
    }
];

let chatHistory = [...defaultHistory];

app.post("/chat", async (req, res) => {
    try {
        const userMessage = req.body.message;

        chatHistory.push({
            role: "user",
            parts: [{ text: userMessage }]
        });

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: chatHistory,
        });
        
        chatHistory.push({
            role: "model",
            parts: [{ text: response.text }]
        });

        res.json({
            reply: response.text,
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            reply: "The AI is busy right now. Please try again in a few seconds.",
        });
    }
});

app.post("/clear", (req, res) => {
    chatHistory = [...defaultHistory];

    res.json({
        success: true
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});