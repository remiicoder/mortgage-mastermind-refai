import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { captureUtms } from './lib/utms.js';
import { initTracking } from './lib/tracking.js';
import './global.css';

captureUtms();
initTracking();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
