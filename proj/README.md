# Scalable REST API with Authentication, RBAC, and Task CRUD

This project includes:
- Node.js + Express backend
- MongoDB database using Mongoose
- JWT authentication
- Role-based access control (user/admin)
- Task CRUD APIs
- React frontend for testing the APIs
- Swagger API documentation

## Project Structure

- `backend/` - Express API
- `frontend/` - React UI
- `docker-compose.yml` - optional MongoDB + app containers

## Backend Setup

1. Go to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in `backend/` using the values from the root `.env.example`.
4. Make sure MongoDB is running locally on port `27017`, or update `MONGO_URI` to your MongoDB Atlas/local URI.
5. Start the backend:
   ```bash
   npm run dev
   ```

Backend runs on `http://localhost:5000`.

## Frontend Setup

1. Go to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the frontend:
   ```bash
   npm start
   ```

Frontend runs on `http://localhost:3000`.

## API Docs

Swagger docs: `http://localhost:5000/api-docs`

## Health Check

`http://localhost:5000/health`

## Example Backend .env

```env
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
JWT_SECRET=your_jwt_secret_key
MONGO_URI=mongodb://127.0.0.1:27017/scalable_api_db
```

## Scalability Note

This codebase is structured by modules so new features can be added cleanly. For future scaling, authentication, task management, and notifications can be split into separate services. MongoDB can be hosted as a managed cluster, API responses can be cached with Redis, and the backend can be scaled horizontally behind a load balancer.
