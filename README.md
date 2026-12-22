# Node.js Authentication System

A backend authentication system built using Node.js, Express.js, MongoDB and JWT.

## Features

- User Registration
- User Login
- Password Hashing using bcrypt
- JWT Authentication
- HTTP-only Cookie Authentication
- Authentication Middleware
- Protected Routes
- User Logout

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token
- bcrypt
- dotenv

## Installation

```bash
git clone YOUR_REPOSITORY_URL
cd Node-Authentication-System
npm install
```

Create a `.env` file:

```env
PORT=3000
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_secret_key
NODE_ENV=development
```

## Run Project

```bash
npx nodemon server.js
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |
| POST | /api/auth/logout | Logout user |
| GET | /api/profile | Protected profile |

## Author

Ankit Kumar
