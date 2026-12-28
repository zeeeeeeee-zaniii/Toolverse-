import React, { useMemo } from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { loc, tr, type BenchToolItem, type Lang, type LocalizedText } from '../data/benchData';
import type { HubSection } from '../data/hubTypes';
import { ToolIconBadge } from './ToolIconBadge';

// DEC-134/DEC-135: shared hub page (Form Photo Hub, Invoice Generator
// Hub). Same forest green + sage + cream + copper styling as the
// homepage (dark forest hero band, cream sections, existing tool
// cards). A hub only gathers existing working tools; every card opens
// the real tool.
interface HubPageProps {
  lang: Lang;
  tools: BenchToolItem[];
  onOpenTool: (tool: BenchToolItem) => void;
  title: LocalizedText;
  summary: LocalizedText;
  sections: HubSection[];
  trust: LocalizedText;
}

export const HubPage: React.FC<HubPageProps> = ({
  lang,
  tools,
  onOpenTool,
  title,
  summary,
  sections,
  trust,
}) => {
  const rtl = lang === 'ur' || lang === 'ar' || lang === 'fa' || lang === 'pa' || lang === 'ps' || lang === 'sd';
  const bySlug = useMemo(() => {
    const map = new Map<string, BenchToolItem>();
    for (const tool of tools) {
      if (tool.status === 'live' && !map.has(tool.slug)) map.set(tool.slug, tool);
    }
    return map;
  }, [tools]);

  return (
    <div>
      {/* Dark forest hero band, same look as the homepage hero. */}
      <section className="tv-proto-hero relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-16 relative min-w-0">
          <p className="tv-proto-eyebrow">
            <span aria-hidden="true" />
            {tr(lang, 'Free · No login · 0 bytes uploaded', {
              ur: 'مفت · بغیر لاگ ان · 0 بائٹس اپلوڈ',
              es: 'Gratis · Sin registro · 0 bytes subidos',
              hi: 'मुफ़्त · बिना लॉगिन · 0 बाइट अपलोड',
              bn: 'ফ্রি · লগইন ছাড়াই · 0 বাইট আপলোড',
              ar: 'مجانًا · دون تسجيل دخول · 0 بايت مرفوعة',
              fr: 'Gratuit · Sans inscription · 0 octet envoyé',
              pt: 'Grátis · Sem registo · 0 bytes enviados',
              id: 'Gratis · Tanpa login · 0 byte diunggah',
              ru: 'Бесплатно · Без регистрации · 0 байт загружено',
              de: 'Kostenlos · Ohne Anmeldung · 0 Bytes hochgeladen',
              ja: '無料 · ログイン不要 · アップロード0バイト',
              vi: 'Miễn phí · Không đăng nhập · 0 byte tải lên',
              tr: 'Ücretsiz · Giriş yok · 0 bayt yüklendi',
              ko: '무료 · 로그인 없이 · 업로드 0바이트',
              zh: '免费 · 无需登录 · 上传 0 字节',
              th: 'ฟรี · ไม่ต้องเข้าสู่ระบบ · อัปโหลด 0 ไบต์',
              fa: 'رایگان · بدون ورود · 0 بایت بارگذاری شده',
              tl: 'Libre · Walang login · 0 bytes ang na-upload',
              sw: 'Bure · Bila kuingia · baiti 0 zimepakiwa',
              pa: 'مفت · لاگ ان بغیر · 0 بائٹ اپلوڈ',
              ps: 'وړیا · بې له ننوتلو · 0 بایټه پورته شوي',
              sd: 'مفت · لاگ ان کان سواءِ · 0 بائيٽ اپلوڊ',
              ms: 'Percuma · Tanpa log masuk · 0 bait dimuat naik',
              it: 'Gratis · Senza accesso · 0 byte caricati',
              nl: 'Gratis · Zonder inloggen · 0 bytes geüpload',
              pl: 'Za darmo · Bez logowania · Wysłano 0 bajtów',
              uk: 'Безкоштовно · Без входу · 0 байтів завантажено',
              ta: 'இலவசம் · உள்நுழைவு இல்லை · 0 பைட்டுகள் பதிவேற்றப்பட்டது',
              te: 'ఉచితం · లాగిన్ లేదు · 0 బైట్లు అప్‌లోడ్ అయ్యాయి',
            })}
          </p>
          <h1
            className="tv-display mt-5 max-w-full tv-fs-clamp-2p1rem-6vw-3p6rem tv-lh-1p12 tv-c-fdf6ee"
          >
            {loc(title, lang)}
          </h1>
          <p className="tv-proto-hero-sub mt-4">{loc(summary, lang)}</p>
          <p
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold max-w-full tv-c-a8c3a0"
          >
            <ShieldCheck className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            {loc(trust, lang)}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-12 min-w-0">
        {sections.map((section) => {
          const sectionTools = section.slugs
            .map((slug) => bySlug.get(slug))
            .filter((tool): tool is BenchToolItem => Boolean(tool));
          if (sectionTools.length === 0) return null;
          return (
            <section key={section.id} aria-label={loc(section.heading, lang)} className="space-y-5 min-w-0">
              <div className="space-y-1.5 min-w-0">
                <h2
                  className="tv-display text-2xl sm:text-3xl max-w-full tv-c-heading-ink"
                >
                  {loc(section.heading, lang)}
                </h2>
                <p className="max-w-3xl leading-relaxed tv-c-ink-muted">
                  {loc(section.description, lang)}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {sectionTools.map((tool) => {
                  const titleText = loc(tool.title, lang);
                  return (
                    <button
                      key={tool.id}
                      type="button"
                      onClick={() => onOpenTool(tool)}
                      className="tv-tool-card tv-proto-tool-card w-full min-w-0 p-5 h-full flex flex-col gap-3 text-start group"
                      aria-label={titleText}
                    >
                      <span className="flex items-start justify-between gap-3 min-w-0">
                        <ToolIconBadge toolId={tool.id} size="md" />
                        <span className="tv-proto-arrow-circle" aria-hidden="true">
                          <ArrowRight
                            className={`w-4 h-4 ${rtl ? 'rotate-180' : ''}`}
                            strokeWidth={2}
                          />
                        </span>
                      </span>
                      <span className="block min-w-0 space-y-1.5">
                        <span
                          className="block text-base font-bold leading-snug tv-c-heading-ink"
                        >
                          {titleText}
                        </span>
                        <span
                          className="block text-sm leading-relaxed line-clamp-2 tv-c-ink-muted"
                        >
                          {loc(tool.summary, lang)}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}

        <p className="text-sm tv-c-ink-muted">
          {tr(lang, 'Browser utilities built by Zainab Fatima.', {
            ur: 'یہ براؤزر ٹولز Zainab Fatima نے بنائے ہیں۔',
            es: 'Herramientas de navegador creadas por Zainab Fatima.',
            hi: 'ये ब्राउज़र टूल Zainab Fatima ने बनाए हैं।',
            bn: 'এই ব্রাউজার টুল Zainab Fatima তৈরি করেছেন।',
            ar: 'أدوات متصفح أنشأتها Zainab Fatima.',
            fr: 'Outils de navigateur créés par Zainab Fatima.',
            pt: 'Ferramentas de navegador criadas por Zainab Fatima.',
            id: 'Alat browser yang dibuat oleh Zainab Fatima.',
            ru: 'Браузерные инструменты, созданные Zainab Fatima.',
            de: 'Browser-Tools, gebaut von Zainab Fatima.',
            ja: 'Zainab Fatimaが構築したブラウザツール。',
            vi: 'Công cụ trình duyệt do Zainab Fatima xây dựng.',
            tr: 'Zainab Fatima tarafından yapılan tarayıcı araçları.',
            ko: 'Zainab Fatima가 만든 브라우저 도구.',
            zh: '由 Zainab Fatima 制作的浏览器工具。',
            th: 'เครื่องมือเบราว์เซอร์สร้างโดย Zainab Fatima',
            fa: 'ابزارهای مرورگر ساخته Zainab Fatima.',
            tl: 'Browser tools na ginawa ni Zainab Fatima.',
            sw: 'Zana za kivinjari zilizojengwa na Zainab Fatima.',
            pa: 'ایہہ براؤزر اوزار Zainab Fatima نے بنائے نیں۔',
            ps: 'د براوزر وسایل Zainab Fatima جوړ کړي دي.',
            sd: 'هي برائوزر اوزار Zainab Fatima ٺاهيا آهن.',
            ms: 'Alat pelayar yang dibina oleh Zainab Fatima.',
            it: 'Strumenti nel browser creati da Zainab Fatima.',
            nl: 'Browsertools gebouwd door Zainab Fatima.',
            pl: 'Narzędzia przeglądarkowe stworzone przez Zainab Fatima.',
            uk: 'Браузерні інструменти, створені Zainab Fatima.',
            ta: 'Zainab Fatima உருவாக்கிய உலாவி கருவிகள்.',
            te: 'Zainab Fatima నిర్మించిన బ్రౌజర్ సాధనాలు.',
          })}
        </p>
      </div>
    </div>
  );
};
