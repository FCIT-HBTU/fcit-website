import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';
import { assetUrl } from './utils/assetUrl';

// Expose base-aware CSS background URLs so subpath deployments (e.g. /fcit-website/) never 404
if (typeof document !== 'undefined') {
  const rootStyle = document.documentElement.style;
  rootStyle.setProperty('--fcit-cloudscape-url', `url("${assetUrl('/images/backgrounds/fcit-cloudscape.png')}")`);
  rootStyle.setProperty('--dev-grid-url', `url("${assetUrl('/assets/dev-guild/textures/technical-grid.svg')}")`);
  rootStyle.setProperty('--guild-microgrid-url', `url("${assetUrl('/assets/guilds/texture-microgrid.svg')}")`);
  rootStyle.setProperty('--guild-contour-url', `url("${assetUrl('/assets/guilds/texture-contour-lines.svg')}")`);
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
