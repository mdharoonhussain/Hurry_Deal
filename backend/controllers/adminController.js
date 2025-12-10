const Product = require('../models/Product');
const Order = require('../models/Order');

exports.outOfStock = async (_req, res, next) => {
  try {
    const items = await Product.find({ stock: { $lte: 0 } });
    res.json(items);
  } catch (err) {
    next(err);
  }
};

exports.orders = async (_req, res, next) => {
  try {
    const orders = await Order.find({}).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    next(err);
  }
};


