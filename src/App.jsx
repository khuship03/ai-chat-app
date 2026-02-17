// src/App.jsx

// import React from 'react';
import React, { useState, useEffect } from 'react';
import ChatHistory from './components/ChatHistory';
import PromptInput from './components/PromptInput';
import { useChat } from './hooks/useChat';

export default function App() {
  const { messages, isLoading, submit, clear } = useChat();

  const [theme, setTheme] = useState(() => {
  return localStorage.getItem('luminary-theme') || 'dark';
});

useEffect(() => {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('luminary-theme', theme);
}, [theme]);

const toggleTheme = () => {
  setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
};

  return (
    <div className="app">
    
      {/* Header */}
      <header className="header">
        <div className="header__logo">
          <img src="/favicon.ico" alt="Luminary logo" className="header__logo-img" />
          <span className="header__wordmark">Cognizant AI</span>
        </div>
        <div className="header__meta">
          <span className="header__badge">CognizantGPT 1.0</span>
          <button
    className="theme-toggle"
    onClick={toggleTheme}
    title="Toggle theme"
    aria-label="Toggle light/dark theme"
  >
    {theme === 'dark' ? '☀️' : '🌙'}
  </button>
        </div>
      </header>

      {/* Main chat area */}
      <main className="main">
        <ChatHistory messages={messages} isLoading={isLoading} />
      </main>

      {/* Input area */}
      <footer className="footer">
        <PromptInput
          onSubmit={submit}
          onClear={clear}
          isLoading={isLoading}
          hasMessages={messages.length > 0}
        />
      </footer>
    </div>
  );
}
