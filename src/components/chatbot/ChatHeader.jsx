import { CHATBOT_CONFIG } from '../../chatbot/data/responses';
import Icon from '../Icon';

export default function ChatHeader({
  isMinimised,
  onRestart,
  onToggleMinimise,
  onClose,
}) {
  return (
    <div className="bg-navy text-white px-4 py-3.5 flex items-center justify-between gap-3 flex-shrink-0 border-b border-white/10">
      <div className="flex items-center gap-3 min-w-0">
        <div
          className="w-9 h-9 rounded-xl bg-gold text-navy flex items-center justify-center flex-shrink-0 shadow-sm"
          aria-hidden="true"
        >
          <Icon name="bot" size={19} strokeWidth={2.2} />
        </div>
        <div className="min-w-0">
          <h2 className="text-white text-sm font-bold font-heading truncate leading-tight">
            {CHATBOT_CONFIG.assistantName}
          </h2>
          <p className="text-[11px] text-blue-200 opacity-85 flex items-center gap-1.5 mt-0.5 truncate">
            <span
              className="w-2 h-2 rounded-full bg-emerald-400 flex-shrink-0"
              aria-hidden="true"
            />
            <span>{CHATBOT_CONFIG.statusLabel}</span>
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1 flex-shrink-0">
        <button
          type="button"
          onClick={onRestart}
          title="Restart conversation"
          aria-label="Restart conversation"
          className="w-8 h-8 rounded-lg text-blue-200 hover:text-gold hover:bg-white/10 flex items-center justify-center bg-transparent border-0 cursor-pointer transition"
        >
          <Icon name="rotateCcw" size={15} strokeWidth={2} />
        </button>

        <button
          type="button"
          onClick={onToggleMinimise}
          title={isMinimised ? 'Expand chat' : 'Minimise chat'}
          aria-label={isMinimised ? 'Expand chat window' : 'Minimise chat window'}
          className="w-8 h-8 rounded-lg text-blue-200 hover:text-gold hover:bg-white/10 flex items-center justify-center bg-transparent border-0 cursor-pointer transition"
        >
          <Icon name={isMinimised ? 'maximize2' : 'minimize2'} size={15} strokeWidth={2} />
        </button>

        <button
          type="button"
          onClick={onClose}
          title="Close chat"
          aria-label="Close chat window"
          className="w-8 h-8 rounded-lg text-blue-200 hover:text-white hover:bg-white/10 flex items-center justify-center bg-transparent border-0 cursor-pointer transition"
        >
          <Icon name="close" size={16} strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}
