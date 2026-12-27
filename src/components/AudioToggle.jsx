/**
 * Floating Sound Toggle Button (top-right corner)
 * Styled to match the royal cream & champagne-gold wedding palette.
 */
export default function AudioToggle({ isPlaying, onToggle, className = '' }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isPlaying ? 'Mute background music' : 'Play background music'}
      title={isPlaying ? 'Mute music' : 'Play music'}
      className={`pointer-events-auto flex h-9 w-9 items-center justify-center rounded-full border border-[#d9bf82] bg-[#fcf7ec]/85 text-[#781f35] shadow-[0_4px_14px_rgba(0,0,0,0.18)] ring-1 ring-white/60 backdrop-blur-md transition-transform duration-200 hover:scale-105 active:scale-95 ${className}`.trim()}
    >
      {isPlaying ? (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
        >
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
        </svg>
      ) : (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4 opacity-75"
        >
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
          <line x1="23" y1="9" x2="17" y2="15" />
          <line x1="17" y1="9" x2="23" y2="15" />
        </svg>
      )}
    </button>
  )
}
