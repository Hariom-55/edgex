export default function QuickReplies({ replies = [], onSelect, disabled = false }) {
  if (!replies || replies.length === 0) return null;

  return (
    <div
      className="flex flex-wrap gap-1.5 pt-1"
      role="group"
      aria-label="Quick reply options"
    >
      {replies.map((item) => {
        const isPrimaryConfirm = item.action === 'enquiry_confirm';
        const isCancel = item.action === 'enquiry_cancel';

        let toneClasses =
          'bg-white text-navy border-gray-200 hover:bg-navy hover:text-gold hover:border-navy';
        if (isPrimaryConfirm) {
          toneClasses =
            'bg-navy text-gold border-navy hover:bg-royal hover:text-white font-semibold';
        } else if (isCancel) {
          toneClasses =
            'bg-white text-royal border-gray-200 hover:border-red-400 hover:text-red-700';
        }

        return (
          <button
            key={item.id || `${item.action || ''}-${item.label}`}
            type="button"
            disabled={disabled}
            onClick={() => onSelect(item)}
            className={`px-3 py-1.5 rounded-xl border text-xs font-medium font-heading cursor-pointer transition disabled:opacity-50 disabled:cursor-not-allowed ${toneClasses}`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
