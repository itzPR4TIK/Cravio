const Order = require('../models/Order');
const MenuItem = require('../models/MenuItem');

const STATUS_FLOW = ['pending', 'confirmed', 'preparing', 'out_for_delivery', 'delivered'];

const placeOrder = async (req, res) => {
  try {
    const { restaurantId, items, deliveryAddress } = req.body;

    // Validate items and calculate total
    let totalAmount = 0;
    const orderItems = [];

    for (const entry of items) {
      const menuItem = await MenuItem.findById(entry.menuItemId);
      if (!menuItem) return res.status(404).json({ message: `Item not found: ${entry.menuItemId}` });
      if (!menuItem.isAvailable) return res.status(400).json({ message: `${menuItem.name} is not available` });

      orderItems.push({
        menuItem: menuItem._id,
        name: menuItem.name,
        price: menuItem.price,
        quantity: entry.quantity
      });

      totalAmount += menuItem.price * entry.quantity;
    }

    const order = await Order.create({
      customer: req.user.id,
      restaurant: restaurantId,
      items: orderItems,
      totalAmount,
      deliveryAddress
    });

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });

    const currentIndex = STATUS_FLOW.indexOf(order.status);
    const nextStatus = STATUS_FLOW[currentIndex + 1];

    if (!nextStatus) return res.status(400).json({ message: 'Order already delivered' });

    // Role-based status control
    const { role } = req.user;
    if (nextStatus === 'confirmed' || nextStatus === 'preparing') {
      if (role !== 'restaurant_owner') return res.status(403).json({ message: 'Only restaurant owner can update this status' });
    }
    if (nextStatus === 'out_for_delivery' || nextStatus === 'delivered') {
      if (role !== 'delivery_partner') return res.status(403).json({ message: 'Only delivery partner can update this status' });
    }

    order.status = nextStatus;
    if (nextStatus === 'out_for_delivery') order.deliveryPartner = req.user.id;
    await order.save();

    res.json({ message: `Order status updated to ${nextStatus}`, order });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ customer: req.user.id })
      .populate('restaurant', 'name city')
      .populate('items.menuItem', 'name price');
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getRestaurantOrders = async (req, res) => {
  try {
    const orders = await Order.find({ restaurant: req.params.restaurantId })
      .populate('customer', 'name email')
      .populate('items.menuItem', 'name price');
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { placeOrder, updateOrderStatus, getMyOrders, getRestaurantOrders };