import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  BarChart3,
  CalendarClock,
  CheckCircle2,
  FileSpreadsheet,
  FolderCog,
  Globe,
  History,
  Layers,
  Lock,
  Menu,
  Moon,
  Plus,
  Search,
  Send,
  ShieldCheck,
  Sun,
  X,
} from 'lucide-react';
import type { ThemeMode } from '../data/benchData';
import type {
  AdminCategory,
  AdminProgressSummary,
  AdminSettings,
  AdminTool,
  AuditEntry,
  AuthStatusResponse,
  DeployEvent,
  LocaleProgressItem,
  PaginatedToolsResponse,
  RoleSummary,
  ToolStatus,
} from './types';
import {
  AdminRequestError,
  fetchAdminProgress,
  fetchAuditEntries,
  fetchAuthStatus,
  fetchCategories,
  fetchDeployEvents,
  fetchLocalesProgress,
  fetchRoles,
  fetchSettings,
  fetchTools,
  logoutAdmin,
  setAdminSessionToken,
  transitionToolWorkflow,
} from './apiClient';
import { AdminAuthGate } from './AdminAuthGate';
import { ToolEditorModal } from './ToolEditorModal';
import { BulkImportPanel } from './BulkImportPanel';
import { LocalesPanel } from './LocalesPanel';
import { CategoriesSettingsPanel } from './CategoriesSettingsPanel';
import { AuditDeployPanel } from './AuditDeployPanel';

type AdminTab = 'progress' | 'catalog' | 'import' | 'locales' | 'settings' | 'audit';

