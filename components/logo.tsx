export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 440 118" className={className} aria-hidden="true">
      <g transform="translate(4,12)">
        <circle cx="26" cy="16" r="10" fill="#6C30CC" />
        <path
          d="M26 27 C24 38 12 40 12 54 C12 70 26 80 46 74"
          fill="none"
          stroke="#6C30CC"
          strokeWidth="13"
          strokeLinecap="round"
        />
        <circle cx="46" cy="44" r="8" fill="#CC68A4" />
        <path
          d="M38.6 51.2c1.4 9.2 5.6 15.2 11.6 14.8 5.2-.3 8.6-4.6 8.6-9.8-4.6 2.4-9.2 2-13.2-.6-2.4-1.6-4.8-3.4-7-4.4z"
          fill="#CC68A4"
        />
      </g>
      <text
        x="112"
        y="40"
        fill="#6C30CC"
        style={{
          fontFamily: "var(--font-telugu), 'Noto Sans Telugu', sans-serif",
          fontSize: 20,
          fontWeight: 700,
        }}
      >
        శ్రీ
      </text>
      <text
        x="110"
        y="78"
        fill="#6C30CC"
        style={{
          fontFamily: "var(--font-nunito), Nunito, sans-serif",
          fontSize: 48,
          fontWeight: 800,
        }}
      >
        kurapati
      </text>
      <text
        x="112"
        y="100"
        fill="#CC68A4"
        style={{
          fontFamily: "var(--font-nunito), Nunito, sans-serif",
          fontSize: 10.5,
          fontWeight: 700,
          letterSpacing: "0.04em",
        }}
      >
        CHILDREN&apos;S AND MULTISPECIALITY HOSPITAL
      </text>
    </svg>
  )
}
