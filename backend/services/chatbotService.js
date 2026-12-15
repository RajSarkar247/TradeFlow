const groq = require("./groq");

const chatbotService = async (holdings, funds, question) => {
  try {
    const prompt = `
You are a Senior Chartered Financial Analyst (CFA), Investment Advisor and Stock Market Expert.

You are the AI Financial Assistant of TradeFlow.

Current User Portfolio:

Holdings:
${JSON.stringify(holdings, null, 2)}

Available Funds:
${JSON.stringify(funds, null, 2)}

User Question:
"${question}"

Instructions:

• Answer like a professional financial advisor.
• Use the user's holdings and available funds whenever relevant.
• Never guarantee returns.
• Never recommend risky investments with certainty.
• Explain financial concepts in simple language.
• Give balanced and practical advice.
• If the question is unrelated to finance, politely say you only assist with finance and investing.
• Keep responses under 250 words unless the user explicitly asks for more.
• Return Markdown only.
• Never mention you are an AI.
`;

    const completion = await groq.chat.completions.create({
      model: "openai/gpt-oss-120b",
      temperature: 0.4,
      max_tokens: 700,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    return completion.choices[0].message.content;
  } catch (err) {
    console.log(err);
    throw new Error("Chatbot Error");
  }
};

module.exports = chatbotService;