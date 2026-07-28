import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Studio } from './Studio.js';
import { Landing } from '../landing/Landing.js';
import './studio.css';
import '../landing/landing.css';

/** Hash routing: #/studio is the app, everything else is the landing page. */
function App() {
  const [route, setRoute] = useState(() => window.location.hash);
  useEffect(() => {
    const onHash = () => setRoute(window.location.hash);
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const inStudio = route.startsWith('#/studio');
  useEffect(() => {
    document.body.style.overflow = inStudio ? 'hidden' : '';
  }, [inStudio]);

  if (inStudio) return <Studio onExit={() => (window.location.hash = '')} />;
  return <Landing onEnter={() => (window.location.hash = '#/studio')} />;
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
