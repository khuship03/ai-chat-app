// src/components/MessageBubble.jsx

import React from 'react';

function formatTime(date) {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// Minimal markdown → HTML (bold, inline code, code blocks, line breaks)
function renderContent(text) {
  // Code blocks first
  let html = text.replace(
    /```(\w*)\n?([\s\S]*?)```/g,
    (_, lang, code) =>
      `<pre class="code-block"><code class="lang-${lang || 'text'}">${escapeHtml(code.trim())}</code></pre>`
  );
  // Inline code
  html = html.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
  // Bold
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  // Line breaks
  html = html.replace(/\n/g, '<br />');
  return html;
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export default function MessageBubble({ message }) {
  const { role, content, timestamp } = message;
  const isUser = role === 'user';
  const isError = role === 'error';

  return (
    <div className={`bubble-row ${isUser ? 'bubble-row--user' : 'bubble-row--ai'}`}>
      <div className={`bubble ${isUser ? 'bubble--user' : isError ? 'bubble--error' : 'bubble--ai'}`}>
        <div className="bubble__label">
          {isUser ? 'YOU' : isError ? 'ERROR' : 'LUMINARY'}
        </div>
        <div
          className="bubble__content"
          dangerouslySetInnerHTML={{ __html: renderContent(content) }}
        />
        <div className="bubble__time">{formatTime(timestamp)}</div>
      </div>
    </div>
  );
}
