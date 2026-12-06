export interface WitnessStatement {
    name: string
    role: string
    text: string[]
}
export const WitnessStatement = {} as unknown

export interface RumorItem {
    text: string
}
export const RumorItem = {} as unknown

export interface RuleSection {
    title: string
    description: string
}
export const RuleSection = {} as unknown

export interface TableOfContentsItem {
    title: string
    page: number
    subsections?: { title: string; page: number }[]
}
export const TableOfContentsItem = {} as unknown

export interface TableOfContentsBook {
    bookTitle: string
    chapters: TableOfContentsItem[]
}
export const TableOfContentsBook = {} as unknown

export interface JournalEntry {
    date: string
    text: string
    clipping?: {
        title: string
        description: string
        meta?: string
    }
}
export const JournalEntry = {} as unknown

export interface StoryBeat {
    speaker?: string
    narrative: string
}
export const StoryBeat = {} as unknown
