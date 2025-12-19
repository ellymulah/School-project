const express = require('express');
const router = express.Router();
const FishListing = require('../models/FishListing');
const User = require('../models/User');
const { parseSMSListing, getSMSHelpText } = require('../utils/smsParser');

// @route   POST api/sms/webhook
// @desc    Webhook to receive SMS messages from SMS gateway (e.g., Africa's Talking, Twilio)
// @access  Public (but should be secured with API key in production)
router.post('/webhook', async (req, res) => {
  try {
    // This endpoint expects data from an SMS gateway
    // Format depends on your SMS provider (Africa's Talking, Twilio, etc.)
    const { from, text, phoneNumber } = req.body;
    const senderPhone = from || phoneNumber;
    const messageBody = text;

    if (!senderPhone || !messageBody) {
      return res.status(400).json({
        message: 'Missing required fields: phone number and message text'
      });
    }

    // Find user by phone number
    const user = await User.findOne({ phone: senderPhone });

    if (!user) {
      // Send response back to user via SMS (implementation depends on SMS gateway)
      return res.json({
        success: false,
        response: `Phone number ${senderPhone} not registered. Please register on the Budalangi Fish Market app first.`
      });
    }

    // Check if user is a farmer
    if (user.role !== 'farmer') {
      return res.json({
        success: false,
        response: 'Only farmers can create listings via SMS. Your account is registered as a buyer.'
      });
    }

    // Parse the SMS message
    const parseResult = parseSMSListing(messageBody);

    if (!parseResult || !parseResult.success) {
      return res.json({
        success: false,
        response: parseResult ? parseResult.error : 'Invalid message format.\n\n' + getSMSHelpText()
      });
    }

    // Create the listing
    const newListing = new FishListing({
      farmer: user._id,
      species: parseResult.data.species,
      quantity: parseResult.data.quantity,
      price: parseResult.data.price,
      location: parseResult.data.location || user.location || 'Budalangi',
      description: parseResult.data.description
    });

    const listing = await newListing.save();

    // Send success response
    return res.json({
      success: true,
      response: `✅ Listing created successfully!\n\nSpecies: ${listing.species}\nQuantity: ${listing.quantity}kg\nPrice: KES ${listing.price}/kg\nLocation: ${listing.location}\n\nYour listing is now live on Budalangi Fish Market!`,
      listingId: listing._id
    });

  } catch (error) {
    console.error('SMS webhook error:', error);
    return res.status(500).json({
      success: false,
      response: 'An error occurred while processing your message. Please try again later.'
    });
  }
});

// @route   POST api/sms/simulate
// @desc    Simulate SMS listing creation (for testing without SMS gateway)
// @access  Public (for development/demo purposes)
router.post('/simulate', async (req, res) => {
  try {
    const { phone, message } = req.body;

    if (!phone || !message) {
      return res.status(400).json({
        success: false,
        message: 'Phone number and message are required'
      });
    }

    // Find user by phone
    const user = await User.findOne({ phone });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: `No user found with phone number: ${phone}. Please register first.`
      });
    }

    if (user.role !== 'farmer') {
      return res.status(403).json({
        success: false,
        message: 'Only farmers can create listings via SMS.'
      });
    }

    // Parse the SMS
    const parseResult = parseSMSListing(message);

    if (!parseResult || !parseResult.success) {
      return res.status(400).json({
        success: false,
        message: parseResult ? parseResult.error : 'Invalid message format',
        help: getSMSHelpText()
      });
    }

    // Create listing
    const newListing = new FishListing({
      farmer: user._id,
      species: parseResult.data.species,
      quantity: parseResult.data.quantity,
      price: parseResult.data.price,
      location: parseResult.data.location || user.location || 'Budalangi',
      description: parseResult.data.description
    });

    const listing = await newListing.save();
    const populatedListing = await FishListing.findById(listing._id).populate('farmer', 'name location phone');

    return res.json({
      success: true,
      message: 'Listing created successfully via SMS simulation',
      listing: populatedListing
    });

  } catch (error) {
    console.error('SMS simulation error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET api/sms/help
// @desc    Get SMS format help text
// @access  Public
router.get('/help', (req, res) => {
  res.json({
    format: getSMSHelpText(),
    examples: [
      'FISH Tilapia 100 250 Budalangi West',
      'FISH Catfish 50 350 Budalangi East',
      'FISH Nile-Tilapia 200 280'
    ]
  });
});

module.exports = router;
