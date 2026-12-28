const paths = {
  down: <path d="M12 4v16m-7-7 7 7 7-7" />,
  up: <path d="M12 20V4m-7 7 7-7 7 7" />,
  external: <path d="M5 19 19 5M6 5h13v13" />,
  mail: <><rect x="2.5" y="4.5" width="19" height="15" rx="2.5" /><path d="m3 6 9 6.5L21 6" /></>,
  moon: <path d="M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z" />,
  sun: <><circle cx="12" cy="12" r="4.5" /><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4" /></>,
  menu: <path d="M3 6h18M3 12h18M3 18h18" />,
  close: <path d="m5 5 14 14m0-14L5 19" />,
  GitHub: <path stroke="none" fill="currentColor" d="M12 .8A11.4 11.4 0 0 0 8.4 23c.6.1.8-.2.8-.5v-2.2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 1.7 2.7 1.2 3.4.9.1-.7.4-1.2.7-1.5-2.5-.3-5.2-1.3-5.2-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0C17 5 18 5.2 18 5.2c.6 1.6.2 2.8.1 3.1.7.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.2 5.7.4.4.7 1.1.7 2.1v3.3c0 .3.2.6.8.5A11.4 11.4 0 0 0 12 .8Z" />,
  LinkedIn: <path stroke="none" fill="currentColor" fillRule="evenodd" d="M3.3 1.5h17.4a1.8 1.8 0 0 1 1.8 1.8v17.4a1.8 1.8 0 0 1-1.8 1.8H3.3a1.8 1.8 0 0 1-1.8-1.8V3.3a1.8 1.8 0 0 1 1.8-1.8ZM4.6 9.5h3.2v10H4.6ZM6.2 4.4a1.85 1.85 0 1 0 0 3.7 1.85 1.85 0 0 0 0-3.7ZM10 9.5h3v1.4h.05c.42-.8 1.47-1.66 3.02-1.66 3.2 0 3.8 2.1 3.8 4.83v5.43H16.7v-4.8c0-1.15 0-2.63-1.6-2.63-1.65 0-1.94 1.26-1.94 2.55v4.89H10Z" />,
  Instagram: <><rect x="2.5" y="2.5" width="19" height="19" rx="5.5" /><circle cx="12" cy="12" r="4.6" /><circle cx="17.8" cy="6.3" r="1.25" stroke="none" fill="currentColor" /></>,
};

export default function Icon({ name, size = 22 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}
