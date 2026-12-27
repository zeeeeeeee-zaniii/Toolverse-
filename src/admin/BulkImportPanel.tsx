import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, FileSpreadsheet, FileUp, MinusCircle } from 'lucide-react';
import type { BulkImportReport } from './types';
import { AdminRequestError, runBulkImport } from './apiClient';

interface BulkImportPanelProps {
  onImportComplete: () => void;
}

const SAMPLE_CSV = `slug,categoryId,primarySubcategory,title,summary,seoTitle,seoDescription,accepts,produces,tags
line-duplicate-remover,cat-01,Line & List Cleanup,Duplicate Line Remover,Remove repeated lines from plain text lists directly in your browser.,Duplicate Line Remover — Browser Text Cleanup,Clean repeated lines from lists in your browser with zero file uploads.,Plain text lines,Unique deduplicated lines,lines|dedupe|cleanup
word-character-counter,cat-01,Word & Text Metrics,Word Counter Duplicate Test,Duplicate slug example that will be skipped cleanly.,Word Counter Test,Duplicate slug safety check example description.,Plain text,Counts,test
invalid-short,cat-01,Bad,Hi,Too short,Tiny,Short,Text,Text,bad`;

const SAMPLE_JSON = JSON.stringify(
  [
    {
      slug: 'markdown-table-cleaner',
      categoryId: 'cat-08',
      primarySubcategory: 'Markdown Formatting',
      processingMode: 'browser',
      tags: ['markdown', 'table', 'align'],
      supportedLanguages: ['en', 'ur'],
      ioSchema: {
        accepts: 'Markdown table text',
        produces: 'Aligned Markdown pipe table',
        fields: [],
      },
      translations: {
        en: {
          title: 'Markdown Table Formatter',
          summary: 'Align uneven pipe-delimited Markdown tables neatly in the browser.',
          seoTitle: 'Markdown Table Formatter — Zero Upload Utility',
          seoDescription: 'Format and align Markdown tables inside your browser with zero uploads.',
          h1: 'Markdown Table Formatter',
          translationStatus: 'draft',
        },
      },
    },
  ],
  null,
  2,
);

