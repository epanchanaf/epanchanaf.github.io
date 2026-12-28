// The clipping coordinates match the original 1182 × 665 conference photo.
export default function Portrait() {
  return (
    <svg className="portrait" viewBox="0 0 560 520" role="img" aria-label="Edgardo Panchana durante una charla en DevFest">
      <defs>
        <clipPath id="speaker">
          <path d="M392 480 394 387Q389 422 365 423Q334 420 339 373Q324 367 332 345L346 284Q350 256 374 252L389 244Q389 219 413 215L422 212 410 205Q401 188 423 172L413 134 403 94Q391 62 435 46Q477 25 502 64Q516 76 517 106C531 98 526 139 512 146L513 181 555 194C598 194 635 201 654 246Q657 194 648 151L645 151 644 138 646 137 630 87Q626 80 636 66L638 37 621 27 625 20 640 29Q641 19 649 27Q649 14 655 19L661 37Q662 12 668 16Q673 15 671 48L684 56 696 38Q705 36 689 60L694 66 690 73 683 69Q671 100 677 135L681 135 683 146 677 149C682 179 725 294 689 297Q680 301 663 297Q640 320 611 286L602 295 596 301Q595 316 599 335Q606 365 610 414L623 484Z" />
        </clipPath>
        <clipPath id="frame">
          <path d="M66 0H494V262a214 214 0 1 1-428 0Z" />
        </clipPath>
      </defs>
      <circle cx="280" cy="262" r="214" fill="#d3e3fd" />
      <g clipPath="url(#frame)">
        <image href="/profile.jpeg" width="1182" height="665" transform="translate(-224 4)" clipPath="url(#speaker)" />
      </g>
      <g fill="none" stroke="#4285f4" strokeWidth="13" strokeLinecap="round">
        <path d="M31 336c-4 66 79 43 76-1-2-35-44 7-23 51 14 29 49 37 84 20" />
      </g>
      <g transform="translate(94 104) rotate(-15)" stroke="#fbbc04" strokeWidth="15" strokeLinecap="round">
        {[0, 30, 60, 90, 120, 150].map(angle => (
          <path key={angle} d="M0 -44V44" transform={`rotate(${angle})`} />
        ))}
      </g>
      <circle cx="504" cy="171" r="19" fill="#ea4335" />
      <path fill="#34a853" d="M457 347c2-7 10-7 12 0 7 35 21 51 56 58 7 2 7 10 0 12-35 7-49 22-56 58-2 7-10 7-12 0-7-36-22-51-57-58-7-2-7-10 0-12 35-7 50-23 57-58Z" />
    </svg>
  );
}
