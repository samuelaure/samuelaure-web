import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { preloadForPath } from './blog/posts';

const container = document.getElementById('root')!;
const app = (
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

if (container.hasChildNodes()) {
  // Página prerenderizada (blog): se hidrata sobre el HTML estático.
  preloadForPath(window.location.pathname).then(() => {
    ReactDOM.hydrateRoot(container, app);
  });
} else {
  ReactDOM.createRoot(container).render(app);
}
