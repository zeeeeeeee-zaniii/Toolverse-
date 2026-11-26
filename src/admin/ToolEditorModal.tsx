import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  History,
  Plus,
  RotateCcw,
  ShieldAlert,
  Trash2,
  X,
} from 'lucide-react';
import type {
  AdminCategory,
  AdminLocale,
  AdminTool,
  ProcessingMode,
  SchemaFieldDef,
  ToolStatus,
} from './types';
import {
  AdminRequestError,
  checkSlugRemote,
  createSignedPreviewLink,
  createTool,
  rollbackTool,
  updateTool,
} from './apiClient';

interface ToolEditorModalProps {
  tool: AdminTool | null;
  categories: AdminCategory[];
  locales: AdminLocale[];
  onClose: () => void;
  onSaved: (updated: AdminTool, bannerMessage: string) => void;
}

function toDatetimeLocalValue(iso: string | null): string {
  if (!iso) return '';
  const dt = new Date(iso);
  if (Number.isNaN(dt.getTime())) return '';
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}T${pad(dt.getHours())}:${pad(dt.getMinutes())}`;
}

export const ToolEditorModal: React.FC<ToolEditorModalProps> = ({
  tool,
  categories,
  locales,
  onClose,
  onSaved,
}) => {
  const isNew = !tool;
  const [activeTab, setActiveTab] = useState<'definition' | 'versions'>('definition');

  const [slug, setSlug] = useState(tool?.slug ?? '');
  const [slugCheck, setSlugCheck] = useState<{
    checking: boolean;
    available: boolean | null;
    reason?: string;
  }>({ checking: false, available: null });

  const [categoryId, setCategoryId] = useState(tool?.categoryId ?? categories[0]?.id ?? 'cat-01');
  const [primarySubcategory, setPrimarySubcategory] = useState(tool?.primarySubcategory ?? '');
  const [status, setStatus] = useState<ToolStatus>(tool?.status ?? 'draft');
  const [processingMode, setProcessingMode] = useState<ProcessingMode>(
    tool?.processingMode ?? 'browser',
  );
  const [scheduledLocal, setScheduledLocal] = useState(toDatetimeLocalValue(tool?.scheduledAt ?? null));
  const [tagsText, setTagsText] = useState((tool?.tags ?? []).join(', '));
  const [supportedLanguages, setSupportedLanguages] = useState<string[]>(
    tool?.supportedLanguages ?? ['en'],
  );

  const [accepts, setAccepts] = useState(tool?.ioSchema.accepts ?? '');
  const [produces, setProduces] = useState(tool?.ioSchema.produces ?? '');
  const [fields, setFields] = useState<SchemaFieldDef[]>(tool?.ioSchema.fields ?? []);

  const [enTitle, setEnTitle] = useState(tool?.translations.en?.title ?? '');
  const [enSummary, setEnSummary] = useState(tool?.translations.en?.summary ?? '');
  const [enSeoTitle, setEnSeoTitle] = useState(tool?.translations.en?.seoTitle ?? '');
  const [enSeoDescription, setEnSeoDescription] = useState(
    tool?.translations.en?.seoDescription ?? '',
  );
  const [changeNote, setChangeNote] = useState('');

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const [previewLocale, setPreviewLocale] = useState('en');
  const [previewInfo, setPreviewInfo] = useState<{ previewUrl: string; expiresAt: string } | null>(
    null,
  );
  const [previewCopied, setPreviewCopied] = useState(false);
  const [rollingBackVersion, setRollingBackVersion] = useState<number | null>(null);

  useEffect(() => {
    const trimmed = slug.trim();
    if (trimmed.length < 3) {
      setSlugCheck({ checking: false, available: null });
      return;
    }
    let cancelled = false;
    setSlugCheck((prev) => ({ ...prev, checking: true }));
    const timer = setTimeout(async () => {
      try {
        const res = await checkSlugRemote(trimmed, tool?.id);
        if (!cancelled) {
          setSlugCheck({
            checking: false,
            available: res.available,
            reason: res.reason,
          });
        }
      } catch {
        if (!cancelled) setSlugCheck({ checking: false, available: null });
      }
    }, 260);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [slug, tool?.id]);

  const toggleLanguage = (code: string) => {
    if (code === 'en') return;
    setSupportedLanguages((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code],
    );
  };

  const addOptionField = () => {
    setFields((prev) => [
      ...prev,
      { name: `option_${prev.length + 1}`, label: '', kind: 'text', required: false },
    ]);
  };

  const updateField = (idx: number, patch: Partial<SchemaFieldDef>) => {
    setFields((prev) => prev.map((item, i) => (i === idx ? { ...item, ...patch } : item)));
  };

  const removeField = (idx: number) => {
    setFields((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setFieldErrors({});
    setFormError(null);
    setSaving(true);

    const payload = {
      slug,
      categoryId,
      primarySubcategory,
      status,
      processingMode,
      scheduledAt: scheduledLocal ? new Date(scheduledLocal).toISOString() : null,
      tags: tagsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      supportedLanguages,
      ioSchema: {
        accepts,
        produces,
        fields,
      },
      translations: {
        ...(tool?.translations ?? {}),
        en: {
          title: enTitle,
          summary: enSummary,
          seoTitle: enSeoTitle,
          seoDescription: enSeoDescription,
          h1: enTitle,
          translationStatus:
            tool?.translations.en?.translationStatus &&
            tool.translations.en.translationStatus !== 'missing'
              ? tool.translations.en.translationStatus
              : 'reviewed',
        },
      },
      changeNote,
    };

    try {
      const res = isNew
        ? await createTool(payload)
        : await updateTool(tool.id, payload);
      onSaved(
        res.tool,
        isNew
          ? `Created "${res.tool.translations.en?.title ?? res.tool.slug}" in test catalog.`
          : `Saved changes (v${res.tool.currentVersion}) for "${res.tool.translations.en?.title ?? res.tool.slug}".`,
      );
    } catch (err) {
      if (err instanceof AdminRequestError) {
        setFormError(err.message);
        if (err.fieldErrors) setFieldErrors(err.fieldErrors);
      } else {
        setFormError('Could not save tool definition.');
      }
    } finally {
      setSaving(false);
    }
  };

  const handleGeneratePreview = async () => {
    if (!tool) return;
    setFormError(null);
    try {
      const link = await createSignedPreviewLink(tool.id, previewLocale);
      setPreviewInfo(link);
      setPreviewCopied(false);
    } catch (err) {
      setFormError(
        err instanceof AdminRequestError ? err.message : 'Unable to create signed preview link.',
      );
    }
  };

  const handleCopyPreview = async () => {
    if (!previewInfo) return;
    const absoluteUrl = `${window.location.origin}${previewInfo.previewUrl}`;
    try {
      await navigator.clipboard.writeText(absoluteUrl);
      setPreviewCopied(true);
    } catch {
      setPreviewCopied(false);
    }
  };

  const handleRollback = async (version: number) => {
    if (!tool) return;
    setRollingBackVersion(version);
    setFormError(null);
    try {
      const res = await rollbackTool(tool.id, version);
      onSaved(
        res.tool,
        `Restored "${res.tool.translations.en?.title ?? res.tool.slug}" from version v${version} as v${res.tool.currentVersion}.`,
      );
    } catch (err) {
      setFormError(
        err instanceof AdminRequestError ? err.message : 'Rollback could not be completed.',
      );
    } finally {
      setRollingBackVersion(null);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto px-3 py-6 sm:py-10"
      style={{ backgroundColor: 'var(--tv-backdrop)' }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="tool-editor-title"
    >
      <div className="tv-stage w-full max-w-3xl p-5 sm:p-7 my-auto">
        <div className="flex items-start justify-between gap-4 pb-4 border-b" style={{ borderColor: 'var(--tv-hairline)' }}>
          <div>
            <p className="tv-smallcaps text-xs mb-1" style={{ color: 'var(--tv-gold-ink)' }}>
              {isNew ? 'New Tool Definition' : `Editing · v${tool.currentVersion}`}
            </p>
            <h2 id="tool-editor-title" className="tv-display text-2xl m-0" style={{ color: 'var(--tv-ink)' }}>
              {isNew ? 'Create Tool Entry' : tool.translations.en?.title || tool.slug}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="tv-control inline-flex items-center justify-center min-w-[44px] min-h-[44px] border"
            style={{
              backgroundColor: 'var(--tv-surface-lift)',
              borderColor: 'var(--tv-hairline)',
              color: 'var(--tv-ink)',
            }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {!isNew && (
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 pb-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveTab('definition')}
                className="tv-control min-h-[44px] px-4 text-xs font-medium border"
                style={{
                  backgroundColor:
                    activeTab === 'definition' ? 'var(--tv-sage)' : 'var(--tv-surface-lift)',
                  borderColor: 'var(--tv-hairline)',
                  color:
                    activeTab === 'definition' ? 'var(--tv-sage-contrast)' : 'var(--tv-ink)',
                }}
              >
                Definition &amp; Validation
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('versions')}
                className="tv-control inline-flex items-center gap-1.5 min-h-[44px] px-4 text-xs font-medium border"
                style={{
                  backgroundColor:
                    activeTab === 'versions' ? 'var(--tv-sage)' : 'var(--tv-surface-lift)',
                  borderColor: 'var(--tv-hairline)',
                  color: activeTab === 'versions' ? 'var(--tv-sage-contrast)' : 'var(--tv-ink)',
                }}
              >
                <History className="w-3.5 h-3.5" />
                <span>Versions ({tool.versions.length})</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="preview-locale-select" className="sr-only">
                Preview locale
              </label>
              <select
                id="preview-locale-select"
                value={previewLocale}
                onChange={(e) => setPreviewLocale(e.target.value)}
                className="tv-control min-h-[44px] px-2.5 border text-xs"
                style={{
                  backgroundColor: 'var(--tv-surface-lift)',
                  borderColor: 'var(--tv-hairline)',
                  color: 'var(--tv-ink)',
                }}
              >
                {locales.map((loc) => (
                  <option key={loc.code} value={loc.code}>
                    {loc.endonym} ({loc.code})
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={handleGeneratePreview}
                className="tv-control inline-flex items-center gap-1.5 min-h-[44px] px-3.5 border text-xs font-medium"
                style={{
                  backgroundColor: 'var(--tv-surface)',
                  borderColor: 'var(--tv-gold)',
                  color: 'var(--tv-gold-ink)',
                }}
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Draft Preview Link</span>
              </button>
            </div>
          </div>
        )}

        {previewInfo && (
          <div
            className="tv-recess p-3.5 mt-2 mb-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="min-w-0">
              <p className="text-xs font-medium m-0" style={{ color: 'var(--tv-ink)' }}>
                Signed Private Preview Ready (expires {new Date(previewInfo.expiresAt).toLocaleTimeString()})
              </p>
              <p className="tv-mono text-xs truncate m-0 mt-0.5" style={{ color: 'var(--tv-ink-muted)' }}>
                {previewInfo.previewUrl}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleCopyPreview}
                className="tv-control inline-flex items-center gap-1.5 min-h-[40px] px-3 border text-xs"
                style={{
                  backgroundColor: 'var(--tv-surface)',
                  borderColor: 'var(--tv-hairline)',
                  color: 'var(--tv-ink)',
                }}
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{previewCopied ? 'Copied' : 'Copy'}</span>
              </button>
              <a
                href={previewInfo.previewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tv-control inline-flex items-center gap-1.5 min-h-[40px] px-3 text-xs font-medium"
                style={{
                  backgroundColor: 'var(--tv-sage)',
                  color: 'var(--tv-sage-contrast)',
                }}
              >
                <span>Open Preview</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}

        {formError && (
          <div
            role="alert"
            className="tv-control px-3.5 py-2.5 my-3 border text-xs"
            style={{
              backgroundColor: 'var(--tv-alarm-surface)',
              borderColor: 'var(--tv-alarm)',
              color: 'var(--tv-alarm)',
            }}
          >
            {formError}
          </div>
        )}

        {activeTab === 'versions' && tool ? (
          <div className="mt-4 space-y-3">
            <p className="text-xs leading-relaxed" style={{ color: 'var(--tv-ink-muted)' }}>
              Every save and workflow transition records an immutable snapshot. Restoring an earlier version creates a fresh current version without erasing history.
            </p>
            {tool.versions.map((ver) => (
              <div
                key={ver.version}
                className="tv-recess p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="tv-mono text-xs font-medium px-2 py-0.5 rounded border" style={{ borderColor: 'var(--tv-hairline)', color: 'var(--tv-gold-ink)' }}>
                      v{ver.version}
                    </span>
                    <span className="text-xs font-medium" style={{ color: 'var(--tv-ink)' }}>
                      {ver.state.translations.en?.title || ver.state.slug}
                    </span>
                    <span className="text-xs" style={{ color: 'var(--tv-ink-faint)' }}>
                      ({ver.state.status})
                    </span>
                  </div>
                  <p className="text-xs mt-1 mb-0.5" style={{ color: 'var(--tv-ink-muted)' }}>
                    {ver.changeNote}
                  </p>
                  <p className="tv-mono text-[11px] m-0" style={{ color: 'var(--tv-ink-faint)' }}>
                    {ver.createdBy} · {new Date(ver.createdAt).toLocaleString()}
                  </p>
                </div>

                {ver.version === tool.currentVersion ? (
                  <span className="text-xs font-medium px-3 py-1.5" style={{ color: 'var(--tv-sage-ink)' }}>
                    Current version
                  </span>
                ) : (
                  <button
                    type="button"
                    disabled={rollingBackVersion === ver.version}
                    onClick={() => handleRollback(ver.version)}
                    className="tv-control inline-flex items-center gap-1.5 min-h-[44px] px-3.5 border text-xs font-medium shrink-0"
                    style={{
                      backgroundColor: 'var(--tv-surface)',
                      borderColor: 'var(--tv-hairline-strong)',
                      color: 'var(--tv-ink)',
                    }}
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>
                      {rollingBackVersion === ver.version ? 'Restoring...' : `Restore v${ver.version}`}
                    </span>
                  </button>
                )}
              </div>
            ))}
          </div>
        ) : (
          <form onSubmit={handleSave} className="mt-4 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="tool-slug" className="block text-xs font-medium mb-1">
                  URL Slug (unique)
                </label>
                <input
                  id="tool-slug"
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="e.g. word-character-counter"
                  className="tv-control tv-mono w-full min-h-[44px] px-3 border text-sm"
                  style={{
                    backgroundColor: 'var(--tv-surface-lift)',
                    borderColor: fieldErrors.slug ? 'var(--tv-alarm)' : 'var(--tv-hairline-strong)',
                    color: 'var(--tv-ink)',
                  }}
                />
                {fieldErrors.slug ? (
                  <p className="text-xs mt-1" style={{ color: 'var(--tv-alarm)' }}>{fieldErrors.slug}</p>
                ) : slugCheck.available === true ? (
                  <p className="text-xs mt-1 inline-flex items-center gap-1" style={{ color: 'var(--tv-sage-ink)' }}>
                    <CheckCircle2 className="w-3.5 h-3.5" /> Slug is unique and ready.
                  </p>
                ) : slugCheck.available === false ? (
                  <p className="text-xs mt-1 inline-flex items-center gap-1" style={{ color: 'var(--tv-alarm)' }}>
                    <ShieldAlert className="w-3.5 h-3.5" /> {slugCheck.reason}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="tool-category" className="block text-xs font-medium mb-1">
                  Master Category
                </label>
                <select
                  id="tool-category"
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  className="tv-control w-full min-h-[44px] px-3 border text-sm"
                  style={{
                    backgroundColor: 'var(--tv-surface-lift)',
                    borderColor: 'var(--tv-hairline-strong)',
                    color: 'var(--tv-ink)',
                  }}
                >
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.nameEn}
                    </option>
                  ))}
                </select>
                {fieldErrors.categoryId && (
                  <p className="text-xs mt-1" style={{ color: 'var(--tv-alarm)' }}>{fieldErrors.categoryId}</p>
                )}
              </div>

              <div>
                <label htmlFor="tool-subcategory" className="block text-xs font-medium mb-1">
                  Primary Subcategory
                </label>
                <input
                  id="tool-subcategory"
                  type="text"
                  value={primarySubcategory}
                  onChange={(e) => setPrimarySubcategory(e.target.value)}
                  placeholder="e.g. Word & Text Metrics"
                  className="tv-control w-full min-h-[44px] px-3 border text-sm"
                  style={{
                    backgroundColor: 'var(--tv-surface-lift)',
                    borderColor: fieldErrors.primarySubcategory
                      ? 'var(--tv-alarm)'
                      : 'var(--tv-hairline-strong)',
                    color: 'var(--tv-ink)',
                  }}
                />
                {fieldErrors.primarySubcategory && (
                  <p className="text-xs mt-1" style={{ color: 'var(--tv-alarm)' }}>
                    {fieldErrors.primarySubcategory}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="tool-status" className="block text-xs font-medium mb-1">
                  Editorial Status
                </label>
                <select
                  id="tool-status"
                  value={status}
                  onChange={(e) => setStatus(e.target.value as ToolStatus)}
                  className="tv-control w-full min-h-[44px] px-3 border text-sm"
                  style={{
                    backgroundColor: 'var(--tv-surface-lift)',
                    borderColor: fieldErrors.status ? 'var(--tv-alarm)' : 'var(--tv-hairline-strong)',
                    color: 'var(--tv-ink)',
                  }}
                >
                  <option value="draft">Draft</option>
                  <option value="review">In Review</option>
                  <option value="published">Published (Test)</option>
                  <option value="disabled">Unpublished / Disabled</option>
                </select>
                {fieldErrors.status && (
                  <p className="text-xs mt-1" style={{ color: 'var(--tv-alarm)' }}>{fieldErrors.status}</p>
                )}
              </div>

              <div>
                <label htmlFor="tool-mode" className="block text-xs font-medium mb-1">
                  Processing Location
                </label>
                <select
                  id="tool-mode"
                  value={processingMode}
                  onChange={(e) => setProcessingMode(e.target.value as ProcessingMode)}
                  className="tv-control w-full min-h-[44px] px-3 border text-sm"
                  style={{
                    backgroundColor: 'var(--tv-surface-lift)',
                    borderColor: 'var(--tv-hairline-strong)',
                    color: 'var(--tv-ink)',
                  }}
                >
                  <option value="browser">Browser-side (0 B uploaded)</option>
                  <option value="server">Server-assisted (with upload notice)</option>
                </select>
              </div>

              <div>
                <label htmlFor="tool-schedule" className="block text-xs font-medium mb-1">
                  Scheduled Change (optional)
                </label>
                <div className="relative flex items-center">
                  <Clock className="w-4 h-4 absolute start-3 pointer-events-none" style={{ color: 'var(--tv-ink-faint)' }} />
                  <input
                    id="tool-schedule"
                    type="datetime-local"
                    value={scheduledLocal}
                    onChange={(e) => setScheduledLocal(e.target.value)}
                    className="tv-control tv-mono w-full min-h-[44px] ps-9 pe-3 border text-xs"
                    style={{
                      backgroundColor: 'var(--tv-surface-lift)',
                      borderColor: 'var(--tv-hairline-strong)',
                      color: 'var(--tv-ink)',
                    }}
                  />
                </div>
              </div>
            </div>

            {/* English Copy & SEO */}
            <div className="tv-recess p-4 space-y-3">
              <p className="tv-smallcaps text-xs m-0" style={{ color: 'var(--tv-gold-ink)' }}>
                English Source Copy &amp; Search Metadata
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="en-title" className="block text-xs font-medium mb-1">
                    Tool Name (English)
                  </label>
                  <input
                    id="en-title"
                    type="text"
                    value={enTitle}
                    onChange={(e) => setEnTitle(e.target.value)}
                    className="tv-control w-full min-h-[44px] px-3 border text-sm"
                    style={{
                      backgroundColor: 'var(--tv-surface)',
                      borderColor: fieldErrors['en.title']
                        ? 'var(--tv-alarm)'
                        : 'var(--tv-hairline)',
                      color: 'var(--tv-ink)',
                    }}
                  />
                  {fieldErrors['en.title'] && (
                    <p className="text-xs mt-1" style={{ color: 'var(--tv-alarm)' }}>
                      {fieldErrors['en.title']}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="en-seo-title" className="block text-xs font-medium mb-1">
                    Search Page Title
                  </label>
                  <input
                    id="en-seo-title"
                    type="text"
                    value={enSeoTitle}
                    onChange={(e) => setEnSeoTitle(e.target.value)}
                    className="tv-control w-full min-h-[44px] px-3 border text-sm"
                    style={{
                      backgroundColor: 'var(--tv-surface)',
                      borderColor: fieldErrors['en.seoTitle']
                        ? 'var(--tv-alarm)'
                        : 'var(--tv-hairline)',
                      color: 'var(--tv-ink)',
                    }}
                  />
                  {fieldErrors['en.seoTitle'] && (
                    <p className="text-xs mt-1" style={{ color: 'var(--tv-alarm)' }}>
                      {fieldErrors['en.seoTitle']}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="en-summary" className="block text-xs font-medium mb-1">
                  Plain-Language Summary
                </label>
                <textarea
                  id="en-summary"
                  rows={2}
                  value={enSummary}
                  onChange={(e) => setEnSummary(e.target.value)}
                  className="tv-control w-full p-3 border text-sm"
                  style={{
                    backgroundColor: 'var(--tv-surface)',
                    borderColor: fieldErrors['en.summary']
                      ? 'var(--tv-alarm)'
                      : 'var(--tv-hairline)',
                    color: 'var(--tv-ink)',
                  }}
                />
                {fieldErrors['en.summary'] && (
                  <p className="text-xs mt-1" style={{ color: 'var(--tv-alarm)' }}>
                    {fieldErrors['en.summary']}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="en-seo-desc" className="block text-xs font-medium mb-1">
                  Search Description
                </label>
                <textarea
                  id="en-seo-desc"
                  rows={2}
                  value={enSeoDescription}
                  onChange={(e) => setEnSeoDescription(e.target.value)}
                  className="tv-control w-full p-3 border text-sm"
                  style={{
                    backgroundColor: 'var(--tv-surface)',
                    borderColor: fieldErrors['en.seoDescription']
                      ? 'var(--tv-alarm)'
                      : 'var(--tv-hairline)',
                    color: 'var(--tv-ink)',
                  }}
                />
                {fieldErrors['en.seoDescription'] && (
                  <p className="text-xs mt-1" style={{ color: 'var(--tv-alarm)' }}>
                    {fieldErrors['en.seoDescription']}
                  </p>
                )}
              </div>
            </div>

            {/* I/O Contract Schema */}
            <div className="tv-recess p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <p className="tv-smallcaps text-xs m-0" style={{ color: 'var(--tv-gold-ink)' }}>
                  Input &amp; Output Contract
                </p>
                <button
                  type="button"
                  onClick={addOptionField}
                  className="tv-control inline-flex items-center gap-1 min-h-[36px] px-2.5 border text-xs"
                  style={{
                    backgroundColor: 'var(--tv-surface)',
                    borderColor: 'var(--tv-hairline)',
                    color: 'var(--tv-ink)',
                  }}
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Option</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="io-accepts" className="block text-xs font-medium mb-1">
                    Accepts
                  </label>
                  <input
                    id="io-accepts"
                    type="text"
                    value={accepts}
                    onChange={(e) => setAccepts(e.target.value)}
                    placeholder="e.g. Plain text or .txt file"
                    className="tv-control w-full min-h-[44px] px-3 border text-sm"
                    style={{
                      backgroundColor: 'var(--tv-surface)',
                      borderColor: fieldErrors.ioAccepts
                        ? 'var(--tv-alarm)'
                        : 'var(--tv-hairline)',
                      color: 'var(--tv-ink)',
                    }}
                  />
                  {fieldErrors.ioAccepts && (
                    <p className="text-xs mt-1" style={{ color: 'var(--tv-alarm)' }}>
                      {fieldErrors.ioAccepts}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="io-produces" className="block text-xs font-medium mb-1">
                    Produces
                  </label>
                  <input
                    id="io-produces"
                    type="text"
                    value={produces}
                    onChange={(e) => setProduces(e.target.value)}
                    placeholder="e.g. Live word and byte counts"
                    className="tv-control w-full min-h-[44px] px-3 border text-sm"
                    style={{
                      backgroundColor: 'var(--tv-surface)',
                      borderColor: fieldErrors.ioProduces
                        ? 'var(--tv-alarm)'
                        : 'var(--tv-hairline)',
                      color: 'var(--tv-ink)',
                    }}
                  />
                  {fieldErrors.ioProduces && (
                    <p className="text-xs mt-1" style={{ color: 'var(--tv-alarm)' }}>
                      {fieldErrors.ioProduces}
                    </p>
                  )}
                </div>
              </div>

              {fields.length > 0 && (
                <div className="space-y-2 pt-1">
                  {fields.map((field, idx) => (
                    <div
                      key={`${field.name}-${idx}`}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center"
                    >
                      <input
                        type="text"
                        value={field.name}
                        onChange={(e) => updateField(idx, { name: e.target.value })}
                        placeholder="Option key"
                        aria-label={`Option ${idx + 1} key`}
                        className="tv-control tv-mono sm:col-span-4 min-h-[40px] px-2.5 border text-xs"
                        style={{
                          backgroundColor: 'var(--tv-surface)',
                          borderColor: 'var(--tv-hairline)',
                          color: 'var(--tv-ink)',
                        }}
                      />
                      <input
                        type="text"
                        value={field.label}
                        onChange={(e) => updateField(idx, { label: e.target.value })}
                        placeholder="User-facing label"
                        aria-label={`Option ${idx + 1} label`}
                        className="tv-control sm:col-span-4 min-h-[40px] px-2.5 border text-xs"
                        style={{
                          backgroundColor: 'var(--tv-surface)',
                          borderColor: 'var(--tv-hairline)',
                          color: 'var(--tv-ink)',
                        }}
                      />
                      <select
                        value={field.kind}
                        onChange={(e) =>
                          updateField(idx, { kind: e.target.value as SchemaFieldDef['kind'] })
                        }
                        aria-label={`Option ${idx + 1} input type`}
                        className="tv-control sm:col-span-3 min-h-[40px] px-2 border text-xs"
                        style={{
                          backgroundColor: 'var(--tv-surface)',
                          borderColor: 'var(--tv-hairline)',
                          color: 'var(--tv-ink)',
                        }}
                      >
                        <option value="text">Text</option>
                        <option value="number">Number</option>
                        <option value="boolean">Toggle</option>
                        <option value="select">Choice</option>
                        <option value="file">File</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => removeField(idx)}
                        aria-label={`Remove option ${idx + 1}`}
                        className="tv-control sm:col-span-1 inline-flex items-center justify-center min-h-[40px] border"
                        style={{
                          backgroundColor: 'var(--tv-surface)',
                          borderColor: 'var(--tv-hairline)',
                          color: 'var(--tv-alarm)',
                        }}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="tool-tags" className="block text-xs font-medium mb-1">
                  Search Keywords (comma-separated)
                </label>
                <input
                  id="tool-tags"
                  type="text"
                  value={tagsText}
                  onChange={(e) => setTagsText(e.target.value)}
                  placeholder="words, urdu, count"
                  className="tv-control w-full min-h-[44px] px-3 border text-sm"
                  style={{
                    backgroundColor: 'var(--tv-surface-lift)',
                    borderColor: 'var(--tv-hairline-strong)',
                    color: 'var(--tv-ink)',
                  }}
                />
              </div>

              <div>
                <label htmlFor="change-note" className="block text-xs font-medium mb-1">
                  Version Change Note
                </label>
                <input
                  id="change-note"
                  type="text"
                  value={changeNote}
                  onChange={(e) => setChangeNote(e.target.value)}
                  placeholder="Describe what changed in this revision"
                  className="tv-control w-full min-h-[44px] px-3 border text-sm"
                  style={{
                    backgroundColor: 'var(--tv-surface-lift)',
                    borderColor: 'var(--tv-hairline-strong)',
                    color: 'var(--tv-ink)',
                  }}
                />
              </div>
            </div>

            <div>
              <p className="text-xs font-medium mb-2">Languages Supported Inside Tool Execution</p>
              <div className="flex flex-wrap gap-2">
                {locales.map((loc) => {
                  const selected = supportedLanguages.includes(loc.code);
                  return (
                    <button
                      key={loc.code}
                      type="button"
                      onClick={() => toggleLanguage(loc.code)}
                      className="tv-control min-h-[40px] px-3 border text-xs font-medium"
                      style={{
                        backgroundColor: selected ? 'var(--tv-sage)' : 'var(--tv-surface-lift)',
                        borderColor: selected ? 'var(--tv-sage)' : 'var(--tv-hairline)',
                        color: selected ? 'var(--tv-sage-contrast)' : 'var(--tv-ink)',
                      }}
                    >
                      {loc.endonym} ({loc.code})
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t" style={{ borderColor: 'var(--tv-hairline)' }}>
              <button
                type="button"
                onClick={onClose}
                className="tv-control min-h-[44px] px-5 border text-sm font-medium"
                style={{
                  backgroundColor: 'var(--tv-surface)',
                  borderColor: 'var(--tv-hairline-strong)',
                  color: 'var(--tv-ink)',
                }}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="tv-control min-h-[44px] px-6 text-sm font-medium disabled:opacity-60"
                style={{
                  backgroundColor: 'var(--tv-sage)',
                  color: 'var(--tv-sage-contrast)',
                }}
              >
                {saving ? 'Validating & Saving...' : isNew ? 'Create Draft Tool' : 'Save Revision'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
