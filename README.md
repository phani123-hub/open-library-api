# Open Library API Clone

A beginner-friendly full-stack application built with Node.js, Express, MongoDB, Mongoose, JWT, bcrypt, and vanilla JavaScript.

## Features
- User registration and login
- JWT-based protected routes
- Author CRUD
- Book CRUD
- Search by title and author
- Filter by subject
- Server-side pagination
- Responsive frontend pages

## Project Structure
- backend/: Express server, models, routes, middleware, controllers
- frontend/: HTML, CSS, and JavaScript pages

## Setup
1. Install dependencies
   ```bash
   cd backend
   npm install
   ```
2. Start MongoDB locally
3. Start the server
   ```bash
   npm start
   ```
4. Open the app at http://localhost:5000

## Environment
Create a .env file in the backend folder with:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/open-library-api-clone
JWT_SECRET=your-secret-key
```

## Sample API Requests
### Register
```http
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "username": "demo",
  "email": "demo@example.com",
  "password": "password123"
}
```

### Login
```http
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "demo@example.com",
  "password": "password123"
}
```

### Get Authors
```http
GET http://localhost:5000/api/authors
Authorization: Bearer <token>
```

### Get Books
```http
GET http://localhost:5000/api/books?page=1&limit=5
Authorization: Bearer <token>
```
