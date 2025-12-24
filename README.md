# 🔐 MERN Authentication Backend (JWT)

A clean and beginner‑friendly **MERN backend-only authentication system** using **Node.js, Express, MongoDB, JWT, and bcrypt**.

This project covers:

* User Register
* User Login
* JWT Token Generation
* Protected Routes using Middleware

---

## 📂 Project Structure

```
mern-auth-backend/
│
├── config/
│   └── db.js
│
├── controllers/
│   └── authController.js
│
├── middleware/
│   └── authMiddleware.js
│
├── models/
│   └── userModel.js
│
├── routes/
│   └── authRoute.js
│
├── .env
├── server.js
├── package.json
```

---

## ⚙️ Tech Stack

* Node.js
* Express.js
* MongoDB + Mongoose
* JWT (jsonwebtoken)
* bcryptjs
* dotenv
* cors

---

## 📦 Installation

```bash
npm install
```

or

```bash
npm install express mongoose jsonwebtoken bcryptjs dotenv cors
```

---

## 🔑 Environment Variables (`.env`)

Create a `.env` file in the root directory:

```env
PORT=5000
MONGO_URL=mongodb://127.0.0.1:27017/mern_auth
JWT_SECRET_KEY=your_super_secret_key
JWT_EXPIRE_TIME=1d
```

⚠️ **Do not push `.env` to GitHub**

---

## ▶️ Run the Server

```bash
npm run dev
```

or

```bash
nodemon server.js
```

---

## 🔐 Authentication Flow

```
Register → Login → JWT Token
                ↓
        Authorization Header
                ↓
        Protected Routes
```

---

## 📌 API Endpoints

### ✅ Register User

**POST** `/api/auth/register`

```json
{
  "name": "Raja",
  "email": "being@gmail.com",
  "password": "123456"
}
```

---

### ✅ Login User

**POST** `/api/auth/login`

```json
{
  "email": "being@gmail.com",
  "password": "123456"
}
```

**Response**

```json
{
  "success": true,
  "token": "JWT_TOKEN_HERE"
}
```

---

### 🔒 Protected Home Route

**GET** `/api/auth/home`

#### Headers (Postman / Frontend)

```
Authorization: Bearer JWT_TOKEN_HERE
```

**Response**

```json
{
  "message": "Welcome to protected route"
}
```

---

## 🧠 JWT Middleware Logic

* Extract token from `Authorization` header
* Remove `Bearer`
* Verify token using secret key
* Decode user ID
* Fetch user from database
* Attach user to `req.user`
* Allow or block request

---

## ❗ Common Errors & Fixes

### ❌ Not Auth Token

* Token not sent in headers
* Fix: Add `Authorization: Bearer <token>`

### ❌ Invalid Token

* Token expired or secret mismatch
* Fix: Login again

---

## 🧪 Testing with Postman

1. Call **Login API**
2. Copy token from response
3. Go to Headers tab
4. Add:

```
Authorization → Bearer <token>
```

---

## 🎯 Interview Ready Explanation

> JWT is used for stateless authentication. The token is generated on login, stored on client side, and verified on every protected request using middleware.

---

## 🚀 Future Improvements

* Refresh Token
* Role-based Authorization
* Cookie-based JWT (httpOnly)
* Rate limiting
* Deployment (AWS / Render)

---

## 👨‍💻 Author

**Raj Kumar Parida**
MERN & Android Developer

---

⭐ If this helped you, give the repo a star!
