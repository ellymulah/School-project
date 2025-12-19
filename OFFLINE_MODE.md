# Offline Mode Feature

## Overview
The Fish Farming Marketplace now supports **offline mode**, allowing users to view cached fish listings and information without an internet connection.

## Features

### 1. **Offline Toggle Button**
- Located in the header of the Marketplace page
- Shows current connection status (Online/Offline)
- Displays a wifi icon indicator when there's no internet connection
- Click to toggle between online and offline modes

### 2. **Automatic Data Caching**
- When online, the app automatically caches fish listings to localStorage
- Cached data remains valid for 24 hours
- Data is updated every time you fetch from the server while online

### 3. **Smart Fallback Strategy**
The app uses a 3-tier fallback system:
1. **Online Mode**: Fetches fresh data from the server
2. **Cached Data**: Uses previously downloaded data when offline or server is unavailable
3. **Sample Listings**: Shows demo data if no cache exists (perfect for first-time offline use)

### 4. **Network Status Detection**
- Automatically detects when internet connection is lost or restored
- Shows visual indicators for connection status
- Continues to work seamlessly even without internet

## How to Use

### Enable Offline Mode:
1. Open the Marketplace page (http://localhost:8080/marketplace)
2. Click the **"Offline Mode"** button in the header
3. The app will now load cached/sample data instead of fetching from the server

### Disable Offline Mode:
1. Click the button again to switch back to **"Online"** mode
2. Fresh data will be fetched from the server

## Use Cases

### For Farmers & Buyers in Rural Areas:
- Browse fish listings even with poor or no internet connectivity
- View previously loaded listings offline
- Review prices and farmer information without data connection
- Plan purchases while offline, execute when online

### For Demonstrations:
- Show the platform to potential users without requiring internet
- Demo the app's functionality using sample data
- Test the UI/UX without backend dependencies

### For Development:
- Work on frontend features without running the backend
- Test offline scenarios easily
- Debug caching behavior

## Technical Details

### Cache Storage
- Data stored in browser's localStorage
- Key format: `offline_cache_[data_type]`
- Each cache entry includes:
  - Cached data
  - Timestamp (for staleness checking)

### Cache Duration
- Default: 24 hours
- Stale data is automatically ignored
- Can be manually cleared via browser dev tools

### Sample Data
When no cached data exists, the app provides 6 sample fish listings:
- Tilapia varieties
- Catfish varieties
- From different Budalangi locations
- Realistic pricing and quantities

## Routes with Offline Support

Currently supported:
- ✅ `/marketplace` - Fish Marketplace page

Coming soon:
- 🔄 `/messages` - Messages page
- 🔄 `/dashboard` - Dashboard page
- 🔄 `/prices` - Prices page

## Error Messages

- **"Viewing sample listings (offline demo)"** - Using demo data, no cache available
- **"Using cached data. Unable to connect to server."** - Using previously downloaded data
- **"Using sample listings. Unable to connect to server."** - Fallback to demo when both API and cache fail

## Browser Support

Works on all modern browsers that support:
- localStorage API
- Online/Offline events
- ES6+ JavaScript

## Future Enhancements

- [ ] Service Worker for true offline PWA experience
- [ ] Offline message queue (send messages when back online)
- [ ] Sync indicator showing what data needs updating
- [ ] Manual cache refresh button
- [ ] Cache size management
- [ ] Offline form submissions with sync queue
