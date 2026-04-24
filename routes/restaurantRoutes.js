const express = require('express');
const router = express.Router();
const { createRestaurant, getMyRestaurants, updateRestaurant, getAllRestaurants } = require('../controllers/restaurantController');
const { protect } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');

router.get('/', getAllRestaurants);
router.post('/', protect, authorizeRoles('restaurant_owner'), createRestaurant);
router.get('/mine', protect, authorizeRoles('restaurant_owner'), getMyRestaurants);
router.put('/:id', protect, authorizeRoles('restaurant_owner'), updateRestaurant);

module.exports = router;