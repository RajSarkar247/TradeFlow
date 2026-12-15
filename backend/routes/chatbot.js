const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const { HoldingsModel } = require("../model/HoldingsModel");
const { FundsModel } = require("../model/FundsModel");

const chatbotService = require("../services/chatbotService");

router.post("/chat", authMiddleware, async (req, res) => {
  try {
    const { question } = req.body;
    const holdings = await HoldingsModel.find({
      userId: req.user.userId,
    });
    const funds = await FundsModel.findOne({
      userId: req.user.userId,
    });
    const answer = await chatbotService(
      holdings,
      funds,
      question
    );
    res.json({
      answer,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Chatbot Error",
    });
  }
});

module.exports = router;