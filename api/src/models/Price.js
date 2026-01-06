const mongoose = require('mongoose');

const priceSchema = new mongoose.Schema({
  component: { type: mongoose.Schema.Types.ObjectId, ref: 'Component', required: true },
  partner: { type: mongoose.Schema.Types.ObjectId, ref: 'Partner', required: true },
  price: { type: Number, required: true }
});

module.exports = mongoose.model('Price', priceSchema);