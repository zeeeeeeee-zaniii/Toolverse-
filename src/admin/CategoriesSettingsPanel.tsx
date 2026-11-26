import React, { useState } from 'react';
import { FolderPlus, Save, Settings2, Users } from 'lucide-react';
import type { AdminCategory, AdminSettings, RoleSummary } from './types';
import { AdminRequestError, saveCategory, saveSettings } from './apiClient';

interface CategoriesSettingsPanelProps {
  categories: AdminCategory[];
  settings: AdminSettings;
  roles: RoleSummary[];
  onCategorySaved: (category: AdminCategory, message: string) => void;
  onSettingsSaved: (updated: AdminSettings, message: string) => void;
}

export const CategoriesSettingsPanel: React.FC<CategoriesSettingsPanelProps> = ({
  categories,
  settings,
  roles,
  onCategorySaved,
  onSettingsSaved,
}) => {
  const [editingCatId, setEditingCatId] = useState<string | undefined>(undefined);
  const [catSlug, setCatSlug] = useState('');
  const [catNameEn, setCatNameEn] = useState('');
  const [catNameUr, setCatNameUr] = useState('');
  const [catDescEn, setCatDescEn] = useState('');
  const [catActive, setCatActive] = useState(true);
  const [catError, setCatError] = useState<string | null>(null);
  const [savingCat, setSavingCat] = useState(false);

  const [siteName, setSiteName] = useState(settings.siteName);
  const [defaultLocale, setDefaultLocale] = useState(settings.defaultLocale);
  const [requireReview, setRequireReview] = useState(settings.requireReviewBeforePublish);
  const [previewTtl, setPreviewTtl] = useState(settings.previewTokenTtlMinutes);
  const [savingSettings, setSavingSettings] = useState(false);

  const loadCategoryForEdit = (cat: AdminCategory) => {
    setEditingCatId(cat.id);
    setCatSlug(cat.slug);
    setCatNameEn(cat.nameEn);
    setCatNameUr(cat.nameUr);
    setCatDescEn(cat.descriptionEn);
    setCatActive(cat.isActive);
    setCatError(null);
  };

  const resetCategoryForm = () => {
    setEditingCatId(undefined);
    setCatSlug('');
    setCatNameEn('');
    setCatNameUr('');
    setCatDescEn('');
    setCatActive(true);
    setCatError(null);
  };

  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingCat(true);
    setCatError(null);
    try {
      const res = await saveCategory({
        id: editingCatId,
        slug: catSlug,
        nameEn: catNameEn,
        nameUr: catNameUr,
        descriptionEn: catDescEn,
        isActive: catActive,
      });
      onCategorySaved(
        res.category,
        editingCatId
          ? `Updated category "${res.category.nameEn}".`
          : `Added category "${res.category.nameEn}".`,
      );
      resetCategoryForm();
    } catch (err) {
      setCatError(
        err instanceof AdminRequestError ? err.message : 'Unable to save category.',
      );
    } finally {
      setSavingCat(false);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    try {
      const res = await saveSettings({
        siteName,
        defaultLocale,
        requireReviewBeforePublish: requireReview,
        previewTokenTtlMinutes: Number(previewTtl) || 30,
      });
      onSettingsSaved(res.settings, 'Updated editorial settings.');
    } finally {
      setSavingSettings(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Categories Manager */}
      <div className="tv-stage p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <p className="tv-smallcaps text-xs mb-1" style={{ color: 'var(--tv-gold-ink)' }}>
              Taxonomy Management
            </p>
            <h2 className="tv-display text-2xl m-0" style={{ color: 'var(--tv-ink)' }}>
              Master Categories
            </h2>
          </div>
          {editingCatId && (
            <button
              type="button"
              onClick={resetCategoryForm}
              className="tv-control min-h-[40px] px-3 border text-xs"
              style={{
                backgroundColor: 'var(--tv-surface-lift)',
                borderColor: 'var(--tv-hairline)',
                color: 'var(--tv-ink)',
              }}
            >
              Create New Instead
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-2.5">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="tv-recess p-3.5 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="tv-mono text-xs px-2 py-0.5 rounded border" style={{ borderColor: 'var(--tv-hairline)', color: 'var(--tv-gold-ink)' }}>
                      {cat.id}
                    </span>
                    <span className="text-sm font-medium" style={{ color: 'var(--tv-ink)' }}>
                      {cat.nameEn}
                    </span>
                    {cat.nameUr && (
                      <span className="text-sm" dir="rtl" style={{ color: 'var(--tv-ink-muted)', fontFamily: 'var(--tv-font-urdu)' }}>
                        {cat.nameUr}
                      </span>
                    )}
                  </div>
                  <p className="tv-mono text-xs mt-1 mb-0" style={{ color: 'var(--tv-ink-faint)' }}>
                    /{cat.slug} · {cat.isActive ? 'Active' : 'Hidden'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => loadCategoryForEdit(cat)}
                  className="tv-control min-h-[40px] px-3 border text-xs font-medium shrink-0"
                  style={{
                    backgroundColor: 'var(--tv-surface)',
                    borderColor: 'var(--tv-hairline)',
                    color: 'var(--tv-ink)',
                  }}
                >
                  Edit
                </button>
              </div>
            ))}
          </div>

          <form onSubmit={handleSaveCategory} className="lg:col-span-5 tv-recess p-4 space-y-3 self-start">
            <div className="flex items-center gap-2">
              <FolderPlus className="w-4 h-4" style={{ color: 'var(--tv-gold-ink)' }} />
              <h3 className="text-sm font-medium m-0" style={{ color: 'var(--tv-ink)' }}>
                {editingCatId ? `Edit Category (${editingCatId})` : 'Add Master Category'}
              </h3>
            </div>

            <div>
              <label htmlFor="cat-slug" className="block text-xs font-medium mb-1">
                Category Slug
              </label>
              <input
                id="cat-slug"
                type="text"
                value={catSlug}
                onChange={(e) => setCatSlug(e.target.value)}
                placeholder="e.g. writing-text"
                className="tv-control tv-mono w-full min-h-[42px] px-3 border text-xs"
                style={{
                  backgroundColor: 'var(--tv-surface)',
                  borderColor: 'var(--tv-hairline-strong)',
                  color: 'var(--tv-ink)',
                }}
              />
            </div>

            <div>
              <label htmlFor="cat-en" className="block text-xs font-medium mb-1">
                English Name
              </label>
              <input
                id="cat-en"
                type="text"
                value={catNameEn}
                onChange={(e) => setCatNameEn(e.target.value)}
                className="tv-control w-full min-h-[42px] px-3 border text-sm"
                style={{
                  backgroundColor: 'var(--tv-surface)',
                  borderColor: 'var(--tv-hairline-strong)',
                  color: 'var(--tv-ink)',
                }}
              />
            </div>

            <div>
              <label htmlFor="cat-ur" className="block text-xs font-medium mb-1">
                Urdu Name
              </label>
              <input
                id="cat-ur"
                type="text"
                dir="rtl"
                value={catNameUr}
                onChange={(e) => setCatNameUr(e.target.value)}
                className="tv-control w-full min-h-[42px] px-3 border text-sm"
                style={{
                  backgroundColor: 'var(--tv-surface)',
                  borderColor: 'var(--tv-hairline-strong)',
                  color: 'var(--tv-ink)',
                }}
              />
            </div>

            <div>
              <label htmlFor="cat-desc" className="block text-xs font-medium mb-1">
                One-sentence Description
              </label>
              <input
                id="cat-desc"
                type="text"
                value={catDescEn}
                onChange={(e) => setCatDescEn(e.target.value)}
                className="tv-control w-full min-h-[42px] px-3 border text-sm"
                style={{
                  backgroundColor: 'var(--tv-surface)',
                  borderColor: 'var(--tv-hairline-strong)',
                  color: 'var(--tv-ink)',
                }}
              />
            </div>

            <label className="flex items-center gap-2 text-xs min-h-[36px] cursor-pointer">
              <input
                type="checkbox"
                checked={catActive}
                onChange={(e) => setCatActive(e.target.checked)}
              />
              <span>Visible in catalog taxonomy</span>
            </label>

            {catError && (
              <p className="text-xs m-0" style={{ color: 'var(--tv-alarm)' }}>
                {catError}
              </p>
            )}

            <button
              type="submit"
              disabled={savingCat}
              className="tv-control w-full min-h-[44px] px-4 text-xs font-medium"
              style={{
                backgroundColor: 'var(--tv-sage)',
                color: 'var(--tv-sage-contrast)',
              }}
            >
              {savingCat ? 'Saving...' : editingCatId ? 'Save Category' : 'Add Category'}
            </button>
          </form>
        </div>
      </div>

      {/* Editorial Settings */}
      <div className="tv-stage p-5 sm:p-7">
        <div className="flex items-center gap-2 mb-1">
          <Settings2 className="w-4 h-4" style={{ color: 'var(--tv-gold-ink)' }} />
          <p className="tv-smallcaps text-xs m-0" style={{ color: 'var(--tv-gold-ink)' }}>
            Workspace Policy &amp; Integrations
          </p>
        </div>
        <h2 className="tv-display text-2xl mb-4" style={{ color: 'var(--tv-ink)' }}>
          Publishing &amp; Preview Settings
        </h2>

        <form onSubmit={handleSaveSettings} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="set-site" className="block text-xs font-medium mb-1">
                Brand Name
              </label>
              <input
                id="set-site"
                type="text"
                value={siteName}
                onChange={(e) => setSiteName(e.target.value)}
                className="tv-control w-full min-h-[44px] px-3 border text-sm"
                style={{
                  backgroundColor: 'var(--tv-surface-lift)',
                  borderColor: 'var(--tv-hairline-strong)',
                  color: 'var(--tv-ink)',
                }}
              />
            </div>

            <div>
              <label htmlFor="set-locale" className="block text-xs font-medium mb-1">
                Default Source Language
              </label>
              <select
                id="set-locale"
                value={defaultLocale}
                onChange={(e) => setDefaultLocale(e.target.value)}
                className="tv-control w-full min-h-[44px] px-3 border text-sm"
                style={{
                  backgroundColor: 'var(--tv-surface-lift)',
                  borderColor: 'var(--tv-hairline-strong)',
                  color: 'var(--tv-ink)',
                }}
              >
                <option value="en">English (en)</option>
                <option value="ur">اردو (ur)</option>
              </select>
            </div>

            <div>
              <label htmlFor="set-ttl" className="block text-xs font-medium mb-1">
                Draft Preview Expiry (minutes)
              </label>
              <input
                id="set-ttl"
                type="number"
                min={5}
                max={240}
                value={previewTtl}
                onChange={(e) => setPreviewTtl(Number(e.target.value))}
                className="tv-control tv-mono w-full min-h-[44px] px-3 border text-sm"
                style={{
                  backgroundColor: 'var(--tv-surface-lift)',
                  borderColor: 'var(--tv-hairline-strong)',
                  color: 'var(--tv-ink)',
                }}
              />
            </div>
          </div>

          <label className="flex items-center gap-2.5 text-sm min-h-[40px] cursor-pointer">
            <input
              type="checkbox"
              checked={requireReview}
              onChange={(e) => setRequireReview(e.target.checked)}
            />
            <span>Require Review stage before any draft tool can be published</span>
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div className="tv-recess p-3.5">
              <p className="text-xs font-medium m-0" style={{ color: 'var(--tv-ink)' }}>
                External Catalog Store
              </p>
              <p className="text-xs mt-1 mb-0" style={{ color: settings.remoteStoreConfigured ? 'var(--tv-sage-ink)' : 'var(--tv-gold-ink)' }}>
                {settings.remoteStoreConfigured
                  ? 'Connected via environment configuration'
                  : 'Standby — operating cleanly on local test workspace'}
              </p>
            </div>
            <div className="tv-recess p-3.5">
              <p className="text-xs font-medium m-0" style={{ color: 'var(--tv-ink)' }}>
                Publish Revalidation Hook
              </p>
              <p className="text-xs mt-1 mb-0" style={{ color: settings.deployHookConfigured ? 'var(--tv-sage-ink)' : 'var(--tv-gold-ink)' }}>
                {settings.deployHookConfigured
                  ? 'External webhook active for affected paths'
                  : 'Standby — runs local incremental revalidation report'}
              </p>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={savingSettings}
              className="tv-control inline-flex items-center gap-2 min-h-[44px] px-5 text-sm font-medium"
              style={{
                backgroundColor: 'var(--tv-sage)',
                color: 'var(--tv-sage-contrast)',
              }}
            >
              <Save className="w-4 h-4" />
              <span>{savingSettings ? 'Saving...' : 'Save Settings'}</span>
            </button>
          </div>
        </form>
      </div>

      {/* Roles & Access Matrix (Zainab Fatima active, other roles dormant) */}
      <div className="tv-stage p-5 sm:p-7">
        <div className="flex items-center gap-2 mb-1">
          <Users className="w-4 h-4" style={{ color: 'var(--tv-gold-ink)' }} />
          <p className="tv-smallcaps text-xs m-0" style={{ color: 'var(--tv-gold-ink)' }}>
            Access Policy · Single Owner Mode
          </p>
        </div>
        <h2 className="tv-display text-2xl mb-2" style={{ color: 'var(--tv-ink)' }}>
          Editorial Roles
        </h2>
        <p className="text-sm mb-5" style={{ color: 'var(--tv-ink-muted)' }}>
          Permissions are enforced server-side. Only Zainab Fatima holds an active owner account today; team roles remain dormant until invited.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {roles.map((role) => (
            <div key={role.key} className="tv-recess p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-medium m-0" style={{ color: 'var(--tv-ink)' }}>
                  {role.label}
                </h3>
                <span
                  className="tv-mono text-[11px] px-2.5 py-0.5 rounded border"
                  style={{
                    borderColor: 'var(--tv-hairline)',
                    color: role.isDormant ? 'var(--tv-ink-faint)' : 'var(--tv-sage-ink)',
                  }}
                >
                  {role.isDormant ? 'Dormant · 0 accounts' : `Active · ${role.activeAccounts.join(', ')}`}
                </span>
              </div>
              <p className="text-xs leading-relaxed m-0" style={{ color: 'var(--tv-ink-muted)' }}>
                {role.description}
              </p>
              <ul className="m-0 ps-4 text-xs space-y-0.5" style={{ color: 'var(--tv-ink-faint)' }}>
                {role.permissions.map((perm) => (
                  <li key={perm}>{perm}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
