export function ValveDrawing() {
  return (
    <svg
      viewBox="0 0 500 220"
      className="w-full rounded-xl bg-slate-50"
      aria-label="Válvula de mola em corte esquemático"
    >
      <g stroke="#17506a" strokeWidth="3" fill="#d6e7ed">
        <path d="M176 187V136H142V105H157V30H240V105H256V127H327V161H248V187Z" />
        <path d="M174 100V45H224V100Z" fill="white" />
        <path d="M199 45l-18 7 35 8 -35 8 35 8 -35 8 18 8V143" fill="none" stroke="#c35315" />
        <path d="M167 144H232V153H167Z" fill="#e3a468" />
        <path d="M179 154H222V199H179ZM159 199H242M327 116v58M145 49H87M242 78H314M169 151H83M254 148H358" />
      </g>
      <g fill="#17364d" fontSize="15" fontWeight="bold">
        <text x="23" y="43">
          Castelo
        </text>
        <text x="324" y="82">
          Mola
        </text>
        <text x="21" y="141">
          Sede
        </text>
        <text x="367" y="154">
          Descarga
        </text>
        <text x="258" y="206">
          Entrada
        </text>
      </g>
    </svg>
  )
}
