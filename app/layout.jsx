import './globals.css';

export const metadata = { title: 'Edgardo Panchana | Mobile Architect & On-Device AI', description: 'Arquitectura móvil, backend e inteligencia artificial on-device. Portafolio de Edgardo Panchana.' };

export default function Layout({ children }) {
  return <html lang="es" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:`try{document.documentElement.dataset.theme=localStorage.getItem('theme')||'dark'}catch(e){document.documentElement.dataset.theme='dark'}`}} /></head><body>{children}</body></html>;
}
