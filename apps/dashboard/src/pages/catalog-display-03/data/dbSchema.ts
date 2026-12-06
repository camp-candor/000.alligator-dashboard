import type { AppDatabaseSchema, PageElementsConfig, CatalogEntry } from '../types';
import { INITIAL_CATALOG_ENTRIES } from './catalogData';

export const DEFAULT_PAGE_ELEMENTS: PageElementsConfig = {
  headerBrand: 'ASTRO // CONSOLE_SYSTEM',
  headerDbBadge: 'DB_CONSOLE: ACTIVE (?DB=TRUE)',
  tabRecentLabel: 'RECENT',
  tabResourcesLabel: 'RESOURCES',
  pageTitle: 'PAGE_CATALOG_AUDIT_TRAIL',
  versionBadge: 'V.4.9',
  totalEntriesLabel: 'TOTAL_ENTRIES',
  terminalSecLabel: 'TERMINAL_SEC: 0x88F9A // ASTRO_NODE_1',
  footerLeftText: 'ASTRO ARCHITECTURE // AUDIT_TRAIL_VERIFIED',
  footerCenterText: 'HOTLINK_REDIRECT: ENABLED',
  footerRightText: 'PROTOCOL: HTTPS_ZERO_JS_STATIC'
};

export const INITIAL_APP_DATABASE: AppDatabaseSchema = {
  catalogEntries: INITIAL_CATALOG_ENTRIES,
  pageElements: DEFAULT_PAGE_ELEMENTS
};

export const DB_STORAGE_KEY = 'astro_catalog_db_schema_v2';

export function deduplicateEntries(items: CatalogEntry[] | undefined): CatalogEntry[] {
  if (!Array.isArray(items)) return [];
  const seen = new Set<string>();
  return items.filter((item, index) => {
    const key = (item?.route || item?.title || item?.id || `entry-${index}`).trim();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function sanitizeDatabase(db: unknown): AppDatabaseSchema {
  const castDb = (db && typeof db === 'object' ? db : {}) as Record<string, unknown>;
  const rawEntries = Array.isArray(castDb.catalogEntries) ? castDb.catalogEntries : INITIAL_APP_DATABASE.catalogEntries;

  // Combine with initial catalog entries so newly added buttons are automatically included
  const existingRoutes = new Set(
    rawEntries.map((e: unknown) => {
      const entryObj = (e && typeof e === 'object' ? e : {}) as Record<string, unknown>;
      return String(entryObj.route || '').trim();
    })
  );
  const missingInitials = INITIAL_CATALOG_ENTRIES.filter(
    (init) => !existingRoutes.has(init.route)
  );
  const combinedRaw = [...rawEntries, ...missingInitials];

  const normalizedEntries: CatalogEntry[] = combinedRaw.map((item: unknown) => {
    const entryObj = (item && typeof item === 'object' ? item : {}) as Record<string, unknown>;
    const title = String(entryObj.title || '').trim() || 'UNTITLED_ENTRY';
    const route = String(entryObj.route || entryObj.hotlink || '/').trim();
    const updated = String(entryObj.updated || '').trim() || '2026-09-03';
    const created = String(entryObj.created || '').trim() || '2026-09-03';
    return {
      title,
      route,
      updated,
      created
    };
  });

  const cleanEntries = deduplicateEntries(normalizedEntries);

  const rawElements = (castDb.pageElements && typeof castDb.pageElements === 'object'
    ? castDb.pageElements
    : {}) as Record<string, unknown>;

  const cleanPageElements: PageElementsConfig = {
    headerBrand: String(rawElements.headerBrand ?? DEFAULT_PAGE_ELEMENTS.headerBrand),
    headerDbBadge: String(rawElements.headerDbBadge ?? DEFAULT_PAGE_ELEMENTS.headerDbBadge),
    tabRecentLabel: String(rawElements.tabRecentLabel ?? DEFAULT_PAGE_ELEMENTS.tabRecentLabel),
    tabResourcesLabel: String(rawElements.tabResourcesLabel ?? DEFAULT_PAGE_ELEMENTS.tabResourcesLabel),
    pageTitle: String(rawElements.pageTitle ?? DEFAULT_PAGE_ELEMENTS.pageTitle),
    versionBadge: String(rawElements.versionBadge ?? DEFAULT_PAGE_ELEMENTS.versionBadge),
    totalEntriesLabel: String(rawElements.totalEntriesLabel ?? DEFAULT_PAGE_ELEMENTS.totalEntriesLabel),
    terminalSecLabel: String(rawElements.terminalSecLabel ?? DEFAULT_PAGE_ELEMENTS.terminalSecLabel),
    footerLeftText: String(rawElements.footerLeftText ?? DEFAULT_PAGE_ELEMENTS.footerLeftText),
    footerCenterText: String(rawElements.footerCenterText ?? DEFAULT_PAGE_ELEMENTS.footerCenterText),
    footerRightText: String(rawElements.footerRightText ?? DEFAULT_PAGE_ELEMENTS.footerRightText)
  };

  return {
    catalogEntries: cleanEntries.length > 0 ? cleanEntries : INITIAL_APP_DATABASE.catalogEntries,
    pageElements: cleanPageElements
  };
}

export function loadSavedDatabase(): AppDatabaseSchema {
  if (typeof window === 'undefined') return INITIAL_APP_DATABASE;
  try {
    const saved = localStorage.getItem(DB_STORAGE_KEY);
    if (!saved) return INITIAL_APP_DATABASE;
    const parsed = JSON.parse(saved);
    const cleaned = sanitizeDatabase(parsed);
    // If duplicates were pruned or old extraneous keys existed, update localStorage immediately
    if (JSON.stringify(parsed) !== JSON.stringify(cleaned)) {
      saveDatabaseToStorage(cleaned);
    }
    return cleaned;
  } catch (e) {
    console.error('Failed to parse database from localStorage:', e);
    return INITIAL_APP_DATABASE;
  }
}

export function saveDatabaseToStorage(db: AppDatabaseSchema): void {
  if (typeof window === 'undefined') return;
  try {
    const cleanDb = sanitizeDatabase(db);
    localStorage.setItem(DB_STORAGE_KEY, JSON.stringify(cleanDb));
  } catch (e) {
    console.error('Failed to save database to localStorage:', e);
  }
}

export function clearSavedDatabase(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(DB_STORAGE_KEY);
  } catch (e) {
    console.error('Failed to clear database in localStorage:', e);
  }
}
