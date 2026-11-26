export type ToolStatus = 'draft' | 'review' | 'published' | 'disabled';
export type TranslationStatus = 'missing' | 'draft' | 'translated' | 'reviewed';
export type ProcessingMode = 'browser' | 'server';
export type RoleKey = 'super-admin' | 'editor' | 'reviewer' | 'viewer';

export interface SchemaFieldDef {
  name: string;
  label: string;
  kind: 'text' | 'number' | 'file' | 'select' | 'boolean';
  required: boolean;
}

export interface ToolIOSchema {
  accepts: string;
  produces: string;
  fields: SchemaFieldDef[];
}

export interface ToolTranslation {
  locale: string;
  title: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  translationStatus: TranslationStatus;
  reviewedBy: string | null;
  reviewedAt: string | null;
  updatedAt: string;
}

export interface ToolVersionSnapshot {
  version: number;
  createdAt: string;
  createdBy: string;
  changeNote: string;
  state: {
    slug: string;
    categoryId: string;
    primarySubcategory: string;
    canonicalPath: string;
    status: ToolStatus;
    processingMode: ProcessingMode;
    scheduledAt: string | null;
    tags: string[];
    supportedLanguages: string[];
    ioSchema: ToolIOSchema;
    translations: Record<string, ToolTranslation>;
  };
}

export interface AdminTool {
  id: string;
  slug: string;
  categoryId: string;
  primarySubcategory: string;
  canonicalPath: string;
  status: ToolStatus;
  processingMode: ProcessingMode;
  scheduledAt: string | null;
  publishedAt: string | null;
  currentVersion: number;
  tags: string[];
  supportedLanguages: string[];
  ioSchema: ToolIOSchema;
  translations: Record<string, ToolTranslation>;
  versions: ToolVersionSnapshot[];
  updatedAt: string;
  updatedBy: string;
}

export interface AdminCategory {
  id: string;
  slug: string;
  nameEn: string;
  nameUr: string;
  descriptionEn: string;
  sortOrder: number;
  isActive: boolean;
}

export interface AdminLocale {
  code: string;
  endonym: string;
  direction: 'ltr' | 'rtl';
  supportLevel: 'A' | 'B' | 'C' | 'D' | 'S';
  wave: number;
  isActive: boolean;
}

export interface LocaleProgressItem extends AdminLocale {
  totalTools: number;
  translatedCount: number;
  reviewedCount: number;
  translatedPct: number;
  reviewedPct: number;
}

export interface AuditEntry {
  id: string;
  toolId: string | null;
  actor: string;
  action: string;
  before: Record<string, unknown> | null;
  after: Record<string, unknown> | null;
  at: string;
}

export interface DeployEvent {
  id: string;
  toolId: string;
  toolSlug: string;
  action: 'publish' | 'unpublish' | 'schedule-check';
  affectedPaths: string[];
  sitemapUpdated: boolean;
  searchIndexLocales: string[];
  webhookStatus: 'dispatched' | 'dry-run' | 'error';
  webhookDetail: string;
  at: string;
}

export interface RoleSummary {
  key: RoleKey;
  label: string;
  description: string;
  permissions: string[];
  isDormant: boolean;
  accountCount: number;
  activeAccounts: string[];
}

export interface AdminSettings {
  siteName: string;
  defaultLocale: string;
  requireReviewBeforePublish: boolean;
  previewTokenTtlMinutes: number;
  deployHookConfigured: boolean;
  remoteStoreConfigured: boolean;
}

export interface PaginatedToolsResponse {
  items: AdminTool[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
  countsByStatus: Record<ToolStatus, number>;
}

export interface BulkImportRowResult {
  rowNumber: number;
  slug: string;
  outcome: 'accepted' | 'skipped' | 'error';
  errors: string[];
}

export interface BulkImportReport {
  totalRows: number;
  acceptedCount: number;
  skippedCount: number;
  errorCount: number;
  rows: BulkImportRowResult[];
}

export interface AuthStatusResponse {
  mode: 'env-configured' | 'first-run-open' | 'first-run-claimed';
  authenticated: boolean;
  actor: string | null;
  role: RoleKey | null;
  minimumSetupLength: number;
}

export interface CategoryProgressItem {
  id: string;
  slug: string;
  nameEn: string;
  nameUr: string;
  total: number;
  published: number;
  review: number;
  draft: number;
  disabled: number;
  target: number;
}

export interface AdminProgressSummary {
  coreToolsCount: number;
  engineToolsCount: number;
  combinedActiveCount: number;
  totalDefinitionsCount: number;
  countsByStatus: Record<ToolStatus, number>;
  categoriesProgress: CategoryProgressItem[];
}
