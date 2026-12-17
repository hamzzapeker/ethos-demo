export default function Logo({ className = "", light = false }) {
  const fill = light ? "#ffffff" : "#2b2b2b";
  return (
    <svg viewBox="0 0 176 40" className={className} role="img" aria-label="ETHOS">
      <rect x="0" y="4" width="26" height="6" rx="1.5" fill={fill} />
      <rect x="0" y="17" width="22" height="6" rx="1.5" fill={fill} />
      <rect x="0" y="30" width="26" height="6" rx="1.5" fill={fill} />
      <text x="31" y="36" fontFamily="Manrope Variable, sans-serif" fontWeight="800" fontSize="44" letterSpacing="-1" fill={fill}>THOS</text>
    </svg>
  );
}
