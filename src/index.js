import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import './slick-font-override.css';
import reportWebVitals from './reportWebVitals';

const container = document.getElementById('root');
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Pages are prerendered to static HTML at build time (scripts/prerender.mjs):
// attach to that markup instead of re-creating it. 404.html is served for any
// unknown URL, so its markup may not match the route - render it from scratch.
if (container.hasChildNodes() && !container.hasAttribute('data-no-hydrate')) {
  ReactDOM.hydrateRoot(container, app);
} else {
  ReactDOM.createRoot(container).render(app);
}

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
