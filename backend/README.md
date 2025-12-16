# Task Management Web Application - Backend

## Features
- User registration and login (JWT authentication)
- Role-based access control (Admin/User)
- Task CRUD operations
- Admin can view all users and all tasks
- Normal users can manage only their own tasks

## Tech Stack
- Node.js, Express.js
- MongoDB, Mongoose
- JWT, bcryptjs

## Setup Instructions

1. **Install dependencies:**
   ```bash
   cd backend
   npm install
   ```
2. **Configure environment variables:**
   - Edit `.env` file with your MongoDB URI and JWT secret.
3. **Start MongoDB locally** (default URI: `mongodb://localhost:27017/taskmanager`)
4. **Run the server:**
   ```bash
   npm run dev
   ```
   The server will run on `http://localhost:5000` by default.

## API Endpoints
- `POST /api/register` - Register a new user
- `POST /api/login` - Login and get JWT token
- `GET /api/tasks` - Get tasks (admin: all, user: own)
- `POST /api/tasks` - Create a task
- `PUT /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Delete a task
- `GET /api/tasks/users/all` - (Admin only) Get all users
