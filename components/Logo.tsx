export function Logo({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Sun rays */}
      <circle cx="24" cy="24" r="22" stroke="#c47a4a" strokeWidth="1.5" strokeDasharray="3 5" opacity="0.4" />
      {/* Sun body */}
      <circle cx="24" cy="20" r="10" fill="url(#sunGrad)" />
      {/* Earth arc */}
      <path
        d="M8 34 Q24 26 40 34"
        stroke="#1e3f6e"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M12 38 Q24 32 36 38"
        stroke="#1e3f6e"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        opacity="0.5"
      />
      <defs>
        <radialGradient id="sunGrad" cx="0.4" cy="0.35" r="0.6">
          <stop offset="0%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#c47a4a" />
        </radialGradient>
      </defs>
    </svg>
  );
}
