import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface BoundaryState {
  hasError: boolean;
}

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  BoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): BoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="min-h-screen flex items-center justify-center p-6" style={{ backgroundColor: 'var(--tv-ground, #fbf7ec)', color: 'var(--tv-ink, #17120e)' }}>
          <div className="max-w-md w-full rounded-2xl border p-6 space-y-4 text-center" style={{ backgroundColor: 'var(--tv-surface, #ffffff)', borderColor: 'var(--tv-hairline, rgba(182,139,58,0.28))' }}>
            <h1 className="text-xl font-bold">Unable to open this page cleanly</h1>
            <p className="text-sm opacity-80">
              Please refresh once to clear saved page files and reload ToolKoraHub on this device.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-4 py-2.5 rounded-xl text-sm font-semibold"
              style={{ backgroundColor: 'var(--tv-burgundy, #731a2f)', color: '#fffdf9' }}
            >
              Reload ToolKoraHub
            </button>
          </div>
        </main>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <AppErrorBoundary>
    <App />
  </AppErrorBoundary>,
);