export const BulkImportPanel: React.FC<BulkImportPanelProps> = ({ onImportComplete }) => {
  const [format, setFormat] = useState<'csv' | 'json'>('csv');
  const [content, setContent] = useState(SAMPLE_CSV);
  const [running, setRunning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<BulkImportReport | null>(null);

  const handleLoadSample = (nextFormat: 'csv' | 'json') => {
    setFormat(nextFormat);
    setContent(nextFormat === 'csv' ? SAMPLE_CSV : SAMPLE_JSON);
    setReport(null);
    setError(null);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.name.toLowerCase().endsWith('.json')) {
      setFormat('json');
    } else if (file.name.toLowerCase().endsWith('.csv')) {
      setFormat('csv');
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setContent(reader.result);
        setReport(null);
        setError(null);
      }
    };
    reader.readAsText(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setRunning(true);
    setError(null);
    try {
      const result = await runBulkImport(format, content);
      setReport(result);
      if (result.acceptedCount > 0) {
        onImportComplete();
      }
    } catch (err) {
      setError(
        err instanceof AdminRequestError
          ? err.message
          : 'Bulk validation could not complete.',
      );
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="tv-stage p-5 sm:p-7">
        <p className="tv-smallcaps text-xs mb-1 tv-c-gold-ink">
          Batch Onboarding · Test Catalog Only
        </p>
        <h2 className="tv-display text-2xl mb-2 tv-c-ink">
          Bulk CSV &amp; JSON Import
        </h2>
        <p className="text-sm leading-relaxed mb-5 tv-c-ink-muted">
          Every row is checked against strict schema rules and duplicate slug safeguards before saving. Imported tools enter as Draft so nothing goes live unreviewed.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleLoadSample('csv')}
                className={`tv-control min-h-[44px] px-4 border text-xs font-medium tv-bc-hairline ${format === 'csv' ? 'tv-bg-sage' : 'tv-bg-surface-lift'} ${format === 'csv' ? 'tv-c-sage-contrast' : 'tv-c-ink'}`}
              >
                CSV Format
              </button>
              <button
                type="button"
                onClick={() => handleLoadSample('json')}
                className={`tv-control min-h-[44px] px-4 border text-xs font-medium tv-bc-hairline ${format === 'json' ? 'tv-bg-sage' : 'tv-bg-surface-lift'} ${format === 'json' ? 'tv-c-sage-contrast' : 'tv-c-ink'}`}
              >
                JSON Format
              </button>
            </div>

            <label
              className="tv-control inline-flex items-center gap-2 min-h-[44px] px-4 border text-xs font-medium cursor-pointer tv-bg-surface-lift tv-bc-hairline-strong tv-c-ink"
            >
              <FileUp className="w-4 h-4 tv-c-gold-ink" />
              <span>Load local .csv or .json file</span>
              <input
                type="file"
                accept=".csv,.json,text/csv,application/json"
                onChange={handleFileChange}
                className="sr-only"
              />
            </label>
          </div>

          <div>
            <label htmlFor="bulk-import-input" className="block text-xs font-medium mb-1.5">
              Import Payload ({format.toUpperCase()})
            </label>
            <textarea
              id="bulk-import-input"
              rows={9}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="tv-control tv-mono w-full p-3.5 border text-xs leading-relaxed tv-bg-surface-lift tv-bc-hairline-strong tv-c-ink"
            />
          </div>

          {error && (
            <div
              role="alert"
              className="tv-control px-3.5 py-2.5 border text-xs tv-bg-alarm-surface tv-bc-alarm tv-c-alarm"
            >
              {error}
            </div>
          )}

          <div className="flex items-center justify-end">
            <button
              type="submit"
              disabled={running}
              className="tv-control inline-flex items-center gap-2 min-h-[44px] px-5 text-sm font-medium disabled:opacity-60 tv-bg-sage tv-c-sage-contrast"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>{running ? 'Validating rows...' : 'Validate & Import Drafts'}</span>
            </button>
          </div>
        </form>
      </div>

      {report && (
        <div className="tv-stage p-5 sm:p-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="tv-smallcaps text-xs mb-1 tv-c-gold-ink">
                Validation Report
              </p>
              <h3 className="tv-display text-xl m-0 tv-c-ink">
                Batch Import Summary
              </h3>
            </div>

            <div className="flex flex-wrap gap-2 text-xs tv-mono">
              <span className="tv-recess px-3 py-1.5 tv-c-ink">
                Total: {report.totalRows}
              </span>
              <span className="tv-recess px-3 py-1.5 tv-c-sage-ink">
                Accepted: {report.acceptedCount}
              </span>
              <span className="tv-recess px-3 py-1.5 tv-c-gold-ink">
                Skipped: {report.skippedCount}
              </span>
              <span className="tv-recess px-3 py-1.5 tv-c-alarm">
                Errors: {report.errorCount}
              </span>
            </div>
          </div>

          <div className="space-y-2.5">
            {report.rows.map((row) => (
              <div
                key={`${row.rowNumber}-${row.slug}`}
                className="tv-recess p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="flex items-start gap-2.5">
                  {row.outcome === 'accepted' ? (
                    <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 tv-c-sage-ink" />
                  ) : row.outcome === 'skipped' ? (
                    <MinusCircle className="w-4 h-4 mt-0.5 shrink-0 tv-c-gold-ink" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0 tv-c-alarm" />
                  )}
                  <div>
                    <p className="tv-mono text-xs font-medium m-0 tv-c-ink">
                      Row {row.rowNumber} · {row.slug}
                    </p>
                    {row.errors.length > 0 ? (
                      <ul className="m-0 mt-1 ps-4 text-xs space-y-0.5 tv-c-ink-muted">
                        {row.errors.map((msg, i) => (
                          <li key={i}>{msg}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-xs m-0 mt-0.5 tv-c-sage-ink">
                        Validated and saved as Draft.
                      </p>
                    )}
                  </div>
                </div>

                <span
                  className={`tv-mono text-[11px] uppercase px-2.5 py-1 rounded border self-start sm:self-center tv-bc-hairline ${row.outcome === 'accepted' ? 'tv-c-sage-ink' : (row.outcome === 'skipped' ? 'tv-c-gold-ink' : 'tv-c-alarm')}`}
                >
                  {row.outcome}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
