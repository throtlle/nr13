export function TechnicalVisual() {
  return (
    <div
      className="relative mx-auto aspect-[4/3] w-full max-w-2xl"
      role="img"
      aria-label="Ilustração técnica de um vaso de pressão com manômetro, pontos de medição, gráfico de espessura e prévia de relatório"
    >
      <svg viewBox="0 0 720 540" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="vessel" x1="0" x2="1">
            <stop offset="0" stopColor="#122D49" />
            <stop offset="0.48" stopColor="#2B6F7B" />
            <stop offset="1" stopColor="#0B1F33" />
          </linearGradient>
          <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#FFFFFF" stopOpacity=".96" />
            <stop offset="1" stopColor="#E8EDF1" stopOpacity=".88" />
          </linearGradient>
          <filter id="shadow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow
              dx="0"
              dy="18"
              stdDeviation="22"
              floodColor="#03111F"
              floodOpacity=".38"
            />
          </filter>
        </defs>
        <g opacity=".22" stroke="#85BCC7" strokeWidth="1">
          {Array.from({ length: 13 }).map((_, i) => (
            <line key={`v-${i}`} x1={i * 60} y1="0" x2={i * 60} y2="540" />
          ))}
          {Array.from({ length: 10 }).map((_, i) => (
            <line key={`h-${i}`} x1="0" y1={i * 60} x2="720" y2={i * 60} />
          ))}
        </g>
        <g fill="none" stroke="#70A8B3" strokeDasharray="6 8" opacity=".7">
          <path d="M52 105h172M495 110h174M83 436h160M495 450h162" />
          <path d="M102 82v381M617 75v395" />
        </g>
        <g filter="url(#shadow)">
          <path
            d="M267 138c0-39 32-70 71-70h42c39 0 71 31 71 70v254c0 39-32 70-71 70h-42c-39 0-71-31-71-70z"
            fill="url(#vessel)"
            stroke="#75B3C0"
            strokeWidth="2"
          />
          <ellipse
            cx="359"
            cy="138"
            rx="92"
            ry="29"
            fill="#17475B"
            stroke="#75B3C0"
            strokeWidth="2"
          />
          <ellipse
            cx="359"
            cy="392"
            rx="92"
            ry="29"
            fill="#0E2A41"
            stroke="#75B3C0"
            strokeWidth="2"
          />
          <path
            d="M324 107V72h70v35M323 421v48h-34M395 421v48h34"
            stroke="#81B8C3"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d="M451 211h64v42h-64M267 284h-53v38h53"
            fill="#163F55"
            stroke="#75B3C0"
            strokeWidth="3"
          />
          <circle cx="520" cy="232" r="24" fill="#0B1F33" stroke="#F97316" strokeWidth="5" />
          <circle cx="209" cy="303" r="21" fill="#0B1F33" stroke="#75B3C0" strokeWidth="4" />
        </g>
        <g className="origin-[358px_73px] motion-safe:animate-gauge">
          <circle cx="358" cy="72" r="55" fill="#E8EDF1" stroke="#165F70" strokeWidth="6" />
          <circle cx="358" cy="72" r="43" fill="#0B1F33" />
          <path
            d="M330 90a37 37 0 0 1 57-44"
            fill="none"
            stroke="#F97316"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path d="M358 72l25-23" stroke="#F97316" strokeWidth="5" strokeLinecap="round" />
          <circle cx="358" cy="72" r="6" fill="#F97316" />
        </g>
        {[190, 245, 303, 355].map((y, i) => (
          <g
            key={y}
            className="motion-safe:animate-measure"
            style={{ animationDelay: `${i * 180}ms` }}
          >
            <circle cx="430" cy={y} r="8" fill="#F97316" />
            <circle cx="430" cy={y} r="15" fill="none" stroke="#F97316" opacity=".5" />
            <path d={`M445 ${y}h45`} stroke="#F97316" strokeDasharray="3 4" />
          </g>
        ))}
        <g transform="translate(485 295)" filter="url(#shadow)">
          <rect width="205" height="128" rx="16" fill="url(#glass)" stroke="#B8CBD3" />
          <text x="18" y="27" fill="#0B1F33" fontSize="12" fontWeight="700">
            PERFIL DE ESPESSURA
          </text>
          <g stroke="#CED8DE" strokeWidth="1">
            <line x1="18" y1="48" x2="187" y2="48" />
            <line x1="18" y1="73" x2="187" y2="73" />
            <line x1="18" y1="98" x2="187" y2="98" />
          </g>
          <polyline
            points="18,91 52,75 86,82 120,54 153,64 187,42"
            fill="none"
            stroke="#165F70"
            strokeWidth="4"
          />
          <polyline
            points="18,101 52,94 86,87 120,90 153,72 187,70"
            fill="none"
            stroke="#F97316"
            strokeWidth="3"
            strokeDasharray="6 4"
          />
        </g>
        <g transform="translate(34 155) rotate(-3 90 110)" filter="url(#shadow)">
          <rect width="174" height="220" rx="14" fill="url(#glass)" stroke="#B8CBD3" />
          <rect x="16" y="16" width="42" height="8" rx="4" fill="#F97316" />
          <text x="16" y="45" fill="#0B1F33" fontSize="13" fontWeight="700">
            RELATÓRIO NR-13
          </text>
          <rect x="16" y="62" width="142" height="56" rx="8" fill="#E8EDF1" />
          <path
            d="M28 103l22-19 23 9 24-20 29 16 20-12"
            fill="none"
            stroke="#165F70"
            strokeWidth="3"
          />
          <g fill="#B4C0C9">
            <rect x="16" y="138" width="142" height="5" rx="2" />
            <rect x="16" y="153" width="115" height="5" rx="2" />
            <rect x="16" y="168" width="142" height="5" rx="2" />
            <rect x="16" y="183" width="91" height="5" rx="2" />
          </g>
          <rect x="16" y="199" width="54" height="7" rx="3" fill="#F97316" />
        </g>
      </svg>
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/15 bg-navy/80 px-4 py-2 text-xs font-semibold text-slate-200 backdrop-blur">
        <span className="size-2 rounded-full bg-emerald-400" aria-hidden="true" />
        Inspeção estruturada
      </div>
    </div>
  )
}
