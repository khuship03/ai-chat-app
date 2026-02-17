// src/components/ChatHistory.jsx

import React, { useEffect, useRef } from 'react';
import MessageBubble from './MessageBubble';

export default function ChatHistory({ messages, isLoading }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  if (messages.length === 0) {
    return (
      <div className="chat-empty">
        <p className="chat-empty__headline">Ask me anything</p>
        <p className="chat-empty__sub">
          Your conversation will appear here. If you refresh, results will disappear. 
        </p>
      </div>
    );
  }

  return (
    <div className="chat-history">
      {messages.map((msg) => (
        <MessageBubble key={msg.id} message={msg} />
      ))}

      {isLoading && (
        <div className="bubble-row bubble-row--ai">
          <div className="bubble bubble--ai bubble--typing">
            <div className="bubble__label">COGNIZANT AI</div>
            <div className="typing-indicator">
              <span /><span /><span />
            </div>
          </div>
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  );
}
