import React from 'react';
import { Globe } from 'lucide-react';
import {
  PLANNED_LANGUAGES,
  UI_COPY,
  tr,
  type Lang,
  type PageView,
} from '../data/benchData';
import { FORM_PHOTO_HUB_VIEW } from '../data/formPhotoHub';
import { INVOICE_HUB_VIEW } from '../data/invoiceHub';

interface FooterProps {
  lang: Lang;
  onToggleLang: () => void;
  onSetLang?: (nextLang: Lang) => void;
  onNavigate: (view: PageView, sectionId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  onToggleLang,
  onSetLang,
  onNavigate,
}) => {
  const t = UI_COPY[lang];
  const activeLanguages = PLANNED_LANGUAGES.filter((l) => l.status === 'live');

  return (
    <footer
      className="mt-24 border-t relative z-10"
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
              <img
                src="/logo.webp?v=125"
                alt=""
                width={40}
                height={40}
                className="w-10 h-10 rounded-[10px] shrink-0 object-cover"
                dir="ltr"
                aria-hidden="true"
              />
              <span
                className="text-xl font-bold tracking-tight"
                style={{ fontFamily: 'var(--tv-font-display)', color: 'var(--tv-ink)' }}
                dir="ltr"
              >
                {t.brand}
              </span>
            </a>

            <p className="text-base max-w-md leading-relaxed" style={{ color: 'var(--tv-ink-muted)' }}>
              {t.footerTagline}
            </p>
            <div className="tv-mono text-xs pt-1" style={{ color: 'var(--tv-accent-ink)' }} dir="ltr">
              FILES STAY ON YOUR DEVICE · FREE · NO LOGIN REQUIRED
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
                  href={`/${lang}/${FORM_PHOTO_HUB_VIEW}/`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(FORM_PHOTO_HUB_VIEW);
                  }}
                  className="min-h-[44px] inline-flex items-center hover:underline"
                  style={{ color: 'var(--tv-ink)' }}
                >
                  {tr(lang, 'Form Photo Hub', 'فارم فوٹو ہب')}
                </a>
              </li>
              <li>
                <a
                  href={`/${lang}/${INVOICE_HUB_VIEW}/`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(INVOICE_HUB_VIEW);
                  }}
                  className="min-h-[44px] inline-flex items-center hover:underline"
                  style={{ color: 'var(--tv-ink)' }}
                >
                  {tr(lang, 'Invoice Generator Hub', 'انوائس جنریٹر ہب')}
                </a>
              </li>
              {(
                [
                  ['privacy', tr(lang, 'Privacy Policy', 'پرائیویسی پالیسی')],
                  ['about', tr(lang, 'About', 'ہمارے بارے میں')],
                  ['terms', tr(lang, 'Terms of Use', 'استعمال کی شرائط')],
                  ['contact', tr(lang, 'Contact', 'رابطہ')],
                  ['dmca', tr(lang, 'Copyright / DMCA', 'کاپی رائٹ / DMCA')],
                ] as const
              ).map(([slug, label]) => (
                <li key={slug}>
                  <a
                    href={`/${lang}/${slug}/`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(slug);
                    }}
                    className="min-h-[44px] inline-flex items-center hover:underline"
                    style={{ color: 'var(--tv-ink)' }}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <div className="tv-smallcaps text-xs" style={{ color: 'var(--tv-gold-ink)' }}>
              {t.langMenuSummary}
            </div>
            <div className="flex flex-wrap gap-2">
              {activeLanguages.map((item) => {
                const isActive = lang === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => {
                      if (onSetLang) {
                        onSetLang(item.code as Lang);
                      } else {
                        onToggleLang();
                      }
                    }}
                    className="tv-control min-h-[40px] px-3 border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors hover:border-[var(--tv-accent)]"
                    style={{
                      borderColor: isActive ? 'var(--tv-primary)' : 'var(--tv-hairline)',
                      backgroundColor: isActive ? 'var(--tv-primary)' : 'var(--tv-surface-lift)',
                      color: isActive ? 'var(--tv-primary-contrast)' : 'var(--tv-ink)',
                    }}
                  >
                    <Globe
                      className="w-3.5 h-3.5"
                      style={{ color: isActive ? 'var(--tv-primary-contrast)' : 'var(--tv-gold-ink)' }}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span dir={item.dir ?? 'ltr'}>{item.endonym}</span>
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
          <span>{t.footerLangStatus}</span>
        </div>
      </div>
    </footer>
  );
};
