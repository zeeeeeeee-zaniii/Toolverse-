import React, { useEffect, useId, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import {
  POPULAR_SEARCH_CHIPS,
  UI_COPY,
  isRtlLang,
  loc,
  searchTools,
  type BenchToolItem,
  type Lang, tr, localeForLang } from '../data/benchData';
import { ToolIconBadge } from './ToolIconBadge';

interface CommandSearchModalProps {
  open: boolean;
  lang: Lang;
  tools: BenchToolItem[];
  initialQuery?: string;
  onClose: () => void;
  onSelectTool: (tool: BenchToolItem) => void;
  onSaveRequest: (text: string) => void;
}

export const CommandSearchModal: React.FC<CommandSearchModalProps> = ({
  open,
  lang,
  tools,
  initialQuery = '',
  onClose,
  onSelectTool,
  onSaveRequest,
}) => {
  const [query, setQuery] = useState(initialQuery);
  const [requestNote, setRequestNote] = useState('');
  const [requestSaved, setRequestSaved] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const listboxId = useId();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const requestInputId = useId();
  const t = UI_COPY[lang];
  const rtl = isRtlLang(lang);
  const fmt = new Intl.NumberFormat(
    localeForLang(lang),
  );

  useEffect(() => {
    if (open) {
      previousFocusRef.current = window.document.activeElement as HTMLElement | null;
      setQuery(initialQuery);
      setActiveIndex(-1);
      setRequestSaved(false);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [open, initialQuery]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
      // DEC-142 (F-70): keep Tab focus inside the modal dialog.
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button, input, [href], select, textarea, [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const matches = searchTools(query, tools, lang);
  const chips = POPULAR_SEARCH_CHIPS[lang];
  const fallbackLiveTool = tools.find((item) => item.status === 'live') ?? tools[0];

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = requestNote.trim();
    if (!cleaned) return;
    onSaveRequest(cleaned);
    setRequestNote('');
    setRequestSaved(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-12 sm:pt-20 backdrop-blur-xs"
      style={{ backgroundColor: 'var(--tv-backdrop)' }}
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={t.searchTriggerLabel}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="tv-stage w-full max-w-2xl overflow-hidden">
        <div
          className="flex items-center gap-3 px-5 py-3.5 border-b"
          style={{ borderColor: 'var(--tv-hairline)' }}
        >
          <Search
            className="w-5 h-5 shrink-0"
            style={{ color: 'var(--tv-gold-ink)' }}
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setActiveIndex(-1); }}
            role="combobox"
            aria-expanded={matches.length > 0}
            aria-controls={listboxId}
            aria-activedescendant={activeIndex >= 0 ? `${listboxId}-opt-${activeIndex}` : undefined}
            aria-autocomplete="list"
            onKeyDown={(e) => {
              const visible = matches.slice(0, 24);
              if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                e.preventDefault();
                if (visible.length === 0) return;
                const delta = e.key === 'ArrowDown' ? 1 : -1;
                setActiveIndex((prev) => (prev + delta + visible.length) % visible.length);
              } else if (e.key === 'Enter' && activeIndex >= 0 && visible[activeIndex]?.status === 'live') {
                e.preventDefault();
                onSelectTool(visible[activeIndex]);
                onClose();
              }
            }}
            placeholder={t.searchPlaceholder}
            aria-label={t.searchPlaceholder}
            className="w-full bg-transparent text-base min-h-[44px]"
            style={{ color: 'var(--tv-ink)' }}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={t.dismissLabel}
            className="tv-control inline-flex items-center justify-center min-h-[44px] min-w-[44px]"
            style={{ color: 'var(--tv-ink-muted)' }}
          >
            <X className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        <p className="sr-only" role="status" aria-live="polite">
          {query.trim()
            ? tr(lang, `${matches.length} tools found`, `${matches.length} ٹولز ملے`)
            : ''}
        </p>

        {/* Popular Query Chips */}
        <div
          className="px-5 py-3 flex flex-wrap items-center gap-2 border-b"
          style={{
            backgroundColor: 'var(--tv-surface-lift)',
            borderColor: 'var(--tv-hairline)',
          }}
        >
          {chips.map((chip) => (
            <button
              key={chip.query}
              type="button"
              onClick={() => setQuery(chip.query)}
              className="tv-control min-h-[44px] px-3 py-1 text-xs font-medium border transition-colors"
              style={{
                backgroundColor: 'var(--tv-surface)',
                borderColor: 'var(--tv-hairline)',
                color: 'var(--tv-ink)',
              }}
            >
              {chip.label}
            </button>
          ))}
        </div>

        {/* Search Results or 4-Step Zero-Results State */}
        <div className="max-h-[60vh] overflow-y-auto p-5 space-y-2.5" id={listboxId} role={matches.length > 0 ? 'listbox' : undefined} aria-label={t.searchTriggerLabel}>
          {matches.length > 0 ? (
            <>
              {matches.length > 24 && (
                <p className="tv-mono text-xs px-1 m-0" style={{ color: 'var(--tv-gold-ink)' }}>
                  {lang === 'ur'
                    ? `${fmt.format(matches.length)} میں سے سرفہرست ${fmt.format(24)} نتائج دکھائے جا رہے ہیں`
                    : lang === 'hi'
                      ? `${fmt.format(matches.length)} में से शीर्ष ${fmt.format(24)} परिणाम`
                      : lang === 'ar'
                        ? `عرض أفضل ${fmt.format(24)} من أصل ${fmt.format(matches.length)} نتيجة`
                        : lang === 'bn'
                          ? `${fmt.format(matches.length)}টির মধ্যে শীর্ষ ${fmt.format(24)}টি ফলাফল দেখানো হচ্ছে`
                          : `Showing top 24 of ${matches.length} matches — type more to narrow`}
                </p>
              )}
              {matches.slice(0, 24).map((tool, index) => {
                const isLive = tool.status === 'live';
                return (
                  <div
                    key={tool.id}
                    id={`${listboxId}-opt-${index}`}
                    role="option"
                    aria-selected={index === activeIndex}
                    aria-disabled={!isLive}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => {
                      if (!isLive) return;
                      onSelectTool(tool);
                      onClose();
                    }}
                    className={`tv-control w-full text-start p-4 border flex items-center justify-between gap-4 transition-colors ${
                      isLive ? 'hover:border-[var(--tv-gold)]' : 'opacity-85'
                    }`}
                    style={{
                      backgroundColor: 'var(--tv-ground)',
                      borderColor: isLive ? 'var(--tv-hairline)' : 'var(--tv-hairline-strong)',
                      cursor: isLive ? 'pointer' : 'default',
                      outline: index === activeIndex ? '2px solid var(--tv-gold)' : undefined,
                      outlineOffset: index === activeIndex ? '-2px' : undefined,
                    }}
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <ToolIconBadge toolId={tool.id} size="sm" />
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-xs" style={{ color: 'var(--tv-ink-muted)' }}>
                          <span
                            className="font-semibold"
                            style={{ color: isLive ? 'var(--tv-gold-ink)' : 'var(--tv-ink-faint)' }}
                          >
                            {isLive ? t.statusLive : t.statusPlanned}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{loc(tool.category, lang)}</span>
                          <span aria-hidden="true">·</span>
                          <span>{loc(tool.processingLabel, lang)}</span>
                        </div>
                        <div className="text-base font-semibold" style={{ color: 'var(--tv-ink)' }}>
                          {loc(tool.title, lang)}
                        </div>
                        <p className="text-sm line-clamp-2" style={{ color: 'var(--tv-ink-muted)' }}>
                          {loc(tool.summary, lang)}
                        </p>
                        {tool.formats && tool.formats.length > 0 && (
                          <div className="tv-mono text-[11px]" style={{ color: 'var(--tv-sage-ink)' }} dir="ltr">
                            {tool.formats.slice(0, 4).join(' · ')}
                          </div>
                        )}
                      </div>
                    </div>
                    {isLive && (
                      <ArrowRight
                        className={`w-5 h-5 shrink-0 ${rtl ? 'rotate-180' : ''}`}
                        style={{ color: 'var(--tv-gold-ink)' }}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    )}
                  </div>
                );
              })}
            </>
          ) : (
            <div
              className="tv-control p-5 border space-y-3"
              style={{
                backgroundColor: 'var(--tv-ground)',
                borderColor: 'var(--tv-hairline)',
              }}
            >
              <div className="text-base font-semibold" style={{ color: 'var(--tv-ink)' }}>
                {t.zeroResultsTitle}
              </div>
              <p className="text-sm" style={{ color: 'var(--tv-ink-muted)' }}>
                {t.zeroResultsRelax}
              </p>
              {fallbackLiveTool && fallbackLiveTool.status === 'live' && (
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectTool(fallbackLiveTool);
                      onClose();
                    }}
                    className="tv-control min-h-[44px] px-4 py-2 text-sm font-semibold inline-flex items-center gap-2"
                    style={{
                      backgroundColor: 'var(--tv-sage)',
                      color: 'var(--tv-sage-contrast)',
                    }}
                  >
                    <span>{t.zeroResultsNearest}</span>
                    <ArrowRight
                      className={`w-4 h-4 ${rtl ? 'rotate-180' : ''}`}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              )}
              <p className="text-xs" style={{ color: 'var(--tv-ink-muted)' }}>
                {t.zeroResultsOffer}
              </p>
              <form
                onSubmit={handleRequestSubmit}
                className="pt-3 border-t space-y-2"
                style={{ borderColor: 'var(--tv-hairline)' }}
              >
                <label
                  htmlFor={requestInputId}
                  className="block text-xs font-medium"
                  style={{ color: 'var(--tv-ink)' }}
                >
                  {t.zeroResultsRequestLabel}
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    id={requestInputId}
                    type="text"
                    value={requestNote}
                    onChange={(e) => setRequestNote(e.target.value)}
                    placeholder={t.zeroResultsRequestPlaceholder}
                    className="tv-control flex-1 min-h-[44px] px-3 border text-sm bg-transparent"
                    style={{
                      borderColor: 'var(--tv-hairline-strong)',
                      color: 'var(--tv-ink)',
                    }}
                  />
                  <button
                    type="submit"
                    className="tv-control min-h-[44px] px-4 text-sm font-medium border shrink-0"
                    style={{
                      backgroundColor: 'var(--tv-surface)',
                      borderColor: 'var(--tv-hairline)',
                      color: 'var(--tv-ink)',
                    }}
                  >
                    {t.zeroResultsRequestSubmit}
                  </button>
                </div>
                {requestSaved && (
                  <p className="text-xs font-medium" style={{ color: 'var(--tv-sage-ink)' }}>
                    {t.zeroResultsSavedMsg}
                  </p>
                )}
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
