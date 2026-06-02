# Real-time Next.js Frontend

This is a modern Next.js frontend built to demonstrate real-time WebSocket communication with a Django backend.

## Prerequisites

Before running this frontend, make sure the Django backend is running. 

The backend runs on `http://127.0.0.1:8000` and exposes a WebSocket at `ws://127.0.0.1:8000/ws/chat/`.

## Running the Application

First, install the dependencies if you haven't already:

```bash
npm install
```

Next, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## How it Works

1. **Automatic Connection**: When you open the page, the Next.js app automatically connects to the Django WebSocket at `ws://localhost:8000/ws/chat/`.
2. **Listening for Messages**: The UI displays a "Connected" badge when the connection is successful. It continuously listens for incoming messages.
3. **Triggering Messages**: To test the real-time flow, you must trigger a message from the backend. You can do this by opening a new browser tab and navigating to the backend's REST API endpoint:
   
   👉 **[http://localhost:8000/api/trigger/](http://localhost:8000/api/trigger/)**
   
   As soon as you visit that URL, the backend broadcasts a message via the WebSocket, and you will see it instantly appear in the Next.js chat interface!

## Project Structure

- `src/app/page.tsx`: Contains the main React component, UI, and the WebSocket client logic.
- `src/app/globals.css`: Contains the modern, glassmorphism-inspired custom CSS styling for the application.
