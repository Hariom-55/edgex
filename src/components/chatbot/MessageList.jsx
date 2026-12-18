import { useEffect, useRef } from 'react';
import MessageBubble from './MessageBubble';
import QuickReplies from './QuickReplies';
import TypingIndicator from './TypingIndicator';

export default function MessageList({
  messages,
  quickReplies,
  isTyping,
  disabled,
  onQuickReply,
  onNavigateRoute,
  onNavigateHome,
}) {
  const endRef = useRef(null);

  useEffect(() => {
    const endEl = endRef.current;
    if (!endEl) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    endEl.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'end',
    });
  }, [messages, isTyping, quickReplies]);

  return (
    <div
      className="flex-1 overflow-y-auto p-4 space-y-4 bg-soft-white"
      role="log"
      aria-live="polite"
      aria-label="Conversation messages"
    >
      {messages.map((message) => (
        <MessageBubble
          key={message.id}
          message={message}
          onQuickReply={onQuickReply}
          onNavigateRoute={onNavigateRoute}
          onNavigateHome={onNavigateHome}
        />
      ))}

      {isTyping && <TypingIndicator />}

      {!isTyping && quickReplies?.length > 0 && (
        <QuickReplies
          replies={quickReplies}
          onSelect={onQuickReply}
          disabled={disabled}
        />
      )}

      <div ref={endRef} />
    </div>
  );
}
