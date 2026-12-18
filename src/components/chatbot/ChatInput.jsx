import { CHATBOT_CONFIG } from '../../chatbot/data/responses';
import Icon from '../Icon';

export default function ChatInput({
  value,
  onChange,
  onSubmit,
  disabled = false,
  placeholder = 'Ask about CA, CFA, ACCA, fees, eligibility...',
}) {
  const handleFormSubmit = (event) => {
    event.preventDefault();
    if (disabled) return;
    onSubmit(value);
  };

  return (
    <form
      onSubmit={handleFormSubmit}
      className="p-3 bg-white border-t border-gray-100 flex items-center gap-2 flex-shrink-0"
    >
      <label htmlFor="edgex-chatbot-input" className="sr-only">
        Type your message to EdgeX Assistant
      </label>
      <input
        id="edgex-chatbot-input"
        type="text"
        value={value}
        maxLength={CHATBOT_CONFIG.maxInputLength}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        autoComplete="off"
        className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl border border-gray-200 bg-soft-white text-charcoal text-sm focus:border-royal focus:outline-none transition disabled:opacity-60"
      />
      <button
        type="submit"
        disabled={disabled || !value.trim()}
        aria-label="Send message"
        className="w-10 h-10 rounded-xl bg-navy text-gold hover:bg-royal disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center border-0 cursor-pointer transition flex-shrink-0"
      >
        <Icon name="send" size={16} strokeWidth={2} />
      </button>
    </form>
  );
}
