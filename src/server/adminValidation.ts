import type {
  AdminCategory,
  AdminTool,
  ProcessingMode,
  SchemaFieldDef,
  ToolIOSchema,
  ToolStatus,
  ToolTranslation,
  TranslationStatus,
} from '../admin/types.ts';

export interface ToolUpsertPayload {
  slug: string;
  categoryId: string;
  primarySubcategory: string;
  status: ToolStatus;
  processingMode: ProcessingMode;
  scheduledAt: string | null;
  tags: string[];
  supportedLanguages: string[];
  ioSchema: ToolIOSchema;
  translations: Record<
    string,
    {
      title: string;
      summary: string;
      seoTitle: string;
      seoDescription: string;
      h1: string;
      translationStatus: TranslationStatus;
    }
  >;
  changeNote?: string;
}

const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const RESERVED_SLUGS = new Set(['admin', 'api', 'preview', 'assets', 'auth', 'login', 'logout', 'sitemap']);
const VALID_STATUSES = new Set<ToolStatus>(['draft', 'review', 'published', 'disabled']);
const VALID_MODES = new Set<ProcessingMode>(['browser', 'server']);
const VALID_TRANS_STATUSES = new Set<TranslationStatus>(['missing', 'draft', 'translated', 'reviewed']);
const VALID_FIELD_KINDS = new Set<SchemaFieldDef['kind']>(['text', 'number', 'file', 'select', 'boolean']);