function readInitialTheme(): ThemeMode {
  if (typeof document === 'undefined') return 'light';
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

export default function AdminApp() {
  const [theme, setTheme] = useState<ThemeMode>(readInitialTheme);
  const [authStatus, setAuthStatus] = useState<AuthStatusResponse | null>(null);
  const [loadingAuth, setLoadingAuth] = useState(true);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('catalog');
  const [toast, setToast] = useState<string | null>(null);
  const [globalError, setGlobalError] = useState<string | null>(null);

  // Catalog server-side pagination & filters
  const [page, setPage] = useState(1);
  const [pageSize] = useState(8);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const [catalogData, setCatalogData] = useState<PaginatedToolsResponse | null>(null);
  const [progressSummary, setProgressSummary] = useState<AdminProgressSummary | null>(null);
  const [allToolsForLocales, setAllToolsForLocales] = useState<AdminTool[]>([]);
  const [categories, setCategories] = useState<AdminCategory[]>([]);
  const [locales, setLocales] = useState<LocaleProgressItem[]>([]);
  const [settings, setSettings] = useState<AdminSettings | null>(null);
  const [roles, setRoles] = useState<RoleSummary[]>([]);
  const [auditEntries, setAuditEntries] = useState<AuditEntry[]>([]);
  const [deployEvents, setDeployEvents] = useState<DeployEvent[]>([]);
  const [loadingData, setLoadingData] = useState(false);

  // Modal state
  const [editingTool, setEditingTool] = useState<AdminTool | null | 'new'>(null);
  const [workflowBusyId, setWorkflowBusyId] = useState<string | null>(null);

  const handleToggleTheme = () => {
    setTheme((prev) => {
      const next: ThemeMode = prev === 'light' ? 'dark' : 'light';
      const root = document.documentElement;
      if (next === 'dark') root.classList.add('dark');
      else root.classList.remove('dark');
      try {
        localStorage.setItem('tv-theme', next);
      } catch {
        // Ignore storage restriction
      }
      return next;
    });
  };

  const refreshAuth = useCallback(async () => {
    setLoadingAuth(true);
    try {
      const status = await fetchAuthStatus();
      setAuthStatus(status);
    } catch {
      setGlobalError('Unable to verify sign-in status.');
    } finally {
      setLoadingAuth(false);
    }
  }, []);

  useEffect(() => {
    void refreshAuth();
  }, [refreshAuth]);

  const loadToolsPage = useCallback(
    async (targetPage = page) => {
      try {
        const res = await fetchTools({
          page: targetPage,
          pageSize,
          search,
          status: statusFilter,
          categoryId: categoryFilter,
        });
        setCatalogData(res);
      } catch (err) {
        if (err instanceof AdminRequestError && err.unauthorized) {
          setAdminSessionToken(null);
          void refreshAuth();
          return;
        }
        setGlobalError(
          err instanceof AdminRequestError ? err.message : 'Unable to load catalog list.',
        );
      }
    },
    [categoryFilter, page, pageSize, refreshAuth, search, statusFilter],
  );

  const loadWorkspaceData = useCallback(async () => {
    setLoadingData(true);
    setGlobalError(null);
    try {
      const [toolsRes, fullToolsRes, progressRes, catsRes, locRes, setRes, rolesRes, audRes, depRes] =
        await Promise.all([
          fetchTools({
            page,
            pageSize,
            search,
            status: statusFilter,
            categoryId: categoryFilter,
          }),
          fetchTools({ page: 1, pageSize: 1500, search: '', status: 'all', categoryId: 'all' }),
          fetchAdminProgress(),
          fetchCategories(),
          fetchLocalesProgress(),
          fetchSettings(),
          fetchRoles(),
          fetchAuditEntries(60),
          fetchDeployEvents(),
        ]);

      setCatalogData(toolsRes);
      setAllToolsForLocales(fullToolsRes.items);
      setProgressSummary(progressRes.progress);
      setCategories(catsRes.categories);
      setLocales(locRes.locales);
      setSettings(setRes.settings);
      setRoles(rolesRes.roles);
      setAuditEntries(audRes.entries);
      setDeployEvents(depRes.events);
    } catch (err) {
      if (err instanceof AdminRequestError && err.unauthorized) {
        setAdminSessionToken(null);
        void refreshAuth();
        return;
      }
      setGlobalError(
        err instanceof AdminRequestError ? err.message : 'Could not load editorial workspace.',
      );
    } finally {
      setLoadingData(false);
    }
  }, [categoryFilter, page, pageSize, refreshAuth, search, statusFilter]);

  useEffect(() => {
    if (authStatus?.authenticated) {
      void loadWorkspaceData();
    }
  }, [authStatus?.authenticated, loadWorkspaceData]);

  useEffect(() => {
    if (authStatus?.authenticated) {
      void loadToolsPage(page);
    }
  }, [authStatus?.authenticated, page, search, statusFilter, categoryFilter, loadToolsPage]);

  const showToast = (message: string) => {
    setToast(message);
  };

  const handleLockWorkbench = async () => {
    await logoutAdmin();
    setToast(null);
    await refreshAuth();
  };

  const handleQuickWorkflow = async (tool: AdminTool, nextStatus: ToolStatus) => {
    setWorkflowBusyId(tool.id);
    setGlobalError(null);
    try {
      const res = await transitionToolWorkflow(tool.id, nextStatus);
      await loadWorkspaceData();
      if (res.deployEvent) {
        showToast(
          `${nextStatus === 'published' ? 'Published' : 'Unpublished'} "${res.tool.translations.en?.title ?? res.tool.slug}" and queued revalidation for ${res.deployEvent.affectedPaths.length} localized path(s).`,
        );
      } else {
        showToast(
          `Moved "${res.tool.translations.en?.title ?? res.tool.slug}" to ${nextStatus}.`,
        );
      }
    } catch (err) {
      setGlobalError(
        err instanceof AdminRequestError ? err.message : 'Workflow change could not be completed.',
      );
    } finally {
      setWorkflowBusyId(null);
    }
  };

  if (loadingAuth || !authStatus) {
    return (
      <div
        className="min-h-screen flex items-center justify-center p-6"
        style={{ backgroundColor: 'var(--tv-ground)', color: 'var(--tv-ink)' }}
      >
        <p className="tv-smallcaps text-sm" style={{ color: 'var(--tv-gold-ink)' }}>
          Preparing private editorial workbench...
        </p>
      </div>
    );
  }

  if (!authStatus.authenticated) {
    return (
      <AdminAuthGate
        authStatus={authStatus}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onAuthenticated={() => {
          void refreshAuth();
        }}
      />
    );
  }

  const navItems: Array<{ id: AdminTab; label: string; icon: React.ReactNode }> = [
    { id: 'catalog', label: 'Tool Catalog', icon: <Layers className="w-4 h-4" /> },
    { id: 'progress', label: 'Build Progress', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'import', label: 'Bulk Import', icon: <FileSpreadsheet className="w-4 h-4" /> },
    { id: 'locales', label: 'Languages', icon: <Globe className="w-4 h-4" /> },
    { id: 'settings', label: 'Taxonomy & Settings', icon: <FolderCog className="w-4 h-4" /> },
    { id: 'audit', label: 'Audit & Publish Log', icon: <History className="w-4 h-4" /> },
  ];

  const statusBadgeColor = (status: ToolStatus): string => {
    if (status === 'published') return 'var(--tv-sage-ink)';
    if (status === 'review') return 'var(--tv-gold-ink)';
    if (status === 'disabled') return 'var(--tv-alarm)';
    return 'var(--tv-ink-muted)';
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: 'var(--tv-ground)', color: 'var(--tv-ink)' }}
    >
      {/* Top Bar */}
      <header
        className="sticky top-0 z-30 border-b backdrop-blur-md"
        style={{
          backgroundColor: 'color-mix(in srgb, var(--tv-ground) 92%, transparent)',
          borderColor: 'var(--tv-hairline)',
        }}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              aria-label="Toggle workbench sections"
              className="tv-control lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] border"
              style={{
                backgroundColor: 'var(--tv-surface)',
                borderColor: 'var(--tv-hairline)',
                color: 'var(--tv-ink)',
              }}
            >
              {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <div className="flex items-center gap-2.5 min-w-0">
              <span
                className="w-8 h-8 rounded-lg inline-flex items-center justify-center font-bold text-lg shrink-0"
                style={{
                  backgroundColor: 'var(--tv-burgundy)',
                  color: 'var(--tv-burgundy-contrast)',
                  fontFamily: 'var(--tv-font-display)',
                }}
                aria-hidden="true"
              >
                T
              </span>
              <div className="min-w-0">
                <span className="tv-display text-lg sm:text-xl block truncate" style={{ color: 'var(--tv-ink)' }}>
                  ToolKoraHub Workbench
                </span>
                <span className="tv-smallcaps text-[10px] block" style={{ color: 'var(--tv-gold-ink)' }}>
                  FREE BROWSER TOOLS · {authStatus.actor ?? 'Zainab Fatima'}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="/"
              className="tv-control inline-flex items-center gap-1.5 min-h-[44px] px-3 border text-xs font-medium"
              style={{
                backgroundColor: 'var(--tv-surface)',
                borderColor: 'var(--tv-hairline)',
                color: 'var(--tv-ink)',
              }}
            >
              <ArrowLeft className="w-3.5 h-3.5" style={{ color: 'var(--tv-gold-ink)' }} />
              <span className="hidden sm:inline">Public Site</span>
            </a>

            <button
              type="button"
              onClick={handleToggleTheme}
              aria-label={theme === 'light' ? 'Switch to After Hours dark theme' : 'Switch to Daylight light theme'}
              className="tv-control inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] px-3 border text-xs font-medium"
              style={{
                backgroundColor: 'var(--tv-surface)',
                borderColor: 'var(--tv-hairline)',
                color: 'var(--tv-ink)',
              }}
            >
              {theme === 'light' ? (
                <Moon className="w-4 h-4" style={{ color: 'var(--tv-gold-ink)' }} />
              ) : (
                <Sun className="w-4 h-4" style={{ color: 'var(--tv-gold-ink)' }} />
              )}
              <span className="hidden md:inline">
                {theme === 'light' ? 'After Hours' : 'Daylight'}
              </span>
            </button>

            <button
              type="button"
              onClick={handleLockWorkbench}
              className="tv-control inline-flex items-center gap-1.5 min-h-[44px] px-3.5 border text-xs font-medium"
              style={{
                backgroundColor: 'var(--tv-surface-lift)',
                borderColor: 'var(--tv-hairline-strong)',
                color: 'var(--tv-ink)',
              }}
            >
              <Lock className="w-3.5 h-3.5" style={{ color: 'var(--tv-gold-ink)' }} />
              <span>Lock</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Instrument Rail + Workbench Layout */}
      <div className="max-w-7xl w-full mx-auto px-3 sm:px-6 py-6 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Instrument Rail */}
        <aside
          className={`lg:col-span-3 ${mobileNavOpen ? 'block' : 'hidden'} lg:block space-y-4`}
        >
          <nav
            aria-label="Workbench sections"
            className="tv-card p-3 space-y-1.5"
          >
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileNavOpen(false);
                  }}
                  className="tv-control w-full min-h-[44px] px-3.5 flex items-center gap-2.5 text-sm font-medium text-start transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--tv-sage)' : 'transparent',
                    color: active ? 'var(--tv-sage-contrast)' : 'var(--tv-ink)',
                  }}
                >
                  <span style={{ color: active ? 'var(--tv-sage-contrast)' : 'var(--tv-gold-ink)' }}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Status Summary Rail Card */}
          {catalogData && (
            <div className="tv-card p-4 space-y-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4" style={{ color: 'var(--tv-sage-ink)' }} />
                <p className="tv-smallcaps text-xs m-0" style={{ color: 'var(--tv-gold-ink)' }}>
                  Test Catalog Snapshot
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="tv-recess p-2.5">
                  <span className="block" style={{ color: 'var(--tv-ink-faint)' }}>Published</span>
                  <span className="tv-mono text-base font-medium" style={{ color: 'var(--tv-sage-ink)' }}>
                    {catalogData.countsByStatus.published}
                  </span>
                </div>
                <div className="tv-recess p-2.5">
                  <span className="block" style={{ color: 'var(--tv-ink-faint)' }}>In Review</span>
                  <span className="tv-mono text-base font-medium" style={{ color: 'var(--tv-gold-ink)' }}>
                    {catalogData.countsByStatus.review}
                  </span>
                </div>
                <div className="tv-recess p-2.5">
                  <span className="block" style={{ color: 'var(--tv-ink-faint)' }}>Drafts</span>
                  <span className="tv-mono text-base font-medium" style={{ color: 'var(--tv-ink)' }}>
                    {catalogData.countsByStatus.draft}
                  </span>
                </div>
                <div className="tv-recess p-2.5">
                  <span className="block" style={{ color: 'var(--tv-ink-faint)' }}>Disabled</span>
                  <span className="tv-mono text-base font-medium" style={{ color: 'var(--tv-alarm)' }}>
                    {catalogData.countsByStatus.disabled}
                  </span>
                </div>
              </div>
              <p className="text-xs leading-relaxed m-0" style={{ color: 'var(--tv-ink-faint)' }}>
                Isolated test data workspace. Public homepage remains static and unchanged until live rollout.
              </p>
            </div>
          )}
        </aside>

        {/* Focused Workbench Column */}
        <main className="lg:col-span-9 space-y-5 min-w-0">
          {toast && (
            <div
              role="status"
              className="tv-card px-4 py-3 flex items-center justify-between gap-3 border"
              style={{ borderColor: 'var(--tv-sage)' }}
            >
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: 'var(--tv-sage-ink)' }} />
                <span>{toast}</span>
              </div>
              <button
                type="button"
                onClick={() => setToast(null)}
                aria-label="Dismiss notice"
                className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center"
                style={{ color: 'var(--tv-ink-muted)' }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {globalError && (
            <div
              role="alert"
              className="tv-control px-4 py-3 border text-sm"
              style={{
                backgroundColor: 'var(--tv-alarm-surface)',
                borderColor: 'var(--tv-alarm)',
                color: 'var(--tv-alarm)',
              }}
            >
              {globalError}
            </div>
          )}

          {activeTab === 'progress' && progressSummary && (
            <div className="space-y-5">
              <div className="tv-stage p-5 sm:p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="tv-smallcaps text-xs mb-1" style={{ color: 'var(--tv-gold-ink)' }}>
                      Catalog Rollout Tracker
                    </p>
                    <h1 className="tv-display text-2xl sm:text-3xl m-0" style={{ color: 'var(--tv-ink)' }}>
                      {progressSummary.combinedActiveCount} Active Tools ({progressSummary.coreToolsCount} + {progressSummary.engineToolsCount})
                    </h1>
                  </div>
                  <span
                    className="tv-mono text-xs px-3 py-1.5 rounded border font-semibold"
                    style={{
                      backgroundColor: 'var(--tv-surface-lift)',
                      borderColor: 'var(--tv-gold)',
                      color: 'var(--tv-gold-ink)',
                    }}
                  >
                    {progressSummary.coreToolsCount} Core + {progressSummary.categoriesProgress.find((c) => c.slug === 'length')?.published ?? 0} Length + {progressSummary.categoriesProgress.find((c) => c.slug === 'volume')?.published ?? 0} Volume + {progressSummary.categoriesProgress.find((c) => c.slug === 'data-transfer')?.published ?? 0} Data Transfer + {progressSummary.categoriesProgress.find((c) => c.slug === 'colour')?.published ?? 0} Colour + {progressSummary.categoriesProgress.find((c) => c.slug === 'angle')?.published ?? 0} Angle + {progressSummary.categoriesProgress.find((c) => c.slug === 'time')?.published ?? 0} Time + {progressSummary.categoriesProgress.find((c) => c.slug === 'pressure')?.published ?? 0} Pressure + {progressSummary.categoriesProgress.find((c) => c.slug === 'mass-weight')?.published ?? 0} Mass & Weight + {progressSummary.categoriesProgress.find((c) => c.slug === 'energy')?.published ?? 0} Energy + {progressSummary.categoriesProgress.find((c) => c.slug === 'data-storage')?.published ?? 0} Data Storage + {progressSummary.categoriesProgress.find((c) => c.slug === 'speed')?.published ?? 0} Speed + {progressSummary.categoriesProgress.find((c) => c.slug === 'power')?.published ?? 0} Power + {progressSummary.categoriesProgress.find((c) => c.slug === 'area')?.published ?? 0} Area + {progressSummary.categoriesProgress.find((c) => c.slug === 'torque')?.published ?? 0} Torque + {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-torque')?.published ?? 0} Unit Conversion — Torque + {progressSummary.categoriesProgress.find((c) => c.slug === 'luminance')?.published ?? 0} Luminance + {progressSummary.categoriesProgress.find((c) => c.slug === 'time-zone')?.published ?? 0} Time Zone + {progressSummary.categoriesProgress.find((c) => c.slug === 'currency')?.published ?? 0} Currency + {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-paper-size')?.published ?? 0} Paper Size + {progressSummary.categoriesProgress.find((c) => c.slug === 'electric-current')?.published ?? 0} Electric Current + {progressSummary.categoriesProgress.find((c) => c.slug === 'data-format')?.published ?? 0} Data Format + {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-frequency')?.published ?? 0} Unit Conversion — Frequency + {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-temperature')?.published ?? 0} Unit Conversion — Temperature + {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-force')?.published ?? 0} Unit Conversion — Force + {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-density')?.published ?? 0} Unit Conversion — Density + {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-flow-rate')?.published ?? 0} Unit Conversion — Flow Rate + {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-screen-size')?.published ?? 0} Unit Conversion — Screen Size + {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-acceleration')?.published ?? 0} Unit Conversion — Acceleration + {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-capacitance')?.published ?? 0} Unit Conversion — Capacitance + {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-dynamic-viscosity')?.published ?? 0} Unit Conversion — Dynamic Viscosity + {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-electric-charge')?.published ?? 0} Unit Conversion — Electric Charge + {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-magnetic-flux')?.published ?? 0} Unit Conversion — Magnetic Flux + {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-mass-flow-rate')?.published ?? 0} Unit Conversion — Mass Flow Rate + {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-electric-voltage')?.published ?? 0} Unit Conversion — Electric Voltage + {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-molar-amount')?.published ?? 0} Unit Conversion — Molar Amount + {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-radiation-dose')?.published ?? 0} Unit Conversion — Radiation Dose + {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-typography')?.published ?? 0} Unit Conversion — Typography + {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-fuel-economy')?.published ?? 0} Unit Conversion — Fuel Economy + {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-conductance')?.published ?? 0} Unit Conversion — Conductance + {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-electric-resistance')?.published ?? 0} Unit Conversion — Electric Resistance + {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-inductance')?.published ?? 0} Unit Conversion — Inductance + {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-electric-field')?.published ?? 0} Unit Conversion — Electric Field + {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-wave-number')?.published ?? 0} Unit Conversion — Wave Number + {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-thermal-conductivity')?.published ?? 0} Unit Conversion — Thermal Conductivity + {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-surface-tension')?.published ?? 0} Unit Conversion — Surface Tension + {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-specific-volume')?.published ?? 0} Unit Conversion — Specific Volume + {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-moment-of-inertia')?.published ?? 0} Unit Conversion — Moment of Inertia + {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-specific-heat')?.published ?? 0} Unit Conversion — Specific Heat + {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-heat-transfer-coefficient')?.published ?? 0} Unit Conversion — Heat Transfer Coefficient + {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-molar-volume')?.published ?? 0} Unit Conversion — Molar Volume + {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-angular-momentum')?.published ?? 0} Unit Conversion — Angular Momentum + {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-impulse')?.published ?? 0} Unit Conversion — Impulse + {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-magnetic-field-strength')?.published ?? 0} Unit Conversion — Magnetic Field Strength + {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-energy-density')?.published ?? 0} Unit Conversion — Energy Density + {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-engine-displacement')?.published ?? 0} Unit Conversion — Engine Displacement + {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-blood-glucose')?.published ?? 0} Unit Conversion — Blood Glucose + {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-cholesterol')?.published ?? 0} Unit Conversion — Cholesterol + {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-power-density')?.published ?? 0} Unit Conversion — Power Density + {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-cooking-volume')?.published ?? 0} Unit Conversion — Cooking Volume + {progressSummary.categoriesProgress.find((c) => c.slug === 'calculator-math')?.published ?? 0} Math Calculators + {progressSummary.categoriesProgress.find((c) => c.slug === 'text-utilities')?.published ?? 0} Text Utilities + {progressSummary.categoriesProgress.find((c) => c.slug === 'developer-utilities')?.published ?? 0} Developer Utilities + {progressSummary.categoriesProgress.find((c) => c.slug === 'generators')?.published ?? 0} Generators + {progressSummary.categoriesProgress.find((c) => c.slug === 'design-utilities')?.published ?? 0} Design & Colour Tools + {progressSummary.categoriesProgress.find((c) => c.slug === 'finance-calculators')?.published ?? 0} Finance Calculators + {progressSummary.categoriesProgress.find((c) => c.slug === 'everyday-calculators')?.published ?? 0} Everyday & Health Calculators + {progressSummary.categoriesProgress.find((c) => c.slug === 'geometry-calculators')?.published ?? 0} Geometry Calculators + {progressSummary.categoriesProgress.find((c) => c.slug === 'statistics-calculators')?.published ?? 0} Statistics Calculators + {progressSummary.categoriesProgress.find((c) => c.slug === 'physics-calculators')?.published ?? 0} Physics Calculators + {progressSummary.categoriesProgress.find((c) => c.slug === 'engineering-calculators')?.published ?? 0} Engineering Calculators + {progressSummary.categoriesProgress.find((c) => c.slug === 'chemistry-calculators')?.published ?? 0} Chemistry Calculators + {progressSummary.categoriesProgress.find((c) => c.slug === 'business-calculators')?.published ?? 0} Business Calculators + {progressSummary.categoriesProgress.find((c) => c.slug === 'electrical-calculators')?.published ?? 0} Electrical Calculators + {progressSummary.categoriesProgress.find((c) => c.slug === 'cooking-calculators')?.published ?? 0} Cooking Calculators + {progressSummary.categoriesProgress.find((c) => c.slug === 'sports-calculators')?.published ?? 0} Sports Calculators + {progressSummary.categoriesProgress.find((c) => c.slug === 'pdf-utilities')?.published ?? 0} PDF Tools + {progressSummary.categoriesProgress.find((c) => c.slug === 'image-utilities')?.published ?? 0} Image Tools + {progressSummary.categoriesProgress.find((c) => c.slug === 'file-utilities')?.published ?? 0} File Tools + {progressSummary.categoriesProgress.find((c) => c.slug === 'creator-utilities')?.published ?? 0} Creator & Social Tools + {progressSummary.categoriesProgress.find((c) => c.slug === 'seo-marketing-utilities')?.published ?? 0} SEO & Marketing Tools + {progressSummary.categoriesProgress.find((c) => c.slug === 'everyday-education-utilities')?.published ?? 0} Everyday & Education Tools + {progressSummary.categoriesProgress.find((c) => c.slug === 'audio-video-utilities')?.published ?? 0} Audio & Video Tools + {progressSummary.categoriesProgress.find((c) => c.slug === 'construction-calculators')?.published ?? 0} Construction Calculators + {progressSummary.categoriesProgress.find((c) => c.slug === 'automotive-calculators')?.published ?? 0} Automotive Calculators + {progressSummary.categoriesProgress.find((c) => c.slug === 'music-calculators')?.published ?? 0} Music Calculators + {progressSummary.categoriesProgress.find((c) => c.slug === 'photography-calculators')?.published ?? 0} Photography Calculators + {progressSummary.categoriesProgress.find((c) => c.slug === 'ecommerce-calculators')?.published ?? 0} E-commerce Calculators + {progressSummary.categoriesProgress.find((c) => c.slug === 'science-calculators')?.published ?? 0} Science Calculators = {progressSummary.combinedActiveCount}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Total Live Tools
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-sage-ink)' }}>
                      {progressSummary.combinedActiveCount}
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      {progressSummary.coreToolsCount} flagship + {progressSummary.engineToolsCount} engine pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Length Converters
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'length')?.published ?? 0} / 132
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      12 units × 11 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Volume Converters
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'volume')?.published ?? 0} / 182
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      14 units × 13 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Data Transfer Rate
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'data-transfer')?.published ?? 0} / 182
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      14 units × 13 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Colour Converters
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'colour')?.published ?? 0} / 182
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      14 formats × 13 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Angle Converters
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'angle')?.published ?? 0} / 154
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      98 full + 56 partial ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Time Converters
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'time')?.published ?? 0} / 132
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      12 units × 11 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Pressure Converters
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'pressure')?.published ?? 0} / 132
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      12 units × 11 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Mass & Weight Converters
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'mass-weight')?.published ?? 0} / 132
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      12 units × 11 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Energy Converters
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'energy')?.published ?? 0} / 132
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      12 units × 11 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Data Storage Converters
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'data-storage')?.published ?? 0} / 132
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      12 units × 11 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Speed Converters
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'speed')?.published ?? 0} / 90
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      10 units × 9 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Power Converters
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'power')?.published ?? 0} / 90
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      10 units × 9 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Area Converters
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'area')?.published ?? 0} / 90
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      10 units × 9 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Torque Converters
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'torque')?.published ?? 0} / 90
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      5 full + 7 partial asymmetric pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Unit Conversion — Torque
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-torque')?.published ?? 0} / 56
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      8 units × 7 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Luminance Conversion
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'luminance')?.published ?? 0} / 78
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      10 units · 78 CSV subset pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Time Zone Conversion
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'time-zone')?.published ?? 0} / 76
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      16 spokes × 4 hubs + 4 × 3 hub pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Currency Conversion
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'currency')?.published ?? 0} / 74
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      20 currencies · 74 USD & PKR hub pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Unit Conversion — Paper Size
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-paper-size')?.published ?? 0} / 72
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      9 sizes · A0–A5, Letter, Legal & Tabloid
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Electric Current Conversion
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'electric-current')?.published ?? 0} / 70
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      10 units · 45 full + 25 partial pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Data Format Conversion
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'data-format')?.published ?? 0} / 90
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      10 formats × 9 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Unit Conversion — Frequency
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-frequency')?.published ?? 0} / 56
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      8 units × 7 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Unit Conversion — Temperature
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-temperature')?.published ?? 0} / 56
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      8 units × 7 formula-mode pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Unit Conversion — Force
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-force')?.published ?? 0} / 56
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      8 units × 7 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Unit Conversion — Density
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-density')?.published ?? 0} / 56
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      8 units × 7 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Unit Conversion — Flow Rate
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-flow-rate')?.published ?? 0} / 56
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      8 units × 7 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Unit Conversion — Screen Size
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-screen-size')?.published ?? 0} / 42
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      7 units × 6 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Unit Conversion — Acceleration
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-acceleration')?.published ?? 0} / 30
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      6 units × 5 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Unit Conversion — Capacitance
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-capacitance')?.published ?? 0} / 30
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      6 units × 5 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Unit Conversion — Dynamic Viscosity
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-dynamic-viscosity')?.published ?? 0} / 30
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      6 units × 5 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Unit Conversion — Electric Charge
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-electric-charge')?.published ?? 0} / 30
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      6 units × 5 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Unit Conversion — Magnetic Flux
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-magnetic-flux')?.published ?? 0} / 30
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      6 units × 5 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Unit Conversion — Mass Flow Rate
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-mass-flow-rate')?.published ?? 0} / 30
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      6 units × 5 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Unit Conversion — Electric Voltage
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-electric-voltage')?.published ?? 0} / 30
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      6 units × 5 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Unit Conversion — Molar Amount
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-molar-amount')?.published ?? 0} / 30
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      6 units × 5 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Unit Conversion — Radiation Dose
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-radiation-dose')?.published ?? 0} / 30
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      6 units × 5 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Unit Conversion — Typography
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-typography')?.published ?? 0} / 30
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      6 units × 5 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Unit Conversion — Fuel Economy
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-fuel-economy')?.published ?? 0} / 30
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      6 units × 5 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Unit Conversion — Conductance
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-conductance')?.published ?? 0} / 20
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      5 units × 4 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Unit Conversion — Electric Resistance
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-electric-resistance')?.published ?? 0} / 20
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      5 units × 4 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Unit Conversion — Inductance
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-inductance')?.published ?? 0} / 20
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      5 units × 4 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Unit Conversion — Electric Field
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-electric-field')?.published ?? 0} / 20
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      5 units × 4 ordered pairs
                    </span>
                  </div>
                                    <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Unit Conversion — Wave Number
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-wave-number')?.published ?? 0} / 20
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      5 units × 4 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Unit Conversion — Thermal Conductivity
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-thermal-conductivity')?.published ?? 0} / 12
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      4 units × 3 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Unit Conversion — Surface Tension
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-surface-tension')?.published ?? 0} / 12
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      4 units × 3 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Unit Conversion — Specific Volume
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-specific-volume')?.published ?? 0} / 12
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      4 units × 3 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Unit Conversion — Moment of Inertia
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-moment-of-inertia')?.published ?? 0} / 12
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      4 units × 3 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Unit Conversion — Specific Heat
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-specific-heat')?.published ?? 0} / 12
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      4 units × 3 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Unit Conversion — Heat Transfer Coefficient
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-heat-transfer-coefficient')?.published ?? 0} / 6
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      3 units × 2 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Unit Conversion — Molar Volume
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-molar-volume')?.published ?? 0} / 6
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      3 units × 2 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Unit Conversion — Angular Momentum
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-angular-momentum')?.published ?? 0} / 6
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      3 units × 2 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Unit Conversion — Impulse
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-impulse')?.published ?? 0} / 6
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      3 units × 2 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Unit Conversion — Magnetic Field Strength
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-magnetic-field-strength')?.published ?? 0} / 6
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      3 units × 2 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Unit Conversion — Energy Density
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-energy-density')?.published ?? 0} / 6
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      3 units × 2 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Unit Conversion — Engine Displacement
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-engine-displacement')?.published ?? 0} / 6
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      3 units × 2 ordered pairs
                    </span>
                  </div>
                  <div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Unit Conversion — Blood Glucose
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-blood-glucose')?.published ?? 0} / 12
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      4 units · 12 ordered pairs
                    </span>
                  </div>
