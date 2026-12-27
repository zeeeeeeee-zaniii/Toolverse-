import React, { useEffect, useState } from 'react';
import { Check, Languages } from 'lucide-react';
import type { AdminTool, LocaleProgressItem, TranslationStatus } from './types';
import { AdminRequestError, saveToolTranslation } from './apiClient';
import { cssomStyle } from '../lib/cssomStyle';

interface LocalesPanelProps {
  locales: LocaleProgressItem[];
  tools: AdminTool[];
  onToolUpdated: (tool: AdminTool, message: string) => void;
}

export const LocalesPanel: React.FC<LocalesPanelProps> = ({
  locales,
  tools,
  onToolUpdated,
}) => {
  const [selectedToolId, setSelectedToolId] = useState(tools[0]?.id ?? '');
  const [selectedLocale, setSelectedLocale] = useState('ur');

  const activeTool = tools.find((t) => t.id === selectedToolId) ?? tools[0];
  const activeLocaleMeta = locales.find((l) => l.code === selectedLocale);

  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [seoTitle, setSeoTitle] = useState('');
  const [seoDescription, setSeoDescription] = useState('');
  const [translationStatus, setTranslationStatus] = useState<TranslationStatus>('draft');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!activeTool) return;
    if (!tools.some((t) => t.id === selectedToolId)) {
      setSelectedToolId(activeTool.id);
    }
    const tr = activeTool.translations[selectedLocale];
    setTitle(tr?.title ?? '');
    setSummary(tr?.summary ?? '');
    setSeoTitle(tr?.seoTitle ?? '');
    setSeoDescription(tr?.seoDescription ?? '');
    setTranslationStatus(tr?.translationStatus ?? 'missing');
    setError(null);
  }, [activeTool, selectedLocale, selectedToolId, tools]);

  const handleSaveTranslation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTool) return;
    setSaving(true);
    setError(null);
    try {
      const res = await saveToolTranslation(activeTool.id, {
        locale: selectedLocale,
        title,
        summary,
        seoTitle,
        seoDescription,
        translationStatus,
      });
      onToolUpdated(
        res.tool,
        `Saved ${selectedLocale.toUpperCase()} copy (${translationStatus}) for "${res.tool.translations.en?.title ?? res.tool.slug}".`,
      );
    } catch (err) {
      setError(
        err instanceof AdminRequestError
          ? err.message
          : 'Could not save translation changes.',
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Locale Coverage Dashboard */}
      <div className="tv-stage p-5 sm:p-7">
        <p className="tv-smallcaps text-xs mb-1 tv-c-gold-ink">
          Multilingual Readiness
        </p>
        <h2 className="tv-display text-2xl mb-2 tv-c-ink">
          Language Coverage Dashboard
        </h2>
        <p className="text-sm mb-5 tv-c-ink-muted">
          Completion percentages reflect live translation and human-review status across all test definitions.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {locales.map((loc) => (
            <button
              key={loc.code}
              type="button"
              onClick={() => setSelectedLocale(loc.code)}
              className={`tv-recess p-4 text-start transition-colors ${selectedLocale === loc.code ? 'tv-bc-gold' : 'tv-bc-hairline'}`}
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <div>
                  <span
                    className="text-base font-medium block tv-c-ink"
                    dir={loc.direction}
                  >
                    {loc.endonym}
                  </span>
                  <span className="tv-mono text-[11px] tv-c-ink-faint">
                    {loc.code.toUpperCase()} · Wave {loc.wave} · Level {loc.supportLevel}
                  </span>
                </div>
                <span
                  className="tv-mono text-xs px-2 py-0.5 rounded border tv-bc-hairline tv-c-gold-ink"
                >
                  {loc.direction.toUpperCase()}
                </span>
              </div>

              <div className="space-y-2.5">
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="tv-c-ink-muted">Translated</span>
                    <span className="tv-mono font-medium tv-c-ink">
                      {loc.translatedPct}% ({loc.translatedCount}/{loc.totalTools})
                    </span>
                  </div>
                  <div
                    className="h-2 rounded-full overflow-hidden tv-bg-surface"
                  >
                    <div
                      className="h-full rounded-full tv-bg-gold"
                      ref={cssomStyle({ width: `${loc.translatedPct}%` })}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="tv-c-ink-muted">Human-Reviewed</span>
                    <span className="tv-mono font-medium tv-c-sage-ink">
                      {loc.reviewedPct}% ({loc.reviewedCount}/{loc.totalTools})
                    </span>
                  </div>
                  <div
                    className="h-2 rounded-full overflow-hidden tv-bg-surface"
                  >
                    <div
                      className="h-full rounded-full tv-bg-sage"
                      ref={cssomStyle({ width: `${loc.reviewedPct}%` })}
                    />
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Inline Translation & Human Review Workbench */}
      {activeTool && (
        <div className="tv-stage p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <Languages className="w-5 h-5 tv-c-gold-ink" />
              <h3 className="tv-display text-xl m-0 tv-c-ink">
                Edit &amp; Review Locale Copy
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              <select
                aria-label="Select tool to translate"
                value={activeTool.id}
                onChange={(e) => setSelectedToolId(e.target.value)}
                className="tv-control min-h-[44px] px-3 border text-xs tv-bg-surface-lift tv-bc-hairline-strong tv-c-ink"
              >
                {tools.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.translations.en?.title || t.slug}
                  </option>
                ))}
              </select>

              <select
                aria-label="Select language to edit"
                value={selectedLocale}
                onChange={(e) => setSelectedLocale(e.target.value)}
                className="tv-control min-h-[44px] px-3 border text-xs tv-bg-surface-lift tv-bc-hairline-strong tv-c-ink"
              >
                {locales.map((loc) => (
                  <option key={loc.code} value={loc.code}>
                    {loc.endonym} ({loc.code})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="tv-recess p-3.5 mb-4 text-xs tv-c-ink-muted">
            <strong className="tv-c-ink">English Reference:</strong>{' '}
            {activeTool.translations.en?.title} — {activeTool.translations.en?.summary}
          </div>

          <form
            onSubmit={handleSaveTranslation}
            dir={activeLocaleMeta?.direction ?? 'ltr'}
            className="space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="loc-title" className="block text-xs font-medium mb-1">
                  Localized Title ({selectedLocale.toUpperCase()})
                </label>
                <input
                  id="loc-title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="tv-control w-full min-h-[44px] px-3 border text-sm tv-bg-surface-lift tv-bc-hairline-strong tv-c-ink"
                />
              </div>

              <div>
                <label htmlFor="loc-status" className="block text-xs font-medium mb-1">
                  Review State
                </label>
                <select
                  id="loc-status"
                  dir="ltr"
                  value={translationStatus}
                  onChange={(e) => setTranslationStatus(e.target.value as TranslationStatus)}
                  className="tv-control w-full min-h-[44px] px-3 border text-sm tv-bg-surface-lift tv-bc-hairline-strong tv-c-ink"
                >
                  <option value="missing">Missing</option>
                  <option value="draft">Draft</option>
                  <option value="translated">Translated (Needs Review)</option>
                  <option value="reviewed">Human-Reviewed</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="loc-summary" className="block text-xs font-medium mb-1">
                Localized Summary
              </label>
              <textarea
                id="loc-summary"
                rows={2}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                className="tv-control w-full p-3 border text-sm tv-bg-surface-lift tv-bc-hairline-strong tv-c-ink"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="loc-seo-title" className="block text-xs font-medium mb-1">
                  Search Page Title
                </label>
                <input
                  id="loc-seo-title"
                  type="text"
                  value={seoTitle}
                  onChange={(e) => setSeoTitle(e.target.value)}
                  className="tv-control w-full min-h-[44px] px-3 border text-sm tv-bg-surface-lift tv-bc-hairline-strong tv-c-ink"
                />
              </div>
              <div>
                <label htmlFor="loc-seo-desc" className="block text-xs font-medium mb-1">
                  Search Description
                </label>
                <input
                  id="loc-seo-desc"
                  type="text"
                  value={seoDescription}
                  onChange={(e) => setSeoDescription(e.target.value)}
                  className="tv-control w-full min-h-[44px] px-3 border text-sm tv-bg-surface-lift tv-bc-hairline-strong tv-c-ink"
                />
              </div>
            </div>

            {error && (
              <div
                role="alert"
                dir="ltr"
                className="tv-control px-3.5 py-2.5 border text-xs tv-bg-alarm-surface tv-bc-alarm tv-c-alarm"
              >
                {error}
              </div>
            )}

            <div className="flex justify-end" dir="ltr">
              <button
                type="submit"
                disabled={saving}
                className="tv-control inline-flex items-center gap-2 min-h-[44px] px-5 text-sm font-medium disabled:opacity-60 tv-bg-sage tv-c-sage-contrast"
              >
                <Check className="w-4 h-4" />
                <span>{saving ? 'Saving...' : 'Save Locale Copy'}</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
