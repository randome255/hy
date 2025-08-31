// aiController.js
import { GoogleGenAI } from "@google/genai";

export const handleAI = (socket) => {
  const ai = new GoogleGenAI({});

  socket.emit("question", { question: "Hi! Are you ready?" });
  socket.on("askQuestion", async (data) => {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: data.question,
      });

      const answer =
        response.output?.[0]?.content?.[0]?.text ||
        "Sorry, I couldn't generate an answer.";

      console.log("AI Response:", answer);

      socket.emit("question", { question: answer });
    } catch (err) {
      console.error("AI Error:", err);

      socket.emit("error", {
        message: "AI processing failed. Please try again.",
      });
    }
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
};