<div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Unit Conversion — Cholesterol
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-cholesterol')?.published ?? 0} / 2
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      2 units · 2 ordered pairs
                    </span>
                  </div>
<div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Unit Conversion — Power Density
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-power-density')?.published ?? 0} / 2
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      2 units · 2 ordered pairs
                    </span>
                  </div>
<div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Unit Conversion — Cooking Volume
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'unit-conversion-cooking-volume')?.published ?? 0} / 14
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      8 units · 14 ordered pairs
                    </span>
                  </div>
<div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Math Calculators
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'calculator-math')?.published ?? 0} / 74
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      74 exact-formula calculators
                    </span>
                  </div>
<div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Text Utilities
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'text-utilities')?.published ?? 0} / 130
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      73 mega text tools · 0 bytes uploaded
                    </span>
                  </div>
<div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Developer Utilities
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'developer-utilities')?.published ?? 0} / 184
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      183 mega developer tools · 0 bytes uploaded
                    </span>
                  </div>
<div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Generators
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'generators')?.published ?? 0} / 90
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      90 mega generators · crypto-random
                    </span>
                  </div>
<div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Design &amp; Colour Tools
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'design-utilities')?.published ?? 0} / 64
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      25 mega design tools · 0 bytes uploaded
                    </span>
                  </div>
