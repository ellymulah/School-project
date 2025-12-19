// SMS Parser for Fish Listing Creation
// Expected format: FISH <species> <quantity> <price> <location>
// Example: "FISH Tilapia 100 250 Budalangi West"

/**
 * Parses an SMS message to extract fish listing data
 * @param {string} smsBody - The SMS message body
 * @returns {Object|null} - Parsed listing data or null if invalid
 */
function parseSMSListing(smsBody) {
  if (!smsBody || typeof smsBody !== 'string') {
    return null;
  }

  // Trim and normalize whitespace
  const message = smsBody.trim().replace(/\s+/g, ' ');

  // Check if message starts with FISH keyword (case-insensitive)
  if (!message.toUpperCase().startsWith('FISH ')) {
    return null;
  }

  // Split message into parts
  const parts = message.split(' ');

  // Need at least: FISH species quantity price
  if (parts.length < 4) {
    return {
      success: false,
      error: 'Invalid format. Use: FISH <species> <quantity> <price> <location>'
    };
  }

  try {
    const species = parts[1];
    const quantity = parseInt(parts[2]);
    const price = parseInt(parts[3]);
    const location = parts.slice(4).join(' ') || 'Budalangi';

    // Validate data
    if (!species || species.length < 2) {
      return {
        success: false,
        error: 'Species name is required'
      };
    }

    if (isNaN(quantity) || quantity <= 0) {
      return {
        success: false,
        error: 'Quantity must be a positive number'
      };
    }

    if (isNaN(price) || price <= 0) {
      return {
        success: false,
        error: 'Price must be a positive number'
      };
    }

    return {
      success: true,
      data: {
        species,
        quantity,
        price,
        location,
        description: `Listed via SMS on ${new Date().toLocaleDateString()}`
      }
    };
  } catch (error) {
    return {
      success: false,
      error: 'Failed to parse SMS message'
    };
  }
}

/**
 * Generates help text for SMS listing format
 * @returns {string} - Help text
 */
function getSMSHelpText() {
  return `To create a fish listing via SMS, send:
FISH <species> <quantity> <price> <location>

Example:
FISH Tilapia 100 250 Budalangi West

- Species: Type of fish (e.g., Tilapia, Catfish)
- Quantity: Amount in kg
- Price: Price per kg in KES
- Location: Your location (optional, defaults to Budalangi)`;
}

module.exports = {
  parseSMSListing,
  getSMSHelpText
};
