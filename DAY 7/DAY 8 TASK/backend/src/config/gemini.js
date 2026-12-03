import "dotenv/config";
import {GoogleGenAI } from "@google-ai/generativelanguage";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export default ai;