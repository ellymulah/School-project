# Budalangi Fish Farming Marketplace - School Project

## Project Overview

This is a full-stack web application for connecting fish farmers in Budalangi with buyers, developed as a school project. The platform enables farmers to list their fish products and buyers to browse, contact farmers, and make purchases.

## Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Available Routes](#available-routes)
- [API Endpoints](#api-endpoints)
- [Offline Mode](#offline-mode-feature)
- [SMS Upload Feature](#sms-upload-feature)
- [Development](#development)
- [Troubleshooting](#troubleshooting)

## Features

### Current Features
- 🐟 **Fish Marketplace** - Browse and search fish listings from verified farmers
- 💬 **Messaging System** - Direct communication between buyers and farmers via app and SMS
- 📊 **Dashboard** - Manage listings, orders, and messages
- 🌐 **Offline Mode** - View cached listings without internet connection
- 📱 **SMS Upload** - Farmers can create listings via text message (no internet needed)
- 📞 **Offline Contact** - Contact farmers via SMS/Call directly from the app
- 🔐 **Authentication** - User registration and login
- 📱 **Responsive Design** - Works on mobile, tablet, and desktop

## Tech Stack

### Frontend
- **React** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **shadcn/ui** - Component library
- **React Router** - Navigation
- **Axios** - HTTP client
- **Lucide React** - Icons

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or bun
- MongoDB (local or Atlas)

### Installation

1. Clone the repository:
```sh
git clone <YOUR_GIT_URL>
cd "School project"
```

2. Install frontend dependencies:
```sh
npm install
```

3. Install backend dependencies:
```sh
cd backend
npm install
cd ..
```

4. Set up environment variables:
Create a `.env` file in the `backend` directory:
```env
MONGO_URI=mongodb://localhost:27017/fish-farming
JWT_SECRET=your_secret_key_here
PORT=5001
```

### Running the Application

1. Start MongoDB:
```sh
# On macOS with Homebrew
brew services start mongodb-community

# On Linux
sudo systemctl start mongod

# On Windows
net start MongoDB
```

2. Start the backend server:
```sh
cd backend
npm run dev
```
The backend will run on http://localhost:5001

3. In a new terminal, start the frontend:
```sh
npm run dev
```
The frontend will run on http://localhost:8080

4. Open your browser and visit:
```
http://localhost:8080
```

## Project Structure

```
School project/
├── backend/                 # Backend API
│   ├── models/             # Database models
│   │   ├── User.js         # User model (farmers & buyers)
│   │   ├── FishListing.js  # Fish listing model
│   │   ├── Order.js        # Order model
│   │   └── Message.js      # Message model
│   ├── routes/             # API routes
│   │   ├── auth.js         # Authentication routes
│   │   ├── listings.js     # Fish listing routes
│   │   ├── orders.js       # Order routes
│   │   ├── messages.js     # Message routes
│   │   └── sms.js          # SMS upload routes
│   ├── utils/              # Utility functions
│   │   └── smsParser.js    # SMS message parser
│   ├── middleware/         # Auth middleware
│   └── server.js           # Entry point
├── src/                    # Frontend source
│   ├── components/         # React components
│   │   ├── ui/            # shadcn/ui components
│   │   ├── Logo.tsx       # Logo component
│   │   └── OfflineToggle.tsx # Offline mode toggle
│   ├── contexts/           # React contexts
│   │   └── OfflineContext.tsx # Offline mode provider
│   ├── pages/              # Page components
│   │   ├── LandingPage.tsx
│   │   ├── MarketplacePage.tsx
│   │   ├── SMSUploadPage.tsx
│   │   ├── MessagesPage.tsx
│   │   ├── Dashboard.tsx
│   │   └── ...
│   ├── data/              # Sample/mock data
│   │   └── sampleListings.ts
│   └── lib/               # Utilities
├── public/                # Static assets
│   └── fish-icon.svg     # Fish favicon
└── README.md             # This file
```

## Available Routes

- `/` - Landing page
- `/marketplace` - Browse fish listings
- `/prices` - View fish prices
- `/register` - User registration
- `/login` - User login
- `/messages` - View messages
- `/dashboard` - User dashboard
- `/sms-upload` - SMS upload testing and documentation

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Listings
- `GET /api/listings` - Get all fish listings
- `POST /api/listings` - Create new listing (farmers only)
- `GET /api/listings/farmer/:id` - Get farmer's listings
- `DELETE /api/listings/:id` - Delete listing

### Messages
- `GET /api/messages` - Get user messages
- `POST /api/messages` - Send message

### Orders
- `GET /api/orders` - Get user orders
- `POST /api/orders` - Create order
- `GET /api/orders/:id` - Get order details
- `PUT /api/orders/:id` - Update order status (farmers only)

### SMS Upload
- `POST /api/sms/webhook` - Webhook for SMS gateway (production)
- `POST /api/sms/simulate` - Simulate SMS upload (testing)
- `GET /api/sms/help` - Get SMS format help

---

## Offline Mode Feature

### Overview
The Fish Farming Marketplace supports **offline mode**, allowing users to view cached fish listings and information without an internet connection.

### Features

#### 1. Offline Toggle Button
- Located in the header of the Marketplace page
- Shows current connection status (Online/Offline)
- Displays a wifi icon indicator when there's no internet connection
- Click to toggle between online and offline modes

#### 2. Automatic Data Caching
- When online, the app automatically caches fish listings to localStorage
- Cached data remains valid for 24 hours
- Data is updated every time you fetch from the server while online

#### 3. Smart Fallback Strategy
The app uses a 3-tier fallback system:
1. **Online Mode**: Fetches fresh data from the server
2. **Cached Data**: Uses previously downloaded data when offline or server is unavailable
3. **Sample Listings**: Shows demo data if no cache exists (perfect for first-time offline use)

#### 4. Network Status Detection
- Automatically detects when internet connection is lost or restored
- Shows visual indicators for connection status
- Continues to work seamlessly even without internet

#### 5. Offline Messaging
- Contact farmers via SMS directly from the app
- Make phone calls using native device capabilities
- Works completely offline using `sms:` and `tel:` URI schemes

### How to Use Offline Mode

#### Enable Offline Mode:
1. Open the Marketplace page (http://localhost:8080/marketplace)
2. Click the **"Offline Mode"** button in the header
3. The app will now load cached/sample data instead of fetching from the server

#### Disable Offline Mode:
1. Click the button again to switch back to **"Online"** mode
2. Fresh data will be fetched from the server

### Use Cases

**For Farmers & Buyers in Rural Areas:**
- Browse fish listings even with poor or no internet connectivity
- View previously loaded listings offline
- Review prices and farmer information without data connection
- Contact farmers via SMS/Call without internet
- Plan purchases while offline, execute when online

**For Demonstrations:**
- Show the platform to potential users without requiring internet
- Demo the app's functionality using sample data
- Test the UI/UX without backend dependencies

**For Development:**
- Work on frontend features without running the backend
- Test offline scenarios easily
- Debug caching behavior

### Technical Details

**Cache Storage:**
- Data stored in browser's localStorage
- Key format: `offline_cache_[data_type]`
- Each cache entry includes cached data and timestamp

**Cache Duration:**
- Default: 24 hours
- Stale data is automatically ignored
- Can be manually cleared via browser dev tools

**Sample Data:**
When no cached data exists, the app provides 6 sample fish listings:
- Tilapia varieties
- Catfish varieties
- From different Budalangi locations
- Realistic pricing and quantities
- All include phone numbers for offline contact

---

## SMS Upload Feature

### Overview
Farmers can create fish listings by sending simple SMS text messages - **no internet connection required!**

### How It Works

1. **Register Your Phone Number**
   - Add your phone number to your farmer account profile
   - Your phone number will be verified and linked to your account

2. **Send an SMS**
   - Text your listing details in the correct format
   - Your listing will be created automatically

3. **Receive Confirmation**
   - Get SMS confirmation when your listing is live
   - Confirmation includes all listing details

### SMS Format

```
FISH <species> <quantity> <price> <location>
```

**Parameters:**
- **FISH**: Required keyword (case-insensitive)
- **species**: Type of fish (e.g., Tilapia, Catfish, Nile-Tilapia)
- **quantity**: Amount available in kilograms (numbers only)
- **price**: Price per kilogram in KES (numbers only)
- **location**: Your location (optional - defaults to Budalangi)

### Examples

**Basic listing with location:**
```
FISH Tilapia 100 250 Budalangi West
```
Creates: 100kg of Tilapia at KES 250/kg in Budalangi West

**Listing without location:**
```
FISH Catfish 50 350
```
Creates: 50kg of Catfish at KES 350/kg (location defaults to Budalangi)

**Multi-word species:**
```
FISH Nile-Tilapia 200 280 Budalangi Central
```
For species with multiple words, use hyphens

**Multi-word location:**
```
FISH Tilapia 150 260 Budalangi North Village
```
Locations can have multiple words

### Common Mistakes to Avoid

❌ **Wrong - Missing FISH keyword:**
```
Tilapia 100 250
```

✅ **Correct:**
```
FISH Tilapia 100 250
```

---

❌ **Wrong - Missing information:**
```
FISH Tilapia 100
```

✅ **Correct:**
```
FISH Tilapia 100 250
```

---

❌ **Wrong - Non-numeric values:**
```
FISH Tilapia hundred 250
```

✅ **Correct:**
```
FISH Tilapia 100 250
```

### Testing SMS Upload

Before sending a real SMS, test the feature:

1. Visit: http://localhost:8080/sms-upload
2. Enter a registered phone number
3. Type your SMS message
4. Click "Simulate SMS Upload"
5. See if your listing would be created correctly

**Sample Phone Numbers for Testing:**
- +254712345601 (John Otieno)
- +254723456702 (Mary Akinyi)
- +254734567803 (Peter Ouma)
- +254745678904 (Grace Adhiambo)
- +254756789005 (Samuel Wafula)
- +254767890106 (Elizabeth Nekesa)

### Benefits of SMS Upload

✅ **Works Offline** - No internet connection needed
✅ **Fast** - Create listings in seconds
✅ **Simple** - Easy-to-remember format
✅ **Reliable** - Uses standard SMS technology
✅ **Instant Confirmation** - Get immediate feedback via SMS

### Integrating with SMS Gateway

For production deployment, integrate with SMS gateway services:

**Supported SMS Gateways:**
- Africa's Talking (Recommended for Kenya)
- Twilio
- Other SMS providers with webhook support

**Webhook Configuration:**
Point your SMS gateway to:
```
POST https://your-domain.com/api/sms/webhook
```

**Expected Webhook Payload:**
```json
{
  "from": "+254712345678",
  "text": "FISH Tilapia 100 250 Budalangi West"
}
```

**Response Format:**
```json
{
  "success": true,
  "response": "✅ Listing created successfully!...",
  "listingId": "507f1f77bcf86cd799439011"
}
```

---

## Development

### Frontend Development
```sh
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

### Backend Development
```sh
cd backend
npm run dev          # Start with nodemon (auto-reload)
npm start           # Start without auto-reload
```

## Building for Production

1. Build the frontend:
```sh
npm run build
```

2. The built files will be in the `dist` directory

3. For backend, ensure environment variables are properly set in production

## Features Roadmap

- [x] SMS listing upload
- [x] Offline mode with caching
- [x] Offline contact via SMS/Call
- [ ] Payment integration
- [ ] Order tracking system
- [ ] Rating and review system
- [ ] Advanced search and filters
- [ ] Email notifications
- [ ] Progressive Web App (PWA) support
- [ ] Image upload for fish listings
- [ ] Analytics dashboard
- [ ] Offline message queue with sync
- [ ] Service Worker for true offline PWA

## Contributing

This is a school project. If you'd like to contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running: `mongosh` or `mongo`
- Check connection string in `.env`
- Verify port 27017 is not in use

### Port Already in Use
- Backend (5001): `lsof -ti:5001 | xargs kill -9`
- Frontend (8080): `lsof -ti:8080 | xargs kill -9`

### Dependencies Issues
```sh
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Errors
If you see TypeScript deprecation warnings:
- The project uses `ignoreDeprecations: "5.0"` in tsconfig.app.json
- Strict type checking is disabled for development ease

### SMS Upload Not Working
- Ensure phone number is registered in User model
- Check SMS format (must start with "FISH")
- Use numbers only for quantity and price
- Test with simulation endpoint first

### Offline Mode Not Showing Data
- Clear browser cache and localStorage
- Reload the page while online to cache data
- Sample listings will show if no cache exists

## Browser Support

Works on all modern browsers that support:
- localStorage API
- Online/Offline events
- ES6+ JavaScript
- Modern CSS (Grid, Flexbox)

## License

This project is created for educational purposes as part of a school assignment.

## Acknowledgments

- Fish farmers of Budalangi, Busia County
- shadcn/ui for the component library
- Lucide for the icon set
- The open-source community

## Contact

For questions or support related to this school project, please contact your instructor or teaching assistant.

---

## Quick Reference

### Default Credentials (Development)
Create via `/register` route

### Default Ports
- Frontend: http://localhost:8080
- Backend: http://localhost:5001
- MongoDB: mongodb://localhost:27017

### Key Files
- Frontend Entry: `src/main.tsx`
- Backend Entry: `backend/server.js`
- Offline Context: `src/contexts/OfflineContext.tsx`
- SMS Parser: `backend/utils/smsParser.js`
- Sample Data: `src/data/sampleListings.ts`
