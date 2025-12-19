const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Order = require('../models/Order');
const FishListing = require('../models/FishListing');
const User = require('../models/User');

// @route   POST api/orders
// @desc    Create a new order
// @access  Private (Buyers)
router.post('/', auth, async (req, res) => {
  const { listingId, quantity } = req.body;

  try {
    const listing = await FishListing.findById(listingId);
    if (!listing) {
      return res.status(404).json({ message: 'Listing not found' });
    }

    if (quantity > listing.quantity) {
      return res.status(400).json({ message: 'Requested quantity exceeds available stock' });
    }

    const totalPrice = listing.price * quantity;

    const newOrder = new Order({
      buyer: req.user.id,
      listing: listingId,
      quantity,
      totalPrice,
    });

    const order = await newOrder.save();

    // Update listing quantity
    listing.quantity -= quantity;
    await listing.save();

    res.json(order);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/orders
// @desc    Get all orders for the logged-in user
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const orders = await Order.find({ buyer: req.user.id })
      .populate('listing', 'species price')
      .populate('buyer', 'name email')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/orders/:id
// @desc    Get order by ID
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('listing', 'species price')
      .populate('buyer', 'name email');

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Check if the user is the buyer or the farmer
    const listing = await FishListing.findById(order.listing);
    if (order.buyer.toString() !== req.user.id && listing.farmer.toString() !== req.user.id) {
      return res.status(401).json({ message: 'User not authorized' });
    }

    res.json(order);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   PUT api/orders/:id
// @desc    Update order status
// @access  Private (Farmers only)
router.put('/:id', auth, async (req, res) => {
  const { status } = req.body;

  try {
    const order = await Order.findById(req.params.id).populate('listing');
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    const listing = await FishListing.findById(order.listing);
    const user = await User.findById(req.user.id);

    // Only farmer who owns the listing can update order status
    if (listing.farmer.toString() !== req.user.id || user.role !== 'farmer') {
      return res.status(401).json({ message: 'User not authorized' });
    }

    order.status = status;
    await order.save();

    res.json(order);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
