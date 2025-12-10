const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    items: [
      {
        productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
        name: String,
        price: Number,
        qty: Number,
        lineTotal: Number
      }
    ],
    totalAmount: { type: Number, required: true },
    discountApplied: { type: Boolean, default: false },
    paymentMethod: { type: String, enum: ['COD', 'CARD', 'UPI'], required: true },
    orderStatus: { type: String, enum: ['Waiting for Pickup', 'Picked Up', 'Delivered'], default: 'Waiting for Pickup' },
    address: { type: String, required: true },
    phone: { type: String, required: true }
  },
  { timestamps: true }
);

const Order = mongoose.model('Order', orderSchema);
module.exports = Order;


