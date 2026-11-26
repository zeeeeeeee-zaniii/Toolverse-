import type { BenchToolItem } from '../data/benchData';
import type { EngineToolDefinition } from '../engine/types';

interface ToolModuleExports {
  tools?: EngineToolDefinition[];
  default?: EngineToolDefinition[];
}

// Vite build-time glob auto-discovery across src/tools/*/index.ts — never a manual import file.
const discoveredModules: Record<string, ToolModuleExports> =
  typeof import.meta !== 'undefined' && typeof import.meta.glob === 'function'
    ? (import.meta.glob('./*/index.ts', { eager: true }) as Record<string, ToolModuleExports>)
    : {};

const hydratedFallbackTools: EngineToolDefinition[] = [];

export function registerDiscoveredToolSet(list: EngineToolDefinition[]): void {
  const seen = new Set(hydratedFallbackTools.map((t) => t.slug));
  for (const item of list) {
    if (!seen.has(item.slug)) {
      hydratedFallbackTools.push(item);
      seen.add(item.slug);
    }
  }
}

export function getAllEngineTools(): EngineToolDefinition[] {
  const collected: EngineToolDefinition[] = [];
  const seen = new Set<string>();

  for (const mod of Object.values(discoveredModules)) {
    const entries = Array.isArray(mod?.tools)
      ? mod.tools
      : Array.isArray(mod?.default)
        ? mod.default
        : [];
    for (const def of entries) {
      if (def && !seen.has(def.slug)) {
        collected.push(def);
        seen.add(def.slug);
      }
    }
  }

  for (const def of hydratedFallbackTools) {
    if (def && !seen.has(def.slug)) {
      collected.push(def);
      seen.add(def.slug);
    }
  }

  return collected;
}

export function getEngineToolByRoute(
  categorySlug: string,
  toolSlug: string,
): EngineToolDefinition | undefined {
  return getAllEngineTools().find(
    (t) => t.categorySlug === categorySlug && t.slug === toolSlug,
  );
}

export function getEngineToolBySlug(slug: string): EngineToolDefinition | undefined {
  return getAllEngineTools().find((t) => t.slug === slug);
}

export function engineToolToBenchItem(def: EngineToolDefinition): BenchToolItem {
  return {
    id: def.slug,
    slug: def.slug,
    categorySlug: def.categorySlug,
    isEngineTool: true,
    status: 'live',
    clusterId: 'utilities',
    title: def.metadata.title,
    summary: def.metadata.summary,
    seoTitle: def.metadata.seoTitle,
    seoDescription: def.metadata.seoDescription,
    category: def.metadata.categoryName,
    processingLabel: {
      en: 'Runs in your browser',
      ur: 'آپ کے براؤزر میں چلتا ہے',
    },
    languagesLabel: {
      en: 'English · اردو',
      ur: 'اردو · English',
    },
    formats: def.metadata.formats,
    keywords: def.metadata.keywords,
  };
}

export function getEngineBenchItems(): BenchToolItem[] {
  return getAllEngineTools().map(engineToolToBenchItem);
}
