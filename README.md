# 🎓 University Project: Advanced User Management System

This project was developed as part of the **Web Technology** course. It focuses on implementing a secure, scalable, and responsive user management platform using modern web development practices.

## 📖 Project Overview
The application is a full-stack-capable frontend system integrated with **Firebase (BaaS)**. It manages the complete user lifecycle—from secure registration and authentication to profile customization and permanent account deletion—demonstrating core **CRUD** (Create, Read, Update, Delete) operations in a NoSQL environment.

## 🚀 Core Technical Features

- **Auth State Management:** Implemented **React Context API** to maintain a global authentication state, ensuring seamless user sessions across page refreshes.
- **Real-time Database:** Integrated **Cloud Firestore** for persistent data storage with document-based retrieval.
- **Secure Password Lifecycle:** Built a complete "Forgot Password" workflow using Firebase’s SMTP-based reset link API.
- **Dynamic Profile CRUD:** - **Create:** User initialization during sign-up.
    - **Read:** Contextual data fetching for personalized dashboards.
    - **Update:** Real-time synchronization of profile metadata (Name, Photo URL).
    - **Delete:** Two-step verification process for permanent account and data purging.
- **Responsive UI/UX:** Designed with **Tailwind CSS** and **DaisyUI**, following mobile-first design principles.

## 🛠️ Tech Stack & Learning Outcomes

| Technology | Purpose | Key Learning Outcome |
| :--- | :--- | :--- |
| **React (Vite)** | Frontend Library | Component lifecycle, Hooks (`useState`, `useEffect`, `useRef`). |
| **Firebase Auth** | Security | Identity management and secure token-based sessions. |
| **Cloud Firestore** | Database | NoSQL data modeling and real-time document synchronization. |
| **React Router v7** | Navigation | Implementing Protected/Private Routes and navigation guards. |
| **Context API** | State Mgmt | Centralized state management to avoid prop-drilling. |

## ⚙️ Implementation Architecture

### 🔐 Authentication Flow
The system uses Firebase's `onAuthStateChanged` listener within a `AuthProvider` to ensure that the user's login status is broadcasted to all components instantly.

### 🗄️ Database Logic
User data is mapped using the unique `uid` or `email` as a document ID in the `users` collection, allowing for high-performance $O(1)$ lookups during the "Read" and "Update" phases.

## 📂 Folder Structure
```text
src/
├── provider/       # Global AuthContext logic
├── firebase/       # Backend service configuration
├── pages/          # View components (Login, Profile, ForgetPass)
├── routes/         # Public and Private route definitions
└── assets/         # Static media and styling
