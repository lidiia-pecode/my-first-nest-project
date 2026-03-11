# Users Management System

A full-stack application designed for managing a community of users. This project features a robust **NestJS** backend integrated with **PostgreSQL** and a modern, responsive **React** frontend.

## 🚀 Project Overview

This system allows users to view a list of community members, add new users with specific validations, and remove them. The UI is built with a focus on clean aesthetics and real-time updates without page refreshes.

### Key Features

- **CRUD Operations**: Full cycle of creating, reading, and deleting users.
- **Validation**: Backend DTO validation (e.g., bio length constraints) with frontend error feedback.
- **Modern UI**: Responsive card-based layout with smooth transitions and hover effects.
- **RESTful API**: Scalable backend architecture using NestJS and TypeORM.

---

## 🛠 Tech Stack

### Backend

- **Framework**: NestJS
- **ORM**: TypeORM
- **Database**: PostgreSQL
- **Validation**: class-validator / class-transformer

### Frontend

- **Library**: React
- **Styling**: Vanilla CSS (Modern CSS variables and Grid)
- **State Management**: React Hooks (useState, useEffect, useCallback)

---

## 📁 Project Structure

```text
.
├── src/                # Backend (NestJS)
│   ├── users/          # Users Module logic
│   │   ├── dtos/       # Data Transfer Objects (Validation)
│   │   ├── entities/   # TypeORM Database Entities
│   │   ├── users.controller.ts
│   │   ├── users.service.ts
│   │   └── users.module.ts
│   ├── main.ts         # App entry point & CORS config
│   └── app.module.ts   # Database connection setup
├── client/             # Frontend (React)
│   ├── src/
│   │   ├── UserForm/   # Component for adding users
│   │   ├── UserList/   # Component for displaying/deleting users
│   │   ├── api.js      # Fetch API service layer
│   │   └── App.js      # Main state orchestration
└── README.md           # Documentation
```

---

## ⚙️ Setup & Installation

### Prerequisites

- **Node.js** (v18+)
- **PostgreSQL** (running on default port 5432)

### 1. Backend Setup

1. From the root directory, install dependencies:
   ```bash
   npm install
   ```
2. Ensure your PostgreSQL server is running. The default configuration uses:
   - **Host**: localhost
   - **Port**: 5432
   - **Database**: postgres
   - **Username/Password**: (configured in `src/app.module.ts`)
3. Start the backend:
   ```bash
   npm run start:dev
   ```
   _The API will be available at `http://localhost:3000`_

### 2. Frontend Setup

1. Navigate to the client folder:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the React app:
   ```bash
   npm start
   ```
   _The frontend will open at `http://localhost:3001`_

---

## 📖 API Endpoints

| Method     | Endpoint     | Description                                       |
| :--------- | :----------- | :------------------------------------------------ |
| **GET**    | `/users`     | Fetch all users                                   |
| **GET**    | `/users/:id` | Fetch a single user by ID                         |
| **POST**   | `/users`     | Create a new user (Name, Bio [min 10 chars], Age) |
| **DELETE** | `/users/:id` | Remove a user                                     |

---

## 🧪 Available Scripts

### Root (Backend)

- `npm run start:dev` - Run the backend in watch mode.
- `npm run build` - Build the production version.
- `npm run test` - Run unit tests.

### Client (Frontend)

- `npm start` - Run the React app in development mode.
- `npm run build` - Build the production app.

---

## 👤 Author

**Lidiia Tsymborovych**

- **Project**: NestJS + React Education

---

_Developed for back-end education purposes._
