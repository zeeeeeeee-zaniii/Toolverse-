import React from 'react';
import { Globe } from 'lucide-react';
import {
  PLANNED_LANGUAGES,
  UI_COPY,
  tr,
  type Lang,
  type PageView,
} from '../data/benchData';
import { FORM_PHOTO_HUB_VIEW, INVOICE_HUB_VIEW } from '../data/hubTypes';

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
      className="mt-24 border-t relative z-10 tv-bg-surface tv-bc-hairline tv-c-ink"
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
                className="text-xl font-bold tracking-tight tv-ff-font-display tv-c-ink"
                dir="ltr"
              >
                {t.brand}
              </span>
            </a>

            <p className="text-base max-w-md leading-relaxed tv-c-ink-muted">
              {t.footerTagline}
            </p>
            <div className="tv-mono text-xs pt-1 tv-c-accent-ink" dir="ltr">
              FILES STAY ON YOUR DEVICE · FREE · NO LOGIN REQUIRED
            </div>
          </div>

          <div className="md:col-span-3 space-y-2">
            <div className="tv-smallcaps text-xs tv-c-gold-ink">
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
                  className="min-h-[44px] inline-flex items-center hover:underline tv-c-ink"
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
                  className="min-h-[44px] inline-flex items-center hover:underline tv-c-ink"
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
                  className="min-h-[44px] inline-flex items-center hover:underline tv-c-ink"
                >
                  {tr(lang, 'Form Photo Hub', {
                    ur: 'فارم فوٹو ہب',
                    es: 'Centro de fotos para formularios',
                    hi: 'फ़ॉर्म फ़ोटो हब',
                    bn: 'ফর্ম ছবি হাব',
                    ar: 'مركز صور النماذج',
                    fr: 'Centre de photos pour formulaires',
                    pt: 'Centro de fotos para formulários',
                    id: 'Pusat Foto Formulir',
                    ru: 'Центр фото для форм',
                    de: 'Formularfoto-Hub',
                    ja: 'フォーム写真ハブ',
                    vi: 'Trung tâm Ảnh Biểu mẫu',
                    tr: 'Form Fotoğrafı Merkezi',
                    ko: '양식 사진 허브',
                    zh: '表格照片中心',
                    th: 'ศูนย์รูปฟอร์ม',
                    fa: 'مرکز عکس فرم',
                    tl: 'Form Photo Hub',
                    sw: 'Kituo cha Picha za Fomu',
                    pa: 'فارم فوٹو ہب',
                    ps: 'د فورم انځور مرکز',
                    sd: 'فارم تصوير هب',
                    ms: 'Pusat Foto Borang',
                    it: 'Centro Foto per Moduli',
                    nl: 'Formulierfoto-hub',
                    pl: 'Centrum zdjęć do formularzy',
                    uk: 'Центр фото для форм',
                    ta: 'படிவ புகைப்பட மையம்',
                    te: 'ఫారమ్ ఫోటో కేంద్రం',
                  })}
                </a>
              </li>
              <li>
                <a
                  href={`/${lang}/${INVOICE_HUB_VIEW}/`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(INVOICE_HUB_VIEW);
                  }}
                  className="min-h-[44px] inline-flex items-center hover:underline tv-c-ink"
                >
                  {tr(lang, 'Invoice Generator Hub', {
                    ur: 'انوائس جنریٹر ہب',
                    es: 'Centro generador de facturas',
                    hi: 'इनवॉइस जनरेटर हब',
                    bn: 'ইনভয়েস জেনারেটর হাব',
                    ar: 'مركز منشئ الفواتير',
                    fr: 'Centre générateur de factures',
                    pt: 'Centro gerador de faturas',
                    id: 'Pusat Generator Faktur',
                    ru: 'Центр генератора счетов',
                    de: 'Rechnungsgenerator-Hub',
                    ja: '請求書ジェネレーターハブ',
                    vi: 'Trung tâm Tạo Hóa đơn',
                    tr: 'Fatura Oluşturucu Merkezi',
                    ko: '청구서 생성 허브',
                    zh: '发票生成中心',
                    th: 'ศูนย์สร้างใบแจ้งหนี้',
                    fa: 'مرکز تولید صورتحساب',
                    tl: 'Invoice Generator Hub',
                    sw: 'Kituo cha Kutengeneza Ankara',
                    pa: 'انوائس بنان والا ہب',
                    ps: 'د انوائس جوړولو مرکز',
                    sd: 'انوائس ٺاهيندڙ هب',
                    ms: 'Pusat Penjana Invois',
                    it: 'Centro Generatore di Fatture',
                    nl: 'Factuurgenerator-hub',
                    pl: 'Centrum generatora faktur',
                    uk: 'Центр генератора рахунків',
                    ta: 'விலைப்பட்டியல் உருவாக்கி மையம்',
                    te: 'ఇన్‌వాయిస్ జనరేటర్ కేంద్రం',
                  })}
                </a>
              </li>
              {(
                [
                  ['privacy', tr(lang, 'Privacy Policy', { ur: 'پرائیویسی پالیسی', es: 'Política de privacidad', hi: 'गोपनीयता नीति', bn: 'গোপনীয়তা নীতি', ar: 'سياسة الخصوصية', fr: 'Politique de confidentialité', pt: 'Política de Privacidade', id: 'Kebijakan Privasi', ru: 'Политика конфиденциальности', de: 'Datenschutzerklärung', ja: 'プライバシーポリシー', vi: 'Chính sách quyền riêng tư', tr: 'Gizlilik Politikası', ko: '개인정보 처리방침', zh: '隐私政策', th: 'นโยบายความเป็นส่วนตัว', fa: 'سیاست حریم خصوصی', tl: 'Patakaran sa Privacy', sw: 'Sera ya Faragha', pa: 'پرائیویسی پالیسی', ps: 'د محرمیت تګلاره', sd: 'رازداري پاليسي', ms: 'Dasar Privasi', it: 'Informativa sulla Privacy', nl: 'Privacybeleid', pl: 'Polityka prywatności', uk: 'Політика конфіденційності', ta: 'தனியுரிமைக் கொள்கை', te: 'గోప్యతా విధానం' })],
                  ['about', tr(lang, 'About', { ur: 'ہمارے بارے میں', es: 'Acerca de', hi: 'हमारे बारे में', bn: 'আমাদের সম্পর্কে', ar: 'حول', fr: 'À propos', pt: 'Sobre', id: 'Tentang', ru: 'О нас', de: 'Über uns', ja: '概要', vi: 'Giới thiệu', tr: 'Hakkında', ko: '소개', zh: '关于', th: 'เกี่ยวกับ', fa: 'درباره', tl: 'Tungkol', sw: 'Kuhusu', pa: 'بارے', ps: 'په اړه', sd: 'بابت', ms: 'Tentang', it: 'Chi siamo', nl: 'Over', pl: 'O nas', uk: 'Про нас', ta: 'பற்றி', te: 'గురించి' })],
                  ['terms', tr(lang, 'Terms of Use', { ur: 'استعمال کی شرائط', es: 'Condiciones de uso', hi: 'उपयोग की शर्तें', bn: 'ব্যবহারের শর্তাবলী', ar: 'شروط الاستخدام', fr: 'Conditions d’utilisation', pt: 'Termos de Utilização', id: 'Ketentuan Penggunaan', ru: 'Условия использования', de: 'Nutzungsbedingungen', ja: '利用規約', vi: 'Điều khoản sử dụng', tr: 'Kullanım Koşulları', ko: '이용약관', zh: '使用条款', th: 'ข้อกำหนดการใช้งาน', fa: 'شرایط استفاده', tl: 'Mga Tuntunin ng Paggamit', sw: 'Masharti ya Matumizi', pa: 'استعمال دیاں شرطاں', ps: 'د کارولو شرایط', sd: 'استعمال جون شرطون', ms: 'Syarat Penggunaan', it: 'Termini di Utilizzo', nl: 'Gebruiksvoorwaarden', pl: 'Warunki korzystania', uk: 'Умови використання', ta: 'பயன்பாட்டு விதிமுறைகள்', te: 'వినియోగ నిబంధనలు' })],
                  ['contact', tr(lang, 'Contact', { ur: 'رابطہ', es: 'Contacto', hi: 'संपर्क', bn: 'যোগাযোগ', ar: 'اتصل بنا', fr: 'Contact', pt: 'Contacto', id: 'Kontak', ru: 'Контакты', de: 'Kontakt', ja: 'お問い合わせ', vi: 'Liên hệ', tr: 'İletişim', ko: '문의', zh: '联系我们', th: 'ติดต่อ', fa: 'تماس', tl: 'Makipag-ugnayan', sw: 'Wasiliana Nasi', pa: 'رابطہ', ps: 'اړیکه', sd: 'رابطو', ms: 'Hubungi Kami', it: 'Contatti', nl: 'Contact', pl: 'Kontakt', uk: 'Контакти', ta: 'தொடர்பு', te: 'సంప్రదింపు' })],
                  ['dmca', tr(lang, 'Copyright / DMCA', { ur: 'کاپی رائٹ / DMCA', es: 'Derechos de autor / DMCA', hi: 'कॉपीराइट / DMCA', bn: 'কপিরাইট / DMCA', ar: 'حقوق النشر / DMCA', fr: 'Droits d’auteur / DMCA', pt: 'Direitos de Autor / DMCA', id: 'Hak Cipta / DMCA', ru: 'Авторские права / DMCA', de: 'Urheberrecht / DMCA', ja: '著作権 / DMCA', vi: 'Bản quyền / DMCA', tr: 'Telif Hakkı / DMCA', ko: '저작권 / DMCA', zh: '版权 / DMCA', th: 'ลิขสิทธิ์ / DMCA', fa: 'حق نشر / DMCA', tl: 'Copyright / DMCA', sw: 'Hakimiliki / DMCA', pa: 'کاپی رائٹ / DMCA', ps: 'کاپي رایټ / DMCA', sd: 'ڪاپي رائيٽ / DMCA', ms: 'Hak Cipta / DMCA', it: 'Copyright / DMCA', nl: 'Auteursrecht / DMCA', pl: 'Prawa autorskie / DMCA', uk: 'Авторські права / DMCA', ta: 'பதிப்புரிமை / DMCA', te: 'కాపీరైట్ / DMCA' })],
                ] as const
              ).map(([slug, label]) => (
                <li key={slug}>
                  <a
                    href={`/${lang}/${slug}/`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(slug);
                    }}
                    className="min-h-[44px] inline-flex items-center hover:underline tv-c-ink"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <div className="tv-smallcaps text-xs tv-c-gold-ink">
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
                    className={`tv-control min-h-[40px] px-3 border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors hover:border-[var(--tv-accent)] ${isActive ? 'tv-bc-primary' : 'tv-bc-hairline'} ${isActive ? 'tv-bg-primary' : 'tv-bg-surface-lift'} ${isActive ? 'tv-c-primary-contrast' : 'tv-c-ink'}`}
                  >
                    <Globe
                      className={`w-3.5 h-3.5 ${isActive ? 'tv-c-primary-contrast' : 'tv-c-gold-ink'}`}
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
          className="pt-6 border-t flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs tv-bc-hairline tv-c-ink-muted"
        >
          <span>{t.footerColophon}</span>
          <span>{t.footerLangStatus}</span>
        </div>
      </div>
    </footer>
  );
};
