import type { scenarios } from '../training'
export function EquipmentArt({
  item,
  labels = false,
  marked = [],
}: {
  item: (typeof scenarios)[number]
  labels?: boolean
  marked?: string[]
}) {
  return (
    <svg
      viewBox="0 0 500 220"
      className="w-full"
      role="img"
      aria-label={'Croqui sem escala · ' + item.name}
    >
      <g stroke="#1c5873" strokeWidth="3" strokeLinejoin="round" fill="#d5e9ef">
        {item.slug === 'vasos' ? (
          <>
            <path d="M147 160l-18 41h53l-16-41m158 0-18 41h53l-16-41M179 61V17h25v44M172 17h39M277 175v27h24v-27M271 202h37" />
            <rect x="32" y="40" width="436" height="140" rx="70" />
            <path d="M110 40v140M390 40v140M349 39V18h21v21M344 18h31" />
            <path
              d="M116 140q20 -6 46 0t46 0t46 0t46 0t46 0t38 0v35H116Z"
              fill="#86c9d8"
              stroke="none"
            />
          </>
        ) : item.slug === 'caldeiras' ? (
          <>
            <rect x="35" y="37" width="430" height="146" rx="30" />
            <path d="M92 37v146M408 37v146M184 37V12h22v25M344 37V12h22v25M121 183v16h48v-16M317 183v16h48v-16" />
            <path d="M92 79h316v11H92ZM92 99h316v11H92ZM92 122h316v24H92Z" fill="#ffc282" />
            <path
              d="M15 134h350l-13 -6m13 6-13 6M364 84H127l12 -6m-12 6 12 6"
              fill="none"
              stroke="#a9430a"
            />
          </>
        ) : item.slug === 'tubulacoes' ? (
          <>
            <path d="M42 47h308q91 0 91 89v54h-60v-54q0-29-31-29H248v65h-52v-65H42Z" />
            <path d="M42 36v82M32 36v82M182 172h80M182 181h80M368 190h86M368 199h86M265 47V21h18v26M257 21h34M152 47v60M350 47v60M381 136h60" />
          </>
        ) : (
          <>
            <path d="M50 187V66L250 15l200 51v121ZM50 66h400M50 114h400M43 187h414M35 198h430M171 66v48M320 66v48M143 114v73M250 114v73M356 114v73" />
            <path d="M202 27V13h-19v18M177 13h31M450 147h23v17h-23M473 139v33" />
          </>
        )}
      </g>
      {labels &&
        item.spots.map(([, , x, y], i) => (
          <g key={i} transform={'translate(' + x + ' ' + y + ')'}>
            <circle
              r="17"
              fill={marked.includes('ABCD'[i]) ? '#b33809' : '#075970'}
              stroke="white"
              strokeWidth="3"
            />
            <text
              fill="white"
              textAnchor="middle"
              y="6"
              fontFamily="Arial"
              fontWeight="bold"
              fontSize="17"
            >
              {'ABCD'[i]}
            </text>
          </g>
        ))}
    </svg>
  )
}
