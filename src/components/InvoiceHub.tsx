import React from 'react';
import type { BenchToolItem, Lang } from '../data/benchData';
import {
  INVOICE_HUB_SECTIONS,
  INVOICE_HUB_SUMMARY,
  INVOICE_HUB_TITLE,
} from '../data/invoiceHub';
import { HubPage } from './HubPage';

// DEC-135: Invoice Generator Hub page (shared HubPage layout).
interface InvoiceHubProps {
  lang: Lang;
  tools: BenchToolItem[];
  onOpenTool: (tool: BenchToolItem) => void;
}

export const InvoiceHub: React.FC<InvoiceHubProps> = (props) => (
  <HubPage
    {...props}
    title={INVOICE_HUB_TITLE}
    summary={INVOICE_HUB_SUMMARY}
    sections={INVOICE_HUB_SECTIONS}
    trust={{
      en: 'Your bill details never leave this device — every tool runs in your browser.',
      ur: 'آپ کے بل کی تفصیل اس ڈیوائس سے باہر نہیں جاتی — ہر ٹول آپ کے براؤزر میں چلتا ہے۔',
      es: 'Los datos de tu factura nunca salen de este dispositivo: cada herramienta funciona en tu navegador.',
      hi: 'आपके बिल का विवरण इस डिवाइस से बाहर नहीं जाता — हर टूल आपके ब्राउज़र में चलता है।',
      bn: 'আপনার বিলের বিবরণ এই ডিভাইসের বাইরে যায় না — প্রতিটি টুল আপনার ব্রাউজারে চলে।',
      ar: 'تفاصيل فاتورتك لا تغادر هذا الجهاز أبدًا — تعمل كل أداة في متصفحك.',
      fr: 'Les détails de votre facture ne quittent jamais cet appareil : chaque outil fonctionne dans votre navigateur.',
      pt: 'Os dados da sua fatura nunca saem deste dispositivo: cada ferramenta funciona no seu navegador.',
      id: 'Detail tagihan Anda tidak pernah meninggalkan perangkat ini — setiap alat berjalan di browser Anda.',
      ru: 'Данные вашего счёта никогда не покидают это устройство — каждый инструмент работает в вашем браузере.',
      de: 'Deine Rechnungsdetails verlassen dieses Gerät nie — jedes Tool läuft in deinem Browser.',
      ja: '請求書の詳細がこの端末を離れることは決してありません — どのツールもブラウザで動作します。',
      vi: 'Chi tiết hóa đơn của bạn không bao giờ rời khỏi thiết bị này — mọi công cụ đều chạy trong trình duyệt của bạn.',
      tr: 'Fatura ayrıntıların bu cihazı asla terk etmez — her araç tarayıcında çalışır.',
      ko: '청구서 세부 정보는 이 기기를 절대 떠나지 않습니다 — 모든 도구는 브라우저에서 실행됩니다.',
      zh: '你的发票详情永远不会离开这台设备 — 每个工具都在浏览器中运行。',
      th: 'รายละเอียดใบแจ้งหนี้ของคุณไม่เคยออกจากอุปกรณ์นี้ — ทุกเครื่องมือทำงานในเบราว์เซอร์ของคุณ',
      fa: 'جزئیات صورتحساب شما هرگز این دستگاه را ترک نمی‌کند — هر ابزار در مرورگرتان کار می‌کند.',
      tl: 'Hindi kailanman umaalis ang detalye ng bill mo sa device na ito — tumatakbo ang bawat tool sa browser mo.',
      sw: 'Maelezo ya bili yako hayaondoki kamwe kwenye kifaa hiki — kila zana hufanya kazi kwenye kivinjari chako.',
      pa: 'تہاڈے بل دی تفصیل ایس آلے توں باہر نہیں جاندی — ہر اوزار تہاڈے براؤزر وچ چلدا اے۔',
      ps: 'ستاسو د بل معلومات هېڅکله له دې وسیلې نه وځي — هره وسیله ستاسو په براوزر کې کار کوي.',
      sd: 'توهان جي بل جي تفصيل هن ڊوائيس تان ٻاهر نٿي وڃي — هر اوزار توهان جي برائوزر ۾ هلي ٿو.',
      ms: 'Butiran bil anda tidak pernah meninggalkan peranti ini — setiap alat berjalan dalam pelayar anda.',
      it: 'I dettagli della tua fattura non lasciano mai questo dispositivo — ogni strumento funziona nel browser.',
      nl: 'Je factuurgegevens verlaten dit apparaat nooit — elke tool werkt in je browser.',
      pl: 'Szczegóły Twojej faktury nigdy nie opuszczają tego urządzenia — każde narzędzie działa w Twojej przeglądarce.',
      uk: 'Деталі вашого рахунку ніколи не залишають цей пристрій — кожен інструмент працює у вашому браузері.',
      ta: 'உங்கள் விலைப்பட்டியல் விவரங்கள் இந்த சாதனத்தை ஒருபோதும் விட்டு செல்லாது — ஒவ்வொரு கருவியும் உங்கள் உலாவியில் இயங்கும்.',
      te: 'మీ ఇన్‌వాయిస్ వివరాలు ఈ పరికరాన్ని ఎప్పుడూ వదలవు — ప్రతి సాధనం మీ బ్రౌజర్‌లో నడుస్తుంది.',
    }}
  />
);
