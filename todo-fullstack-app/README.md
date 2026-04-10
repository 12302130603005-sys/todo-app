# Full Stack Todo Application

A complete Todo app built with React, Express, MongoDB, and JWT authentication.

## Features
- User registration and login
- JWT protected routes
- Create, read, update, and delete tasks
- Search, sort, and filter tasks
- Loading indicators and toast notifications
- Environment variable support

## Project Structure
- `frontend/` React client built with Vite
- `backend/` Express API with MongoDB and Mongoose

## Quick Start
### Backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

### Frontend
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

## Default URLs
- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`
- Health Check: `http://localhost:5000/api/health`

## Environment Variables
### backend/.env
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret
CLIENT_URL=http://localhost:5173
```

### frontend/.env
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

## API Endpoints
### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

### Tasks
- `GET /api/tasks?search=&sort=&status=`
- `POST /api/tasks`
- `PUT /api/tasks/:id`
- `DELETE /api/tasks/:id`

## Suggested Deployment
- Frontend: Vercel / Netlify
- Backend: Render / Railway
- Database: MongoDB Atlas
