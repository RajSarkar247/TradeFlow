const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const { PositionsModel } = require("../model/PositionsModel");

router.get("/allPositions", authMiddleware, async (req, res) => {
  let allPositions = await PositionsModel.find({});
  res.json(allPositions);
});

module.exports=router;