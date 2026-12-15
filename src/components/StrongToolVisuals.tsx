import React from 'react';

interface StrongToolVisualProps {
  toolId: string;
}

/**
 * Clean theme-compatible studio preview illustrations for the 6 Featured Strong Tools.
 * Uses existing --tv-* tokens exclusively so visuals adapt cleanly across Slate Blue & Forest Emerald Light/Dark modes.
 */
export const StrongToolVisual: React.FC<StrongToolVisualProps> = ({ toolId }) => {
  if (toolId === 'pdf-merger') {
    return (
      <div
        className="tv-strong-visual w-full h-24 rounded-lg border px-4 flex items-center justify-center gap-3 overflow-hidden"
        style={{
          backgroundColor: '#f6ded2',
          borderColor: 'var(--tv-hairline)',
        }}
        aria-hidden="true"
      >
        <div
          className="w-10 h-14 rounded-md border flex flex-col justify-between p-1.5 -rotate-6"
          style={{ backgroundColor: 'var(--tv-surface)', borderColor: 'var(--tv-hairline-strong)' }}
        >
          <span className="h-1.5 w-5 rounded-sm" style={{ backgroundColor: 'var(--tv-accent)' }} />
          <span className="space-y-1">
            <span className="block h-1 w-full rounded-sm opacity-45" style={{ backgroundColor: 'var(--tv-ink-muted)' }} />
            <span className="block h-1 w-4/5 rounded-sm opacity-45" style={{ backgroundColor: 'var(--tv-ink-muted)' }} />
          </span>
        </div>
        <span className="tv-mono text-xs font-bold" style={{ color: 'var(--tv-accent-ink)' }}>+</span>
        <div
          className="w-10 h-14 rounded-md border flex flex-col justify-between p-1.5 rotate-6"
          style={{ backgroundColor: 'var(--tv-surface)', borderColor: 'var(--tv-hairline-strong)' }}
        >
          <span className="h-1.5 w-4 rounded-sm" style={{ backgroundColor: 'var(--tv-primary)' }} />
          <span className="space-y-1">
            <span className="block h-1 w-full rounded-sm opacity-45" style={{ backgroundColor: 'var(--tv-ink-muted)' }} />
            <span className="block h-1 w-3/5 rounded-sm opacity-45" style={{ backgroundColor: 'var(--tv-ink-muted)' }} />
          </span>
        </div>
        <span className="tv-mono text-xs font-bold" style={{ color: 'var(--tv-ink-muted)' }}>→</span>
        <div
          className="w-12 h-16 rounded-md border flex flex-col justify-between p-2"
          style={{ backgroundColor: 'var(--tv-primary)', borderColor: 'var(--tv-primary)', color: 'var(--tv-primary-contrast)' }}
        >
          <span className="tv-mono text-[9px] font-bold tracking-wider">PDF</span>
          <span className="space-y-1">
            <span className="block h-1 w-full rounded-sm opacity-80" style={{ backgroundColor: 'currentColor' }} />
            <span className="block h-1 w-2/3 rounded-sm opacity-80" style={{ backgroundColor: 'currentColor' }} />
          </span>
        </div>
      </div>
    );
  }

  if (toolId === 'image-compressor') {
    return (
      <div
        className="tv-strong-visual w-full h-24 rounded-lg border px-4 flex items-center justify-between gap-3 overflow-hidden"
        style={{
          backgroundColor: '#dfe9d6',
          borderColor: 'var(--tv-hairline)',
        }}
        aria-hidden="true"
      >
        <div
          className="w-16 h-14 rounded-md border relative overflow-hidden shrink-0"
          style={{ backgroundColor: 'var(--tv-surface-lift)', borderColor: 'var(--tv-hairline-strong)' }}
        >
          <svg viewBox="0 0 64 56" className="w-full h-full">
            <circle cx="20" cy="18" r="6" fill="var(--tv-accent)" opacity="0.7" />
            <path d="M4 52 L24 26 L38 40 L48 30 L60 52 Z" fill="var(--tv-primary)" opacity="0.85" />
          </svg>
        </div>
        <div className="flex-1 min-w-0 space-y-1.5 text-end" dir="ltr">
          <div className="tv-mono text-[10px] line-through opacity-75" style={{ color: 'var(--tv-ink-muted)' }}>
            2.4 MB
          </div>
          <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--tv-surface-lift)' }}>
            <div className="h-full w-2/5 rounded-full" style={{ backgroundColor: 'var(--tv-primary)' }} />
          </div>
          <div className="tv-mono text-xs font-bold" style={{ color: 'var(--tv-sage-ink)' }}>
            280 KB
          </div>
        </div>
      </div>
    );
  }

  if (toolId === 'json-formatter') {
    return (
      <div
        className="tv-strong-visual w-full h-24 rounded-lg border px-4 py-2.5 flex flex-col justify-center gap-1 overflow-hidden tv-mono text-[11px] leading-tight"
        style={{
          backgroundColor: '#dbe7f3',
          borderColor: 'var(--tv-hairline)',
          color: 'var(--tv-ink)',
        }}
        dir="ltr"
        aria-hidden="true"
      >
        <div style={{ color: 'var(--tv-accent-ink)' }}>{'{'}</div>
        <div className="ps-3 truncate">
          <span style={{ color: 'var(--tv-primary-ink)' }}>"status"</span>
          <span>: </span>
          <span style={{ color: 'var(--tv-sage-ink)' }}>"valid"</span>
          <span>,</span>
        </div>
        <div className="ps-3 truncate">
          <span style={{ color: 'var(--tv-primary-ink)' }}>"upload"</span>
          <span>: </span>
          <span className="font-bold" style={{ color: 'var(--tv-accent-ink)' }}>0</span>
        </div>
        <div style={{ color: 'var(--tv-accent-ink)' }}>{'}'}</div>
      </div>
    );
  }

  if (toolId === 'unit-converter') {
    return (
      <div
        className="tv-strong-visual w-full h-24 rounded-lg border px-4 flex items-center justify-between gap-2 overflow-hidden"
        style={{
          backgroundColor: 'var(--tv-ground)',
          borderColor: 'var(--tv-hairline)',
        }}
        dir="ltr"
        aria-hidden="true"
      >
        <div
          className="px-2.5 py-2 rounded-md border text-center min-w-[68px]"
          style={{ backgroundColor: 'var(--tv-surface)', borderColor: 'var(--tv-hairline-strong)' }}
        >
          <div className="tv-mono text-xs font-bold" style={{ color: 'var(--tv-ink)' }}>1.00</div>
          <div className="tv-mono text-[10px]" style={{ color: 'var(--tv-ink-muted)' }}>km</div>
        </div>
        <div className="flex flex-col items-center gap-0.5 shrink-0" style={{ color: 'var(--tv-accent-ink)' }}>
          <span className="tv-mono text-xs font-bold">⇄</span>
        </div>
        <div
          className="px-2.5 py-2 rounded-md border text-center min-w-[68px]"
          style={{ backgroundColor: 'var(--tv-primary)', borderColor: 'var(--tv-primary)', color: 'var(--tv-primary-contrast)' }}
        >
          <div className="tv-mono text-xs font-bold">0.62</div>
          <div className="tv-mono text-[10px] opacity-90">mi</div>
        </div>
      </div>
    );
  }

  if (toolId === 'hex-to-rgb-converter') {
    return (
      <div
        className="tv-strong-visual w-full h-24 rounded-lg border px-4 flex items-center justify-between gap-3 overflow-hidden"
        style={{
          backgroundColor: 'var(--tv-ground)',
          borderColor: 'var(--tv-hairline)',
        }}
        dir="ltr"
        aria-hidden="true"
      >
        <div className="flex items-center -space-x-2 shrink-0">
          <span
            className="w-9 h-12 rounded-md border shadow-sm"
            style={{ backgroundColor: 'var(--tv-primary)', borderColor: 'var(--tv-hairline-strong)' }}
          />
          <span
            className="w-9 h-12 rounded-md border shadow-sm"
            style={{ backgroundColor: 'var(--tv-accent)', borderColor: 'var(--tv-hairline-strong)' }}
          />
        </div>
        <div className="min-w-0 text-end space-y-1">
          <div className="tv-mono text-xs font-bold truncate" style={{ color: 'var(--tv-ink)' }}>
            #4D6680
          </div>
          <div className="tv-mono text-[10px] truncate" style={{ color: 'var(--tv-sage-ink)' }}>
            rgb(77, 102, 128)
          </div>
        </div>
      </div>
    );
  }

  if (toolId === 'remove-duplicate-lines') {
    return (
      <div
        className="tv-strong-visual w-full h-24 rounded-lg border px-4 flex items-center justify-center gap-3 overflow-hidden"
        style={{ backgroundColor: 'var(--tv-ground)', borderColor: 'var(--tv-hairline)' }}
        aria-hidden="true"
      >
        <div className="space-y-1.5" dir="ltr">
          {['apple', 'banana', 'apple'].map((word, i) => (
            <div
              key={i}
              className="tv-mono text-[11px] px-2 py-0.5 rounded border"
              style={{
                backgroundColor: 'var(--tv-surface)',
                borderColor: 'var(--tv-hairline-strong)',
                color: i === 2 ? 'var(--tv-ink-muted)' : 'var(--tv-ink)',
                textDecoration: i === 2 ? 'line-through' : 'none',
                opacity: i === 2 ? 0.55 : 1,
              }}
            >
              {word}
            </div>
          ))}
        </div>
        <span className="tv-mono text-xs font-bold" style={{ color: 'var(--tv-ink-muted)' }}>→</span>
        <div className="space-y-1.5" dir="ltr">
          {['apple', 'banana'].map((word) => (
            <div
              key={word}
              className="tv-mono text-[11px] px-2 py-0.5 rounded border font-bold"
              style={{
                backgroundColor: 'var(--tv-primary)',
                borderColor: 'var(--tv-primary)',
                color: 'var(--tv-primary-contrast)',
              }}
            >
              {word}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (toolId === 'password-generator') {
    return (
      <div
        className="tv-strong-visual w-full h-24 rounded-lg border px-4 flex items-center justify-center gap-3 overflow-hidden"
        style={{ backgroundColor: 'var(--tv-ground)', borderColor: 'var(--tv-hairline)' }}
        aria-hidden="true"
      >
        <div
          className="rounded-md border px-3 py-2.5 flex items-center gap-2"
          style={{ backgroundColor: 'var(--tv-surface)', borderColor: 'var(--tv-hairline-strong)' }}
          dir="ltr"
        >
          <span className="tv-mono text-sm tracking-[0.2em]" style={{ color: 'var(--tv-ink)' }}>
            ••••••••
          </span>
          <span
            className="tv-mono text-[10px] font-bold px-1.5 py-0.5 rounded"
            style={{ backgroundColor: 'var(--tv-primary)', color: 'var(--tv-primary-contrast)' }}
          >
            A a 1 !
          </span>
        </div>
      </div>
    );
  }

  if (toolId === 'bold-text-generator') {
    return (
      <div
        className="tv-strong-visual w-full h-24 rounded-lg border px-4 flex items-center justify-center gap-3 overflow-hidden"
        style={{ backgroundColor: 'var(--tv-ground)', borderColor: 'var(--tv-hairline)' }}
        aria-hidden="true"
      >
        <span className="text-lg" style={{ color: 'var(--tv-ink-muted)' }} dir="ltr">Hello</span>
        <span className="tv-mono text-xs font-bold" style={{ color: 'var(--tv-ink-muted)' }}>→</span>
        <span className="text-lg font-bold" style={{ color: 'var(--tv-primary-ink)' }} dir="ltr">
          {'\u{1D407}\u{1D41E}\u{1D425}\u{1D425}\u{1D428}'}
        </span>
      </div>
    );
  }

  if (toolId === 'word-counter') {
    return (
      <div
        className="tv-strong-visual w-full h-24 rounded-lg border px-4 flex items-center justify-center gap-3 overflow-hidden"
        style={{ backgroundColor: '#e8def6', borderColor: 'var(--tv-hairline)' }}
        aria-hidden="true"
      >
        <div className="space-y-1.5 flex-1 min-w-0">
          <span className="block h-2 w-full rounded-sm opacity-60" style={{ backgroundColor: 'var(--tv-ink-muted)' }} />
          <span className="block h-2 w-4/5 rounded-sm opacity-45" style={{ backgroundColor: 'var(--tv-ink-muted)' }} />
          <span className="block h-2 w-3/5 rounded-sm" style={{ backgroundColor: 'var(--tv-accent)' }} />
        </div>
        <div
          className="rounded-md border px-2.5 py-2 text-center shrink-0"
          style={{ backgroundColor: 'var(--tv-primary)', borderColor: 'var(--tv-primary)', color: 'var(--tv-primary-contrast)' }}
          dir="ltr"
        >
          <div className="tv-mono text-base font-bold leading-none">128</div>
          <div className="text-[9px] font-bold tracking-wider mt-1">WORDS</div>
        </div>
      </div>
    );
  }

  if (toolId === 'qr-code-generator') {
    return (
      <div
        className="tv-strong-visual w-full h-24 rounded-lg border px-4 flex items-center justify-center gap-3 overflow-hidden"
        style={{ backgroundColor: '#dfe9d6', borderColor: 'var(--tv-hairline)' }}
        aria-hidden="true"
      >
        <div
          className="grid grid-cols-5 gap-[3px] p-2 rounded-md border shrink-0"
          style={{ backgroundColor: 'var(--tv-surface)', borderColor: 'var(--tv-hairline-strong)' }}
        >
          {[1,1,1,0,1, 1,0,1,0,0, 1,1,1,1,0, 0,0,1,0,1, 1,0,0,1,1].map((cell, i) => (
            <span
              key={i}
              className="w-2 h-2 rounded-[2px]"
              style={{ backgroundColor: cell ? 'var(--tv-primary)' : 'transparent' }}
            />
          ))}
        </div>
        <span className="tv-mono text-xs font-bold" style={{ color: 'var(--tv-accent-ink)' }} dir="ltr">QR</span>
      </div>
    );
  }

  // calculator
  return (
    <div
      className="tv-strong-visual w-full h-24 rounded-lg border px-4 py-2 flex items-center justify-between gap-3 overflow-hidden"
      style={{
        backgroundColor: '#f3e5cf',
        borderColor: 'var(--tv-hairline)',
      }}
      dir="ltr"
      aria-hidden="true"
    >
      <div className="grid grid-cols-3 gap-1 shrink-0">
        {['7', '8', '9', '4', '5', '6'].map((digit) => (
          <span
            key={digit}
            className="tv-mono w-5 h-5 rounded text-[10px] font-semibold inline-flex items-center justify-center border"
            style={{
              backgroundColor: 'var(--tv-surface)',
              borderColor: 'var(--tv-hairline)',
              color: 'var(--tv-ink)',
            }}
          >
            {digit}
          </span>
        ))}
      </div>
      <div
        className="flex-1 min-w-0 px-2.5 py-2 rounded-md border text-end"
        style={{ backgroundColor: 'var(--tv-surface)', borderColor: 'var(--tv-hairline-strong)' }}
      >
        <div className="tv-mono text-[10px]" style={{ color: 'var(--tv-ink-muted)' }}>
          12 × 4.5
        </div>
        <div className="tv-mono text-sm font-bold" style={{ color: 'var(--tv-primary-ink)' }}>
          = 54
        </div>
      </div>
    </div>
  );
};
