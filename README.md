# Smart Voting Application

A full-stack secure voting application built with the MERN stack (MongoDB, Express, React, Node.js).

## 🚀 Quick Start

The application is already set up. You need two terminals to run the full stack.

### 1. Backend (Server)
Runs on `http://localhost:5000`

```bash
cd backend
npm install
node seed.js  # (Optional) Resets candidates
npx nodemon server.js
```

### 2. Frontend (Client)
Runs on `http://localhost:5173`

```bash
cd frontend
npm install
npm run dev
```

## 📂 Project Structure

- **`/backend`**: API Server & Database Models
  - `server.js`: Main entry point
  - `/models`: Database schemas (Vote, Candidate)
  - `/routes`: API endpoints
- **`/frontend`**: React Application
  - `/src/pages`: Home, Vote, Results pages
  - `/src/components`: Reusable UI components

## 🛠 Tech Stack

- **Frontend**: React, Vite, Framer Motion, CSS Modules
- **Backend**: Node.js, Express
- **Database**: MongoDB
