import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import App from './App.jsx';

export { pages, notFoundMeta } from './data/pages.js';
export { schemaFor, siteUrl } from './data/schema.js';

export const render = (path) =>
  renderToString(<StrictMode><StaticRouter location={path}><App /></StaticRouter></StrictMode>);
