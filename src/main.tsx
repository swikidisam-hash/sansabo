import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import './sansabo-experience.css';

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      // Non-blocking failure for unsupported or restricted environments
    });
  });
}

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