<div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Finance Calculators
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'finance-calculators')?.published ?? 0} / 175
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      75 finance/specialised calculators · assumptions stated
                    </span>
                  </div>
<div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Everyday &amp; Health Calculators
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'everyday-calculators')?.published ?? 0} / 152
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      65 everyday/date-time calculators · health estimates labelled
                    </span>
                  </div>
<div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Geometry Calculators
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'geometry-calculators')?.published ?? 0} / 83
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      25 geometry calculators · exact formulas
                    </span>
                  </div>
<div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Statistics Calculators
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'statistics-calculators')?.published ?? 0} / 62
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      25 statistics calculators · population/sample stated
                    </span>
                  </div>
<div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Physics Calculators
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'physics-calculators')?.published ?? 0} / 71
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      25 physics calculators · SI units, constants pinned
                    </span>
                  </div>
<div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Engineering Calculators
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'engineering-calculators')?.published ?? 0} / 52
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      25 engineering calculators · assumptions stated
                    </span>
                  </div>
<div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Chemistry Calculators
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'chemistry-calculators')?.published ?? 0} / 50
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      25 chemistry calculators · constants pinned
                    </span>
                  </div>
<div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Business Calculators
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'business-calculators')?.published ?? 0} / 35
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      25 business calculators · currency-agnostic
                    </span>
                  </div>
