const { Schema } = require("mongoose");

const FundsSchema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: "user",
  },

  availableBalance: {
    type: Number,
    default: 500000,
  },

  usedMargin: {
    type: Number,
    default: 0,
  },

  openingBalance: {
    type: Number,
    default: 500000,
  },

  payin: {
    type: Number,
    default: 500000,
  },

  transactions: [
    {
      type: {
        type: String,
        enum: ["Deposit", "Withdraw", "Buy", "Sell"],
      },

      amount: Number,

      date: {
        type: Date,
        default: Date.now,
      },
    },
  ],
});

module.exports = { FundsSchema };