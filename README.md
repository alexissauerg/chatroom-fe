# Real-Time Chat Application - Frontend

This repository contains the frontend for a real-time chat application. It is built with a modern technology stack including React, Vite, and TypeScript, and is designed to connect to a corresponding Spring Boot backend.

## Core Technologies

- **Framework**: React
- **Build Tool**: Vite
- **Language**: TypeScript
- **Styling**: SCSS
- **API Client**: Axios
- **WebSocket Client**: StompJS with SockJS

## Project Features

- **User Authentication**: Secure user registration and login functionality using JSON Web Tokens (JWT).
- **Real-Time Messaging**: Instantaneous message delivery and updates facilitated by a WebSocket connection.
- **Protected Routes**: Access to the chat interface is restricted to authenticated users.
- **Dynamic UI**: A responsive and intuitive user interface for a seamless chat experience.

## Getting Started

### Prerequisites

Ensure you have the following software installed on your system:

- Node.js (version 18 or newer)
- npm (Node Package Manager)

### Installation and Setup

1.  **Clone the Repository**

    ```bash
    git clone <your-repository-url>
    cd frontend
    ```

2.  **Install Dependencies**

    Execute the following command to install the required project dependencies:

    ```bash
    npm install
    ```

3.  **Configure Environment Variables**

    Create a `.env` file in the root of the project by copying the example file:

    ```bash
    cp .env.example .env
    ```

    Modify the `.env` file with the appropriate backend URLs:

    ```env
    VITE_API_BASE_URL=http://localhost:8080/api
    VITE_WS_URL=http://localhost:8080/ws
    ```

### Running the Application

To start the development server, run:

```bash
npm run dev
```

The application will be accessible at `http://localhost:5173`.

## Available Scripts

- `npm run dev`: Starts the development server with Hot Module Replacement (HMR).
- `npm run build`: Compiles and bundles the application for production.
- `npm run lint`: Analyzes the source code for potential errors and style issues.
- `npm run preview`: Starts a local server to preview the production build.

## System Architecture

### Authentication

The authentication process is JWT-based:
1.  A user submits their credentials via the login or registration form.
2.  The backend validates the credentials and, upon success, returns a JWT.
3.  This token is stored in the browser's `localStorage`.
4.  An `axios` request interceptor automatically includes the JWT in the `Authorization` header for all subsequent API calls, ensuring secure communication with protected backend endpoints.

### Backend Integration

This frontend is designed to communicate with a Spring Boot backend that exposes the following REST endpoints:

- `POST /api/auth/login`: Authenticates a user and returns a JWT.
- `POST /api/auth/register`: Creates a new user account.
- `GET /api/chat/messages`: Retrieves the chat message history.
- `POST /api/chat/messages`: Submits a new message to the chat.
