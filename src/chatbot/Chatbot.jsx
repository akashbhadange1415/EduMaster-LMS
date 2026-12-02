import { useEffect, useRef, useState } from 'react';
import { FaRobot, FaTimes } from 'react-icons/fa';
import ChatbotWindow from './ChatbotWindow';
import { CHAT_LIMITS, WELCOME_MESSAGE } from './chatbotKnowledge';
import './Chatbot.css';

const CHAT_SESSION_STORAGE_KEY = 'edumaster_chatbot_messages';

function formatTimestamp(date = new Date()) {
  try {
    return new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: '2-digit',
    }).format(date);
  } catch {
    return '';
  }
}

function createWelcomeMessage() {
  return {
    id: 'welcome-msg',
    role: 'assistant',
    content: WELCOME_MESSAGE,
    timestamp: formatTimestamp(),
    isWelcome: true,
  };
}

function readSessionMessages() {
  try {
    const raw = sessionStorage.getItem(CHAT_SESSION_STORAGE_KEY);
    if (!raw) return [createWelcomeMessage()];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return [createWelcomeMessage()];
    }
    const valid = parsed.filter(
      (item) =>
        item &&
        typeof item === 'object' &&
        (item.role === 'user' || item.role === 'assistant') &&
        typeof item.content === 'string' &&
        item.content.trim().length > 0
    );
    return valid.length > 0 ? valid : [createWelcomeMessage()];
  } catch {
    return [createWelcomeMessage()];
  }
}

function writeSessionMessages(messages) {
  try {
    sessionStorage.setItem(CHAT_SESSION_STORAGE_KEY, JSON.stringify(messages));
  } catch {
    // Ignore storage quota or private-browsing errors
  }
}

/**
 * Floating EduMaster AI Assistant container anchored to the bottom-right corner.
 */
function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(() => readSessionMessages());
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [lastFailedMessage, setLastFailedMessage] = useState('');
  const [showSuggestionsOverride, setShowSuggestionsOverride] = useState(null);
  const rootRef = useRef(null);

  const hasConversation = messages.length > 1;
  const showSuggestions =
    showSuggestionsOverride !== null ? showSuggestionsOverride : !hasConversation;

  useEffect(() => {
    writeSessionMessages(messages);
  }, [messages]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    const handlePointerDownOutside = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDownOutside);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDownOutside);
    };
  }, [isOpen]);

  const requestAssistantReply = async (trimmedText, historyPayload) => {
    setIsLoading(true);
    setError('');
    setLastFailedMessage('');

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: trimmedText,
          history: historyPayload,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        const messageText =
          data?.error ||
          'Unable to get a response from EduMaster AI Assistant right now. Please try again.';
        throw new Error(messageText);
      }

      const replyText = typeof data?.reply === 'string' ? data.reply.trim() : '';
      if (!replyText) {
        throw new Error('The AI assistant returned an empty response. Please try again.');
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          content: replyText,
          timestamp: formatTimestamp(),
        },
      ]);
    } catch (err) {
      setError(
        err?.message ||
          'Unable to connect to the EduMaster AI service. Please check your connection or API configuration.'
      );
      setLastFailedMessage(trimmedText);
    } finally {
      setIsLoading(false);
    }
  };

  const buildHistoryPayload = (sourceMessages) =>
    sourceMessages
      .filter((item) => !item.isWelcome && (item.role === 'user' || item.role === 'assistant'))
      .slice(-CHAT_LIMITS.maxHistoryMessages)
      .map((item) => ({
        role: item.role,
        content: item.content,
      }));

  const handleSendMessage = async (rawText) => {
    const trimmedText = typeof rawText === 'string' ? rawText.trim() : '';
    if (!trimmedText || isLoading) return;

    const historyPayload = buildHistoryPayload(messages);

    setMessages((prev) => [
      ...prev,
      {
        id: `user-${Date.now()}`,
        role: 'user',
        content: trimmedText,
        timestamp: formatTimestamp(),
      },
    ]);
    setShowSuggestionsOverride(false);

    await requestAssistantReply(trimmedText, historyPayload);
  };

  const handleRetryLast = async () => {
    if (!lastFailedMessage || isLoading) return;

    const previousTurns = messages.slice(0, -1);
    const historyPayload = buildHistoryPayload(previousTurns);

    await requestAssistantReply(lastFailedMessage, historyPayload);
  };

  const handleClearChat = () => {
    if (isLoading) return;
    const reset = [createWelcomeMessage()];
    setMessages(reset);
    writeSessionMessages(reset);
    setError('');
    setLastFailedMessage('');
    setShowSuggestionsOverride(null);
  };

  return (
    <div
      ref={rootRef}
      className={`em-chatbot-root ${isOpen ? 'em-chatbot-root-open' : ''}`}
    >
      <ChatbotWindow
        isOpen={isOpen}
        messages={messages}
        isLoading={isLoading}
        error={error}
        canClear={hasConversation}
        showSuggestions={showSuggestions}
        onToggleSuggestions={() =>
          setShowSuggestionsOverride((prev) => !(prev ?? !hasConversation))
        }
        onClose={() => setIsOpen(false)}
        onSendMessage={handleSendMessage}
        onClearChat={handleClearChat}
        onRetryLast={lastFailedMessage ? handleRetryLast : null}
        onDismissError={() => setError('')}
      />

      <button
        type="button"
        className={`btn em-chatbot-fab ${isOpen ? 'em-chatbot-fab-open' : ''}`}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Close EduMaster AI Assistant' : 'Open EduMaster AI Assistant'}
        aria-expanded={isOpen}
        aria-controls="edumaster-chatbot-window"
      >
        <span className="em-chatbot-fab-icon" aria-hidden="true">
          {isOpen ? <FaTimes size={18} /> : <FaRobot size={20} />}
        </span>
        {!isOpen && <span className="em-chatbot-fab-label d-none d-sm-inline">Ask AI</span>}
      </button>
    </div>
  );
}

export default Chatbot;
