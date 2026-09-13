# Toko Chat Application – Frontend

Toko is a cross-platform real-time chat application built with **React Native**. This repository contains the mobile frontend, providing a modern and responsive user interface for real-time communication, user management, session persistence, and application settings.

The frontend communicates with the Java backend through **REST APIs and WebSockets**, enabling real-time messaging across supported mobile platforms.

---

## 🚀 Tech Stack

| Technology       | Purpose                                        |
| ---------------- | ---------------------------------------------- |
| **React Native** | Cross-platform mobile application development  |
| **TypeScript**   | Type-safe application development              |
| **Tailwind CSS** | Utility-first styling and responsive UI design |
| **WebSockets**   | Real-time messaging and communication          |
| **Fetch API**    | REST API communication with the backend        |
| **AsyncStorage** | Local session and application data persistence |

---

## ✨ Features

### 💬 Real-Time Messaging

* Real-time one-to-one messaging using WebSockets
* Instant message delivery without continuous polling
* WebSocket connection management
* Real-time conversation updates

### 🧭 Tab-Based Navigation

The application provides a structured navigation experience with dedicated sections for:

* **Chats** – View and manage conversations
* **Status** – View status updates
* **Calls** – Access call-related functionality
* **Settings** – Manage application and account preferences

### 👤 User Onboarding & Profile

* User registration and onboarding
* Phone number validation
* User name validation
* Profile information management
* Profile image upload
* User profile customization

### 👥 Contact Management

* View registered Toko users
* Add contacts using phone numbers
* Search for users and conversations
* Manage chat contacts
* Filter conversations

### 🔐 Session Management

Toko uses **AsyncStorage** to persist authenticated user information locally.

When the application starts:

1. The application checks AsyncStorage for stored user information.
2. If a valid session exists, the application restores the session.
3. Authenticated users are directed to the main application interface.
4. Unauthenticated users are directed to the sign-in/onboarding flow.

This provides a smoother user experience by reducing unnecessary authentication steps during normal application usage.

### 🛡️ Frontend Access Control

The application implements frontend-level authentication gating.

Unauthenticated users cannot directly access the main application interface and are redirected to the appropriate authentication flow.

> **Note:** Frontend access control improves the user experience but should not be considered a replacement for backend authentication and authorization.

### 🎨 Theme Management

Users can customize the application's appearance using:

* ☀️ Light Mode
* 🌙 Dark Mode
* 🖥️ System Default

---

## 📱 Cross-Platform Support

The frontend is developed using React Native and supports:

* **Android**
* **iOS**

The shared React Native codebase allows application logic and UI components to be reused across both platforms.

---

## 🏗️ Frontend Architecture

The frontend follows a modular structure separating screens, reusable components, services, storage, and application logic.

```text
Toko Frontend
│
├── Screens
│   ├── Authentication
│   ├── Chats
│   ├── Status
│   ├── Calls
│   ├── Contacts
│   ├── Profile
│   └── Settings
│
├── Components
│   ├── Chat Components
│   ├── User Components
│   ├── Navigation Components
│   └── Common UI Components
│
├── Services
│   ├── REST API Services
│   └── WebSocket Service
│
├── Storage
│   └── AsyncStorage
│
└── Application Logic
    ├── Authentication
    ├── Session Management
    ├── Messaging
    └── Theme Management
```

---

## 🔄 Backend Communication

The Toko frontend communicates with the Java backend using **REST APIs** and **WebSockets**.

### REST API

The Fetch API is used for operations such as:

* User registration
* User authentication
* Profile management
* Contact management
* Retrieving application data

### WebSocket

WebSockets are used for real-time communication such as:

* Sending messages
* Receiving messages
* Updating conversations instantly
* Maintaining live communication between users

---

## ⚙️ Backend Integration

The Toko frontend is designed to communicate with a Java-based backend that provides:

* RESTful API endpoints
* WebSocket communication
* User authentication
* User and contact management
* Real-time messaging
* Database integration

### Backend Repository

The backend source code is maintained in a separate repository:

**[Toko Chat Application – Backend](https://github.com/kishan-chirantha/Toko-Chat-Application-Backend)**

---


## 🧪 Development Requirements

Before running the application, ensure that:

* The Java backend is running.
* The database server is available.
* The REST API URL is correctly configured.
* The WebSocket URL is correctly configured.
* Node.js and npm are installed.
* The React Native development environment is properly configured.
* An Android emulator or physical Android device is available for Android development.
* A macOS environment with Xcode is available for iOS development.

---

## 🔒 Security Considerations

For production deployment:

* Use **HTTPS** instead of HTTP.
* Use **WSS** instead of unencrypted WebSockets.
* Avoid hard-coding sensitive credentials in the frontend.
* Validate user input on both frontend and backend.
* Enforce authentication and authorization on the backend.
* Do not store sensitive credentials directly in AsyncStorage.

AsyncStorage should primarily be used for non-sensitive application and session data. Sensitive authentication information should use an appropriate secure-storage solution.

---

## 👨‍💻 Author

**Kishan Chirantha**

Software Engineering Undergraduate
Java Institute for Advanced Technology

---

## 📄 License

This project was developed for educational and academic purposes.

© 2026 Kishan Chirantha. All rights reserved.
