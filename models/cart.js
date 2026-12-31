const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema(
  {
    shop: { type: String, required: true },
    customerId: { type: String, default: null },
    ipAddress: { type: String, default: null },
    userAgent: { type: String, default: null },
    cartJson: { type: Object, required: true },
  },
  { timestamps: true }
);

cartSchema.index({ shop: 1, customerId: 1 });
cartSchema.index({ shop: 1, ipAddress: 1 });

module.exports = mongoose.model("Cart", cartSchema);
