import React, { useMemo, useState } from 'react';
import { Activity, RefreshCw, Shield } from 'lucide-react';
import type { AuditEntry, DeployEvent } from './types';

interface AuditDeployPanelProps {
  entries: AuditEntry[];
  deployEvents: DeployEvent[];
  onRefresh: () => void;
}

export const AuditDeployPanel: React.FC<AuditDeployPanelProps> = ({
  entries,
  deployEvents,
  onRefresh,
}) => {
  const [filterText, setFilterText] = useState('');

  const filteredEntries = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    if (!q) return entries;
    return entries.filter(
      (entry) =>
        entry.action.toLowerCase().includes(q) ||
        entry.actor.toLowerCase().includes(q) ||
        (entry.toolId ?? '').toLowerCase().includes(q),
    );
  }, [entries, filterText]);

  return (
    <div className="space-y-6">
      {/* Incremental Publish Revalidation Feed */}
      <div className="tv-stage p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <p className="tv-smallcaps text-xs mb-1" style={{ color: 'var(--tv-gold-ink)' }}>
              Incremental Publish Flow
            </p>
            <h2 className="tv-display text-2xl m-0" style={{ color: 'var(--tv-ink)' }}>
              Publish Revalidation Log
            </h2>
          </div>

          <button
            type="button"
            onClick={onRefresh}
            className="tv-control inline-flex items-center gap-2 min-h-[44px] px-4 border text-xs font-medium"
            style={{
              backgroundColor: 'var(--tv-surface-lift)',
              borderColor: 'var(--tv-hairline)',
              color: 'var(--tv-ink)',
            }}
          >
            <RefreshCw className="w-4 h-4" style={{ color: 'var(--tv-gold-ink)' }} />
            <span>Refresh Feed</span>
          </button>
        </div>

        {deployEvents.length === 0 ? (
          <p className="text-sm m-0" style={{ color: 'var(--tv-ink-muted)' }}>
            Publish or unpublish a tool to record affected path revalidation details.
          </p>
        ) : (
          <div className="space-y-3">
            {deployEvents.map((ev) => (
              <div key={ev.id} className="tv-recess p-4 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4" style={{ color: 'var(--tv-sage-ink)' }} />
                    <span className="text-sm font-medium" style={{ color: 'var(--tv-ink)' }}>
                      {ev.action === 'publish' ? 'Published' : 'Unpublished'} · {ev.toolSlug}
                    </span>
                  </div>
                  <span className="tv-mono text-xs" style={{ color: 'var(--tv-ink-faint)' }}>
                    {new Date(ev.at).toLocaleString()}
                  </span>
                </div>

                <p className="text-xs m-0" style={{ color: 'var(--tv-ink-muted)' }}>
                  {ev.webhookDetail}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {ev.affectedPaths.map((p) => (
                    <span
                      key={p}
                      className="tv-mono text-[11px] px-2 py-0.5 rounded border"
                      style={{
                        backgroundColor: 'var(--tv-surface)',
                        borderColor: 'var(--tv-hairline)',
                        color: 'var(--tv-gold-ink)',
                      }}
                    >
                      {p}
                    </span>
                  ))}
                  {ev.sitemapUpdated && (
                    <span
                      className="tv-mono text-[11px] px-2 py-0.5 rounded border"
                      style={{
                        backgroundColor: 'var(--tv-surface)',
                        borderColor: 'var(--tv-hairline)',
                        color: 'var(--tv-sage-ink)',
                      }}
                    >
                      Sitemap refreshed
                    </span>
                  )}
                  <span
                    className="tv-mono text-[11px] px-2 py-0.5 rounded border"
                    style={{
                      backgroundColor: 'var(--tv-surface)',
                      borderColor: 'var(--tv-hairline)',
                      color: 'var(--tv-ink-muted)',
                    }}
                  >
                    Search index: {ev.searchIndexLocales.join(', ')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Append-Only Audit Ledger */}
      <div className="tv-stage p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5" style={{ color: 'var(--tv-gold-ink)' }} />
            <div>
              <p className="tv-smallcaps text-xs m-0" style={{ color: 'var(--tv-gold-ink)' }}>
                Append-Only Record
              </p>
              <h2 className="tv-display text-2xl m-0" style={{ color: 'var(--tv-ink)' }}>
                Editorial Audit History
              </h2>
            </div>
          </div>

          <input
            type="search"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            placeholder="Filter by action or tool reference"
            aria-label="Filter audit entries"
            className="tv-control min-h-[44px] w-full sm:w-64 px-3.5 border text-sm"
            style={{
              backgroundColor: 'var(--tv-surface-lift)',
              borderColor: 'var(--tv-hairline-strong)',
              color: 'var(--tv-ink)',
            }}
          />
        </div>

        {filteredEntries.length === 0 ? (
          <p className="text-sm m-0" style={{ color: 'var(--tv-ink-muted)' }}>
            No matching audit entries found.
          </p>
        ) : (
          <div className="space-y-2.5">
            {filteredEntries.map((entry) => (
              <div
                key={entry.id}
                className="tv-recess p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-start"
              >
                <div className="md:col-span-4 space-y-1">
                  <p className="tv-mono text-xs font-medium m-0" style={{ color: 'var(--tv-ink)' }}>
                    {entry.action}
                  </p>
                  <p className="tv-mono text-[11px] m-0" style={{ color: 'var(--tv-ink-faint)' }}>
                    Actor: {entry.actor} {entry.toolId ? `· Ref: ${entry.toolId}` : ''}
                  </p>
                </div>

                <div className="md:col-span-3 text-xs">
                  <span className="block text-[11px] uppercase mb-0.5" style={{ color: 'var(--tv-ink-faint)' }}>
                    Before
                  </span>
                  <code className="tv-mono text-[11px] break-all" style={{ color: 'var(--tv-ink-muted)' }}>
                    {entry.before ? JSON.stringify(entry.before) : '—'}
                  </code>
                </div>

                <div className="md:col-span-3 text-xs">
                  <span className="block text-[11px] uppercase mb-0.5" style={{ color: 'var(--tv-ink-faint)' }}>
                    After
                  </span>
                  <code className="tv-mono text-[11px] break-all" style={{ color: 'var(--tv-sage-ink)' }}>
                    {entry.after ? JSON.stringify(entry.after) : '—'}
                  </code>
                </div>

                <div className="md:col-span-2 md:text-end tv-mono text-[11px]" style={{ color: 'var(--tv-ink-faint)' }}>
                  {new Date(entry.at).toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
