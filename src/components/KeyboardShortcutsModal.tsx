import React, { useEffect } from 'react';
import { Command, HelpCircle, Search, X } from 'lucide-react';
import { Lang } from '../data/benchData';

interface KeyboardShortcutsModalProps {
  open: boolean;
  lang: Lang;
  onClose: () => void;
}

export const KeyboardShortcutsModal: React.FC<KeyboardShortcutsModalProps> = ({
  open,
  lang,
  onClose,
}) => {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const titleText =
    lang === 'ur'
      ? 'کی بورڈ شارٹ کٹس'
      : lang === 'ar'
        ? 'اختصارات لوحة المفاتيح'
        : lang === 'hi'
          ? 'कीबोर्ड शॉर्टकट'
          : lang === 'bn'
            ? 'কীবোর্ড শর্টকাট'
            : 'Keyboard Shortcuts';

  const closeLabel =
    lang === 'ur'
      ? 'بند کریں'
      : lang === 'ar'
        ? 'إغلاق'
        : lang === 'hi'
          ? 'बंद करें'
          : lang === 'bn'
            ? 'বন্ধ করুন'
            : 'Close modal';

  const openSearchText =
    lang === 'ur'
      ? 'آلات تلاش کریں'
      : lang === 'ar'
        ? 'فتح البحث السريع'
        : lang === 'hi'
          ? 'त्वरित खोज खोलें'
          : lang === 'bn'
            ? 'দ্রুত অনুসন্ধান খুলুন'
            : 'Open Command Search';

  const quickFocusText =
    lang === 'ur'
      ? 'فوری تلاش شروع کریں'
      : lang === 'ar'
        ? 'التركيز على البحث'
        : lang === 'hi'
          ? 'खोज पर फ़ोकस करें'
          : lang === 'bn'
            ? 'সার্চ বক্সে যান'
            : 'Quick Search Focus';

  const helpText =
    lang === 'ur'
      ? 'شارٹ کٹس کھولیں'
      : lang === 'ar'
        ? 'عرض هذه المساعدة'
        : lang === 'hi'
          ? 'यह सहायता दिखाएं'
          : lang === 'bn'
            ? 'এই সাহায্য দেখুন'
            : 'Show This Help';

  const escHintText =
    lang === 'ur'
      ? 'کسی بھی وقت بند کرنے کے لیے Esc دبائیں۔'
      : lang === 'ar'
        ? 'اضغط Esc للإغلاق في أي وقت.'
        : lang === 'hi'
          ? 'किसी भी समय बंद करने के लिए Esc दबाएं।'
          : lang === 'bn'
            ? 'যেকোনো সময় বন্ধ করতে Esc চাপুন।'
            : 'Press Esc to close at any time.';

  return (
    <div
      className="fixed inset-0 z-[99999] flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.55)', backdropFilter: 'blur(4px)' }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-md tv-stage p-6 border shadow-2xl space-y-5 relative"
        style={{
          backgroundColor: 'var(--tv-surface)',
          borderColor: 'var(--tv-hairline-strong)',
        }}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={titleText}
      >
        <div className="flex items-center justify-between pb-3 border-b" style={{ borderColor: 'var(--tv-hairline)' }}>
          <div className="flex items-center gap-2.5">
            <span
              className="w-8 h-8 rounded-lg inline-flex items-center justify-center"
              style={{ backgroundColor: 'var(--tv-primary)', color: 'var(--tv-primary-contrast)' }}
            >
              <HelpCircle className="w-4 h-4" strokeWidth={2} />
            </span>
            <h3 className="text-base font-bold" style={{ color: 'var(--tv-ink)' }}>
              {titleText}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="tv-control p-1.5 rounded-lg border transition-colors hover:bg-[var(--tv-surface-lift)]"
            style={{ borderColor: 'var(--tv-hairline)', color: 'var(--tv-ink-muted)' }}
            aria-label={closeLabel}
          >
            <X className="w-4 h-4" strokeWidth={2} />
          </button>
        </div>

        <div className="space-y-3 text-sm">
          <div
            className="flex items-center justify-between p-3 rounded-xl border"
            style={{ backgroundColor: 'var(--tv-ground)', borderColor: 'var(--tv-hairline)' }}
          >
            <div className="flex items-center gap-2.5">
              <Search className="w-4 h-4" style={{ color: 'var(--tv-accent-ink)' }} strokeWidth={2} />
              <span className="font-semibold" style={{ color: 'var(--tv-ink)' }}>
                {openSearchText}
              </span>
            </div>
            <div className="flex items-center gap-1 font-mono text-xs" dir="ltr">
              <kbd className="px-2 py-1 rounded border shadow-sm" style={{ backgroundColor: 'var(--tv-surface)', borderColor: 'var(--tv-hairline)' }}>
                Ctrl+K
              </kbd>
            </div>
          </div>

          <div
            className="flex items-center justify-between p-3 rounded-xl border"
            style={{ backgroundColor: 'var(--tv-ground)', borderColor: 'var(--tv-hairline)' }}
          >
            <div className="flex items-center gap-2.5">
              <Command className="w-4 h-4" style={{ color: 'var(--tv-accent-ink)' }} strokeWidth={2} />
              <span className="font-semibold" style={{ color: 'var(--tv-ink)' }}>
                {quickFocusText}
              </span>
            </div>
            <kbd className="px-2.5 py-1 rounded border font-mono text-xs shadow-sm" style={{ backgroundColor: 'var(--tv-surface)', borderColor: 'var(--tv-hairline)' }} dir="ltr">
              /
            </kbd>
          </div>

          <div
            className="flex items-center justify-between p-3 rounded-xl border"
            style={{ backgroundColor: 'var(--tv-ground)', borderColor: 'var(--tv-hairline)' }}
          >
            <div className="flex items-center gap-2.5">
              <HelpCircle className="w-4 h-4" style={{ color: 'var(--tv-accent-ink)' }} strokeWidth={2} />
              <span className="font-semibold" style={{ color: 'var(--tv-ink)' }}>
                {helpText}
              </span>
            </div>
            <kbd className="px-2.5 py-1 rounded border font-mono text-xs shadow-sm" style={{ backgroundColor: 'var(--tv-surface)', borderColor: 'var(--tv-hairline)' }} dir="ltr">
              ?
            </kbd>
          </div>
        </div>

        <div className="pt-2 text-xs text-center" style={{ color: 'var(--tv-ink-muted)' }}>
          {escHintText}
        </div>
      </div>
    </div>
  );
};
