export interface CatalogEntry {
    id?: string
    title: string
    route: string
    updated: string
    created: string
}

export interface PageElementsConfig {
    headerBrand: string
    headerDbBadge: string
    tabRecentLabel: string
    tabResourcesLabel: string
    pageTitle: string
    versionBadge: string
    totalEntriesLabel: string
    terminalSecLabel: string
    footerLeftText: string
    footerCenterText: string
    footerRightText: string
}

export interface AppDatabaseSchema {
    catalogEntries: CatalogEntry[]
    pageElements: PageElementsConfig
}
