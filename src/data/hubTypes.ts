// Shared shape for ToolKoraHub hub pages (DEC-134 Form Photo Hub,
// DEC-135 Invoice Generator Hub): a hub only gathers existing working
// tools into sections; it never adds a tool of its own.
import type { LocalizedText } from './benchData';

export interface HubSection {
  id: string;
  heading: LocalizedText;
  description: LocalizedText;
  /** Engine tool slugs; each must exist in the catalog. */
  slugs: string[];
}
