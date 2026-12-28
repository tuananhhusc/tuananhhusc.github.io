export function VluBrandShield({ className = 'vlu-brand-shield' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12 10 H88 V52 C88 74 68 88 50 94 C32 88 12 74 12 52 Z"
        fill="#d72134"
      />
      <path d="M12 10 H88 V22 H12 Z" fill="#1f2251" />
      <text
        x="50"
        y="59"
        fontFamily="var(--font-display), sans-serif"
        fontSize="27"
        fontWeight="800"
        fill="#ffffff"
        textAnchor="middle"
        letterSpacing="1.2"
      >
        NTA
      </text>
      <polyline
        points="24,73 38,73 44,66 51,80 57,69 63,76 76,73"
        stroke="#febd25"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function VluChevronRight() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="9 6 15 12 9 18" />
    </svg>
  );
}

export function VluGeoCornerPattern({
  stroke = '#ffffff',
  position = 'bottom-right',
}: {
  stroke?: string;
  position?: 'top-right' | 'bottom-right';
}) {
  const style: React.CSSProperties =
    position === 'top-right'
      ? { top: 0, right: 0, width: 180, height: 180 }
      : { bottom: 0, right: 0, width: 180, height: 180 };

  return (
    <svg
      className="vlu-geo-pattern"
      style={style}
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M180 40 H90 C62.386 40 40 62.386 40 90 V180"
        stroke={stroke}
        strokeWidth="1.5"
      />
      <path
        d="M180 90 H120 C103.431 90 90 103.431 90 120 V180"
        stroke={stroke}
        strokeWidth="1.5"
      />
      <line x1="135" y1="0" x2="135" y2="180" stroke={stroke} strokeWidth="1" />
      <line x1="0" y1="135" x2="180" y2="135" stroke={stroke} strokeWidth="1" />
    </svg>
  );
}
