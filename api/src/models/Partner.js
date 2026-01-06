const mongoose = require('mongoose');

const partnerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  url: { type: String, required: true },
  affiliationDetails: { type: Object }
});

module.exports = mongoose.model('Partner', partnerSchema);