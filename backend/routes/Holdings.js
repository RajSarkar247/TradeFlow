const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const { HoldingsModel } = require("../model/HoldingsModel");

router.get("/allHoldings", authMiddleware, async (req, res) => {
  let allHoldings = await HoldingsModel.find({
    userId: req.user.userId,
  });
  res.json(allHoldings);
});
module.exports=router;