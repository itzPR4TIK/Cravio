const express = require('express');
const router = express.Router();
const { placeOrder, updateOrderStatus, getMyOrders, getRestaurantOrders } = require('../controllers/orderController');
const { protect } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');

router.post('/', protect, authorizeRoles('customer'), placeOrder);
router.put('/:id/status', protect, authorizeRoles('restaurant_owner', 'delivery_partner'), updateOrderStatus);
router.get('/my', protect, authorizeRoles('customer'), getMyOrders);
router.get('/restaurant/:restaurantId', protect, authorizeRoles('restaurant_owner'), getRestaurantOrders);

module.exports = router;