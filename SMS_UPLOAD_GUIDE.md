# SMS Upload Guide for Farmers

This guide explains how farmers can create fish listings using SMS messages - no internet connection required!

## Overview

The Budalangi Fish Market SMS Upload feature allows farmers to create fish listings by sending a simple text message. This is perfect for areas with limited or no internet connectivity.

## How It Works

1. **Register Your Phone Number**
   - First, register on the Budalangi Fish Market app
   - Add your phone number to your farmer account profile
   - Your phone number will be verified and linked to your account

2. **Send an SMS**
   - Send a text message to the Budalangi Fish Market SMS number
   - Use the format described below
   - Your listing will be created automatically

3. **Receive Confirmation**
   - You'll receive an SMS confirmation when your listing is live
   - The confirmation includes all listing details

## SMS Format

```
FISH <species> <quantity> <price> <location>
```

### Parameters:
- **FISH**: Required keyword (case-insensitive)
- **species**: Type of fish (e.g., Tilapia, Catfish, Nile-Tilapia)
- **quantity**: Amount available in kilograms (numbers only)
- **price**: Price per kilogram in KES (numbers only)
- **location**: Your location (optional - defaults to Budalangi)

### Examples:

**Basic listing with location:**
```
FISH Tilapia 100 250 Budalangi West
```
This creates a listing for 100kg of Tilapia at KES 250/kg in Budalangi West.

**Listing without location:**
```
FISH Catfish 50 350
```
This creates a listing for 50kg of Catfish at KES 350/kg (location defaults to Budalangi).

**Multi-word species:**
```
FISH Nile-Tilapia 200 280 Budalangi Central
```
For species with multiple words, use hyphens or combine them.

**Multi-word location:**
```
FISH Tilapia 150 260 Budalangi North Village
```
Locations can have multiple words - everything after price is treated as location.

## Common Mistakes to Avoid

❌ **Wrong format:**
```
Tilapia 100 250
```
✅ **Correct format:**
```
FISH Tilapia 100 250
```
*Always start with "FISH"*

---

❌ **Missing information:**
```
FISH Tilapia 100
```
✅ **Correct format:**
```
FISH Tilapia 100 250
```
*Include species, quantity, and price*

---

❌ **Non-numeric values:**
```
FISH Tilapia hundred 250
```
✅ **Correct format:**
```
FISH Tilapia 100 250
```
*Use numbers for quantity and price*

## Testing Your SMS

Before sending a real SMS, you can test the feature:

1. Visit: `/sms-upload` on the Budalangi Fish Market website
2. Enter your registered phone number
3. Type your SMS message
4. Click "Simulate SMS Upload"
5. See if your listing would be created correctly

## Sample Phone Numbers for Testing

For demo/testing purposes, you can use these sample phone numbers:
- +254712345601 (John Otieno)
- +254723456702 (Mary Akinyi)
- +254734567803 (Peter Ouma)
- +254745678904 (Grace Adhiambo)
- +254756789005 (Samuel Wafula)
- +254767890106 (Elizabeth Nekesa)

## Benefits of SMS Upload

✅ **Works Offline** - No internet connection needed
✅ **Fast** - Create listings in seconds
✅ **Simple** - Easy-to-remember format
✅ **Reliable** - Uses standard SMS technology
✅ **Instant Confirmation** - Get immediate feedback via SMS

## Technical Implementation

### For Developers

The SMS upload system consists of:

1. **SMS Parser** (`backend/utils/smsParser.js`)
   - Validates SMS format
   - Extracts listing data
   - Returns structured data or error messages

2. **SMS Webhook** (`backend/routes/sms.js`)
   - `/api/sms/webhook` - Receives SMS from gateway (production)
   - `/api/sms/simulate` - Simulates SMS for testing
   - `/api/sms/help` - Returns format help

3. **User Model** - Extended with `phone` field
   - Phone numbers are unique and indexed
   - Used to identify farmers sending SMS

### Integrating with SMS Gateway

To connect with a real SMS gateway (e.g., Africa's Talking, Twilio):

1. **Configure webhook URL**: Point your SMS gateway to:
   ```
   POST https://your-domain.com/api/sms/webhook
   ```

2. **Expected webhook payload**:
   ```json
   {
     "from": "+254712345678",
     "text": "FISH Tilapia 100 250 Budalangi West"
   }
   ```
   Or:
   ```json
   {
     "phoneNumber": "+254712345678",
     "text": "FISH Tilapia 100 250 Budalangi West"
   }
   ```

3. **Response format**:
   ```json
   {
     "success": true,
     "response": "✅ Listing created successfully!...",
     "listingId": "507f1f77bcf86cd799439011"
   }
   ```

4. **Send response back to farmer** via SMS gateway API

## Support

If you have issues with SMS uploads:
- Ensure your phone number is registered on your farmer account
- Check that you're using the correct format (start with "FISH")
- Use numbers only for quantity and price
- Try the test simulator at `/sms-upload` first

For technical support, contact the Budalangi Fish Market support team.
