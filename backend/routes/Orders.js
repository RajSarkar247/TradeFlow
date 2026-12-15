const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const { HoldingsModel } = require("../model/HoldingsModel");
const { OrdersModel } = require("../model/OrdersModel");
const { FundsModel } = require("../model/FundsModel");

router.post("/newOrder", authMiddleware, async (req, res) => {
  try {
    const { name, qty, price, mode } = req.body;

    // Save order
    const newOrder = new OrdersModel({
      userId: req.user.userId,
      name,
      qty,
      price,
      mode,
    });

    await newOrder.save();
    let funds = await FundsModel.findOne({
      userId: req.user.userId,
    });

    if (!funds) {
      return res.status(404).json({
        success: false,
        message: "Funds account not found",
      });
    }

    // Find existing holding
    let holding = await HoldingsModel.findOne({
      userId: req.user.userId,
      name,
    });

    // BUY
    if (mode === "BUY") {
      const totalCost = Number(qty) * Number(price);

      if (funds.availableBalance < totalCost) {
        return res.status(400).json({
          success: false,
          message: "Insufficient balance",
        });
      }

      funds.availableBalance -= totalCost;
      funds.usedMargin += totalCost;

      funds.transactions.push({
        type: "Buy",
        amount: totalCost,
      });

      await funds.save();
      if (holding) {
        const oldQty = holding.qty;
        const oldAvg = holding.avg;

        const newQty = oldQty + Number(qty);

        const newAvg = (oldQty * oldAvg + Number(qty) * Number(price)) / newQty;

        holding.qty = newQty;
        holding.avg = Number(newAvg.toFixed(2));
        await holding.save();
      } else {
        await HoldingsModel.create({
          userId: req.user.userId,
          name,
          qty: Number(qty),
          avg: Number(price),
          price: Number(price),
          net: "0%",
          day: "0%",
        });
      }
    }

    // SELL
    else if (mode === "SELL") {
      if (!holding) {
        return res.status(400).json({
          success: false,
          message: "No holding found",
        });
      }

      if (holding.qty < Number(qty)) {
        return res.status(400).json({
          success: false,
          message: "Insufficient quantity",
        });
      }

      const totalAmount = Number(qty) * Number(price);

      funds.availableBalance += totalAmount;

      funds.usedMargin = Math.max(funds.usedMargin - totalAmount, 0);

      funds.transactions.push({
        type: "Sell",
        amount: totalAmount,
      });

      holding.qty -= Number(qty);

      if (holding.qty === 0) {
        await HoldingsModel.deleteOne({ _id: holding._id });
      } else {
        await holding.save();
      }
    }
    await funds.save();
    res.status(200).json({
      success: true,
      message: "Order placed successfully",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

router.get("/allOrders", authMiddleware, async (req, res) => {
  console.log("Logged User:", req.user.userId);
  let allOrders = await OrdersModel.find({
    userId: req.user.userId,
  });
  console.log("Orders Found:", allOrders);
  res.json(allOrders);
});

module.exports = router;
