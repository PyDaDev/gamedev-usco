export function HeroScene() {
  const stars = [
    [40, 40], [120, 90], [210, 30], [330, 70], [470, 36],
    [560, 92], [650, 44], [730, 80], [90, 150], [700, 150],
  ];

  return (
    <svg
      className="art"
      viewBox="0 0 800 440"
      role="img"
      aria-labelledby="hero-art-title"
    >
      <title id="hero-art-title">
        Ilustración pixel art de un nivel de videojuego con un personaje,
        monedas, una bandera de meta y un control de consola
      </title>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1b1450" />
          <stop offset="0.6" stopColor="#7a5cd6" />
          <stop offset="1" stopColor="#ff9a82" />
        </linearGradient>
      </defs>

      <rect width="800" height="440" rx="24" fill="url(#sky)" />
      {stars.map(([x, y], i) => (
        <rect key={i} x={x} y={y} width="6" height="6" fill="#fff" opacity=".85" />
      ))}
      <circle cx="620" cy="250" r="70" fill="#ffd9a8" opacity=".9" />
      <polygon
        points="0,360 120,230 220,330 330,200 470,350 580,250 700,340 800,270 800,440 0,440"
        fill="#3a2a8c"
        opacity=".85"
      />
      <polygon
        points="0,400 150,310 260,390 400,300 540,395 680,320 800,390 800,440 0,440"
        fill="#2a1d6e"
      />

      {/* Suelo y plataformas */}
      <rect x="0" y="380" width="800" height="60" fill="#5a3b2e" />
      <rect x="0" y="380" width="800" height="14" fill="#5ed36b" />
      {[
        [120, 300, 160],
        [360, 250, 140],
        [560, 300, 140],
      ].map(([x, y, w]) => (
        <g key={x}>
          <rect x={x} y={y} width={w} height="26" fill="#7a4b36" />
          <rect x={x} y={y} width={w} height="10" fill="#5ed36b" />
        </g>
      ))}

      {/* Personaje */}
      <g transform="translate(176 254)">
        <rect x="12" y="0" width="24" height="6" fill="#ff5d73" />
        <rect x="6" y="6" width="36" height="6" fill="#ff5d73" />
        <rect x="12" y="12" width="24" height="12" fill="#ffd0a6" />
        <rect x="18" y="14" width="4" height="4" fill="#1a1033" />
        <rect x="28" y="14" width="4" height="4" fill="#1a1033" />
        <rect x="6" y="24" width="36" height="12" fill="#4aa3ff" />
        <rect x="12" y="36" width="8" height="10" fill="#2d2a6e" />
        <rect x="28" y="36" width="8" height="10" fill="#2d2a6e" />
      </g>

      {/* Monedas */}
      {[400, 430, 460].map((x) => (
        <circle key={x} cx={x} cy="222" r="9" fill="#ffd447" stroke="#b8860b" strokeWidth="3" />
      ))}

      {/* Meta */}
      <rect x="730" y="290" width="6" height="90" fill="#fff" />
      <polygon points="736,290 780,308 736,326" fill="#ff5d73" />

      {/* Control flotante */}
      <g className="float" transform="translate(300 60)">
        <rect width="200" height="96" rx="44" fill="#14102f" stroke="#c9bfff" strokeWidth="3" />
        <rect x="36" y="42" width="28" height="12" fill="#c9bfff" />
        <rect x="44" y="34" width="12" height="28" fill="#c9bfff" />
        <circle cx="150" cy="34" r="8" fill="#ff9a82" />
        <circle cx="168" cy="52" r="8" fill="#ffd447" />
        <circle cx="132" cy="52" r="8" fill="#4aa3ff" />
        <circle cx="150" cy="70" r="8" fill="#5ed36b" />
        <rect x="88" y="44" width="24" height="8" rx="4" fill="#5b5499" />
      </g>
    </svg>
  );
}

export function StageArt({ kind }) {
  return (
    <svg className="art" viewBox="0 0 320 200" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`g-${kind}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2a1f6b" />
          <stop offset="1" stopColor="#ff9a82" />
        </linearGradient>
      </defs>
      <rect width="320" height="200" rx="20" fill={`url(#g-${kind})`} />

      {kind === "inicio" && (
        <g>
          <rect x="60" y="60" width="200" height="80" rx="16" fill="#14102f" stroke="#fff" strokeWidth="3" />
          <polygon points="86,84 86,116 112,100" fill="#5ed36b" />
          <text
            x="124"
            y="106"
            fill="#fff"
            fontSize="14"
            fontFamily="'Press Start 2P', monospace"
          >
            START
          </text>
          <rect x="40" y="30" width="6" height="6" fill="#fff" />
          <rect x="270" y="40" width="6" height="6" fill="#fff" />
          <rect x="250" y="165" width="6" height="6" fill="#fff" />
        </g>
      )}

      {kind === "desarrollo" && (
        <g>
          <rect x="40" y="35" width="240" height="130" rx="12" fill="#14102f" stroke="#fff" strokeWidth="3" />
          <circle cx="58" cy="50" r="5" fill="#ff5d73" />
          <circle cx="74" cy="50" r="5" fill="#ffd447" />
          <circle cx="90" cy="50" r="5" fill="#5ed36b" />
          <rect x="56" y="70" width="90" height="8" rx="4" fill="#9d8cff" />
          <rect x="72" y="88" width="130" height="8" rx="4" fill="#ff9a82" />
          <rect x="72" y="106" width="70" height="8" rx="4" fill="#5ed36b" />
          <rect x="56" y="124" width="110" height="8" rx="4" fill="#4aa3ff" />
          <text
            x="212"
            y="150"
            fill="#ffd447"
            fontSize="22"
            fontFamily="'Press Start 2P', monospace"
          >
            {"</>"}
          </text>
        </g>
      )}

      {kind === "cierre" && (
        <g>
          <path d="M110 45h100v42a50 50 0 0 1-100 0z" fill="#ffd447" stroke="#b8860b" strokeWidth="4" />
          <path d="M110 58H84a8 8 0 0 0-8 8c0 22 16 34 36 36" fill="none" stroke="#ffd447" strokeWidth="6" />
          <path d="M210 58h26a8 8 0 0 1 8 8c0 22-16 34-36 36" fill="none" stroke="#ffd447" strokeWidth="6" />
          <rect x="150" y="136" width="20" height="24" fill="#ffd447" />
          <rect x="122" y="160" width="76" height="14" rx="4" fill="#b8860b" />
          <polygon points="160,62 166,78 183,78 169,88 175,104 160,94 145,104 151,88 137,78 154,78" fill="#fff" />
          {[[50, 40, "#5ed36b"], [262, 52, "#4aa3ff"], [40, 140, "#ff5d73"], [276, 140, "#fff"], [90, 24, "#ffd447"]].map(
            ([x, y, c]) => (
              <rect key={x} x={x} y={y} width="8" height="8" fill={c} />
            )
          )}
        </g>
      )}
    </svg>
  );
}