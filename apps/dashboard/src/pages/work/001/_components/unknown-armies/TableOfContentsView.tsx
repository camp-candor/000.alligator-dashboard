import React from 'react'
import { TOC_PAGES } from './tocData'
import type { TocEntry } from './tocData'

const scrollToPage = (page: string | number) => {
    const element =
        document.getElementById(`ua-page-${page}`) ||
        document.getElementById(`ua-page-sheet-${page}`)
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
    }
}

// Helper component for dotted leader rows
const LeaderEntry = ({
    title,
    page,
    isBookTitle,
    isChapter,
    indent,
}: {
    title: string
    page?: string | number
    isBookTitle?: boolean
    isChapter?: boolean
    indent?: number
    key?: string | number
}) => {
    const paddingLeftClass =
        indent === 1
            ? 'pl-1.5'
            : indent === 2
              ? 'pl-3'
              : indent === 3
                ? 'pl-4.5'
                : ''

    if (isBookTitle) {
        return (
            <div className="mt-5 mb-2 font-serif font-black text-[11px] md:text-xs uppercase tracking-tight text-black border-b-2 border-black pb-1 select-text">
                {title}
            </div>
        )
    }

    return (
        <button
            onClick={() => page && scrollToPage(page)}
            className={`w-full flex items-end justify-between text-left text-[10px] leading-[1.35] font-mono select-text py-0.5 hover:bg-stone-200 hover:cursor-pointer transition-colors ${paddingLeftClass}`}>
            <span
                className={`${isChapter ? 'font-extrabold text-black tracking-tight' : 'text-stone-800 font-medium'}`}>
                {isChapter && ' '}
                {title}
            </span>
            {page !== undefined && (
                <>
                    <span className="border-b border-dotted border-stone-500 flex-grow mx-1 min-w-[8px] h-3"></span>
                    <span
                        className={`font-mono text-[10px] ${isChapter ? 'font-extrabold text-black' : 'text-stone-700'}`}>
                        {page}
                    </span>
                </>
            )}
        </button>
    )
}

// SVG Occult Sigils running down the margin of Page 5
const SigilsColumn = () => {
    return (
        <div className="hidden lg:flex flex-col items-center justify-between h-full py-8 w-14 border-l border-stone-300 pl-4 select-text">
            {/* Sigil 1: Network / Constellation */}
            <svg
                className="w-8 h-8 text-stone-800"
                viewBox="0 0 40 40"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5">
                <circle cx="10" cy="15" r="3" fill="currentColor" />
                <circle cx="30" cy="15" r="3" fill="currentColor" />
                <circle cx="20" cy="32" r="3" fill="currentColor" />
                <line x1="10" y1="15" x2="30" y2="15" />
                <line x1="10" y1="15" x2="20" y2="32" />
                <line x1="30" y1="15" x2="20" y2="32" />
                <path d="M20,15 L20,22" strokeDasharray="2,2" />
            </svg>

            {/* Sigil 2: Orbital Gyro */}
            <svg
                className="w-8 h-8 text-stone-800"
                viewBox="0 0 40 40"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5">
                <circle cx="20" cy="20" r="12" strokeDasharray="3,2" />
                <circle cx="20" cy="20" r="7" />
                <circle cx="20" cy="20" r="2" fill="currentColor" />
                <path d="M6,20 C10,12 30,12 34,20" />
                <path d="M6,20 C10,28 30,28 34,20" />
            </svg>

            {/* Sigil 3: Triple Crescent Stack */}
            <svg
                className="w-8 h-8 text-stone-800"
                viewBox="0 0 40 40"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5">
                <path
                    d="M12,12 C18,12 22,16 22,20 C22,24 18,28 12,28 C16,28 19,24 19,20 C19,16 16,12 12,12 Z"
                    fill="currentColor"
                />
                <path d="M20,8 C26,8 30,14 30,20 C30,26 26,32 20,32 C24,32 27,26 27,20 C27,14 24,8 20,8 Z" />
                <path d="M28,16 C32,16 34,18 34,20 C34,22 32,24 28,24 C30,24 31,22 31,20 C31,18 30,16 28,16 Z" />
            </svg>

            {/* Sigil 4: Hourglass / Crossed Compass */}
            <svg
                className="w-8 h-8 text-stone-800"
                viewBox="0 0 40 40"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5">
                <circle cx="20" cy="20" r="10" />
                <line x1="10" y1="10" x2="30" y2="30" />
                <line x1="30" y1="10" x2="10" y2="30" />
                <circle cx="10" cy="10" r="2" fill="currentColor" />
                <circle cx="30" cy="10" r="2" fill="currentColor" />
                <circle cx="10" cy="30" r="2" fill="currentColor" />
                <circle cx="30" cy="30" r="2" fill="currentColor" />
            </svg>

            {/* Sigil 5: Alchemical Venus with Loop */}
            <svg
                className="w-8 h-8 text-stone-800"
                viewBox="0 0 40 40"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5">
                <circle cx="20" cy="16" r="8" />
                <line x1="20" y1="24" x2="20" y2="34" />
                <line x1="15" y1="29" x2="25" y2="29" />
                <circle cx="20" cy="34" r="2.5" />
            </svg>

            {/* Sigil 6: Target Eye / Crosshair */}
            <svg
                className="w-8 h-8 text-stone-800"
                viewBox="0 0 40 40"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5">
                <circle cx="20" cy="20" r="12" />
                <line x1="5" y1="20" x2="35" y2="20" />
                <line x1="20" y1="5" x2="20" y2="35" />
                <path d="M12,12 L14,14" />
                <path d="M28,12 L26,14" />
                <path d="M12,28 L14,26" />
                <path d="M28,28 L26,26" />
                <circle cx="20" cy="20" r="3" fill="currentColor" />
            </svg>

            {/* Sigil 7: Crescent Moon and Intersecting Hooks */}
            <svg
                className="w-8 h-8 text-stone-800"
                viewBox="0 0 40 40"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5">
                <path d="M15,8 C22,8 28,14 28,20 C28,26 22,32 15,32 C20,29 23,25 23,20 C23,15 20,11 15,8 Z" />
                <path d="M10,20 L32,20" />
                <path d="M32,20 L28,15" />
                <path d="M32,20 L28,25" />
            </svg>

            {/* Sigil 8: Cluster of Nodes */}
            <svg
                className="w-8 h-8 text-stone-800"
                viewBox="0 0 40 40"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5">
                <circle cx="20" cy="20" r="10" strokeDasharray="2,3" />
                <circle cx="12" cy="15" r="2.5" fill="currentColor" />
                <circle cx="28" cy="15" r="2.5" fill="currentColor" />
                <circle cx="20" cy="10" r="2.5" fill="currentColor" />
                <circle cx="15" cy="28" r="2.5" fill="currentColor" />
                <circle cx="25" cy="28" r="2.5" fill="currentColor" />
            </svg>
        </div>
    )
}

