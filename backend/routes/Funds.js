const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const { FundsModel } = require("../model/FundsModel");

// Get Funds
router.get("/funds", authMiddleware, async (req, res) => {
  try {

    const funds = await FundsModel.findOne({
      userId: req.user.userId,
    });

    if (!funds) {
      return res.status(404).json({
        success: false,
        message: "Funds account not found",
      });
    }

    res.json(funds);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
});


// Deposit Funds
router.post("/deposit", authMiddleware, async (req, res) => {
  try {

    const { amount } = req.body;

    const funds = await FundsModel.findOne({
      userId: req.user.userId,
    });

    if (!funds) {
      return res.status(404).json({
        success: false,
        message: "Funds account not found",
      });
    }

    funds.availableBalance += Number(amount);
    funds.openingBalance += Number(amount);
    funds.payin += Number(amount);

    funds.transactions.push({
      type: "Deposit",
      amount: Number(amount),
    });

    await funds.save();

    res.json({
      success: true,
      message: "Funds deposited successfully",
      funds,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
});


// Withdraw Funds
router.post("/withdraw", authMiddleware, async (req, res) => {
  try {

    const { amount } = req.body;

    const funds = await FundsModel.findOne({
      userId: req.user.userId,
    });

    if (!funds) {
      return res.status(404).json({
        success: false,
        message: "Funds account not found",
      });
    }

    if (funds.availableBalance < Number(amount)) {
      return res.status(400).json({
        success: false,
        message: "Insufficient balance",
      });
    }

    funds.availableBalance -= Number(amount);

    funds.transactions.push({
      type: "Withdraw",
      amount: Number(amount),
    });

    await funds.save();

    res.json({
      success: true,
      message: "Funds withdrawn successfully",
      funds,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
});

module.exports = router;