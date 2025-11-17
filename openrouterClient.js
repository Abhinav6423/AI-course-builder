// deepseekClient.js
import axios from "axios";
import dotenv from "dotenv";

dotenv.config({
    path: "./.env",
});

console.log(process.env.OPENROUTER_API_KEY)

const apiKey = process.env.OPENROUTER_API_KEY;

if (!apiKey) {
    console.error("❌ Missing OPENROUTER_API_KEY in .env");
} else {
    console.log("🔑 OpenRouter key loaded (prefix):", apiKey.slice(0, 8));
}

const openrouter = axios.create({
    baseURL: "https://openrouter.ai/api/v1",
    headers: {
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "http://localhost:3000",
        "X-Title": "AI Course Builder App"
    }
});


export default openrouter;
