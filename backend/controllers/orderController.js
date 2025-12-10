const mongoose = require('mongoose');
const Order = require('../models/Order');
const Product = require('../models/Product');
const { sendPickupEmail } = require('../utils/emailService');

async function validateItems(items = []) {
  const results = [];
  for (const item of items) {
    const product = await Product.findById(item.productId);
    if (!product) throw Object.assign(new Error('Product not found'), { status: 404 });
    if (product.stock < item.qty) {
      throw Object.assign(new Error(`Only ${product.stock} items available for ${product.name}`), { status: 400 });
    }
    results.push({ product, qty: item.qty });
  }
  return results;
}

exports.createOrder = async (req, res, next) => {
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    const { items, address, phone, paymentMethod } = req.body;
    if (!items?.length) throw Object.assign(new Error('No items'), { status: 400 });
    const validated = await validateItems(items);

    let subtotal = 0;
    const orderItems = validated.map(({ product, qty }) => {
      const lineTotal = product.price * qty;
      subtotal += lineTotal;
      return { productId: product._id, name: product.name, price: product.price, qty, lineTotal };
    });

    let discountApplied = false;
    let total = subtotal;
    if (req.user.isNewUser) {
      total = +(subtotal * 0.9).toFixed(2);
      discountApplied = true;
    }

    for (const { productId, qty } of items) {
      await Product.findByIdAndUpdate(productId, { $inc: { stock: -qty } }, { session });
    }

    if (discountApplied) {
      req.user.isNewUser = false;
      await req.user.save({ session });
    }

    const order = await Order.create(
      [
        {
          userId: req.user._id,
          items: orderItems,
          totalAmount: total,
          discountApplied,
          paymentMethod,
          orderStatus: 'Waiting for Pickup',
          address,
          phone
        }
      ],
      { session }
    );

    await session.commitTransaction();
    res.status(201).json(order[0]);
  } catch (err) {
    await session.abortTransaction();
    next(err);
  } finally {
    session.endSession();
  }
};

exports.getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    next(err);
  }
};

exports.getAllOrders = async (_req, res, next) => {
  try {
    const orders = await Order.find({}).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    next(err);
  }
};

exports.updateStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(req.params.id, { orderStatus: status }, { new: true });
    if (!order) return res.status(404).json({ message: 'Order not found' });
    if (status === 'Picked Up') {
      await sendPickupEmail({
        to: req.body.email,
        orderId: order._id,
        items: order.items
      });
    }
    res.json(order);
  } catch (err) {
    next(err);
  }
};


