import React from 'react'
import { MASKS_TOC } from './tocData'
import type { TocEntry } from './tocData'

// Helper component for dotted leader rows
const LeaderEntry = ({
    title,
    page,
    isBox,
    indent,
}: {
    title: string
    page?: string | number
    isBox?: boolean
    indent?: number
    key?: React.Key
}) => {
    const paddingLeftClass = indent === 1 ? 'pl-4' : indent === 2 ? 'pl-8' : ''

    const handleClick = () => {
        if (page !== undefined) {
            const element = document.getElementById(`masks-page-${page}`)
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' })
            }
        }
    }

    return (
        <div
            className={`flex items-end justify-between text-[11px] leading-[1.4] font-mono select-text py-1 ${paddingLeftClass} ${page !== undefined ? 'cursor-pointer hover:bg-stone-200/50 rounded transition-colors' : ''}`}
            onClick={handleClick}
            role={page !== undefined ? 'button' : undefined}
            tabIndex={page !== undefined ? 0 : undefined}
            onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    handleClick()
                }
            }}>
            <span
                className={`${indent === 0 ? 'font-black text-black tracking-tight uppercase text-xs' : isBox ? 'text-stone-700 italic font-medium' : 'text-stone-800 font-medium'}`}>
                {indent === 0 ? '* ' : isBox ? 'o [Box] ' : '* '}
                {title}
            </span>
            {page !== undefined && (
                <>
                    <span className="border-b border-dotted border-stone-400 flex-grow mx-1 min-w-[8px] h-3"></span>
                    <span
                        className={`font-mono text-[11px] ${indent === 0 ? 'font-bold text-black' : 'text-stone-700'}`}>
                        {page}
                    </span>
                </>
            )}
        </div>
    )
}

// SVG symbols/sigils for the margin of the TOC page
const CultSigilsColumn = () => {
    return (
        <div className="hidden lg:flex flex-col items-center justify-between h-full py-6 w-14 border-l border-stone-300 pl-4 select-text">
            {/* Sigil 1: Bloody Tongue Symbol (ankh-like but with horns) */}
            <div className="flex flex-col items-center space-y-1">
                <svg
                    className="w-8 h-8 text-stone-900"
                    viewBox="0 0 40 40"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2">
                    <circle cx="20" cy="15" r="5" />
                    <path d="M15,8 Q20,3 25,8" />
                    <path d="M20,20 L20,32 M14,26 L26,26" />
                </svg>
                <span className="font-mono text-[8px] text-stone-500 uppercase tracking-widest text-center">
                    BLOODY TONGUE
                </span>
            </div>

            {/* Sigil 2: Black Pharaoh (hourglass/loop with cross) */}
            <div className="flex flex-col items-center space-y-1">
                <svg
                    className="w-8 h-8 text-stone-900"
                    viewBox="0 0 40 40"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2">
                    <path d="M15,10 C15,10 20,6 25,10 M20,10 L20,24 M13,24 L27,24 M20,24 L20,32 M15,32 L25,32" />
                    <circle cx="20" cy="17" r="3" fill="currentColor" />
                </svg>
                <span className="font-mono text-[8px] text-stone-500 uppercase tracking-widest text-center">
                    BLACK PHARAOH
                </span>
            </div>

            {/* Sigil 3: Sand Bat (upside down cross/wings) */}
            <div className="flex flex-col items-center space-y-1">
                <svg
                    className="w-8 h-8 text-stone-900"
                    viewBox="0 0 40 40"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2">
                    <path d="M20,8 L20,32 M12,14 L28,14 M16,24 L24,24" />
                    <path d="M12,14 C12,14 20,22 28,14" />
                </svg>
                <span className="font-mono text-[8px] text-stone-500 uppercase tracking-widest text-center">
                    SAND BAT
                </span>
            </div>

            {/* Sigil 4: Bloated Woman (loops / Chinese characters stylized) */}
            <div className="flex flex-col items-center space-y-1">
                <div className="font-serif text-sm font-black text-stone-900 leading-none"></div>
                <div className="font-serif text-sm font-black text-stone-900 leading-none"></div>
                <span className="font-mono text-[8px] text-stone-500 uppercase tracking-widest text-center">
                    BLOATED WOMAN
                </span>
            </div>
        </div>
    )
}

