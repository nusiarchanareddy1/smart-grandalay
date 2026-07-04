# LibraSmart – Smart Library Management System

A production-ready digital library management system built for hackathons. LibraSmart replaces manual library operations with a modern web application where students can search, borrow, and return books, while librarians manage the complete inventory.

![Tech Stack](https://img.shields.io/badge/React-18-blue) ![Node.js](https://img.shields.io/badge/Node.js-Express-green) ![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green)

## Features

### Authentication
- Student Registration & Login
- Admin Login
- JWT Authentication with bcrypt password hashing
- Protected Routes & Role-based access

### Admin Dashboard
- Total Books, Available, Issued, Returned, Overdue stats
- Total Students count
- Most Borrowed Book
- Recent Activities feed
- Category distribution charts (Recharts)

### Book Management
- Add, Edit, Delete books
- Search by title, author, ISBN
- Filter by category and author
- Google Books API auto-fill via ISBN
- Book cover, description, quantity tracking

### Student Dashboard
- Browse and search books
- Borrow and return books
- Borrow history with due dates
- Overdue tracking with fines
- In-app notifications
- Student profile

### Notification System
- Book issued / returned alerts
- Upcoming due date reminders
- Overdue notifications

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, CSS3, JavaScript (ES6), React.js, React Router, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB (MongoDB Atlas) |
| Auth | JWT + bcrypt |
| Charts | Recharts |
| Deploy | Vercel (Frontend), Render (Backend) |

## Project Structure

```
librasmart/
├── client/          # React frontend (Vite)
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── hooks/
│       ├── services/
│       └── context/
└── server/          # Express backend
    ├── controllers/
    ├── models/
    ├── routes/
    ├── middleware/
    ├── config/
    └── utils/
```

## Installation

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (or local MongoDB)
- npm or yarn

### 1. Clone & Install

```bash
# Backend
cd server
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret

# Frontend
cd ../client
npm install
cp .env.example .env
```

### 2. Seed Admin User

```bash
cd server
node scripts/seedAdmin.js
```

Default admin credentials:
- **Email:** admin@librasmart.com
- **Password:** admin123

### 3. Run Backend

```bash
cd server
npm run dev
```

Server runs at `http://localhost:5000`

### 4. Run Frontend

```bash
cd client
npm run dev
```

App runs at `http://localhost:5173`

## Environment Variables

### Server (`server/.env`)

```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/librasmart
JWT_SECRET=your_super_secret_jwt_key_here
PORT=5000
GOOGLE_BOOKS_API=https://www.googleapis.com/books/v1/volumes?q=isbn:
CLIENT_URL=http://localhost:5173
```

### Client (`client/.env`)

```env
VITE_API_URL=http://localhost:5000/api
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Student registration |
| POST | `/api/auth/login` | Login (pass `role: "student"` or `"admin"`) |
| GET | `/api/books` | Get all books |
| GET | `/api/books/search?q=&category=&author=` | Search books |
| GET | `/api/books/isbn/:isbn` | Fetch book from Google Books API |
| POST | `/api/books` | Add book (admin) |
| PUT | `/api/books/:id` | Update book (admin) |
| DELETE | `/api/books/:id` | Delete book (admin) |
| POST | `/api/borrow` | Borrow a book |
| PUT | `/api/return` | Return a book |
| GET | `/api/student/books` | Student borrow history |
| GET | `/api/dashboard/admin` | Admin dashboard stats |
| GET | `/api/dashboard/student` | Student dashboard stats |
| GET | `/api/notifications` | Get notifications |

## Deployment

### Backend – Render

1. Create a new **Web Service** on [Render](https://render.com)
2. Connect your GitHub repo
3. Set **Root Directory** to `server`
4. Build Command: `npm install`
5. Start Command: `npm start`
6. Add environment variables from `server/.env.example`
7. Update `CLIENT_URL` to your Vercel frontend URL

### Frontend – Vercel

1. Import project on [Vercel](https://vercel.com)
2. Set **Root Directory** to `client`
3. Framework Preset: **Vite**
4. Add environment variable:
   - `VITE_API_URL` = `https://your-render-app.onrender.com/api`
5. Deploy

### MongoDB Atlas

1. Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a database user
3. Whitelist IP `0.0.0.0/0` (for cloud deployment)
4. Copy connection string to `MONGO_URI`

## Usage Guide

1. **Admin:** Login at `/login/admin` → Add books via ISBN auto-fill → Monitor dashboard
2. **Student:** Register at `/register` → Browse books → Borrow → Return before due date
3. **ISBN Lookup:** Enter ISBN on Add Book page → Click "Fetch from Google Books"

## License

MIT – Built for Hackathon 2026