<div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Electrical Calculators
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'electrical-calculators')?.published ?? 0} / 27
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      25 electrical calculators · safety disclaimers stated
                    </span>
                  </div>
<div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Cooking Calculators
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'cooking-calculators')?.published ?? 0} / 45
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      25 cooking calculators · ingredient pins stated
                    </span>
                  </div>
<div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Sports Calculators
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'sports-calculators')?.published ?? 0} / 45
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      25 sports calculators · formulas stated
                    </span>
                  </div>
<div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      PDF Tools
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'pdf-utilities')?.published ?? 0} / 28
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      19 real PDF tools · browser-only
                    </span>
                  </div>
<div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Image Tools
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'image-utilities')?.published ?? 0} / 79
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      56 real image tools · browser-only
                    </span>
                  </div>
<div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      File Tools
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'file-utilities')?.published ?? 0} / 108
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      38 real file tools · browser-only
                    </span>
                  </div>
<div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Creator & Social Tools
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'creator-utilities')?.published ?? 0} / 49
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      47 creator tools · browser-only
                    </span>
                  </div>
<div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      SEO & Marketing Tools
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'seo-marketing-utilities')?.published ?? 0} / 73
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      40 SEO/marketing/security tools · browser-only
                    </span>
                  </div>
<div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Everyday & Education Tools
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'everyday-education-utilities')?.published ?? 0} / 109
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      99 everyday/education/health tools · browser-only
                    </span>
                  </div>
