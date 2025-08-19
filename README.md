# TravelWise - MERN Stack Travel Website

A modern, full-stack travel booking website built with the MERN stack (MongoDB, Express.js, React.js, Node.js).

## Features

### Frontend (React.js)
- Modern UI/UX with responsive design
- User authentication (login/register)
- Destination browsing and search
- Filtering by categories
- Interactive components with animations

### Backend (Node.js + Express.js)
- RESTful API with CRUD operations
- JWT authentication
- Data validation
- MongoDB integration
- Error handling

### Database (MongoDB)
- User management
- Destination data
- Booking system
- Reviews and ratings

## Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB
- npm or yarn

### Installation

1. Clone the repository
2. Install backend dependencies: `npm install`
3. Install frontend dependencies: `cd client && npm install`
4. Copy `env.example` to `.env` and configure
5. Start development: `npm run dev`

### Environment Variables
```
MONGODB_URI=mongodb://localhost:27017/travelwise
JWT_SECRET=your-secret-key
PORT=5000
NODE_ENV=development
```

## Project Structure
```
travelwise/
├── client/          # React frontend
├── models/          # MongoDB models
├── routes/          # API routes
├── server.js        # Express server
└── package.json
```

## API Endpoints

### Destinations
- GET /api/destinations - Get all destinations
- GET /api/destinations/:id - Get destination by ID
- POST /api/destinations - Create destination
- PUT /api/destinations/:id - Update destination
- DELETE /api/destinations/:id - Delete destination

### Users
- POST /api/users/register - Register user
- POST /api/users/login - User login
- GET /api/users/profile - Get profile
- PUT /api/users/profile - Update profile

### Bookings
- GET /api/bookings - Get user bookings
- POST /api/bookings - Create booking
- PUT /api/bookings/:id - Update booking
- DELETE /api/bookings/:id - Cancel booking

## Technologies Used

### Frontend
- React.js, React Router, Styled Components
- Framer Motion, Axios, React Icons

### Backend
- Node.js, Express.js, MongoDB, Mongoose
- JWT, bcryptjs, express-validator

## Development

```bash
# Start both frontend and backend
npm run dev

# Start backend only
npm run server

# Start frontend only
npm run client
```

## License

MIT License 