export default function TableOfContentsView() {
    return (
        <div id="ua-toc-two-page-container" className="space-y-16 select-text">
            {/* Inner visual instructions */}
            <div className="text-center font-mono text-xs text-stone-500 uppercase tracking-widest max-w-xl mx-auto border-y border-stone-300 py-3">
                OFFICIAL RULEBOOK REPLICA * COMPLETE TABLE OF CONTENTS
                <br />
                <span className="text-[10px] text-stone-400 font-normal">
                    All sections are fully transcribed and highlighted standard
                    text. No interactivity.
                </span>
            </div>

            <div
                id="ua-toc-grid"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {TOC_PAGES.map((page, pIdx) => {
                    const isPageFour = page.pageNum === 4

                    return (
                        <div
                            id={`ua-toc-page-sheet-${page.pageNum}`}
                            key={pIdx}
                            className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg min-h-[900px] flex flex-col justify-between"
                            style={{
                                backgroundImage:
                                    'linear-gradient(rgba(0,0,0,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.015) 1px, transparent 1px)',
                                backgroundSize: '20px 20px',
                            }}>
                            {/* Xerox-style binding line shadow at center seam */}
                            <div
                                className={`absolute top-0 bottom-0 w-8 pointer-events-none bg-gradient-to-r opacity-[0.075] ${
                                    isPageFour
                                        ? 'right-0 from-transparent to-black'
                                        : 'left-0 from-black to-transparent'
                                }`}></div>

                            {/* Page Header */}
                            <div className="border-b-2 border-black pb-3 mb-6 flex justify-between items-end">
                                {isPageFour ? (
                                    <>
                                        <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                            4
                                        </span>
                                        <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-black">
                                            Table of Contents
                                        </span>
                                    </>
                                ) : (
                                    <>
                                        <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-black">
                                            Table of Contents
                                        </span>
                                        <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                            5
                                        </span>
                                    </>
                                )}
                            </div>

                            {/* Page Content: 3 columns layout */}
                            <div className="flex-grow flex gap-4 md:gap-6 relative">
                                {/* 3 columns map */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 flex-grow">
                                    {page.columns.map((column, colIdx) => (
                                        <div
                                            id={`ua-toc-page-${page.pageNum}-col-${colIdx}`}
                                            key={colIdx}
                                            className="space-y-1.5 min-w-0">
                                            {column.map((entry, entryIdx) => (
                                                <LeaderEntry
                                                    key={entryIdx}
                                                    title={entry.title}
                                                    page={entry.page}
                                                    isBookTitle={
                                                        entry.isBookTitle
                                                    }
                                                    isChapter={entry.isChapter}
                                                    indent={entry.indent}
                                                />
                                            ))}
                                        </div>
                                    ))}
                                </div>

                                {/* Vertical Occult Sigils strip on Page 5 only */}
                                {!isPageFour && <SigilsColumn />}
                            </div>

                            {/* Large Iconic Grunge Footer */}
                            <div className="border-t border-stone-300 pt-6 mt-8 flex flex-col items-center">
                                <div className="font-serif text-3xl font-extrabold tracking-tighter uppercase text-stone-900 select-text">
                                    UNKNOWN ARMIES
                                </div>
                                <div className="font-mono text-[9px] tracking-widest text-stone-500 uppercase mt-1">
                                    STREETS LEVEL SOURCE INDEX * PAGE{' '}
                                    {page.pageNum}
                                </div>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
