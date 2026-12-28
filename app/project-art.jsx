const illustrations = {
  cloud: (
    <>
      <path d="M121 164a45 45 0 0 1-5-90 62 62 0 0 1 117 2 44 44 0 0 1 4 88Z" fill="#4285f4" />
      <path d="M118 164a36 36 0 0 1 10-70 48 48 0 0 1 93 15 29 29 0 0 1 13 55Z" fill="#1967d2" />
      <path d="M175 65Q180 100 215 105Q180 110 175 145Q170 110 135 105Q170 100 175 65" fill="#fff" />
      <path d="M250 25Q253 49 277 52Q253 55 250 79Q247 55 223 52Q247 49 250 25" fill="#f9ab00" />
      <circle cx="98" cy="56" r="8" fill="#34a853" />
    </>
  ),
  shopping: (
    <>
      <g transform="rotate(-10 175 110)">
        <path d="M100 71h129l16 108H88Z" fill="#1967d2" />
        <path d="M111 71h118l16 108H122Z" fill="#4285f4" />
        <path d="M137 86V61a29 29 0 0 1 58 0v25" fill="none" stroke="#174ea6" strokeWidth="10" strokeLinecap="round" />
      </g>
      <g transform="rotate(21 233 130)">
        <path d="M197 106l28-25h27l28 25v66a9 9 0 0 1-9 9h-65a9 9 0 0 1-9-9Z" fill="#fbbc04" />
        <circle cx="238" cy="101" r="6" fill="#fff" />
        <path d="M223 156l29-29" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
        <circle cx="224" cy="128" r="6" fill="#fff" /><circle cx="252" cy="155" r="6" fill="#fff" />
      </g>
    </>
  ),
  diary: (
    <>
      <g transform="rotate(-11 170 107)">
        <rect x="102" y="32" width="123" height="149" rx="15" fill="#5b35b6" />
        <rect x="108" y="150" width="112" height="25" rx="10" fill="white" />
        <rect x="102" y="29" width="123" height="135" rx="13" fill="#8964e8" />
        <path d="M123 30v134" stroke="#6744c6" strokeWidth="7" />
        <path d="M148 97v7m12-20v31m12-44v54m12-40v25m12-17v9" fill="none" stroke="white" strokeWidth="6" strokeLinecap="round" />
      </g>
      <circle cx="236" cy="141" r="41" fill="#ff8e9b" />
      <g stroke="#501c56" strokeWidth="5" strokeLinecap="round" fill="none">
        <rect x="229" y="118" width="14" height="27" rx="7" />
        <path d="M220 137a16 16 0 0 0 32 0m-16 17v9m-8 0h16" />
      </g>
    </>
  ),
  travel: (
    <>
      <g transform="rotate(8 180 115)">
        <rect x="147" y="42" width="66" height="54" rx="11" stroke="#137333" strokeWidth="10" fill="none"/>
        <rect x="95" y="72" width="170" height="105" rx="18" fill="#34a853" />
        <path d="M125 72v105m106-105v105" stroke="#137333" strokeWidth="10" />
        <path d="M149 146l43-51 34 51Z" fill="#fff" />
        <path d="M132 146l32-36 32 36Z" fill="#a8dab5" />
        <circle cx="154" cy="97" r="10" fill="#fdd663" />
      </g>
      <path d="m225 56 77-31-36 77-13-31Z" fill="#4285f4" />
      <path d="m253 71 49-46-55 43-6 20Z" fill="#174ea6" />
    </>
  ),
  chip: (
    <>
      {[0, 90, 180, 270].map(angle =>
        <path key={angle} transform={`rotate(${angle} 180 105)`} d="M144 35v140m24-140v140m24-140v140m24-140v140" stroke="#e8710a" strokeWidth="9" strokeLinecap="round" />
      )}
      <rect x="119" y="44" width="122" height="122" rx="20" fill="#f9ab00" />
      <path d="M180 61Q184 100 224 105 184 110 180 149 176 110 136 105 176 100 180 61" fill="white" />
    </>
  ),
  calendar: (
    <g transform="rotate(-8 180 105)">
      <rect x="106" y="43" width="148" height="130" rx="18" fill="white" />
      <path d="M106 87V61q0-18 18-18h112q18 0 18 18v26Z" fill="#ea4335" />
      <path d="M143 33v24m74-24v24" stroke="#a50e0e" strokeWidth="10" strokeLinecap="round" />
      <path d="m150 128 22 20 40-42" fill="none" stroke="#34a853" strokeLinecap="round" strokeLinejoin="round" strokeWidth="12" />
    </g>
  ),
  chat: (
    <>
      <path d="M96 37h130q20 0 20 20v66q0 20-20 20h-99l-31 29V60Z" fill="#4285f4" />
      <path d="M123 73h89m-89 26h54" stroke="white" strokeLinecap="round" strokeWidth="10" />
      <path d="M236 79Q242 122 288 130 242 138 236 181 230 138 184 130 230 122 236 79" fill="#174ea6" />
    </>
  ),
};

export default function ProjectArt({ art }) {
  return <svg className={`art ${art}`} viewBox="0 0 360 210" aria-hidden="true">{illustrations[art]}</svg>;
}
