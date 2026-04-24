const Restaurant = require('../models/Restaurant');

const createRestaurant = async (req, res) => {
  try {
    const { name, cuisine, city, address } = req.body;
    const restaurant = await Restaurant.create({
      name, cuisine, city, address,
      owner: req.user.id
    });
    res.status(201).json(restaurant);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getMyRestaurants = async (req, res) => {
  try {
    const restaurants = await Restaurant.find({ owner: req.user.id });
    res.json(restaurants);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const updateRestaurant = async (req, res) => {
  try {
    const restaurant = await Restaurant.findOne({ _id: req.params.id, owner: req.user.id });
    if (!restaurant) return res.status(404).json({ message: 'Restaurant not found' });

    Object.assign(restaurant, req.body);
    await restaurant.save();
    res.json(restaurant);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getAllRestaurants = async (req, res) => {
  try {
    const { cuisine, city, page = 1, limit = 10 } = req.query;
    const filter = {};
    if (cuisine) filter.cuisine = new RegExp(cuisine, 'i');
    if (city) filter.city = new RegExp(city, 'i');

    const restaurants = await Restaurant.find(filter)
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json(restaurants);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { createRestaurant, getMyRestaurants, updateRestaurant, getAllRestaurants };