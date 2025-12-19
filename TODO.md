# TODO List for Adding Backend Features to Fish Farming Website

## Backend Setup
- [x] Create backend/package.json
- [ ] Create backend/server.js (main Express server)
- [ ] Create backend/models/User.js
- [ ] Create backend/models/FishListing.js
- [ ] Create backend/models/Order.js
- [ ] Create backend/models/Message.js
- [ ] Create backend/routes/auth.js (register/login)
- [ ] Create backend/routes/listings.js (CRUD for fish listings)
- [ ] Create backend/routes/orders.js (CRUD for orders)
- [ ] Create backend/routes/messages.js (CRUD for messages)
- [ ] Create backend/middleware/auth.js (JWT authentication middleware)
- [ ] Install backend dependencies (npm install in backend/)

## Frontend Updates
- [ ] Add proxy to vite.config.ts for backend connection
- [ ] Create src/pages/Dashboard.tsx (farmer dashboard)
- [ ] Create src/pages/Listings.tsx (manage listings)
- [ ] Create src/components/MessagingForm.tsx (send messages)
- [ ] Update src/App.tsx for new routes
- [ ] Connect frontend to APIs (fetch/ axios for auth, listings, messages)

## Testing and Launch
- [ ] Run backend (npm run dev)
- [ ] Run frontend (npm run dev)
- [ ] Test authentication (register/login)
- [ ] Test fish listings CRUD
- [ ] Test messaging
- [ ] Test orders
- [ ] Launch both servers
