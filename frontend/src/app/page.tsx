'use client';

import { useEffect, useState, useRef } from 'react';

type Message = {
  id: string;
  text: string;
  sender: 'user' | 'server';
  timestamp: Date;
};

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const ws = useRef<WebSocket | null>(null);

  useEffect(() => {
    // Connect to Django Channels WebSocket
    ws.current = new WebSocket('ws://localhost:8000/ws/chat/');

    ws.current.onopen = () => {
      console.log('Connected to WebSocket');
      setIsConnected(true);
      // Optional: Send initial message to backend
    };

    ws.current.onmessage = (event) => {
      const data = JSON.parse(event.data);
      const newMessage: Message = {
        id: Math.random().toString(36).substr(2, 9),
        text: data.message,
        sender: 'server',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, newMessage]);
    };

    ws.current.onclose = () => {
      console.log('Disconnected from WebSocket');
      setIsConnected(false);
    };

    return () => {
      if (ws.current) {
        ws.current.close();
      }
    };
  }, []);

  return (
    <main className="container">
      <div className="header">
        <h1>Real-time Connect</h1>
        <p>Next.js + Django WebSockets</p>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3>Live Chat</h3>
          <div className="status-badge">
            <span className={`status-indicator ${isConnected ? 'connected' : ''}`}></span>
            {isConnected ? 'Connected' : 'Disconnected'}
          </div>
        </div>

        <div className="message-box">
          {messages.length === 0 ? (
            <div style={{ opacity: 0.5, textAlign: 'center', margin: 'auto' }}>
              No messages yet. Waiting for server...
            </div>
          ) : (
            messages.map((msg) => (
              <div key={msg.id} className={`message ${msg.sender}`}>
                <div>{msg.text}</div>
                <span className="time">{msg.timestamp.toLocaleTimeString()}</span>
              </div>
            ))
          )}
        </div>


      </div>
    </main>
  );
}
