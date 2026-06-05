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

app.post("/chat", async (req, res) => {
    try {
        const userMessage = req.body.message;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: userMessage,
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

app.listen(3000, () => {
    console.log("Server running on port 3000");
});