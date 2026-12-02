import { Fragment } from 'react';
import { FaRobot, FaUser } from 'react-icons/fa';

function renderInlineFormatting(text, keyPrefix) {
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return tokens.map((token, idx) => {
    const key = `${keyPrefix}-${idx}`;
    if (token.startsWith('**') && token.endsWith('**') && token.length > 4) {
      return <strong key={key}>{token.slice(2, -2)}</strong>;
    }
    if (token.startsWith('`') && token.endsWith('`') && token.length > 2) {
      return (
        <code key={key} className="em-chat-inline-code">
          {token.slice(1, -1)}
        </code>
      );
    }
    return <Fragment key={key}>{token}</Fragment>;
  });
}

function renderFormattedText(content) {
  const lines = String(content || '').split('\n');
  const blocks = [];
  let listType = null;
  let listItems = [];

  const flushList = (keySuffix) => {
    if (listItems.length === 0) return;
    if (listType === 'ol') {
      blocks.push(
        <ol key={`ol-${keySuffix}`} className="em-chat-list">
          {listItems.map((item, idx) => (
            <li key={`oli-${keySuffix}-${idx}`}>
              {renderInlineFormatting(item, `oli-${keySuffix}-${idx}`)}
            </li>
          ))}
        </ol>
      );
    } else {
      blocks.push(
        <ul key={`ul-${keySuffix}`} className="em-chat-list">
          {listItems.map((item, idx) => (
            <li key={`uli-${keySuffix}-${idx}`}>
              {renderInlineFormatting(item, `uli-${keySuffix}-${idx}`)}
            </li>
          ))}
        </ul>
      );
    }
    listType = null;
    listItems = [];
  };

  lines.forEach((rawLine, index) => {
    const line = rawLine.trim();
    if (!line) {
      flushList(index);
      return;
    }

    const bulletMatch = line.match(/^[-*]\s+(.+)$/);
    if (bulletMatch) {
      if (listType && listType !== 'ul') {
        flushList(index);
      }
      listType = 'ul';
      listItems.push(bulletMatch[1]);
      return;
    }

    const orderedMatch = line.match(/^\d+\.\s+(.+)$/);
    if (orderedMatch) {
      if (listType && listType !== 'ol') {
        flushList(index);
      }
      listType = 'ol';
      listItems.push(orderedMatch[1]);
      return;
    }

    flushList(index);
    blocks.push(
      <p key={`p-${index}`} className="em-chat-paragraph">
        {renderInlineFormatting(line, `p-${index}`)}
      </p>
    );
  });

  flushList('end');
  return blocks;
}

/**
 * Renders an individual user or AI assistant chat message bubble.
 */
function ChatMessage({ message }) {
  const isUser = message.role === 'user';

  return (
    <div
      className={`em-chat-message-row ${
        isUser ? 'em-chat-message-row-user' : 'em-chat-message-row-assistant'
      }`}
    >
      {!isUser && (
        <span className="em-chat-avatar em-chat-avatar-assistant" aria-hidden="true">
          <FaRobot size={13} />
        </span>
      )}

      <div
        className={`em-chat-bubble-wrap ${
          isUser ? 'align-items-end' : 'align-items-start'
        }`}
      >
        <div
          className={`em-chat-bubble ${
            isUser ? 'em-chat-bubble-user' : 'em-chat-bubble-assistant'
          }`}
        >
          {isUser ? (
            <p className="em-chat-paragraph">{message.content}</p>
          ) : (
            renderFormattedText(message.content)
          )}
        </div>
        {message.timestamp && (
          <span className="em-chat-timestamp">{message.timestamp}</span>
        )}
      </div>

      {isUser && (
        <span className="em-chat-avatar em-chat-avatar-user" aria-hidden="true">
          <FaUser size={11} />
        </span>
      )}
    </div>
  );
}

export default ChatMessage;
