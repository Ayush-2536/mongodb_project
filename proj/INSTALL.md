# Installation Guide

## Prerequisites
- Node.js 18+
- npm
- MongoDB Community Server running locally, or a MongoDB Atlas URI

## Quick Start

### Backend
```bash
cd backend
npm install
```

Create `backend/.env`:
```env
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
JWT_SECRET=your_jwt_secret_key
MONGO_URI=mongodb://127.0.0.1:27017/scalable_api_db
```

Run backend:
```bash
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm start
```

## Optional Docker
If Docker is available:
```bash
docker compose up --build
```
This starts MongoDB, backend, and frontend.
