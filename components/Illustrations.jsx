/* Temsili teknik çizimler — gerçek bir ETHOS projesine ait değildir. */

export function FloorPlan({ className = "" }) {
  const sprinklers = [];
  for (let x = 70; x <= 470; x += 50) for (let y = 70; y <= 150; y += 40) sprinklers.push([x, y]);
  return (
    <svg viewBox="0 0 540 420" className={className} fill="none" aria-hidden="true">
      <g stroke="rgba(255,255,255,.85)" strokeWidth="3">
        <path d="M30 30H510V390H30Z" />
        <path d="M30 190H230M290 190H510M230 190V250M290 190V250" />
        <path d="M170 190V390M370 190V390M30 300H90M130 300H170M370 300H420M460 300H510" />
      </g>
      <g stroke="rgba(255,255,255,.35)" strokeWidth="1.5">
        <path d="M230 250H290V390" />
        <path d="M120 30V60M260 30V60M400 30V60" />
      </g>
      {/* sprinkler hattı */}
      <g stroke="rgba(255,255,255,.22)" strokeWidth="1">
        <path d="M60 70H480M60 110H480M60 150H480" />
      </g>
      <g fill="rgba(255,255,255,.55)">
        {sprinklers.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="3" />)}
      </g>
      {/* dedektörler */}
      <g stroke="#e0641c" strokeWidth="1.5">
        {[[100, 250], [100, 350], [270, 330], [440, 250], [440, 350]].map(([x, y]) => (
          <g key={`${x}${y}`}><circle cx={x} cy={y} r="9" /><circle cx={x} cy={y} r="2.5" fill="#e0641c" /></g>
        ))}
      </g>
      {/* kaçış yolu */}
      <g stroke="#e0641c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path className="dash-flow" d="M100 300V220H260V390" />
        <path className="dash-flow" d="M440 300V220H260" />
        <path d="M252 378L260 392L268 378" />
      </g>
      <g>
        <rect x="226" y="396" width="68" height="18" rx="3" fill="#e0641c" />
        <text x="260" y="409" textAnchor="middle" fontFamily="Inter Variable, sans-serif" fontSize="10" fontWeight="700" fill="#fff" letterSpacing="1">ÇIKIŞ</text>
      </g>
    </svg>
  );
}

export function Section({ className = "" }) {
  return (
    <svg viewBox="0 0 480 360" className={className} fill="none" aria-hidden="true">
      <g stroke="#2b2b2b" strokeWidth="2.5">
        <path d="M40 330H440M60 330V90L240 30L420 90V330" />
        <path d="M60 170H420M60 250H420" />
      </g>
      <g stroke="#2b2b2b" strokeWidth="1.2" opacity=".35">
        <path d="M120 330V260H170V330M300 110H360V150H300ZM110 190H160V230H110ZM310 190H360V230H310Z" />
      </g>
      <g stroke="#e0641c" strokeWidth="2" strokeLinecap="round">
        <path d="M380 110V320" />
        <path d="M380 130H330M380 210H330M380 290H330" />
        <path className="dash-flow" d="M90 150H200M90 230H200" />
      </g>
      <g fill="#e0641c">
        {[[330, 130], [330, 210], [330, 290]].map(([x, y]) => <circle key={y} cx={x} cy={y} r="4" />)}
      </g>
      <g fontFamily="Inter Variable, sans-serif" fontSize="11" fill="#6b6b6b">
        <text x="300" y="102">Kolon hattı</text>
        <text x="90" y="142">Tahliye yönü</text>
      </g>
    </svg>
  );
}

export function Detail({ className = "" }) {
  return (
    <svg viewBox="0 0 400 300" className={className} fill="none" aria-hidden="true">
      <g stroke="rgba(255,255,255,.18)">
        {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${40 + i * 40} 20V280`} />)}
        {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M20 ${40 + i * 40}H380`} />)}
      </g>
      <g stroke="#fff" strokeWidth="2.5">
        <circle cx="200" cy="150" r="70" />
        <circle cx="200" cy="150" r="28" />
        <path d="M200 60V30M200 240V270M110 150H80M290 150H320" />
      </g>
      <g stroke="#e0641c" strokeWidth="2.5" strokeLinecap="round">
        <path d="M200 150L248 102" />
        <circle cx="200" cy="150" r="5" fill="#e0641c" />
      </g>
    </svg>
  );
}
