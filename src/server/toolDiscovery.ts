import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import type { EngineToolDefinition } from '../engine/types.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const TOOLS_ROOT = path.resolve(__dirname, '../tools');

interface DiscoveredModule {
  tools?: EngineToolDefinition[];
  default?: EngineToolDefinition[];
}

/**
 * Server-side auto-discovery of all engine tool folders under src/tools/<category>/index.ts.
 * Zero hard-coded per-tool imports.
 */
export async function discoverServerEngineTools(): Promise<EngineToolDefinition[]> {
  if (!fs.existsSync(TOOLS_ROOT)) {
    return [];
  }

  const entries = fs.readdirSync(TOOLS_ROOT, { withFileTypes: true });
  const collected: EngineToolDefinition[] = [];
  const seen = new Set<string>();

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const indexPath = path.join(TOOLS_ROOT, entry.name, 'index.ts');
    if (!fs.existsSync(indexPath)) continue;

    const mod = (await import(pathToFileURL(indexPath).href)) as DiscoveredModule;
    const defs = Array.isArray(mod.tools)
      ? mod.tools
      : Array.isArray(mod.default)
        ? mod.default
        : [];

    for (const def of defs) {
      if (def && !seen.has(def.slug)) {
        collected.push(def);
        seen.add(def.slug);
      }
    }
  }

  return collected;
}
