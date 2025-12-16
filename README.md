🔐 Secure CRUD Backend API

A backend REST API built using Node.js, Express, and MongoDB that implements secure CRUD operations with user ownership, authentication, and authorization.

This project focuses on real-world backend logic such as protected routes, ownership checks, and middleware-based security.

🚀 Core Features

📝 Secure CRUD (Main Feature)
- Create resources (authenticated users only)
- Fetch only own resources
- Update only own resources
- Delete only own resources
- Ownership-based authorization checks

🔐 Authentication & Authorization
- User registration
- User login
- Password hashing using bcrypt
- JWT-based authentication (cookie-based)
- Protected routes using middleware
- Forbidden access handling (403)
- 
🧠 Key Concepts Implemented
- Authentication vs Authorization
- Ownership-based access control
- Express middleware flow
- MongoDB ObjectId comparison
- Secure REST API design
- Debugging real backend issues
  
🛠 Tech Stack
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs
- cookie-parser
- 
🔐 API Endpoints

Auth
- `POST /api/auth/register`
- `POST /api/auth/login`

Posts (Protected CRUD)
- `POST /api/posts` → Create post
- `GET /api/posts` → Get logged-in user's posts
- `PUT /api/posts/:id` → Update own post
- `DELETE /api/posts/:id` → Delete own post

▶️ Run Locally

```bash
git clone <repo-url>
cd secure-crud-backend
npm install
npm run dev
