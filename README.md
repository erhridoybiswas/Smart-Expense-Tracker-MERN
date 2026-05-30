# 💰 Smart Expense Tracker Web App

A full‑stack personal finance management application built with the **MERN stack** (MongoDB, Express, React, Node.js). Track income, expenses, set monthly budgets, and visualize spending with interactive charts.

![Dashboard Screenshot](docs/dashboard.png)

## 🎯 Problem Statement
Many individuals struggle to keep track of daily expenses, leading to overspending and poor financial planning. This app provides an intuitive platform to log transactions, categorise them, and monitor budgets in real‑time.

## 🚀 Features
- 🔐 User authentication (JWT)
- 💵 Add, edit, delete income & expense transactions
- 📂 Categorise transactions (Food, Rent, Shopping, etc.)
- 📊 Interactive dashboard with summary cards, category pie chart, and monthly bar chart
- 🎯 Set monthly budgets per category with visual progress bars & alerts
- 📱 Responsive design (Tailwind CSS)
- 🛡️ Protected routes & API security

## 🧰 Tech Stack
**Frontend:** React (Vite), Tailwind CSS, Recharts, Axios, React Router DOM  
**Backend:** Node.js, Express.js, Mongoose, JWT, bcryptjs, express-validator  
**Database:** MongoDB Atlas  
**Tools:** Postman, Git

## 🏗️ Architecture
client (React) <--> Express API <--> MongoDB

text

## 📁 Folder Structure
client/ # React frontend
server/ # Express backend
config/ # DB connection
controllers/ # Route handlers
middleware/ # Auth & error
models/ # Mongoose schemas
routes/ # API endpoints
README.md


## 📡 API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login |
| GET | /api/transactions | Get user transactions |
| POST | /api/transactions | Add transaction |
| PUT | /api/transactions/:id | Update transaction |
| DELETE | /api/transactions/:id | Delete transaction |
| GET | /api/budgets | Get budgets |
| POST | /api/budgets | Set/update budget |
| GET | /api/dashboard/summary | Dashboard analytics |

## ▶️ How to Run

### Prerequisites
- Node.js (v16+)
- MongoDB (local or Atlas)
- Git

### Backend
```bash
cd server
npm install
cp .env.example .env
# Add your MONGO_URI and JWT_SECRET
npm run dev

Frontend
bash
cd client
npm install
cp .env.example .env
npm run dev
Open http://localhost:3000

🧪 Testing
Use Postman or the frontend to test all CRUD operations.

📸 Screenshots
 screenshots in the docs/ folder and reference them here

 📚 Learning Outcomes
Building a full‑stack MERN app from scratch

JWT authentication & protected routes

Designing RESTful APIs with Express & Mongoose

Data visualization with Recharts

State management with React Context API

Deploying and documenting on GitHub

🤝 Contributing
Pull requests are welcome. For major changes, please open an issue first.
