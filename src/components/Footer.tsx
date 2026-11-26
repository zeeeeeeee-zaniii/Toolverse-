import React from 'react';
import { Globe, Moon, Sun } from 'lucide-react';
import {
  THEME_OPTIONS,
  UI_COPY,
  type Lang,
  type PageView,
  type ThemeMode,
  type ThemePalette,
} from '../data/benchData';

interface FooterProps {
  lang: Lang;
  theme: ThemeMode;
  palette: ThemePalette;
  onToggleLang: () => void;
  onToggleTheme: () => void;
  onSelectPalette: (nextPalette: ThemePalette) => void;
  onNavigate: (view: PageView, sectionId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  theme,
  palette,
  onToggleLang,
  onToggleTheme,
  onSelectPalette,
  onNavigate,
}) => {
  const t = UI_COPY[lang];

  return (
    <footer
      className="mt-24 border-t"
      style={{
        backgroundColor: 'var(--tv-surface)',
        borderColor: 'var(--tv-hairline)',
        color: 'var(--tv-ink)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 space-y-3">
            <a
              href={`/${lang}/`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-flex items-center gap-2.5"
            >
              <span
                className="w-8 h-8 rounded-lg inline-flex items-center justify-center font-bold text-lg shrink-0"
                style={{
                  backgroundColor: 'var(--tv-burgundy)',
                  color: 'var(--tv-burgundy-contrast)',
                  fontFamily: 'var(--tv-font-display)',
                }}
                dir="ltr"
                aria-hidden="true"
              >
                T
              </span>
              <span className="flex flex-col leading-none" dir="ltr">
                <span
                  className="text-xl font-bold tracking-tight"
                  style={{ fontFamily: 'var(--tv-font-display)', color: 'var(--tv-ink)' }}
                >
                  {t.brand}
                </span>
                <span
                  className="text-[9px] font-bold tracking-[0.14em] uppercase mt-0.5"
                  style={{ color: 'var(--tv-gold-ink)' }}
                >
                  {t.brandTagline}
                </span>
              </span>
            </a>

            <p className="text-base max-w-md leading-relaxed" style={{ color: 'var(--tv-ink-muted)' }}>
              {t.footerTagline}
            </p>
            <div className="tv-mono text-xs pt-1" style={{ color: 'var(--tv-gold-ink)' }} dir="ltr">
              0 B UPLOADED · FREE FOREVER · NO LOGIN REQUIRED
            </div>
          </div>

          <div className="md:col-span-3 space-y-2">
            <div className="tv-smallcaps text-xs" style={{ color: 'var(--tv-gold-ink)' }}>
              {t.navHome}
            </div>
            <ul className="space-y-1 text-sm">
              <li>
                <a
                  href={`/${lang}/#all-tools-grid`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home', 'all-tools-grid');
                  }}
                  className="min-h-[44px] inline-flex items-center hover:underline"
                  style={{ color: 'var(--tv-ink)' }}
                >
                  {t.navAllTools}
                </a>
              </li>
              <li>
                <a
                  href={`/${lang}/word-counter/`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('word-counter');
                  }}
                  className="min-h-[44px] inline-flex items-center hover:underline"
                  style={{ color: 'var(--tv-ink)' }}
                >
                  {t.navCounter}
                </a>
              </li>
              <li>
                <a
                  href={`/${lang}/#privacy-guarantees`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home', 'privacy-guarantees');
                  }}
                  className="min-h-[44px] inline-flex items-center hover:underline"
                  style={{ color: 'var(--tv-ink)' }}
                >
                  {t.navPrivacy}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <div className="tv-smallcaps text-xs" style={{ color: 'var(--tv-gold-ink)' }}>
              {lang === 'ur' ? 'ترجیحات اور تھیم' : 'Appearance & Language'}
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={onToggleLang}
                className="tv-control min-h-[44px] px-3.5 border text-xs font-semibold inline-flex items-center gap-2 transition-colors"
                style={{
                  borderColor: 'var(--tv-hairline)',
                  backgroundColor: 'var(--tv-surface-lift)',
                  color: 'var(--tv-ink)',
                }}
              >
                <Globe className="w-4 h-4" style={{ color: 'var(--tv-gold-ink)' }} strokeWidth={1.75} aria-hidden="true" />
                <span>{t.otherLangName}</span>
              </button>
              <button
                type="button"
                onClick={onToggleTheme}
                className="tv-control min-h-[44px] px-3.5 border text-xs font-semibold inline-flex items-center gap-2 transition-colors"
                style={{
                  borderColor: 'var(--tv-hairline)',
                  backgroundColor: 'var(--tv-surface-lift)',
                  color: 'var(--tv-ink)',
                }}
              >
                {theme === 'light' ? (
                  <Moon className="w-4 h-4" style={{ color: 'var(--tv-gold-ink)' }} strokeWidth={1.75} aria-hidden="true" />
                ) : (
                  <Sun className="w-4 h-4" style={{ color: 'var(--tv-gold-ink)' }} strokeWidth={1.75} aria-hidden="true" />
                )}
                <span>{theme === 'light' ? t.themeDark : t.themeLight}</span>
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {THEME_OPTIONS.map((opt) => {
                const active = opt.id === palette;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onSelectPalette(opt.id)}
                    aria-pressed={active}
                    className="tv-control min-h-[44px] px-3 border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                    style={{
                      backgroundColor: active ? 'var(--tv-burgundy)' : 'var(--tv-ground)',
                      borderColor: active ? 'var(--tv-burgundy)' : 'var(--tv-hairline)',
                      color: active ? 'var(--tv-burgundy-contrast)' : 'var(--tv-ink)',
                    }}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full border"
                      style={{
                        backgroundColor: opt.swatches[1],
                        borderColor: 'var(--tv-hairline-strong)',
                      }}
                      aria-hidden="true"
                    />
                    <span>{opt.name[lang]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div
          className="pt-6 border-t flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs"
          style={{ borderColor: 'var(--tv-hairline)', color: 'var(--tv-ink-muted)' }}
        >
          <span>{t.footerColophon}</span>
          <span>
            {lang === 'ur'
              ? '30 زبانوں کا منصوبہ: انگریزی اور اردو فعال · باقی 28 زبانیں جلد'
              : '30 languages planned: English & اردو live today · 28 marked Soon'}
          </span>
        </div>
      </div>
    </footer>
  );
};
