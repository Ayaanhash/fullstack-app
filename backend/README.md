# GymVerse Backend API

Complete backend API for the GymVerse gym management system with MongoDB database.

## 🚀 Server Status
✅ **Backend is running on:** `http://localhost:5000`
✅ **Frontend is running on:** `http://localhost:3020`

---

## 📋 Features

### ✅ Authentication & Authorization
- User registration with password hashing (bcrypt)
- JWT token-based authentication
- Role-based access control (user, trainer, admin)
- Password update functionality

### ✅ User Management
- User profiles with fitness stats
- Badges and achievements tracking
- Points, levels, and ranks system
- Weekly goals tracking (workouts, calories, water intake)

### ✅ Class Management
- Browse all fitness classes
- Filter by type, difficulty, trainer
- Class scheduling with multiple sessions
- Real-time enrollment tracking

### ✅ Booking System
- Book classes with enrollment limits
- View personal bookings
- Update booking status (confirmed/cancelled/completed)
- Prevent overbooking

### ✅ Trainer Profiles
- Trainer information and specialties
- Ratings and reviews
- Availability schedules
- Session pricing

### ✅ Workout Library
- Video workout collection
- Search and filter functionality
- View tracking and analytics
- Ratings and categories

### ✅ Membership Plans
- Multiple tier plans (Basic, Pro, Elite, VIP)
- Monthly and yearly billing
- Plan subscription management

### ✅ Leaderboard
- User rankings by points
- Workout count and streak tracking
- Top 50 performers

---

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB (via Mongoose)
- **Authentication:** JWT (jsonwebtoken) + bcrypt
- **Validation:** express-validator
- **Security:** CORS enabled
- **Environment:** dotenv

---

## 📁 Project Structure

\`\`\`
backend/
├── controllers/
│   └── authController.js       # Authentication logic
├── middleware/
│   └── auth.js                 # JWT verification middleware
├── models/
│   ├── User.js                 # User schema
│   ├── Class.js                # Class schema
│   ├── Trainer.js              # Trainer schema
│   ├── Booking.js              # Booking schema
│   └── Workout.js              # Workout schema
├── routes/
│   ├── auth.js                 # Authentication routes
│   ├── users.js                # User routes
│   ├── classes.js              # Class routes
│   ├── trainers.js             # Trainer routes
│   ├── bookings.js             # Booking routes
│   ├── memberships.js          # Membership routes
│   ├── workouts.js             # Workout routes
│   ├── reviews.js              # Review routes
│   └── leaderboard.js          # Leaderboard routes
├── .env                        # Environment variables
├── server.js                   # Main server file
└── package.json                # Dependencies
\`\`\`

---

## 🔌 API Endpoints

### Authentication
\`\`\`
POST   /api/auth/register       - Register new user
POST   /api/auth/login          - Login user
GET    /api/auth/me             - Get current user (Protected)
PUT    /api/auth/updatepassword - Update password (Protected)
\`\`\`

### Users
\`\`\`
GET    /api/users/profile       - Get user profile (Protected)
PUT    /api/users/profile       - Update profile (Protected)
GET    /api/users/stats         - Get user statistics (Protected)
\`\`\`

### Classes
\`\`\`
GET    /api/classes             - Get all classes
GET    /api/classes/:id         - Get single class
POST   /api/classes             - Create class (Protected)
\`\`\`

### Trainers
\`\`\`
GET    /api/trainers            - Get all trainers
GET    /api/trainers/:id        - Get single trainer
\`\`\`

### Bookings
\`\`\`
GET    /api/bookings            - Get user bookings (Protected)
POST   /api/bookings            - Create booking (Protected)
PUT    /api/bookings/:id        - Update booking (Protected)
\`\`\`

### Memberships
\`\`\`
GET    /api/memberships/plans   - Get all plans
POST   /api/memberships/subscribe - Subscribe to plan (Protected)
\`\`\`

### Workouts
\`\`\`
GET    /api/workouts            - Get all workouts (with filters)
GET    /api/workouts/:id        - Get single workout
\`\`\`

### Leaderboard
\`\`\`
GET    /api/leaderboard         - Get top 50 users
\`\`\`

### Health Check
\`\`\`
GET    /api/health              - Server health status
\`\`\`

---

## 🔒 Protected Routes

Protected routes require JWT token in Authorization header:
\`\`\`
Authorization: Bearer <your_jwt_token>
\`\`\`

---

## 💾 Database Setup

### MongoDB Connection
The app connects to MongoDB at: \`mongodb://localhost:27017/gymverse\`

### Required: Install MongoDB
1. Download MongoDB Community Server from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Install and start MongoDB service
3. MongoDB will run on default port 27017

### Alternative: Use MongoDB Atlas (Cloud)
Update \`.env\` file:
\`\`\`
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/gymverse
\`\`\`

---

## 📝 Example API Usage

### Register User
\`\`\`bash
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
\`\`\`

### Login
\`\`\`bash
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
\`\`\`

### Get Classes
\`\`\`bash
GET http://localhost:5000/api/classes
\`\`\`

### Book Class (Protected)
\`\`\`bash
POST http://localhost:5000/api/bookings
Authorization: Bearer <your_token>
Content-Type: application/json

{
  "class": "class_id_here",
  "sessionDate": "2024-12-10",
  "sessionTime": "07:00 AM"
}
\`\`\`

---

## 🎯 Next Steps

### To fully connect frontend to backend:
1. ✅ Backend is running on `http://localhost:5000`
2. ✅ Frontend is running on `http://localhost:3020`
3. 📝 Update frontend API calls to use `http://localhost:5000/api`
4. 💾 Install and start MongoDB (if not already installed)
5. 🔄 Create seed data for trainers, classes, and workouts

---

## 🛑 Important Notes

- **MongoDB Required:** Backend needs MongoDB running to work properly
- **JWT Secret:** Change `JWT_SECRET` in `.env` for production
- **CORS:** Currently allows requests from `http://localhost:3020`
- **Data:** Database starts empty - need to seed initial data for trainers/classes

---

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is installed and running
- Check connection string in `.env`
- Use MongoDB Compass to verify connection

### Port Already in Use
- Change `PORT` in `.env` file
- Kill process using port 5000: `netstat -ano | findstr :5000`

---

**Backend is ready and running! 🎉**
