const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const { HoldingsModel } = require("../model/HoldingsModel");
const analyzePortfolio = require("../services/portfolioAnalytics");

router.post("/portfolioAdvisor", authMiddleware, async (req, res) => {
  try {
    const holdings = await HoldingsModel.find({
      userId: req.user.userId,
    });

    const advice = await analyzePortfolio(holdings);

    res.json({ advice });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "AI Error" });
  }
});

module.exports = router;