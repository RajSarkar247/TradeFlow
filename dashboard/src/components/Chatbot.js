import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import "./Chatbot.css";

const Chatbot = () => {
  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text:
        "👋 Hello! I'm your AI Financial Assistant.\n\nAsk me anything about your portfolio, investing, stocks or mutual funds.",
    },
  ]);

  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);

  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  const sendMessage = async () => {
    if (!question.trim()) return;

    const userMessage = {
      sender: "user",
      text: question,
    };

    setMessages((prev) => [...prev, userMessage]);

    const currentQuestion = question;

    setQuestion("");
    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      const res = await axios.post(
        "http://localhost:3002/ai/chat",
        {
          question: currentQuestion,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: res.data.answer,
        },
      ]);
    } catch (err) {
      console.log(err);

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: "Sorry, something went wrong.",
        },
      ]);
    }

    setLoading(false);
  };

  return (
    <div className="chat-container">

      <div className="chat-header">
        <h2>🤖 AI Financial Assistant</h2>
        <p>
          Ask anything about investing, stocks, mutual funds or your
          own portfolio.
        </p>
      </div>

      <div className="suggestions">

        <button onClick={() => setQuestion("Should I diversify my portfolio?")}>
          Diversify Portfolio
        </button>

        <button onClick={() => setQuestion("Should I buy Reliance?")}>
          Buy Reliance?
        </button>

        <button onClick={() => setQuestion("Explain P/E Ratio")}>
          Explain P/E
        </button>

        <button
          onClick={() => setQuestion("How risky is my portfolio?")}
        >
          Portfolio Risk
        </button>

      </div>

      <div className="chat-box">

        {messages.map((msg, index) => (
          <div
            key={index}
            className={
              msg.sender === "user"
                ? "message user-message"
                : "message ai-message"
            }
          >
            {msg.text}
          </div>
        ))}

        {loading && (
          <div className="message ai-message">
            AI is thinking...
          </div>
        )}

        <div ref={chatEndRef}></div>

      </div>

      <div className="chat-input">

        <input
          type="text"
          placeholder="Ask your financial question..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              sendMessage();
            }
          }}
        />

        <button onClick={sendMessage}>
          Send
        </button>

      </div>

    </div>
  );
};

export default Chatbot;