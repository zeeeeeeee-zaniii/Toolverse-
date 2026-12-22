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
    trustEn="Your bill details never leave this device — every tool runs in your browser."
    trustUr="آپ کے بل کی تفصیل اس ڈیوائس سے باہر نہیں جاتی — ہر ٹول آپ کے براؤزر میں چلتا ہے۔"
  />
);
