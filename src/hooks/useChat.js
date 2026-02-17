// src/hooks/useChat.js
// Custom hook that owns all chat state and logic.

import { useState, useCallback } from 'react';
import { sendMessage } from '../services/openai';

const SYSTEM_PROMPT = {
  role: 'system',
  content:
    'You are Cognizant AI, a sharp and concise AI assistant. ' +
    'Respond clearly and helpfully. Use markdown formatting when appropriate.',
};

export function useChat() {
  // Each entry: { id, role: 'user'|'assistant'|'error', content, timestamp }
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const appendMessage = useCallback((role, content) => {
    const msg = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      role,
      content,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, msg]);
    return msg;
  }, []);

  const submit = useCallback(
    async (prompt) => {
      if (!prompt.trim() || isLoading) return;

      setError(null);
      appendMessage('user', prompt.trim());
      setIsLoading(true);

      // Build the message array for the API (system + all prior + new user msg)
      const history = [
        SYSTEM_PROMPT,
        ...messages
          .filter((m) => m.role === 'user' || m.role === 'assistant')
          .map(({ role, content }) => ({ role, content })),
        { role: 'user', content: prompt.trim() },
      ];

      try {
        const reply = await sendMessage(history);
        appendMessage('assistant', reply);
      } catch (err) {
        const errMsg = err?.message ?? 'Something went wrong. Please try again.';
        setError(errMsg);
        appendMessage('error', errMsg);
      } finally {
        setIsLoading(false);
      }
    },
    [messages, isLoading, appendMessage]
  );

  const clear = useCallback(() => {
    setMessages([]);
    setError(null);
  }, []);

  return { messages, isLoading, error, submit, clear };
}
