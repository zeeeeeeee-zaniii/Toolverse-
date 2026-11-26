-- ToolVerse Phase 2 — PostgreSQL / Supabase Schema & Row Level Security Migration
-- Implements architecture.md §7–§8, §12 and rules.md §I (I1–I5)
-- Single active admin at launch: Zainab Fatima (super-admin). Roles editor, reviewer, viewer are schema-ready & dormant.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Locales registry
CREATE TABLE IF NOT EXISTS public.locales (
  code TEXT PRIMARY KEY,
  endonym TEXT NOT NULL,
  direction TEXT NOT NULL CHECK (direction IN ('ltr', 'rtl')),
  support_level TEXT NOT NULL CHECK (support_level IN ('A', 'B', 'C', 'D', 'S')),
  wave SMALLINT NOT NULL CHECK (wave >= 1 AND wave <= 4),
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. Categories taxonomy (master category IDs remain stable across label edits)
CREATE TABLE IF NOT EXISTS public.categories (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name_en TEXT NOT NULL,
  name_ur TEXT NOT NULL DEFAULT '',
  description_en TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 100,
  is_active BOOLEAN NOT NULL DEFAULT true,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. First-party tool definitions
CREATE TABLE IF NOT EXISTS public.tools (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  category_id TEXT NOT NULL REFERENCES public.categories(id) ON UPDATE CASCADE,
  primary_subcategory TEXT NOT NULL DEFAULT '',
  canonical_path TEXT UNIQUE NOT NULL,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'review', 'published', 'disabled')),
  processing_mode TEXT NOT NULL DEFAULT 'browser' CHECK (processing_mode IN ('browser', 'server')),
  scheduled_at TIMESTAMPTZ NULL,
  published_at TIMESTAMPTZ NULL,
  current_version INTEGER NOT NULL DEFAULT 1,
  input_schema JSONB NOT NULL DEFAULT '{}'::jsonb,
  output_schema JSONB NOT NULL DEFAULT '{}'::jsonb,
  options_schema JSONB NOT NULL DEFAULT '[]'::jsonb,
  tags TEXT[] NOT NULL DEFAULT '{}'::text[],
  supported_languages TEXT[] NOT NULL DEFAULT ARRAY['en']::text[],
  created_by TEXT NOT NULL DEFAULT 'Zainab Fatima',
  updated_by TEXT NOT NULL DEFAULT 'Zainab Fatima',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_tools_status ON public.tools(status);
CREATE INDEX IF NOT EXISTS idx_tools_category ON public.tools(category_id);
CREATE INDEX IF NOT EXISTS idx_tools_scheduled ON public.tools(scheduled_at) WHERE scheduled_at IS NOT NULL;

-- 4. Per-locale tool translations & SEO copy
CREATE TABLE IF NOT EXISTS public.tool_translations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tool_id UUID NOT NULL REFERENCES public.tools(id) ON DELETE CASCADE,
  locale TEXT NOT NULL REFERENCES public.locales(code) ON UPDATE CASCADE,
  title TEXT NOT NULL,
  summary TEXT NOT NULL DEFAULT '',
  seo_title TEXT NOT NULL DEFAULT '',
  seo_description TEXT NOT NULL DEFAULT '',
  h1 TEXT NOT NULL DEFAULT '',
  faq_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  translation_status TEXT NOT NULL DEFAULT 'missing' CHECK (translation_status IN ('missing', 'draft', 'translated', 'reviewed')),
  reviewed_by TEXT NULL,
  reviewed_at TIMESTAMPTZ NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (tool_id, locale)
);

CREATE INDEX IF NOT EXISTS idx_tool_translations_locale_status
  ON public.tool_translations(locale, translation_status);

-- 5. Immutable tool version snapshots for rollback
CREATE TABLE IF NOT EXISTS public.tool_versions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tool_id UUID NOT NULL REFERENCES public.tools(id) ON DELETE CASCADE,
  version_number INTEGER NOT NULL,
  snapshot JSONB NOT NULL,
  change_note TEXT NOT NULL DEFAULT '',
  created_by TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (tool_id, version_number)
);

