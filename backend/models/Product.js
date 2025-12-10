const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String, required: true },
    brand: { type: String },
    description: { type: String },
    image: { type: String },
    stock: { type: Number, required: true, min: 0 },
    status: { type: String, enum: ['available', 'unavailable'], default: 'available' }
  },
  { timestamps: true }
);

productSchema.methods.isAvailable = function isAvailable() {
  return this.stock > 0;
};

const Product = mongoose.model('Product', productSchema);
module.exports = Product;