export default function TableOfContentsView() {
    // Split the TOC entries between Page 4 and Page 5
    // Page 4: From Introduction to Chapter 3: Cairo Conclusion (inclusive)
    const page4Entries = MASKS_TOC.slice(0, 58) // Up to page 108 (Conclusion)
    const page5Entries = MASKS_TOC.slice(58) // From Chapter 4 Kenya onwards

    return (
        <div
            id="masks-toc-two-page-container"
            className="space-y-12 select-text">
            {/* Inner visual instructions */}
            <div className="text-center font-mono text-xs text-stone-500 uppercase tracking-widest max-w-xl mx-auto border-y border-stone-300 py-3">
                OFFICIAL RULEBOOK REPLICA * COMPLETE TABLE OF CONTENTS
                <br />
                <span className="text-[10px] text-stone-400 font-normal">
                    Interactive links enabled. Click on any section to jump
                    directly to its page.
                </span>
            </div>

            <div
                id="masks-toc-grid"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 4 */}
                <div
                    id="masks-toc-page-sheet-4"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg min-h-[920px] flex flex-col justify-between"
                    style={{
                        backgroundImage:
                            'linear-gradient(rgba(0,0,0,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.015) 1px, transparent 1px)',
                        backgroundSize: '20px 20px',
                    }}>
                    {/* Xerox-style binding line shadow at center seam (right side of page 4) */}
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-l from-black/5 to-transparent"></div>

                    {/* Page Header */}
                    <div className="border-b-2 border-black pb-3 mb-6 flex justify-between items-end">
                        <span className="font-serif font-black text-2xl tracking-tighter text-black">
                            4
                        </span>
                        <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-black">
                            Table of Contents
                        </span>
                    </div>

                    {/* Page Content */}
                    <div className="flex-grow space-y-2">
                        {page4Entries.map((entry, idx) => (
                            <LeaderEntry
                                key={idx}
                                title={entry.title}
                                page={entry.page}
                                isBox={entry.isBox}
                                indent={entry.indent}
                            />
                        ))}
                    </div>

                    {/* Large Iconic Grunge Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-6 flex flex-col items-center">
                        <div className="font-serif text-2xl font-extrabold tracking-tighter uppercase text-stone-900">
                            MASKS OF NYARLATHOTEP
                        </div>
                        <div className="font-mono text-[9px] tracking-widest text-stone-500 uppercase mt-1">
                            CAMPAIGN HANDBOOK * PAGE 4
                        </div>
                    </div>
                </div>

                {/* PAGE 5 */}
                <div
                    id="masks-toc-page-sheet-5"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg min-h-[920px] flex flex-col justify-between"
                    style={{
                        backgroundImage:
                            'linear-gradient(rgba(0,0,0,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.015) 1px, transparent 1px)',
                        backgroundSize: '20px 20px',
                    }}>
                    {/* Xerox-style binding line shadow at center seam (left side of page 5) */}
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black/5 to-transparent"></div>

                    {/* Page Header */}
                    <div className="border-b-2 border-black pb-3 mb-6 flex justify-between items-end">
                        <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-black">
                            Table of Contents
                        </span>
                        <span className="font-serif font-black text-2xl tracking-tighter text-black">
                            5
                        </span>
                    </div>

                    {/* Page Content: Two sub-columns to fit the list + Cult Sigils */}
                    <div className="flex-grow flex gap-6 relative">
                        <div className="flex-grow space-y-2">
                            {page5Entries.map((entry, idx) => (
                                <LeaderEntry
                                    key={idx}
                                    title={entry.title}
                                    page={entry.page}
                                    isBox={entry.isBox}
                                    indent={entry.indent}
                                />
                            ))}
                        </div>
                        <CultSigilsColumn />
                    </div>

                    {/* Large Iconic Grunge Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-6 flex flex-col items-center">
                        <div className="font-serif text-2xl font-extrabold tracking-tighter uppercase text-stone-900">
                            MASKS OF NYARLATHOTEP
                        </div>
                        <div className="font-mono text-[9px] tracking-widest text-stone-500 uppercase mt-1">
                            CAMPAIGN HANDBOOK * PAGE 5
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
