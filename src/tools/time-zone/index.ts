import { createUnitConverterTool } from '../unit-converter/template.ts';
import {
  TIME_ZONE_UNITS,
  TIME_ZONE_UNIT_TABLE,
} from '../unit-converter/timeZoneUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Strict hub-and-spoke batch = 76 Time Zone converters:
//   - 16 spokes -> 4 hubs = 64 pairs
//   - 4 hubs -> 3 other hubs = 12 pairs
// Total = 64 + 12 = 76 pairs (NO hub->spoke or spoke->spoke pairs).
const extraKeywords = [
  'time zone converter',
  'timezone converter',
  'time converter',
  'world clock',
  'time difference',
  'time badlo',
  'waqt badlo',
  'waqt',
  'ٹائم زون',
  'وقت کی تبدیلی',
  'dst',
  'unit converter',
];

function generateTimeZoneBatchTools() {
  const hubs = TIME_ZONE_UNITS.filter((city) => city.tier === 'hub');
  const spokes = TIME_ZONE_UNITS.filter((city) => city.tier === 'spoke');
  const generated = [];

  // 16 spokes -> 4 hubs (64 tools)
  for (const spoke of spokes) {
    for (const hub of hubs) {
      generated.push(
        createUnitConverterTool({
          table: TIME_ZONE_UNIT_TABLE,
          categoryId: 'cat-time-zone',
          fromUnit: spoke,
          toUnit: hub,
          extraKeywords: [
            ...extraKeywords,
            `${spoke.slugPart} to ${hub.slugPart} time`,
            `${spoke.name.en.toLowerCase()} to ${hub.name.en.toLowerCase()} time`,
            `${hub.name.en.toLowerCase()} time`,
            `${spoke.name.en.toLowerCase()} time`,
          ],
        }),
      );
    }
  }

  // 4 hubs -> 3 other hubs (12 tools)
  for (const fromHub of hubs) {
    for (const toHub of hubs) {
      if (fromHub.id === toHub.id) continue;
      generated.push(
        createUnitConverterTool({
          table: TIME_ZONE_UNIT_TABLE,
          categoryId: 'cat-time-zone',
          fromUnit: fromHub,
          toUnit: toHub,
          extraKeywords: [
            ...extraKeywords,
            `${fromHub.slugPart} to ${toHub.slugPart} time`,
            `${fromHub.name.en.toLowerCase()} to ${toHub.name.en.toLowerCase()} time`,
            `${toHub.name.en.toLowerCase()} time`,
            `${fromHub.name.en.toLowerCase()} time`,
          ],
        }),
      );
    }
  }

  return generated;
}

export const tools = generateTimeZoneBatchTools();

export type TimeZoneToolItem = ReturnType<typeof createUnitConverterTool>;
