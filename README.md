# Task Management Web Application

A full-stack web app for managing tasks with authentication and role-based access control.

## Features
- User registration and login (JWT)
- Admin and Normal User roles
- Admin: manage all tasks and users
- User: manage own tasks
- Task CRUD, search, filter

## Tech Stack
- Backend: Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs
- Frontend: React.js, Axios, React Router DOM

## Setup Instructions

### Backend
1. `cd backend`
2. `npm install`
3. Configure `.env` (see sample in backend folder)
4. Start MongoDB locally
5. `npm run dev`

### Frontend
1. `cd frontend`
2. `npm install`
3. Configure `.env` (see sample in frontend folder)
4. `npm start`

- Backend runs on `http://localhost:5000`
- Frontend runs on `http://localhost:3000`

## Folder Structure
- `backend/` - Node.js/Express API
- `frontend/` - React.js app

---

**Simple UI, production-ready code, and clear instructions included.**
