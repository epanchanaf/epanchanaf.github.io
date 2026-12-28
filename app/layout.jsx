import './globals.css';

export const metadata = {
  metadataBase: new URL('https://epanchanaf.github.io'),
  title: 'Edgardo Panchana | Desarrollo móvil e IA',
  description: 'Arquitecto de software móvil y docente en Ecuador. Proyectos Android, IA en el dispositivo, charlas y talleres en Latinoamérica.',
  openGraph: {
    type: 'profile',
    locale: 'es_EC',
    images: [{ url: '/profile.jpeg', width: 1182, height: 665, alt: 'Edgardo Panchana en DevFest' }],
  },
};

const loadTheme = `
  try {
    if (localStorage.getItem('theme') === 'dark') {
      document.documentElement.dataset.theme = 'dark';
    }
  } catch {}
`;

export default function Layout({ children }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: loadTheme }} /></head>
      <body>{children}</body>
    </html>
  );
}
