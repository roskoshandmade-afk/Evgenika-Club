import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { resolvePageId } from './pagesData.ts';
import './index.css';

const rootEl = document.getElementById('root');
if (rootEl) {
  const pageId = resolvePageId(rootEl.dataset.page);
  createRoot(rootEl).render(<App pageId={pageId} />);
}
