import { createRoot } from 'react-dom/client';
import './styles/tailwind.css';
import './styles/global.css';
import App from './App.tsx';

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Root element #root not found');

// note: StrictMode is intentionally off — the canvas engines and
// ScrollSmoother are imperative singletons; double-mounting them in dev
// produces ghost render loops.
createRoot(rootElement).render(<App />);
