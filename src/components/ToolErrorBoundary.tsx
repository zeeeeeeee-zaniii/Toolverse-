import React from 'react';

interface ToolErrorBoundaryProps {
  children: React.ReactNode;
  /** Silent boundaries render nothing on error (modals/widgets). */
  silent?: boolean;
  onBackHome?: () => void;
}

interface ToolErrorBoundaryState {
  hasError: boolean;
}

/**
 * DEC-115 isolation: one tool/page crashing must not take down the whole
 * site. Header, footer and navigation live outside this boundary, so the
 * visitor can always go home or open another tool. Keyed by route in App
 * so navigating away resets the error state.
 */
export class ToolErrorBoundary extends React.Component<
  ToolErrorBoundaryProps,
  ToolErrorBoundaryState
> {
  constructor(props: ToolErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ToolErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(): void {
    // Intentionally no user data leaves the device; error stays local.
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }
    if (this.props.silent) {
      return null;
    }
    return (
      <section
        role="alert"
        className="max-w-md w-full mx-auto rounded-2xl border p-6 space-y-4 text-center my-10"
        style={{
          backgroundColor: 'var(--tv-surface, #ffffff)',
          borderColor: 'var(--tv-hairline, rgba(182,139,58,0.28))',
          color: 'var(--tv-ink, #17120e)',
        }}
      >
        <h2 className="text-lg font-bold">This tool hit a problem</h2>
        <p className="text-sm opacity-80">
          Only this page is affected — the rest of ToolKoraHub is fine. Go back
          home or reload this tool.
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {this.props.onBackHome ? (
            <button
              type="button"
              onClick={this.props.onBackHome}
              className="px-4 py-2.5 rounded-xl text-sm font-semibold"
              style={{ backgroundColor: 'var(--tv-burgundy, #731a2f)', color: '#fffdf9' }}
            >
              Back to all tools
            </button>
          ) : null}
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-4 py-2.5 rounded-xl text-sm font-semibold border"
            style={{ borderColor: 'var(--tv-hairline, rgba(182,139,58,0.28))' }}
          >
            Reload this tool
          </button>
        </div>
      </section>
    );
  }
}
