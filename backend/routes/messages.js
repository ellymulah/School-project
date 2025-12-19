const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Message = require('../models/Message');
const FishListing = require('../models/FishListing');

// @route   POST api/messages
// @desc    Send a message to a farmer regarding a listing
// @access  Private (Buyers)
router.post('/', auth, async (req, res) => {
  const { listingId, content } = req.body;

  try {
    const listing = await FishListing.findById(listingId);
    if (!listing) {
      return res.status(404).json({ message: 'Listing not found' });
    }

    const newMessage = new Message({
      content,
      listing: listingId,
      sender: req.user.id,
      receiver: listing.farmer,
    });

    const message = await newMessage.save();
    res.json(message);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/messages
// @desc    Get all messages for the logged-in user (both sent and received)
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const messages = await Message.find({
      $or: [{ sender: req.user.id }, { receiver: req.user.id }],
    })
      .populate('sender', 'name')
      .populate('receiver', 'name')
      .populate('listing', 'species')
      .sort({ createdAt: -1 });
    res.json(messages);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;