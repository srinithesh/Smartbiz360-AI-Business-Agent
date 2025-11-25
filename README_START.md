# How to Start the Application

## Prerequisites
- Node.js installed
- `npm` installed

## 1. Start the Backend
The backend server handles the API requests and database connections.

1. Open a terminal.
2. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
3. Install dependencies (if you haven't already):
   ```bash
   npm install
   ```
4. Start the server:
   ```bash
   npm start
   ```
   The server will run on **http://localhost:4000**.

## 2. Start the Frontend
The frontend is the user interface built with React and Vite.

1. Open a **new** terminal window.
2. Navigate to the root directory of the project:
   ```bash
   cd /Users/srinithesh/Downloads/smartbiz360---ai-business-agent
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
   The app will run on **http://localhost:3000**.

## 3. Configuration
- **Backend**: Ensure `backend/.env` has your `GEMINI_API_KEY`.
- **Frontend**: Ensure `.env.local` in the root has your `GEMINI_API_KEY`.

## Troubleshooting
- If you see "Address already in use", check if another process is using port 3000 or 4000.
- If the frontend cannot connect to the backend, ensure the backend is running and there are no CORS errors in the browser console.
