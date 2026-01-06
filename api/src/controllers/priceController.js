const Price = require('../models/Price');

exports.getPricesForComponent = async (req, res) => {
  try {
    const prices = await Price.find({ component: req.params.componentId }).populate('partner');
    res.json(prices);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createOrUpdatePrice = async (req, res) => {
  try {
    const { componentId, partnerId, price } = req.body;
    let existing = await Price.findOne({ component: componentId, partner: partnerId });
    if (existing) {
      existing.price = price;
      await existing.save();
      res.json(existing);
    } else {
      const newPrice = new Price({ component: componentId, partner: partnerId, price });
      await newPrice.save();
      res.status(201).json(newPrice);
    }
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};