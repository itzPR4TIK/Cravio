const express = require('express');
const router = express.Router();
const { addMenuItem, getMenuByRestaurant, updateMenuItem, deleteMenuItem } = require('../controllers/menuController');
const { protect } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');

router.get('/:restaurantId', getMenuByRestaurant);
router.post('/:restaurantId', protect, authorizeRoles('restaurant_owner'), addMenuItem);
router.put('/item/:itemId', protect, authorizeRoles('restaurant_owner'), updateMenuItem);
router.delete('/item/:itemId', protect, authorizeRoles('restaurant_owner'), deleteMenuItem);

module.exports = router;