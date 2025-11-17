export default function Logo({
  className = "w-12 h-12",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="binGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
      </defs>
      <path
        d="M 25 35 Q 24 40 25 65 Q 25 75 30 78 L 70 78 Q 75 75 75 65 Q 76 40 75 35 Z"
        fill="url(#binGrad)"
        stroke="#047857"
        strokeWidth="2"
      />
      <rect x="20" y="28" width="60" height="8" rx="2" fill="#047857" />
      <ellipse cx="50" cy="25" rx="7" ry="4" fill="#047857" />
      <g
        transform="translate(50,55)"
        stroke="#fff"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      >
        <path d="M -8 -12 L -12 -15 L -8 -18" />
        <path d="M 8 -12 L 12 -15 L 8 -18" />
        <path d="M 0 5 L -3 8 L 3 8" />
        <circle cx="0" cy="-12" r="10" strokeDasharray="2 3" opacity="0.6" />
      </g>

      <circle cx="40" cy="48" r="3" fill="#1e293b" />
      <circle cx="60" cy="48" r="3" fill="#1e293b" />
      <circle cx="41" cy="47" r="1" fill="#fff" opacity="0.7" />
      <circle cx="61" cy="47" r="1" fill="#fff" opacity="0.7" />
      <path
        d="M 42 58 Q 50 62 58 58"
        stroke="#1e293b"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}
