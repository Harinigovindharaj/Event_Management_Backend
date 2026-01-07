# 🎟️ Event Management Backend API

A scalable **Event Management Backend** built with **Node.js, Express, and MongoDB**, supporting secure authentication, role-based access, complex events (fest-style), team registrations, ticketing, and business constraints.

This project is built step-by-step with a focus on **real-world backend engineering practices**.

---

## 🚀 Features

### 🔐 Authentication & Authorization
- JWT-based authentication (Access & Refresh tokens)
- Secure password hashing using bcrypt
- Role-based access control (Admin / User)
- Protected routes & admin-only operations

---

### 📅 Event Management
- Create, update, delete events (Admin)
- Fest-style events (Main event with multiple sub-events)
- Event registration with unique ticket generation
- Registration count tracking (no sensitive data leakage)

---

### 👥 Team Registration
- Team-based event participation
- Configurable min/max team size per event
- One leader per team
- Prevent duplicate or multiple registrations per event
- Strict business rule enforcement

---

### 🎫 Ticket System
- Unique ticket generated per registration
- Ticket linked to user & event
- Scalable design using separate Ticket collection

---

## 🛠️ Tech Stack

| Layer | Technology |
|-----|-----------|
Backend | Node.js, Express.js |
Database | MongoDB, Mongoose |
Auth | JWT, bcrypt |
Validation | Joi |
Security | dotenv, cookie-parser |
Dev Tools | Nodemon, Postman |
Version Control | Git, GitHub |

---

## ⚙️ Environment Variables

Create a `.env` file in the root directory:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/eventdb

JWT_SECRET=your_access_secret
JWT_REFRESH_SECRET=your_refresh_secret

NODE_ENV=development
```

## ▶️ Running the Project

### Install dependencies
```bash
npm install
```
Run in development mode
```
npm run dev
```
Run in production mode
```
npm start
```
---
## 🔑 API Overview
Auth

POST /api/auth/register

POST /api/auth/login

POST /api/auth/refresh

POST /api/auth/logout

Events

POST /api/events (Admin)

POST /api/events/fest (Admin)

POST /api/events/fest/:festId/event (Admin)

GET /api/events

GET /api/events/fest/:festId

Team Registration

POST /api/events/:eventId/team
---

## 🧠 Key Design Decisions

No ObjectId leakage in public APIs

Separate collections for scalability (Event, Team, Ticket)

Business logic enforced at controller level

Atomic updates using $inc for registrations count

Clean separation of concerns (routes, controllers, models)
---

## 🧪 Testing

API tested using Postman

Covers success & failure scenarios

Validations for all critical inputs
---

## 📈 Learning Outcomes

This project demonstrates:

Secure backend authentication

Real-world data modeling

Business rule enforcement

Scalable MongoDB schema design

Clean REST API practices
---

## 👤 Author

Built by Harini
Backend-focused learning project 🚀


---



