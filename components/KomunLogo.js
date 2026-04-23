/**
 * Komün Smiley Logo
 * Two asterisk/star eyes + curved smile
 * Matches the brand icon from Instagram & glass sign
 */
export default function KomunLogo({ size = 48, color = 'currentColor', className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="komün logo"
    >
      {/* Left eye — asterisk/star */}
      <g transform="translate(33, 36)">
        <line x1="0" y1="-10" x2="0" y2="10" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
        <line x1="-10" y1="0" x2="10" y2="0" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
        <line x1="-7" y1="-7" x2="7" y2="7" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
        <line x1="7" y1="-7" x2="-7" y2="7" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
      </g>

      {/* Right eye — asterisk/star */}
      <g transform="translate(67, 36)">
        <line x1="0" y1="-10" x2="0" y2="10" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
        <line x1="-10" y1="0" x2="10" y2="0" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
        <line x1="-7" y1="-7" x2="7" y2="7" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
        <line x1="7" y1="-7" x2="-7" y2="7" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
      </g>

      {/* Smile */}
      <path
        d="M 30 58 Q 50 78 70 58"
        stroke={color}
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  )
}
