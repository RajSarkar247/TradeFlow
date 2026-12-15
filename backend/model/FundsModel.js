const { model } = require("mongoose");

const { FundsSchema } = require("../schema/FundsSchema");

const FundsModel = model("fund", FundsSchema);

module.exports = { FundsModel };