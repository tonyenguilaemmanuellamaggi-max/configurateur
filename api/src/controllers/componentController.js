const Component = require('../models/Component');

exports.getComponents = async (req, res) => {
  try {
    const { category, brand } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (brand) filter.brand = brand;
    const components = await Component.find(filter);
    res.json(components);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getComponent = async (req, res) => {
  try {
    const component = await Component.findById(req.params.id);
    if (!component) return res.status(404).json({ message: 'Component not found' });
    res.json(component);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createComponent = async (req, res) => {
  try {
    const component = new Component(req.body);
    await component.save();
    res.status(201).json(component);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.updateComponent = async (req, res) => {
  try {
    const component = await Component.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!component) return res.status(404).json({ message: 'Component not found' });
    res.json(component);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteComponent = async (req, res) => {
  try {
    const component = await Component.findByIdAndDelete(req.params.id);
    if (!component) return res.status(404).json({ message: 'Component not found' });
    res.status(204).json(null);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};