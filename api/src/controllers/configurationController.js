const Configuration = require('../models/Configuration');
const Component = require('../models/Component');
const Price = require('../models/Price');
const generatePDF = require('../utils/pdfGenerator');

exports.getConfigurations = async (req, res) => {
  try {
    const configs = await Configuration.find({ user: req.user.id });
    res.json(configs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getConfiguration = async (req, res) => {
  try {
    const config = await Configuration.findOne({ _id: req.params.id, user: req.user.id });
    if (!config) return res.status(404).json({ message: 'Configuration not found' });
    res.json(config);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createConfiguration = async (req, res) => {
  try {
    const config = new Configuration({ ...req.body, user: req.user.id });
    await config.save();
    res.status(201).json(config);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.updateConfiguration = async (req, res) => {
  try {
    const config = await Configuration.findOneAndUpdate({ _id: req.params.id, user: req.user.id }, req.body, { new: true });
    if (!config) return res.status(404).json({ message: 'Configuration not found' });
    res.json(config);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteConfiguration = async (req, res) => {
  try {
    const config = await Configuration.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    if (!config) return res.status(404).json({ message: 'Configuration not found' });
    res.status(204).json(null);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.calculateTotalCost = async (req, res) => {
  try {
    const { components } = req.body; // array of componentIds
    let total = 0;
    for (const compId of components) {
      const prices = await Price.find({ component: compId });
      if (prices.length > 0) {
        // Take min price for simplicity
        const minPrice = Math.min(...prices.map(p => p.price));
        total += minPrice;
      }
    }
    res.json({ totalCost: total });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.exportToPDF = async (req, res) => {
  try {
    const config = await Configuration.findOne({ _id: req.params.id, user: req.user.id }).populate('components');
    if (!config) return res.status(404).json({ message: 'Configuration not found' });
    const pdfBuffer = await generatePDF(config);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename=config.pdf');
    res.send(pdfBuffer);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};