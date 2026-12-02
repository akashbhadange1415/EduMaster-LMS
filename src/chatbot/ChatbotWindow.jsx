import { useEffect, useRef } from 'react';
import {
  FaExclamationCircle,
  FaLightbulb,
  FaRedo,
  FaRobot,
  FaTimes,
  FaTrashAlt,
} from 'react-icons/fa';
import ChatInput from './ChatInput';
import ChatMessage from './ChatMessage';
import {
  CHATBOT_DISCLAIMER,
  CHATBOT_SUBTITLE,
  CHATBOT_TITLE,
  SUGGESTED_QUESTIONS,
} from './chatbotKnowledge';

/**
 * Interactive EduMaster AI Assistant popup dialog with messages, suggestions, and composer.
 */
function ChatbotWindow({
  isOpen,
  messages,
  isLoading,
  error,
  canClear,
  showSuggestions,
  onToggleSuggestions,
  onClose,
  onSendMessage,
  onClearChat,
  onRetryLast,
  onDismissError,
}) {
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [isOpen, messages, isLoading, error]);

  return (
    <section
      id="edumaster-chatbot-window"
      className={`em-chatbot-window card border-0 ${
        isOpen ? 'em-chatbot-window-open' : 'em-chatbot-window-closed'
      }`}
      role="dialog"
      aria-label={CHATBOT_TITLE}
      aria-hidden={!isOpen}
      inert={!isOpen ? '' : undefined}
    >
      <header className="em-chatbot-header">
        <div className="d-flex align-items-center gap-2 min-w-0">
          <span className="em-chatbot-header-icon" aria-hidden="true">
            <FaRobot size={18} />
          </span>
          <div className="min-w-0">
            <h2 className="em-chatbot-title mb-0 text-truncate">{CHATBOT_TITLE}</h2>
            <p className="em-chatbot-subtitle mb-0 text-truncate">{CHATBOT_SUBTITLE}</p>
          </div>
        </div>

        <div className="d-flex align-items-center gap-1 flex-shrink-0">
          <button
            type="button"
            className="btn em-chatbot-header-btn"
            onClick={onClearChat}
            disabled={!canClear || isLoading}
            aria-label="Clear conversation"
            title="Clear conversation"
          >
            <FaTrashAlt size={13} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="btn em-chatbot-header-btn"
            onClick={onClose}
            aria-label="Close chatbot"
            title="Close"
          >
            <FaTimes size={15} aria-hidden="true" />
          </button>
        </div>
      </header>

      <div className="em-chatbot-body" role="log" aria-live="polite" aria-relevant="additions">
        <div className="em-chatbot-messages">
          {messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))}

          {showSuggestions && (
            <div className="em-chat-suggestions-box">
              <div className="em-chat-suggestions-label">
                <FaLightbulb size={12} aria-hidden="true" />
                <span>Suggested Questions</span>
              </div>
              <div className="em-chat-suggestions-list">
                {SUGGESTED_QUESTIONS.map((question) => (
                  <button
                    key={question}
                    type="button"
                    className="em-chat-suggestion-chip"
                    onClick={() => onSendMessage(question)}
                    disabled={isLoading}
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          )}

          {isLoading && (
            <div className="em-chat-message-row em-chat-message-row-assistant">
              <span className="em-chat-avatar em-chat-avatar-assistant" aria-hidden="true">
                <FaRobot size={13} />
              </span>
              <div
                className="em-chat-bubble em-chat-bubble-assistant em-chat-typing-bubble"
                aria-label="EduMaster AI Assistant is typing"
              >
                <span className="em-typing-dot" />
                <span className="em-typing-dot" />
                <span className="em-typing-dot" />
                <span className="visually-hidden">Generating AI response...</span>
              </div>
            </div>
          )}

          {error && (
            <div className="em-chat-error-alert" role="alert">
              <div className="d-flex align-items-start gap-2">
                <FaExclamationCircle size={15} className="mt-1 flex-shrink-0" aria-hidden="true" />
                <div className="flex-grow-1 small">{error}</div>
                <button
                  type="button"
                  className="btn-close em-chat-error-close"
                  aria-label="Dismiss error"
                  onClick={onDismissError}
                />
              </div>
              {onRetryLast && (
                <div className="mt-2">
                  <button
                    type="button"
                    className="btn btn-sm em-chat-retry-btn d-inline-flex align-items-center gap-1"
                    onClick={onRetryLast}
                    disabled={isLoading}
                  >
                    <FaRedo size={11} aria-hidden="true" />
                    <span>Try again</span>
                  </button>
                </div>
              )}
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      <footer className="em-chatbot-footer">
        {canClear && (
          <div className="d-flex justify-content-end mb-2">
            <button
              type="button"
              className="btn btn-link em-chat-suggestions-toggle p-0"
              onClick={onToggleSuggestions}
              disabled={isLoading}
            >
              <FaLightbulb size={11} aria-hidden="true" />
              <span>{showSuggestions ? 'Hide suggested questions' : 'Suggested questions'}</span>
            </button>
          </div>
        )}

        <ChatInput isOpen={isOpen} onSendMessage={onSendMessage} isLoading={isLoading} />

        <p className="em-chatbot-disclaimer mb-0">{CHATBOT_DISCLAIMER}</p>
      </footer>
    </section>
  );
}

export default ChatbotWindow;
