import { useEffect, useRef, useState } from 'react';
import { FaPaperPlane } from 'react-icons/fa';
import { CHAT_LIMITS } from './chatbotKnowledge';

/**
 * Rounded chat composer with Enter-to-send support and message length limit.
 */
function ChatInput({ isOpen, onSendMessage, isLoading }) {
  const [text, setText] = useState('');
  const textareaRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const focusTimer = setTimeout(() => {
      textareaRef.current?.focus();
    }, 180);
    return () => clearTimeout(focusTimer);
  }, [isOpen]);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 104)}px`;
  }, [text]);

  const trimmed = text.trim();
  const canSend = Boolean(trimmed) && !isLoading;

  const submitMessage = () => {
    if (!canSend) return;
    onSendMessage(trimmed);
    setText('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    submitMessage();
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      submitMessage();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="em-chat-input-form" noValidate>
      <div className="em-chat-input-shell">
        <label htmlFor="edumaster-chat-input" className="visually-hidden">
          Ask EduMaster AI Assistant a question
        </label>
        <textarea
          id="edumaster-chat-input"
          ref={textareaRef}
          rows={1}
          value={text}
          maxLength={CHAT_LIMITS.maxMessageLength}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask about EduMaster courses, quizzes, certificates..."
          className="em-chat-textarea"
          disabled={isLoading}
        />
        <button
          type="submit"
          className="btn em-chat-send-btn"
          disabled={!canSend}
          aria-label="Send message"
          title="Send message"
        >
          <FaPaperPlane size={14} aria-hidden="true" />
        </button>
      </div>

      {text.length >= CHAT_LIMITS.maxMessageLength - 200 && (
        <div className="em-chat-char-count">
          {text.length}/{CHAT_LIMITS.maxMessageLength}
        </div>
      )}
    </form>
  );
}

export default ChatInput;