-- 6. Users & Separate Role Table (roles are NEVER editable by the user themselves)
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  handle TEXT UNIQUE NOT NULL,
  display_name TEXT NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.user_roles (
  user_id UUID PRIMARY KEY REFERENCES public.users(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('super-admin', 'editor', 'reviewer', 'viewer')),
  granted_by UUID NULL REFERENCES public.users(id),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 7. Append-only audit log
CREATE TABLE IF NOT EXISTS public.audit_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tool_id TEXT NULL,
  actor TEXT NOT NULL,
  action TEXT NOT NULL,
  before_state JSONB NULL,
  after_state JSONB NULL,
  at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_audit_log_at ON public.audit_log(at DESC);
CREATE INDEX IF NOT EXISTS idx_audit_log_tool_id ON public.audit_log(tool_id);

-- 8. Site & editorial settings
CREATE TABLE IF NOT EXISTS public.admin_settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_by TEXT NOT NULL DEFAULT 'Zainab Fatima',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Prevent updates/deletes on append-only audit_log
CREATE OR REPLACE FUNCTION public.prevent_audit_mutation()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  RAISE EXCEPTION 'audit_log is strictly append-only';
END;
$$;

DROP TRIGGER IF EXISTS trg_audit_log_immutable ON public.audit_log;
CREATE TRIGGER trg_audit_log_immutable
  BEFORE UPDATE OR DELETE ON public.audit_log
  FOR EACH ROW
  EXECUTE FUNCTION public.prevent_audit_mutation();

-- Server-side helper resolving current authenticated user's role
CREATE OR REPLACE FUNCTION public.toolverse_current_role()
RETURNS TEXT
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT ur.role
  FROM public.user_roles ur
  JOIN public.users u ON u.id = ur.user_id
  WHERE u.id = auth.uid() AND u.is_active = true
  LIMIT 1;
$$;

-- Enable Row Level Security on EVERY table
ALTER TABLE public.locales ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tools ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tool_translations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tool_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_settings ENABLE ROW LEVEL SECURITY;

-- =============================================================================
-- EXPLICIT ANON POLICIES (Public site reads ONLY published tools & translations)
-- =============================================================================
DROP POLICY IF EXISTS anon_read_active_locales ON public.locales;
CREATE POLICY anon_read_active_locales
  ON public.locales FOR SELECT TO anon
  USING (is_active = true);

DROP POLICY IF EXISTS anon_read_active_categories ON public.categories;
CREATE POLICY anon_read_active_categories
  ON public.categories FOR SELECT TO anon
  USING (is_active = true);

DROP POLICY IF EXISTS anon_read_published_tools ON public.tools;
CREATE POLICY anon_read_published_tools
  ON public.tools FOR SELECT TO anon
  USING (status = 'published');

DROP POLICY IF EXISTS anon_read_published_translations ON public.tool_translations;
CREATE POLICY anon_read_published_translations
  ON public.tool_translations FOR SELECT TO anon
  USING (
    translation_status = 'reviewed'
    AND EXISTS (
      SELECT 1 FROM public.tools t
      WHERE t.id = tool_translations.tool_id AND t.status = 'published'
    )
  );

-- =============================================================================
-- EXPLICIT AUTHENTICATED POLICIES PER COMMAND & ROLE
-- =============================================================================

-- LOCALES
CREATE POLICY auth_select_locales ON public.locales FOR SELECT TO authenticated
  USING (public.toolverse_current_role() IN ('super-admin', 'editor', 'reviewer', 'viewer'));
CREATE POLICY auth_manage_locales ON public.locales FOR ALL TO authenticated
  USING (public.toolverse_current_role() = 'super-admin')
  WITH CHECK (public.toolverse_current_role() = 'super-admin');

-- CATEGORIES
CREATE POLICY auth_select_categories ON public.categories FOR SELECT TO authenticated
  USING (public.toolverse_current_role() IN ('super-admin', 'editor', 'reviewer', 'viewer'));
CREATE POLICY auth_insert_categories ON public.categories FOR INSERT TO authenticated
  WITH CHECK (public.toolverse_current_role() = 'super-admin');
CREATE POLICY auth_update_categories ON public.categories FOR UPDATE TO authenticated
  USING (public.toolverse_current_role() = 'super-admin')
  WITH CHECK (public.toolverse_current_role() = 'super-admin');
CREATE POLICY auth_delete_categories ON public.categories FOR DELETE TO authenticated
  USING (public.toolverse_current_role() = 'super-admin');

-- TOOLS (editors cannot publish directly; only super-admin may publish/disable/delete)
CREATE POLICY auth_select_tools ON public.tools FOR SELECT TO authenticated
  USING (public.toolverse_current_role() IN ('super-admin', 'editor', 'reviewer', 'viewer'));
CREATE POLICY auth_insert_tools ON public.tools FOR INSERT TO authenticated
  WITH CHECK (
    public.toolverse_current_role() = 'super-admin'
    OR (public.toolverse_current_role() = 'editor' AND status IN ('draft', 'review'))
  );
CREATE POLICY auth_update_tools ON public.tools FOR UPDATE TO authenticated
  USING (public.toolverse_current_role() IN ('super-admin', 'editor'))
  WITH CHECK (
    public.toolverse_current_role() = 'super-admin'
    OR (public.toolverse_current_role() = 'editor' AND status IN ('draft', 'review'))
  );
CREATE POLICY auth_delete_tools ON public.tools FOR DELETE TO authenticated
  USING (public.toolverse_current_role() = 'super-admin');

-- TOOL TRANSLATIONS
CREATE POLICY auth_select_translations ON public.tool_translations FOR SELECT TO authenticated
  USING (public.toolverse_current_role() IN ('super-admin', 'editor', 'reviewer', 'viewer'));
CREATE POLICY auth_insert_translations ON public.tool_translations FOR INSERT TO authenticated
  WITH CHECK (public.toolverse_current_role() IN ('super-admin', 'editor', 'reviewer'));
CREATE POLICY auth_update_translations ON public.tool_translations FOR UPDATE TO authenticated
  USING (public.toolverse_current_role() IN ('super-admin', 'editor', 'reviewer'))
  WITH CHECK (
    public.toolverse_current_role() IN ('super-admin', 'reviewer')
    OR (public.toolverse_current_role() = 'editor' AND translation_status IN ('missing', 'draft', 'translated'))
  );
CREATE POLICY auth_delete_translations ON public.tool_translations FOR DELETE TO authenticated
  USING (public.toolverse_current_role() = 'super-admin');

-- TOOL VERSIONS (snapshot history)
CREATE POLICY auth_select_versions ON public.tool_versions FOR SELECT TO authenticated
  USING (public.toolverse_current_role() IN ('super-admin', 'editor', 'reviewer', 'viewer'));
CREATE POLICY auth_insert_versions ON public.tool_versions FOR INSERT TO authenticated
  WITH CHECK (public.toolverse_current_role() IN ('super-admin', 'editor'));

-- USERS & USER ROLES (super-admin only; never self-modifiable)
CREATE POLICY auth_select_users ON public.users FOR SELECT TO authenticated
  USING (public.toolverse_current_role() = 'super-admin' OR id = auth.uid());
CREATE POLICY auth_manage_users ON public.users FOR ALL TO authenticated
  USING (public.toolverse_current_role() = 'super-admin')
  WITH CHECK (public.toolverse_current_role() = 'super-admin');

CREATE POLICY auth_select_roles ON public.user_roles FOR SELECT TO authenticated
  USING (public.toolverse_current_role() = 'super-admin' OR user_id = auth.uid());
CREATE POLICY auth_insert_roles ON public.user_roles FOR INSERT TO authenticated
  WITH CHECK (public.toolverse_current_role() = 'super-admin' AND user_id <> auth.uid());
CREATE POLICY auth_update_roles ON public.user_roles FOR UPDATE TO authenticated
  USING (public.toolverse_current_role() = 'super-admin' AND user_id <> auth.uid())
  WITH CHECK (public.toolverse_current_role() = 'super-admin' AND user_id <> auth.uid());
CREATE POLICY auth_delete_roles ON public.user_roles FOR DELETE TO authenticated
  USING (public.toolverse_current_role() = 'super-admin' AND user_id <> auth.uid());

-- AUDIT LOG (append-only for staff; readable only by super-admin)
CREATE POLICY auth_select_audit ON public.audit_log FOR SELECT TO authenticated
  USING (public.toolverse_current_role() = 'super-admin');
CREATE POLICY auth_insert_audit ON public.audit_log FOR INSERT TO authenticated
  WITH CHECK (public.toolverse_current_role() IN ('super-admin', 'editor', 'reviewer'));

-- ADMIN SETTINGS (super-admin only)
CREATE POLICY auth_select_settings ON public.admin_settings FOR SELECT TO authenticated
  USING (public.toolverse_current_role() = 'super-admin');
CREATE POLICY auth_manage_settings ON public.admin_settings FOR ALL TO authenticated
  USING (public.toolverse_current_role() = 'super-admin')
  WITH CHECK (public.toolverse_current_role() = 'super-admin');