<div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Audio & Video Tools
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'audio-video-utilities')?.published ?? 0} / 50
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      45 audio/video tools · browser-only
                    </span>
                  </div>
<div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Construction Calculators
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'construction-calculators')?.published ?? 0} / 49
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      25 construction calculators · browser-only
                    </span>
                  </div>
<div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Automotive Calculators
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'automotive-calculators')?.published ?? 0} / 33
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      25 automotive calculators · browser-only
                    </span>
                  </div>
<div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Music Calculators
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'music-calculators')?.published ?? 0} / 34
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      25 music calculators · browser-only
                    </span>
                  </div>
<div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Photography Calculators
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'photography-calculators')?.published ?? 0} / 31
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      25 photography calculators · browser-only
                    </span>
                  </div>
<div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      E-commerce Calculators
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'ecommerce-calculators')?.published ?? 0} / 28
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      28 e-commerce calculators · browser-only
                    </span>
                  </div>
<div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Science Calculators
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                      {progressSummary.categoriesProgress.find((c) => c.slug === 'science-calculators')?.published ?? 0} / 51
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      25 science calculators · browser-only
                    </span>
                  </div>
<div className="tv-recess p-4 space-y-1">
                    <span className="text-xs font-medium block" style={{ color: 'var(--tv-ink-faint)' }}>
                      Pending Editorial Drafts
                    </span>
                    <div className="tv-mono text-2xl font-bold" style={{ color: 'var(--tv-ink)' }}>
                      {progressSummary.countsByStatus.draft + progressSummary.countsByStatus.review}
                    </div>
                    <span className="text-xs block" style={{ color: 'var(--tv-ink-muted)' }}>
                      {progressSummary.countsByStatus.review} in review · {progressSummary.countsByStatus.draft} draft
                    </span>
                  </div>
                </div>
              </div>

              <div className="tv-card p-5 sm:p-6 space-y-4">
                <h2 className="tv-display text-xl m-0" style={{ color: 'var(--tv-ink)' }}>
                  Category Coverage
                </h2>
                <div className="space-y-3">
                  {progressSummary.categoriesProgress.map((cat) => {
                    const pct = cat.target > 0 ? Math.min(100, Math.round((cat.published / cat.target) * 100)) : 0;
                    return (
                      <div key={cat.id} className="tv-recess p-4 space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <span className="font-semibold text-sm" style={{ color: 'var(--tv-ink)' }}>
                              {cat.nameEn}
                            </span>
                            <span className="mx-2 text-xs" style={{ color: 'var(--tv-ink-faint)' }}>·</span>
                            <span className="text-xs" style={{ color: 'var(--tv-ink-muted)' }}>
                              {cat.nameUr}
                            </span>
                          </div>
                          <div className="tv-mono text-xs font-semibold" style={{ color: 'var(--tv-gold-ink)' }}>
                            {cat.published} / {cat.target} published ({pct}%)
                          </div>
                        </div>
                        <div
                          className="h-2 w-full rounded-full overflow-hidden"
                          style={{ backgroundColor: 'var(--tv-surface)' }}
                          aria-hidden="true"
                        >
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${pct}%`,
                              backgroundColor: pct === 100 ? 'var(--tv-sage)' : 'var(--tv-gold)',
                            }}
                          />
                        </div>
                        <div className="flex flex-wrap gap-3 text-xs tv-mono" style={{ color: 'var(--tv-ink-faint)' }}>
                          <span>Total: {cat.total}</span>
                          <span>Review: {cat.review}</span>
                          <span>Draft: {cat.draft}</span>
                          <span>Disabled: {cat.disabled}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'catalog' && (
            <div className="space-y-5">
              {/* Catalog Toolbar */}
              <div className="tv-stage p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="tv-smallcaps text-xs mb-1" style={{ color: 'var(--tv-gold-ink)' }}>
                      Editorial Workflow &amp; Versioning
                    </p>
                    <h1 className="tv-display text-2xl sm:text-3xl m-0" style={{ color: 'var(--tv-ink)' }}>
                      Tool Definitions (Test Workspace)
                    </h1>
                  </div>

                  <button
                    type="button"
                    onClick={() => setEditingTool('new')}
                    className="tv-control inline-flex items-center gap-2 min-h-[44px] px-4 text-sm font-medium"
                    style={{
                      backgroundColor: 'var(--tv-sage)',
                      color: 'var(--tv-sage-contrast)',
                    }}
                  >
                    <Plus className="w-4 h-4" />
                    <span>New Tool Draft</span>
                  </button>
                </div>

                {/* Search & Filter Row */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <div className="sm:col-span-6 relative flex items-center">
                    <Search className="w-4 h-4 absolute start-3.5 pointer-events-none" style={{ color: 'var(--tv-gold-ink)' }} />
                    <input
                      type="search"
                      value={search}
                      onChange={(e) => {
                        setPage(1);
                        setSearch(e.target.value);
                      }}
                      placeholder="Search by tool title, slug, or keyword"
                      aria-label="Search tools"
                      className="tv-control w-full min-h-[44px] ps-10 pe-3 border text-sm"
                      style={{
                        backgroundColor: 'var(--tv-surface-lift)',
                        borderColor: 'var(--tv-hairline-strong)',
                        color: 'var(--tv-ink)',
                      }}
                    />
                  </div>

                  <div className="sm:col-span-3">
                    <select
                      aria-label="Filter by editorial status"
                      value={statusFilter}
                      onChange={(e) => {
                        setPage(1);
                        setStatusFilter(e.target.value);
                      }}
                      className="tv-control w-full min-h-[44px] px-3 border text-sm"
                      style={{
                        backgroundColor: 'var(--tv-surface-lift)',
                        borderColor: 'var(--tv-hairline-strong)',
                        color: 'var(--tv-ink)',
                      }}
                    >
                      <option value="all">All statuses</option>
                      <option value="draft">Draft</option>
                      <option value="review">In Review</option>
                      <option value="published">Published (Test)</option>
                      <option value="disabled">Disabled</option>
                    </select>
                  </div>

                  <div className="sm:col-span-3">
                    <select
                      aria-label="Filter by category"
                      value={categoryFilter}
                      onChange={(e) => {
                        setPage(1);
                        setCategoryFilter(e.target.value);
                      }}
                      className="tv-control w-full min-h-[44px] px-3 border text-sm"
                      style={{
                        backgroundColor: 'var(--tv-surface-lift)',
                        borderColor: 'var(--tv-hairline-strong)',
                        color: 'var(--tv-ink)',
                      }}
                    >
                      <option value="all">All categories</option>
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.nameEn}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Server-Paginated Catalog List */}
              {loadingData && !catalogData ? (
                <div className="tv-card p-8 text-center text-sm" style={{ color: 'var(--tv-ink-muted)' }}>
                  Loading catalog definitions...
                </div>
              ) : !catalogData || catalogData.items.length === 0 ? (
                <div className="tv-card p-8 text-center space-y-3">
                  <p className="tv-display text-xl m-0" style={{ color: 'var(--tv-ink)' }}>
                    No matching tool definitions
                  </p>
                  <p className="text-sm m-0" style={{ color: 'var(--tv-ink-muted)' }}>
                    Adjust your search filters or create a fresh draft tool definition.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {catalogData.items.map((tool) => {
                    const cat = categories.find((c) => c.id === tool.categoryId);
                    const isBusy = workflowBusyId === tool.id;
                    return (
                      <article key={tool.id} className="tv-card p-5 space-y-4">
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                          <div className="min-w-0 space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className="tv-mono text-[11px] uppercase px-2.5 py-0.5 rounded border"
                                style={{
                                  borderColor: 'var(--tv-hairline)',
                                  color: statusBadgeColor(tool.status),
                                }}
                              >
                                {tool.status}
                              </span>
                              <span className="tv-mono text-xs" style={{ color: 'var(--tv-ink-faint)' }}>
                                v{tool.currentVersion}
                              </span>
                              <span className="text-xs" style={{ color: 'var(--tv-ink-muted)' }}>
                                {cat?.nameEn ?? tool.categoryId} · {tool.primarySubcategory}
                              </span>
                            </div>

                            <h2 className="tv-display text-xl m-0" style={{ color: 'var(--tv-ink)' }}>
                              {tool.translations.en?.title || tool.slug}
                            </h2>
                            <p className="tv-mono text-xs m-0" style={{ color: 'var(--tv-gold-ink)' }}>
                              /{tool.canonicalPath}
                            </p>
                            <p className="text-sm m-0 pt-1" style={{ color: 'var(--tv-ink-muted)' }}>
                              {tool.translations.en?.summary}
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => setEditingTool(tool)}
                              className="tv-control min-h-[44px] px-4 border text-xs font-medium"
                              style={{
                                backgroundColor: 'var(--tv-surface-lift)',
                                borderColor: 'var(--tv-hairline-strong)',
                                color: 'var(--tv-ink)',
                              }}
                            >
                              Edit &amp; Versions
                            </button>

                            {tool.status === 'draft' && (
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => handleQuickWorkflow(tool, 'review')}
                                className="tv-control inline-flex items-center gap-1.5 min-h-[44px] px-3.5 border text-xs font-medium"
                                style={{
                                  backgroundColor: 'var(--tv-surface)',
                                  borderColor: 'var(--tv-gold)',
                                  color: 'var(--tv-gold-ink)',
                                }}
                              >
                                <Send className="w-3.5 h-3.5" />
                                <span>Submit Review</span>
                              </button>
                            )}

                            {tool.status === 'review' && (
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => handleQuickWorkflow(tool, 'published')}
                                className="tv-control inline-flex items-center gap-1.5 min-h-[44px] px-4 text-xs font-medium"
                                style={{
                                  backgroundColor: 'var(--tv-sage)',
                                  color: 'var(--tv-sage-contrast)',
                                }}
                              >
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>Publish</span>
                              </button>
                            )}

                            {tool.status === 'published' && (
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => handleQuickWorkflow(tool, 'disabled')}
                                className="tv-control min-h-[44px] px-3.5 border text-xs font-medium"
                                style={{
                                  backgroundColor: 'var(--tv-surface)',
                                  borderColor: 'var(--tv-alarm)',
                                  color: 'var(--tv-alarm)',
                                }}
                              >
                                Unpublish
                              </button>
                            )}

                            {tool.status === 'disabled' && (
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => handleQuickWorkflow(tool, 'draft')}
                                className="tv-control min-h-[44px] px-3.5 border text-xs font-medium"
                                style={{
                                  backgroundColor: 'var(--tv-surface)',
                                  borderColor: 'var(--tv-hairline)',
                                  color: 'var(--tv-ink)',
                                }}
                              >
                                Return to Draft
                              </button>
                            )}
                          </div>
                        </div>

                        <div
                          className="pt-3 border-t flex flex-wrap items-center justify-between gap-2 text-xs"
                          style={{ borderColor: 'var(--tv-hairline)', color: 'var(--tv-ink-faint)' }}
                        >
                          <div className="flex flex-wrap items-center gap-3">
                            <span>
                              Processing:{' '}
                              <strong style={{ color: 'var(--tv-ink-muted)' }}>
                                {tool.processingMode === 'browser' ? '0 B uploaded (Browser)' : 'Server-assisted'}
                              </strong>
                            </span>
                            <span>
                              Locales: <span className="tv-mono">{tool.supportedLanguages.join(', ')}</span>
                            </span>
                            {tool.scheduledAt && (
                              <span className="inline-flex items-center gap-1" style={{ color: 'var(--tv-gold-ink)' }}>
                                <CalendarClock className="w-3.5 h-3.5" />
                                Scheduled: {new Date(tool.scheduledAt).toLocaleString()}
                              </span>
                            )}
                          </div>
                          <span className="tv-mono">
                            Updated {new Date(tool.updatedAt).toLocaleDateString()}
                          </span>
                        </div>
                      </article>
                    );
                  })}

                  {/* Server Pagination Controls */}
                  <div className="tv-card px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                    <p className="tv-mono text-xs m-0" style={{ color: 'var(--tv-ink-muted)' }}>
                      Page {catalogData.page} of {catalogData.totalPages} · {catalogData.total} matching definitions
                    </p>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={catalogData.page <= 1}
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                        className="tv-control min-h-[44px] px-4 border text-xs font-medium disabled:opacity-40"
                        style={{
                          backgroundColor: 'var(--tv-surface-lift)',
                          borderColor: 'var(--tv-hairline)',
                          color: 'var(--tv-ink)',
                        }}
                      >
                        Previous
                      </button>
                      <button
                        type="button"
                        disabled={catalogData.page >= catalogData.totalPages}
                        onClick={() => setPage((p) => Math.min(catalogData.totalPages, p + 1))}
                        className="tv-control min-h-[44px] px-4 border text-xs font-medium disabled:opacity-40"
                        style={{
                          backgroundColor: 'var(--tv-surface-lift)',
                          borderColor: 'var(--tv-hairline)',
                          color: 'var(--tv-ink)',
                        }}
                      >
                        Next
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'import' && (
            <BulkImportPanel
              onImportComplete={() => {
                void loadWorkspaceData();
                showToast('Bulk import validated. Accepted drafts added to test catalog.');
              }}
            />
          )}

          {activeTab === 'locales' && (
            <LocalesPanel
              locales={locales}
              tools={allToolsForLocales}
              onToolUpdated={(_updated, msg) => {
                void loadWorkspaceData();
                showToast(msg);
              }}
            />
          )}

          {activeTab === 'settings' && settings && (
            <CategoriesSettingsPanel
              categories={categories}
              settings={settings}
              roles={roles}
              onCategorySaved={(_cat, msg) => {
                void loadWorkspaceData();
                showToast(msg);
              }}
              onSettingsSaved={(updated, msg) => {
                setSettings(updated);
                void loadWorkspaceData();
                showToast(msg);
              }}
            />
          )}

          {activeTab === 'audit' && (
            <AuditDeployPanel
              entries={auditEntries}
              deployEvents={deployEvents}
              onRefresh={() => {
                void loadWorkspaceData();
                showToast('Audit and publish revalidation log refreshed.');
              }}
            />
          )}
        </main>
      </div>

      {editingTool && (
        <ToolEditorModal
          tool={editingTool === 'new' ? null : editingTool}
          categories={categories}
          locales={locales}
          onClose={() => setEditingTool(null)}
          onSaved={(_saved, msg) => {
            setEditingTool(null);
            void loadWorkspaceData();
            showToast(msg);
          }}
        />
      )}
    </div>
  );
}
