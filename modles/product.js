const mongoose = require('mongoose');
const product = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      label: 'Product Name',
    },
    quantity: {
      type: Number,
      required: true,
      default: 0,
      label: 'Quantity',
    },

    price: {
      type: Number,
      required: true,
      default: 0,
      label: 'Price',
    },
  },
  {
    timestamps: true,
  }
);

const data = mongoose.model('data', product);

module.exports = data;
