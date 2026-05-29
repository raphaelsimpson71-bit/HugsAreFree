export default function Daisy({ className = '', spin = false }: { className?: string; spin?: boolean }) {
  return (
    <svg
      className={`${className} ${spin ? 'animate-[spin_18s_linear_infinite]' : ''}`}
      viewBox="0 0 100 100"
      fill="none"
    >
      <g stroke="#111" strokeWidth="3">
        <ellipse cx="50" cy="22" rx="9" ry="16" fill="#fff" />
        <ellipse cx="50" cy="78" rx="9" ry="16" fill="#fff" />
        <ellipse cx="22" cy="50" rx="16" ry="9" fill="#fff" />
        <ellipse cx="78" cy="50" rx="16" ry="9" fill="#fff" />
        <ellipse cx="30" cy="30" rx="13" ry="9" fill="#fff" transform="rotate(-45 30 30)" />
        <ellipse cx="70" cy="30" rx="13" ry="9" fill="#fff" transform="rotate(45 70 30)" />
        <ellipse cx="30" cy="70" rx="13" ry="9" fill="#fff" transform="rotate(45 30 70)" />
        <ellipse cx="70" cy="70" rx="13" ry="9" fill="#fff" transform="rotate(-45 70 70)" />
      </g>
      <circle cx="50" cy="50" r="11" fill="#FDB827" stroke="#111" strokeWidth="3" />
    </svg>
  )
}
