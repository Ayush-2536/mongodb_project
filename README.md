# 🚀 Task Manager (Full Stack Project)

A scalable full-stack Task Manager application built with **Node.js, Express, MongoDB, and React**.
This project demonstrates secure authentication, role-based access control, and complete CRUD operations.

---

## 🔥 Features

### 🔹 Backend

* User Registration & Login (JWT Authentication)
* Password Hashing (bcrypt)
* Role-Based Access (User / Admin)
* CRUD APIs for Tasks
* Input Validation & Error Handling
* RESTful API Design
* API Documentation (Swagger)

### 🔹 Frontend

* Built with React.js
* Login & Registration UI
* Protected Dashboard
* Create, Update, Delete Tasks
* Task Status & Priority Management
* Real-time feedback (success/error messages)

---

## 🛠️ Tech Stack

* **Frontend:** React.js
* **Backend:** Node.js, Express.js
* **Database:** MongoDB
* **Authentication:** JWT
* **API Docs:** Swagger

---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repository

```bash
git clone <your-repo-link>
cd proj
```

---

### 2️⃣ Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:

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

---

### 3️⃣ Frontend Setup

```bash
cd frontend
npm install
npm start
```

---

## 🌐 API Endpoints

### Authentication

* `POST /api/auth/register`
* `POST /api/auth/login`

### Tasks

* `GET /api/tasks`
* `POST /api/tasks`
* `PUT /api/tasks/:id`
* `DELETE /api/tasks/:id`

---

## 📚 API Documentation

Swagger Docs available at:

```text
http://localhost:5000/api-docs
```

---

## 💚 Health Check

```text
http://localhost:5000/health
```

---

## 📊 Project Highlights

* Clean modular architecture
* Secure authentication system
* Role-based authorization
* Scalable backend structure
* Full-stack integration

---

## 🚀 Scalability Notes

This project is designed with scalability in mind:

* Modular architecture for easy feature expansion
* Can be extended into microservices
* MongoDB allows flexible schema design
* Can integrate caching (Redis) for performance
* Ready for containerization (Docker)
* Can be deployed with load balancing

---

## 🔮 Future Improvements

* Pagination & Filtering
* Notifications system
* File uploads
* Real-time updates (WebSockets)
* Cloud deployment

---

## 👨‍💻 Author

**Ayush Nalawade**

---

⭐ This project was built as part of a backend development assignment to demonstrate scalable API design and full-stack integration.
