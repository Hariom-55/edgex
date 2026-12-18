import { useEffect } from 'react';
import { COURSE_BY_ID } from '../../chatbot/data/courses';
import ChatHeader from './ChatHeader';
import ChatInput from './ChatInput';
import MessageList from './MessageList';

export default function ChatWindow({
  isMinimised,
  isTyping,
  inputValue,
  state,
  onInputChange,
  onSendMessage,
  onQuickReply,
  onRestart,
  onToggleMinimise,
  onClose,
  onNavigateRoute,
  onNavigateHome,
}) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const activeCourse = state.selectedCourse ? COURSE_BY_ID[state.selectedCourse] : null;
  const statusChip = state.enquiry.active
    ? 'Guided Admission Enquiry Active'
    : activeCourse
      ? `Context: ${activeCourse.shortName}${state.selectedLevel ? ` · ${state.selectedLevel}` : ''}`
      : null;

  return (
    <section
      role="dialog"
      aria-label="EdgeX Assistant virtual chat window"
      aria-modal="false"
      className={`fixed z-[105] bg-soft-white border border-gray-200 shadow-2xl flex flex-col overflow-hidden transition-all duration-200 ${
        isMinimised
          ? 'bottom-5 right-5 sm:bottom-6 sm:right-6 w-[310px] sm:w-[340px] rounded-2xl'
          : 'inset-2 sm:inset-auto sm:bottom-24 sm:right-6 sm:w-[400px] sm:max-w-[calc(100vw-3rem)] sm:h-[min(600px,calc(100vh-7.5rem))] rounded-2xl'
      }`}
    >
      <ChatHeader
        isMinimised={isMinimised}
        onRestart={onRestart}
        onToggleMinimise={onToggleMinimise}
        onClose={onClose}
      />

      {!isMinimised && (
        <>
          {statusChip && (
            <div className="px-4 py-1.5 bg-white border-b border-gray-100 flex items-center justify-between text-[11px] flex-shrink-0">
              <span className="text-royal font-semibold font-heading truncate">
                {statusChip}
              </span>
              <button
                type="button"
                onClick={() =>
                  onQuickReply({
                    label: state.enquiry.active ? 'Cancel Enquiry' : 'Main Menu',
                    action: state.enquiry.active ? 'enquiry_cancel' : 'main_menu',
                  })
                }
                className="text-navy hover:text-royal underline bg-transparent border-0 p-0 cursor-pointer font-heading font-semibold flex-shrink-0 ml-2"
              >
                {state.enquiry.active ? 'Cancel' : 'Menu'}
              </button>
            </div>
          )}

          <MessageList
            messages={state.messages}
            quickReplies={state.quickReplies}
            isTyping={isTyping}
            disabled={state.enquiry.submitting}
            onQuickReply={onQuickReply}
            onNavigateRoute={onNavigateRoute}
            onNavigateHome={onNavigateHome}
          />

          <ChatInput
            value={inputValue}
            onChange={onInputChange}
            onSubmit={(text) => onSendMessage(text)}
            disabled={state.enquiry.submitting || isTyping}
            placeholder={
              state.enquiry.active
                ? 'Type your answer or use the buttons above...'
                : 'Ask about CA, CFA, ACCA, fees, eligibility...'
            }
          />
        </>
      )}
    </section>
  );
}
