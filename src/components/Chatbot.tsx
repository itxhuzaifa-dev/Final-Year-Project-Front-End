import React, { useState, useEffect, useRef } from "react";
import io, { Socket } from "socket.io-client";
import { MessageCircle, X, Send } from "lucide-react";
import "./Chatbot.css";

// --- Type Definitions ---
// Defines the shape of a message object in our state
type Message = {
  sender: 'user' | 'bot';
  message: string;
};

// Defines the specific shape of the message received from the server
type ServerMessage = {
  sender: 'bot';
  message: string;
};


// Connect to the backend server with type information
const socket: Socket = io("http://localhost:7000");

const ChatBot: React.FC = () => {
  const [sessionId] = useState<string>(`session_${Date.now()}`); // Simple session ID
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentMessage, setCurrentMessage] = useState<string>("");
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Effect to scroll to the bottom of the chat
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  // Effect for handling incoming messages from the server
  useEffect(() => {
    // Define a typed handler for incoming messages
    const handleReceiveMessage = (message: ServerMessage) => {
      setMessages((prevMessages) => [...prevMessages, message]);
    };

    socket.on("receiveMessage", handleReceiveMessage);

    // Clean up by removing the specific listener function
    return () => {
      socket.off("receiveMessage", handleReceiveMessage);
    };
  }, []); // Empty dependency array ensures this effect runs only once

  // Effect to focus the input field when the chat window opens
  useEffect(() => {
    if (isChatOpen && inputRef.current) {
      // Timeout gives the browser time to render the element before focusing
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isChatOpen]);

  const toggleChat = (): void => {
    setIsChatOpen(!isChatOpen);
  };

  // Event handler for form submission is typed
  const sendMessage = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (currentMessage.trim()) {
      const newMessage: Message = { sender: "user", message: currentMessage };
      // Optimistically update the UI
      setMessages((prevMessages) => [...prevMessages, newMessage]);

      // Send message to the server
      socket.emit("sendMessage", { message: currentMessage, sessionId });

      setCurrentMessage("");
    }
  };

  return (
    <div className="absolute ">
      {/* Floating chat button */}
      <button
        className={`chat-toggle-button ${isChatOpen ? "open" : ""}`}
        onClick={toggleChat}
        aria-label={isChatOpen ? "Close chat" : "Open chat"}
      >
        {isChatOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>

      {/* Chat window */}
      <div className={`chat-window ${isChatOpen ? "open" : ""}`}>
        <div className="chat-header">
          <h1>AI Restaurant Assistant</h1>
          <p>
            Status: <span className="status-connected">Connected</span>
          </p>
          <button className="close-button" onClick={toggleChat} aria-label="Close chat">
            <X size={18} />
          </button>
        </div>
        <div className="message-list">
          {messages.length === 0 ? (
            <div className="empty-state">
              <p>Ask about restaurants, menus, or prices...</p>
            </div>
          ) : (
            messages.map((msg, index) => (
              <div key={`${msg.sender}-${index}`} className={`message-bubble ${msg.sender}`}>
                <p>{msg.message}</p>
              </div>
            ))
          )}
          <div ref={messagesEndRef} />
        </div>
        <form className="message-form" onSubmit={sendMessage}>
          <input
            ref={inputRef}
            type="text"
            value={currentMessage}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCurrentMessage(e.target.value)}
            placeholder="Type your message..."
            autoComplete="off"
          />
          <button type="submit" aria-label="Send message" disabled={!currentMessage.trim()}>
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatBot;