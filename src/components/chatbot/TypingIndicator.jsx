export default function TypingIndicator() {
  return (
    <div className="flex items-start gap-2.5" aria-label="EdgeX Assistant is typing">
      <div
        className="w-7 h-7 rounded-full bg-navy text-gold flex items-center justify-center flex-shrink-0 text-[11px] font-bold font-heading"
        aria-hidden="true"
      >
        E
      </div>
      <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
        <div className="flex items-center gap-1.5">
          <span
            className="w-2 h-2 rounded-full bg-royal opacity-60 animate-bounce"
            style={{ animationDelay: '0ms', animationDuration: '900ms' }}
          />
          <span
            className="w-2 h-2 rounded-full bg-royal opacity-60 animate-bounce"
            style={{ animationDelay: '150ms', animationDuration: '900ms' }}
          />
          <span
            className="w-2 h-2 rounded-full bg-royal opacity-60 animate-bounce"
            style={{ animationDelay: '300ms', animationDuration: '900ms' }}
          />
        </div>
      </div>
    </div>
  );
}
