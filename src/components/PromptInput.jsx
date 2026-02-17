// src/components/PromptInput.jsx

import React, { useState, useRef, useEffect } from 'react';

export default function PromptInput({ onSubmit, onClear, isLoading, hasMessages }) {
  const [value, setValue] = useState('');
  const textareaRef = useRef(null);

  // Auto-resize textarea
  useEffect(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = 'auto';
    ta.style.height = Math.min(ta.scrollHeight, 200) + 'px';
  }, [value]);

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (!value.trim() || isLoading) return;
    onSubmit(value.trim());
    setValue('');
  };

  const handleKeyDown = (e) => {
    // Submit on Enter (without Shift)
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <form className="prompt-form" onSubmit={handleSubmit}>
      <div className="prompt-input-wrapper">
        <textarea
          ref={textareaRef}
          className="prompt-textarea"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="How can I help today? (Enter to submit, Shift+Enter for new line)"
          disabled={isLoading}
          rows={1}
          aria-label="Prompt input"
        />
        <div className="prompt-actions">
          {hasMessages && (
            <button
              type="button"
              className="btn btn--ghost"
              onClick={onClear}
              disabled={isLoading}
              title="Clear conversation"
            >
              Clear
            </button>
          )}
          <button
            type="submit"
            className="btn btn--primary"
            disabled={!value.trim() || isLoading}
            title="Send message"
          >
            {isLoading ? (
              <span className="btn-spinner" aria-label="Loading" />
            ) : (
              <>Send <span className="btn-icon">↑</span></>
            )}
          </button>
        </div>
      </div>
      <p className="prompt-hint">
        Powered by OpenAI 
      </p>
    </form>
  );
}
