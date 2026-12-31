
const Cart = require("../models/Cart");

exports.saveCart = async (req, res) => {
  try {
    const { shop, customerId, ipAddress, userAgent, cartJson } = req.body;
    const query = customerId ? { shop, customerId } : { shop, ipAddress };

    const cart = await Cart.findOneAndUpdate(
      query,
      { shop, customerId, ipAddress, userAgent, cartJson },
      { upsert: true, new: true }
    );

    res.json({ success: true, data: cart });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getCart = async (req, res) => {
  try {
    const { shop, customerId, ipAddress } = req.query;
    const query = customerId ? { shop, customerId } : { shop, ipAddress };

    const cart = await Cart.findOne(query);

    if (!cart) {
      return res.status(404).json({ success: false, message: "Cart not found" });
    }

    res.json(cart);
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};