export function normalizeSlug(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function validateToolPayload(
  input: unknown,
  categories: AdminCategory[],
  existingTools: AdminTool[],
  editingToolId?: string,
): { ok: true; data: ToolUpsertPayload } | { ok: false; errors: Record<string, string> } {
  const errors: Record<string, string> = {};
  if (!input || typeof input !== 'object') {
    return { ok: false, errors: { _form: 'Tool details must be a structured entry.' } };
  }

  const raw = input as Record<string, unknown>;
  const rawSlug = typeof raw.slug === 'string' ? normalizeSlug(raw.slug) : '';
  if (!rawSlug || rawSlug.length < 3 || rawSlug.length > 64 || !SLUG_REGEX.test(rawSlug)) {
    errors.slug = 'Use 3 to 64 lowercase letters, numbers, or hyphens.';
  } else if (RESERVED_SLUGS.has(rawSlug)) {
    errors.slug = 'That path name is reserved and cannot be assigned to a tool.';
  } else {
    const duplicate = existingTools.find(
      (t) => t.slug.toLowerCase() === rawSlug && t.id !== editingToolId,
    );
    if (duplicate) {
      errors.slug = `Duplicate slug: "${rawSlug}" is already assigned to another tool.`;
    }
  }

  const categoryId = typeof raw.categoryId === 'string' ? raw.categoryId.trim() : '';
  const category = categories.find((c) => c.id === categoryId);
  if (!category) {
    errors.categoryId = 'Choose a valid master category.';
  } else if (rawSlug && !errors.slug) {
    const candidateCanonical = `${category.slug}/${rawSlug}`;
    const dupCanonical = existingTools.find(
      (t) => t.canonicalPath === candidateCanonical && t.id !== editingToolId,
    );
    if (dupCanonical) {
      errors.slug = `Path "${candidateCanonical}" already exists.`;
    }
  }

  const primarySubcategory =
    typeof raw.primarySubcategory === 'string' ? raw.primarySubcategory.trim() : '';
  if (primarySubcategory.length < 2 || primarySubcategory.length > 80) {
    errors.primarySubcategory = 'Enter a primary subcategory between 2 and 80 characters.';
  }

  const status = (typeof raw.status === 'string' ? raw.status.trim() : 'draft') as ToolStatus;
  if (!VALID_STATUSES.has(status)) {
    errors.status = 'Status must be draft, review, published, or disabled.';
  }

  const processingMode = (
    typeof raw.processingMode === 'string' ? raw.processingMode.trim() : 'browser'
  ) as ProcessingMode;
  if (!VALID_MODES.has(processingMode)) {
    errors.processingMode = 'Processing mode must be browser or server.';
  }

  let scheduledAt: string | null = null;
  if (raw.scheduledAt !== null && raw.scheduledAt !== undefined && String(raw.scheduledAt).trim() !== '') {
    const parsedDate = new Date(String(raw.scheduledAt));
    if (Number.isNaN(parsedDate.getTime())) {
      errors.scheduledAt = 'Provide a valid ISO date and time for scheduled changes.';
    } else {
      scheduledAt = parsedDate.toISOString();
    }
  }

  const tags: string[] = Array.isArray(raw.tags)
    ? Array.from(
        new Set(
          raw.tags
            .map((item) => String(item).trim().toLowerCase())
            .filter((item) => item.length >= 2 && item.length <= 32),
        ),
      ).slice(0, 12)
    : [];

  const supportedLanguages: string[] = Array.isArray(raw.supportedLanguages)
    ? Array.from(
        new Set(
          raw.supportedLanguages
            .map((item) => String(item).trim().toLowerCase())
            .filter((item) => /^[a-z]{2,3}(?:-[a-z]{2})?$/.test(item)),
        ),
      )
    : ['en'];
  if (!supportedLanguages.includes('en')) {
    supportedLanguages.unshift('en');
  }

  // Validate I/O Contract Schema
  const rawSchema = raw.ioSchema as Record<string, unknown> | undefined;
  const accepts =
    rawSchema && typeof rawSchema.accepts === 'string' ? rawSchema.accepts.trim() : '';
  const produces =
    rawSchema && typeof rawSchema.produces === 'string' ? rawSchema.produces.trim() : '';
  if (accepts.length < 2 || accepts.length > 100) {
    errors.ioAccepts = 'Describe what input the tool accepts (2–100 characters).';
  }
  if (produces.length < 2 || produces.length > 100) {
    errors.ioProduces = 'Describe what output the tool produces (2–100 characters).';
  }

  const fields: SchemaFieldDef[] = [];
  if (rawSchema && Array.isArray(rawSchema.fields)) {
    rawSchema.fields.slice(0, 16).forEach((entry, idx) => {
      if (!entry || typeof entry !== 'object') {
        errors[`field_${idx}`] = 'Each option field must have a name, label, and kind.';
        return;
      }
      const f = entry as Record<string, unknown>;
      const name = typeof f.name === 'string' ? normalizeSlug(f.name) : '';
      const label = typeof f.label === 'string' ? f.label.trim() : '';
      const kind = (typeof f.kind === 'string' ? f.kind : 'text') as SchemaFieldDef['kind'];
      if (!name || !label || !VALID_FIELD_KINDS.has(kind)) {
        errors[`field_${idx}`] = `Option #${idx + 1} needs a valid key, label, and input type.`;
        return;
      }
      fields.push({
        name,
        label,
        kind,
        required: Boolean(f.required),
      });
    });
  }

  // Validate English source-of-truth translation & any provided locales
  const rawTranslations =
    raw.translations && typeof raw.translations === 'object'
      ? (raw.translations as Record<string, unknown>)
      : {};
  const enRaw = rawTranslations.en as Record<string, unknown> | undefined;
  const enTitle = enRaw && typeof enRaw.title === 'string' ? enRaw.title.trim() : '';
  const enSummary = enRaw && typeof enRaw.summary === 'string' ? enRaw.summary.trim() : '';
  const enSeoTitle = enRaw && typeof enRaw.seoTitle === 'string' ? enRaw.seoTitle.trim() : '';
  const enSeoDesc =
    enRaw && typeof enRaw.seoDescription === 'string' ? enRaw.seoDescription.trim() : '';
  const enH1 = enRaw && typeof enRaw.h1 === 'string' ? enRaw.h1.trim() : enTitle;

  if (enTitle.length < 3 || enTitle.length > 80) {
    errors['en.title'] = 'English title must be 3 to 80 characters.';
  }
  if (enSummary.length < 10 || enSummary.length > 260) {
    errors['en.summary'] = 'English summary must be 10 to 260 characters.';
  }
  if (enSeoTitle.length < 5 || enSeoTitle.length > 75) {
    errors['en.seoTitle'] = 'English page title must be 5 to 75 characters.';
  }
  if (enSeoDesc.length < 15 || enSeoDesc.length > 170) {
    errors['en.seoDescription'] = 'English search description must be 15 to 170 characters.';
  }

  const normalizedTranslations: ToolUpsertPayload['translations'] = {};
  for (const [localeCode, val] of Object.entries(rawTranslations)) {
    if (!val || typeof val !== 'object') continue;
    const tr = val as Record<string, unknown>;
    const tStatus = (
      typeof tr.translationStatus === 'string' ? tr.translationStatus : 'draft'
    ) as TranslationStatus;
    const safeStatus: TranslationStatus = VALID_TRANS_STATUSES.has(tStatus) ? tStatus : 'draft';
    const title = typeof tr.title === 'string' ? tr.title.trim() : '';
    const summary = typeof tr.summary === 'string' ? tr.summary.trim() : '';
    const seoTitle = typeof tr.seoTitle === 'string' ? tr.seoTitle.trim() : '';
    const seoDescription = typeof tr.seoDescription === 'string' ? tr.seoDescription.trim() : '';
    const h1 = typeof tr.h1 === 'string' ? tr.h1.trim() : title;

    normalizedTranslations[localeCode] = {
      title,
      summary,
      seoTitle,
      seoDescription,
      h1,
      translationStatus: localeCode === 'en' && !tr.translationStatus ? 'reviewed' : safeStatus,
    };
  }

  // Publish readiness gate (rules.md B6: definition without SEO copy stays draft)
  if (status === 'published') {
    if (!normalizedTranslations.en || normalizedTranslations.en.translationStatus === 'missing') {
      errors.status = 'English copy must exist before publishing.';
    }
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      slug: rawSlug,
      categoryId,
      primarySubcategory,
      status,
      processingMode,
      scheduledAt,
      tags,
      supportedLanguages,
      ioSchema: { accepts, produces, fields },
      translations: {
        ...normalizedTranslations,
        en: {
          title: enTitle,
          summary: enSummary,
          seoTitle: enSeoTitle,
          seoDescription: enSeoDesc,
          h1: enH1 || enTitle,
          translationStatus: normalizedTranslations.en?.translationStatus ?? 'reviewed',
        },
      },
      changeNote: typeof raw.changeNote === 'string' ? raw.changeNote.trim().slice(0, 140) : '',
    },
  };
}

export function parseCsvRows(csvText: string): Array<Record<string, string>> {
  const lines = csvText
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  if (lines.length < 2) {
    return [];
  }

  const splitCsvLine = (line: string): string[] => {
    const out: string[] = [];
    let current = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        if (inQuotes && line[i + 1] === '"') {
          current += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (ch === ',' && !inQuotes) {
        out.push(current.trim());
        current = '';
      } else {
        current += ch;
      }
    }
    out.push(current.trim());
    return out;
  };

  const headers = splitCsvLine(lines[0]).map((h) => h.trim());
  const rows: Array<Record<string, string>> = [];
  for (let i = 1; i < lines.length; i++) {
    const cells = splitCsvLine(lines[i]);
    const record: Record<string, string> = {};
    headers.forEach((header, idx) => {
      record[header] = cells[idx] ?? '';
    });
    rows.push(record);
  }
  return rows;
}

export function buildEmptyTranslation(locale: string): ToolTranslation {
  return {
    locale,
    title: '',
    summary: '',
    seoTitle: '',
    seoDescription: '',
    h1: '',
    translationStatus: 'missing',
    reviewedBy: null,
    reviewedAt: null,
    updatedAt: new Date().toISOString(),
  };
}
