const MenuItem = require('../models/MenuItem');
const Restaurant = require('../models/Restaurant');

const addMenuItem = async (req, res) => {
  try {
    const restaurant = await Restaurant.findOne({ _id: req.params.restaurantId, owner: req.user.id });
    if (!restaurant) return res.status(404).json({ message: 'Restaurant not found' });

    const { name, description, price, category } = req.body;
    const item = await MenuItem.create({
      restaurant: req.params.restaurantId,
      name, description, price, category
    });
    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getMenuByRestaurant = async (req, res) => {
  try {
    const items = await MenuItem.find({ restaurant: req.params.restaurantId });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const updateMenuItem = async (req, res) => {
  try {
    const item = await MenuItem.findById(req.params.itemId);
    if (!item) return res.status(404).json({ message: 'Item not found' });

    const restaurant = await Restaurant.findOne({ _id: item.restaurant, owner: req.user.id });
    if (!restaurant) return res.status(403).json({ message: 'Not your restaurant' });

    Object.assign(item, req.body);
    await item.save();
    res.json(item);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const deleteMenuItem = async (req, res) => {
  try {
    const item = await MenuItem.findById(req.params.itemId);
    if (!item) return res.status(404).json({ message: 'Item not found' });

    const restaurant = await Restaurant.findOne({ _id: item.restaurant, owner: req.user.id });
    if (!restaurant) return res.status(403).json({ message: 'Not your restaurant' });

    await item.deleteOne();
    res.json({ message: 'Item deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { addMenuItem, getMenuByRestaurant, updateMenuItem, deleteMenuItem };