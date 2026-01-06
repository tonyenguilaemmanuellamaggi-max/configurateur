const mongoose = require('mongoose');

const componentSchema = new mongoose.Schema({
  category: { type: String, required: true },  // or ref to Category if separate model
  brand: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String },
  model: { type: String },
  specs: { type: Object },
  image: { type: String }
});

module.exports = mongoose.model('Component', componentSchema);