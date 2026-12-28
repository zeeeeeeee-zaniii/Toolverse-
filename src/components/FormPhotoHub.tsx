import React from 'react';
import type { BenchToolItem, Lang } from '../data/benchData';
import {
  FORM_PHOTO_HUB_SECTIONS,
  FORM_PHOTO_HUB_SUMMARY,
  FORM_PHOTO_HUB_TITLE,
} from '../data/formPhotoHub';
import { HubPage } from './HubPage';

// DEC-134: Form Photo / ID Photo Hub page (shared HubPage layout).
interface FormPhotoHubProps {
  lang: Lang;
  tools: BenchToolItem[];
  onOpenTool: (tool: BenchToolItem) => void;
}

export const FormPhotoHub: React.FC<FormPhotoHubProps> = (props) => (
  <HubPage
    {...props}
    title={FORM_PHOTO_HUB_TITLE}
    summary={FORM_PHOTO_HUB_SUMMARY}
    sections={FORM_PHOTO_HUB_SECTIONS}
    trust={{
      en: 'Your photo never leaves this device — every tool runs in your browser.',
      ur: 'آپ کی تصویر اس ڈیوائس سے باہر نہیں جاتی — ہر ٹول آپ کے براؤزر میں چلتا ہے۔',
      es: 'Tu foto nunca sale de este dispositivo: cada herramienta funciona en tu navegador.',
      hi: 'आपकी फ़ोटो इस डिवाइस से बाहर नहीं जाती — हर टूल आपके ब्राउज़र में चलता है।',
      bn: 'আপনার ছবি এই ডিভাইসের বাইরে যায় না — প্রতিটি টুল আপনার ব্রাউজারে চলে।',
      ar: 'صورتك لا تغادر هذا الجهاز أبدًا — تعمل كل أداة في متصفحك.',
      fr: 'Votre photo ne quitte jamais cet appareil : chaque outil fonctionne dans votre navigateur.',
      pt: 'A sua foto nunca sai deste dispositivo: cada ferramenta funciona no seu navegador.',
      id: 'Foto Anda tidak pernah meninggalkan perangkat ini — setiap alat berjalan di browser Anda.',
      ru: 'Ваше фото никогда не покидает это устройство — каждый инструмент работает в вашем браузере.',
      de: 'Dein Foto verlässt dieses Gerät nie — jedes Tool läuft in deinem Browser.',
      ja: 'あなたの写真がこの端末を離れることは決してありません — どのツールもブラウザで動作します。',
      vi: 'Ảnh của bạn không bao giờ rời khỏi thiết bị này — mọi công cụ đều chạy trong trình duyệt của bạn.',
      tr: 'Fotoğrafın bu cihazı asla terk etmez — her araç tarayıcında çalışır.',
      ko: '사진은 이 기기를 절대 떠나지 않습니다 — 모든 도구는 브라우저에서 실행됩니다.',
      zh: '你的照片永远不会离开这台设备 — 每个工具都在浏览器中运行。',
      th: 'รูปของคุณไม่เคยออกจากอุปกรณ์นี้ — ทุกเครื่องมือทำงานในเบราว์เซอร์ของคุณ',
      fa: 'عکس شما هرگز این دستگاه را ترک نمی‌کند — هر ابزار در مرورگرتان کار می‌کند.',
      tl: 'Hindi kailanman umaalis ang larawan mo sa device na ito — tumatakbo ang bawat tool sa browser mo.',
      sw: 'Picha yako haiondoki kamwe kwenye kifaa hiki — kila zana hufanya kazi kwenye kivinjari chako.',
      pa: 'تہاڈی تصویر ایس آلے توں باہر نہیں جاندی — ہر اوزار تہاڈے براؤزر وچ چلدا اے۔',
      ps: 'ستاسو انځور هېڅکله له دې وسیلې نه وځي — هره وسیله ستاسو په براوزر کې کار کوي.',
      sd: 'توهان جي تصوير هن ڊوائيس تان ٻاهر نٿي وڃي — هر اوزار توهان جي برائوزر ۾ هلي ٿو.',
      ms: 'Foto anda tidak pernah meninggalkan peranti ini — setiap alat berjalan dalam pelayar anda.',
      it: 'La tua foto non lascia mai questo dispositivo — ogni strumento funziona nel browser.',
      nl: 'Je foto verlaat dit apparaat nooit — elke tool werkt in je browser.',
      pl: 'Twoje zdjęcie nigdy nie opuszcza tego urządzenia — każde narzędzie działa w Twojej przeglądarce.',
      uk: 'Ваше фото ніколи не залишає цей пристрій — кожен інструмент працює у вашому браузері.',
      ta: 'உங்கள் புகைப்படம் இந்த சாதனத்தை ஒருபோதும் விட்டு செல்லாது — ஒவ்வொரு கருவியும் உங்கள் உலாவியில் இயங்கும்.',
      te: 'మీ ఫోటో ఈ పరికరాన్ని ఎప్పుడూ వదలదు — ప్రతి సాధనం మీ బ్రౌజర్‌లో నడుస్తుంది.',
    }}
  />
);
