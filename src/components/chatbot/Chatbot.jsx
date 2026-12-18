import { useChatbot } from '../../chatbot/hooks/useChatbot';
import Icon from '../Icon';
import ChatWindow from './ChatWindow';

export default function Chatbot({ onNavigateRoute, onNavigateHome }) {
  const {
    isOpen,
    isMinimised,
    hasUnread,
    isTyping,
    inputValue,
    setInputValue,
    state,
    openChat,
    closeChat,
    toggleMinimise,
    restartConversation,
    sendMessage,
  } = useChatbot();

  const handleQuickReply = (item) => {
    sendMessage(item.label, {
      label: item.label,
      value: item.value,
      action: item.action,
    });
  };

  const handleNavigateRoute = (route) => {
    if (onNavigateRoute) {
      onNavigateRoute(route);
    }
  };

  const handleNavigateHome = (hash) => {
    if (onNavigateHome) {
      closeChat();
      onNavigateHome(hash);
    }
  };

  return (
    <>
      {isOpen && (
        <ChatWindow
          isMinimised={isMinimised}
          isTyping={isTyping}
          inputValue={inputValue}
          state={state}
          onInputChange={setInputValue}
          onSendMessage={sendMessage}
          onQuickReply={handleQuickReply}
          onRestart={restartConversation}
          onToggleMinimise={toggleMinimise}
          onClose={closeChat}
          onNavigateRoute={handleNavigateRoute}
          onNavigateHome={handleNavigateHome}
        />
      )}

      {(!isOpen || !isMinimised) && (
        <button
          type="button"
          onClick={isOpen ? closeChat : openChat}
          aria-label={isOpen ? 'Close EdgeX Assistant' : 'Open EdgeX Assistant'}
          aria-expanded={isOpen}
          className={`fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-[95] h-14 rounded-full bg-navy text-gold border border-gold/40 shadow-xl hover:bg-royal hover:text-white flex items-center gap-2.5 cursor-pointer transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
            isOpen ? 'hidden sm:flex w-14 justify-center p-0' : 'px-4 sm:px-5'
          }`}
        >
          <span className="relative flex items-center justify-center">
            <Icon name={isOpen ? 'close' : 'contact'} size={22} strokeWidth={2} />
            {!isOpen && hasUnread && (
              <span
                className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-gold text-navy text-[10px] font-bold flex items-center justify-center font-heading shadow"
                aria-label="1 unread welcome message"
              >
                1
              </span>
            )}
          </span>
          {!isOpen && (
            <span className="font-heading font-semibold text-xs tracking-wide hidden sm:inline">
              Ask EdgeX
            </span>
          )}
        </button>
      )}
    </>
  );
}
