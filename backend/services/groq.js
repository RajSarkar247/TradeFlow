const Groq = require("groq-sdk");
// Initialize Groq client with your API key from .env
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});
module.exports = groq;