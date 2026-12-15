import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../index.css';
import AdminApp from './AdminApp';
import { ToolErrorBoundary } from '../components/ToolErrorBoundary';

createRoot(document.getElementById('admin-root')!).render(
  <StrictMode>
    <ToolErrorBoundary>
      <AdminApp />
    </ToolErrorBoundary>
  </StrictMode>,
);
