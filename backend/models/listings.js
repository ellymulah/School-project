const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const FishListing = require('../models/FishListing');
const User = require('../models/User');

// @route   POST api/listings
// @desc    Create a fish listing
// @access  Private (Farmers only)
router.post('/', auth, async (req, res) => {
  const { species, quantity, price, description, location } = req.body;

  try {
    const user = await User.findById(req.user.id);
    if (user.role !== 'farmer') {
      return res.status(403).json({ message: 'Access denied. Only farmers can create listings.' });
    }

    const newListing = new FishListing({
      species,
      quantity,
      price,
      description,
      location,
      farmer: req.user.id,
    });

    const listing = await newListing.save();
    res.json(listing);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/listings
// @desc    Get all fish listings
// @access  Public
router.get('/', async (req, res) => {
  try {
    const listings = await FishListing.find().populate('farmer', 'name location');
    res.json(listings);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/listings/me
// @desc    Get all listings for the logged-in farmer
// @access  Private
router.get('/me', auth, async (req, res) => {
  try {
    const listings = await FishListing.find({ farmer: req.user.id }).sort({ createdAt: -1 });
    res.json(listings);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});


// @route   GET api/listings/farmer/:farmer_id
// @desc    Get all listings for a specific farmer
// @access  Public
router.get('/farmer/:farmer_id', async (req, res) => {
    try {
        const listings = await FishListing.find({ farmer: req.params.farmer_id });
        if (!listings) {
            return res.status(404).json({ message: 'No listings found for this farmer' });
        }
        res.json(listings);
    } catch (err) {
        console.error(err.message);
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ message: 'Farmer not found' });
        }
        res.status(500).send('Server Error');
    }
});

// @route   DELETE api/listings/:id
// @desc    Delete a fish listing
// @access  Private (Owner only)
router.delete('/:id', auth, async (req, res) => {
  try {
    const listing = await FishListing.findById(req.params.id);

    if (!listing) {
      return res.status(404).json({ message: 'Listing not found' });
    }

    // Check if the user owns the listing
    if (listing.farmer.toString() !== req.user.id) {
      return res.status(401).json({ message: 'User not authorized' });
    }

    await FishListing.findByIdAndDelete(req.params.id);

    res.json({ message: 'Listing removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;