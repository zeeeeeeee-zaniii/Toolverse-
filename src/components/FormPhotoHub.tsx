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
    trustEn="Your photo never leaves this device — every tool runs in your browser."
    trustUr="آپ کی تصویر اس ڈیوائس سے باہر نہیں جاتی — ہر ٹول آپ کے براؤزر میں چلتا ہے۔"
  />
);
