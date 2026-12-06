import React from 'react'
import {
    CHAPTER_THREE_INTRO,
    OBSESSION_EXAMPLES,
    ADEPT_OBSESSION_EXAMPLES,
    YOUR_PASSIONS,
    YOUR_PERSONALITY,
    WHAT_CAN_YOU_DO,
    YOUR_SKILLS,
    BODY_SKILLS,
    SPEED_SKILLS,
    MIND_SKILLS,
    SOUL_SKILLS,
    UNSKILLED_ACTIONS,
    HOW_DO_YOU_CHANGE,
    SOMETHING_TO_THINK_ABOUT,
} from './conceptionData'

// @ts-expect-error - Expected error due to missing asset typing
import ThomasManningArtwork from './assets/images/artwork_thomas_manning_1782773653299.jpg'
// @ts-expect-error - Expected error due to missing asset typing
import PaulCarrickArtwork from './assets/images/artwork_paul_carrick_1782773663757.jpg'
// @ts-expect-error - Expected error due to missing asset typing
import SamuelArayaArtwork from './assets/images/artwork_samuel_araya_1782773674126.jpg'

// Inline High-fidelity SVG Sigils for margin decoration
const SigilA = () => (
    <svg
        className="w-8 h-8 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <circle cx="20" cy="20" r="12" strokeDasharray="3,2" />
        <circle cx="20" cy="20" r="6" />
        <line x1="20" y1="2" x2="20" y2="38" />
        <line x1="2" y1="20" x2="38" y2="20" />
    </svg>
)

const SigilB = () => (
    <svg
        className="w-8 h-8 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <path d="M10,12 L30,12 L20,32 Z" />
        <circle cx="20" cy="12" r="3" fill="currentColor" />
        <circle cx="10" cy="32" r="2" fill="currentColor" />
        <circle cx="30" cy="32" r="2" fill="currentColor" />
        <line x1="10" y1="32" x2="30" y2="32" />
    </svg>
)

const SigilC = () => (
    <svg
        className="w-8 h-8 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <circle cx="20" cy="20" r="10" />
        <path d="M12,12 C18,20 22,20 28,12" />
        <path d="M12,28 C18,20 22,20 28,28" />
        <circle cx="20" cy="20" r="2" fill="currentColor" />
    </svg>
)

const SigilD = () => (
    <svg
        className="w-8 h-8 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <rect x="10" y="10" width="20" height="20" strokeWidth="1.5" />
        <line x1="10" y1="10" x2="30" y2="30" strokeWidth="1" />
        <line x1="30" y1="10" x2="10" y2="30" strokeWidth="1" />
        <circle cx="20" cy="20" r="4" fill="currentColor" />
    </svg>
)

const SigilE = () => (
    <svg
        className="w-8 h-8 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <path d="M20,5 L35,20 L20,35 L5,20 Z" />
        <line x1="5" y1="20" x2="35" y2="20" />
        <line x1="20" y1="5" x2="20" y2="35" />
        <circle cx="20" cy="20" r="5" fill="white" />
        <circle cx="20" cy="20" r="2.5" fill="currentColor" />
    </svg>
)

const MarginSigilsColumn = () => (
    <div className="hidden lg:flex flex-col items-center justify-between h-full py-12 w-10 border-l border-stone-300 pl-4 select-text">
        <SigilA />
        <SigilB />
        <SigilC />
        <SigilD />
        <SigilE />
        <SigilA />
        <SigilB />
        <SigilC />
    </div>
)

export default function ConceptionView() {
    return (
        <div
            id="ua-conception-chapter-container"
            className="space-y-16 select-text">
            {/* Visual Header Strip */}
            <div className="text-center font-mono text-xs text-stone-500 uppercase tracking-widest max-w-xl mx-auto border-y border-stone-300 py-3">
                OFFICIAL RULEBOOK REPLICA * CHAPTER THREE: CONCEPTION
                <br />
                <span className="text-[10px] text-stone-400 font-normal">
                    All sections are fully transcribed and highlighted standard
                    text. No interactivity.
                </span>
            </div>

            {/* =========================================================================
          SPREAD 1: PAGES 30 & 31 (CONCEPTION INTRO & OBSESSION EXAMPLES)
          ========================================================================= */}
            <div
                id="ua-conception-spread-30-31"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 30 */}
                <div
                    id="ua-page-30"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1100px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.05]"></div>

                    <div>
                        {/* Page Header */}
                        <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                            <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                30
                            </span>
                            <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                BOOK ONE: THE SECRET NAMES OF STREETS
                            </span>
                        </div>

                        {/* Chapter Header Graphics */}
                        <div className="bg-black text-white p-6 mb-6 text-center select-text relative">
                            <div
                                className="absolute inset-0 opacity-10"
                                style={{
                                    backgroundImage:
                                        'radial-gradient(circle, white 10%, transparent 11%)',
                                    backgroundSize: '8px 8px',
                                }}></div>
                            <div className="text-xs font-mono tracking-widest opacity-80 uppercase mb-1">
                                {CHAPTER_THREE_INTRO.chapter}
                            </div>
                            <div className="text-4xl font-serif font-black tracking-tight uppercase">
                                {CHAPTER_THREE_INTRO.title}
                            </div>
                        </div>

                        {/* Content text */}
                        <div className="space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed">
                            {CHAPTER_THREE_INTRO.summary.map((p, idx) => (
                                <p
                                    key={idx}
                                    className="font-serif italic font-semibold text-stone-800 border-l-2 border-stone-500 pl-4 py-1">
                                    {p}
                                </p>
                            ))}

                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 pt-4 text-black">
                                {CHAPTER_THREE_INTRO.whoAreYou.header}
                            </h2>
                            {CHAPTER_THREE_INTRO.whoAreYou.paragraphs.map(
                                (p, idx) => (
                                    <p key={idx}>{p}</p>
                                ),
                            )}

                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 pt-4 text-black">
                                {CHAPTER_THREE_INTRO.yourObsession.header}
                            </h2>
                            {CHAPTER_THREE_INTRO.yourObsession.paragraphs.map(
                                (p, idx) => (
                                    <p key={idx}>{p}</p>
                                ),
                            )}

                            <h2 className="font-serif font-black text-sm tracking-tight uppercase bg-stone-200 px-2 py-1 inline-block text-black">
                                OBSESSION EXAMPLES
                            </h2>
                            <div className="space-y-3 pt-2">
                                {OBSESSION_EXAMPLES.slice(0, 4).map(
                                    (ex, idx) => (
                                        <div
                                            key={idx}
                                            className="pl-2 border-l border-stone-400">
                                            <strong className="font-serif font-bold text-black">
                                                {ex.title}.
                                            </strong>{' '}
                                            {ex.description}
                                        </div>
                                    ),
                                )}
                                <p className="text-stone-500 italic text-xs">
                                    ...continued on next page
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 30</span>
                    </div>
                </div>

                {/* PAGE 31 */}
                <div
                    id="ua-page-31"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1100px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.05]"></div>

                    <div className="flex-grow flex gap-4 md:gap-6">
                        <div className="flex-grow space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed">
                            {/* Page Header */}
                            <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                                <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                    CHAPTER THREE: CONCEPTION
                                </span>
                                <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                    31
                                </span>
                            </div>

                            {/* Continued examples */}
                            <div className="space-y-3">
                                {OBSESSION_EXAMPLES.slice(4).map((ex, idx) => (
                                    <div
                                        key={idx}
                                        className="pl-2 border-l border-stone-400">
                                        <strong className="font-serif font-bold text-black">
                                            {ex.title}.
                                        </strong>{' '}
                                        {ex.description}
                                    </div>
                                ))}
                            </div>

                            {/* Adept Obsession Examples */}
                            <h2 className="font-serif font-black text-sm tracking-tight uppercase bg-black text-white px-2 py-1 inline-block">
                                ADEPT OBSESSION EXAMPLES
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                                {ADEPT_OBSESSION_EXAMPLES.map((ex, idx) => (
                                    <div
                                        key={idx}
                                        className="text-xs pl-2 border-l-2 border-stone-800">
                                        <strong className="font-serif font-bold text-black text-[11px] block">
                                            {ex.title}
                                        </strong>
                                        <span className="text-stone-700">
                                            {ex.description}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            {/* Your Passions & The Fear Passion */}
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 pt-4 text-black">
                                {YOUR_PASSIONS.header}
                            </h2>
                            {YOUR_PASSIONS.paragraphs
                                .slice(0, 3)
                                .map((p, idx) => (
                                    <p key={idx} className="text-xs">
                                        {p}
                                    </p>
                                ))}
                            <div className="bg-stone-100 p-3 border border-stone-300 text-xs text-stone-800 space-y-1">
                                {YOUR_PASSIONS.paragraphs
                                    .slice(3)
                                    .map((p, idx) => (
                                        <p key={idx}>{p}</p>
                                    ))}
                            </div>

                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 pt-4 text-black">
                                {YOUR_PASSIONS.fearPassion.header}
                            </h2>
                            {YOUR_PASSIONS.fearPassion.paragraphs.map(
                                (p, idx) => (
                                    <p key={idx} className="text-xs">
                                        {p}
                                    </p>
                                ),
                            )}
                        </div>

                        {/* Side column of sigils */}
                        <MarginSigilsColumn />
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 31</span>
                    </div>
                </div>
            </div>

            {/* =========================================================================
          SPREAD 2: PAGES 32 & 33 (THE CHARACTER SHEETS - PAGE 1 & 2)
          ========================================================================= */}
            <div
                id="ua-conception-spread-32-33"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 32 - Character Sheet Front */}
                <div
                    id="ua-page-32"
                    className="border-4 border-black bg-[#FAF8F2] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1100px]">
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.05]"></div>

                    <div>
                        {/* Sheet Page Header */}
                        <div className="flex justify-between items-end border-b-4 border-black pb-2 mb-6">
                            <span className="font-mono text-[10px] font-bold text-black uppercase">
                                PERSONALITY
                            </span>
                            <div className="text-center">
                                <span className="font-serif font-black text-xl tracking-tighter uppercase text-black block leading-none">
                                    UNKNOWN ARMIES
                                </span>
                                <span className="font-mono text-[9px] tracking-widest text-stone-600 uppercase">
                                    YOUR NAME _______________________________
                                </span>
                            </div>
                            <span className="font-mono text-[10px] font-bold text-black uppercase">
                                SUMMARY
                            </span>
                        </div>

                        {/* Obsession Field */}
                        <div className="border-2 border-black p-2 bg-stone-100 mb-6 font-mono text-xs">
                            <span className="font-bold">YOUR OBSESSION:</span>{' '}
                            __________________________________________________________________________
                        </div>

                        {/* Passions Triad Row */}
                        <div className="grid grid-cols-3 gap-2 mb-6">
                            <div className="border-2 border-black p-2 font-mono text-[10px] min-h-[80px]">
                                <div className="bg-black text-white px-1 py-0.5 text-center font-bold mb-2">
                                    RAGE STIMULUS
                                </div>
                                <div className="border-b border-stone-400 h-5"></div>
                                <div className="border-b border-stone-400 h-5"></div>
                            </div>
                            <div className="border-2 border-black p-2 font-mono text-[10px] min-h-[80px]">
                                <div className="bg-black text-white px-1 py-0.5 text-center font-bold mb-2">
                                    FEAR STIMULUS
                                </div>
                                <div className="border-b border-stone-400 h-5"></div>
                                <div className="border-b border-stone-400 h-5"></div>
                            </div>
                            <div className="border-2 border-black p-2 font-mono text-[10px] min-h-[80px]">
                                <div className="bg-black text-white px-1 py-0.5 text-center font-bold mb-2">
                                    NOBLE STIMULUS
                                </div>
                                <div className="border-b border-stone-400 h-5"></div>
                                <div className="border-b border-stone-400 h-5"></div>
                            </div>
                        </div>

                        {/* Stats & Skills Layout Grid */}
                        <div className="grid grid-cols-2 gap-4 mb-6">
                            {/* Left Column: Body and Speed */}
                            <div className="space-y-4">
                                <div className="border-2 border-black p-3 bg-stone-50">
                                    <div className="flex justify-between items-center border-b border-black pb-1 mb-2">
                                        <strong className="font-serif font-extrabold text-sm text-black">
                                            BODY
                                        </strong>
                                        <span className="border border-black w-10 h-6 bg-white font-mono text-xs flex items-center justify-center">
                                            ______
                                        </span>
                                    </div>
                                    <div className="space-y-1.5 font-mono text-[10px]">
                                        <div className="flex justify-between">
                                            <span>
                                                [ ] General Athletics (free)
                                            </span>
                                            <span>15%</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>[ ] Struggle (free)</span>
                                            <span>15%</span>
                                        </div>
                                        <div className="border-b border-stone-300 h-4"></div>
                                        <div className="border-b border-stone-300 h-4"></div>
                                        <div className="border-b border-stone-300 h-4"></div>
                                    </div>
                                </div>

                                <div className="border-2 border-black p-3 bg-stone-50">
                                    <div className="flex justify-between items-center border-b border-black pb-1 mb-2">
                                        <strong className="font-serif font-extrabold text-sm text-black">
                                            SPEED
                                        </strong>
                                        <span className="border border-black w-10 h-6 bg-white font-mono text-xs flex items-center justify-center">
                                            ______
                                        </span>
                                    </div>
                                    <div className="space-y-1.5 font-mono text-[10px]">
                                        <div className="flex justify-between">
                                            <span>[ ] Dodge (free)</span>
                                            <span>15%</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>[ ] Driving (free)</span>
                                            <span>15%</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>[ ] Initiative (free)</span>
                                            <span>1/2 Speed</span>
                                        </div>
                                        <div className="border-b border-stone-300 h-4"></div>
                                        <div className="border-b border-stone-300 h-4"></div>
                                    </div>
                                </div>
                            </div>

                            {/* Right Column: Mind and Soul */}
                            <div className="space-y-4">
                                <div className="border-2 border-black p-3 bg-stone-50">
                                    <div className="flex justify-between items-center border-b border-black pb-1 mb-2">
                                        <strong className="font-serif font-extrabold text-sm text-black">
                                            MIND
                                        </strong>
                                        <span className="border border-black w-10 h-6 bg-white font-mono text-xs flex items-center justify-center">
                                            ______
                                        </span>
                                    </div>
                                    <div className="space-y-1.5 font-mono text-[10px]">
                                        <div className="flex justify-between">
                                            <span>
                                                [ ] General Education (free)
                                            </span>
                                            <span>15%</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>[ ] Notice (free)</span>
                                            <span>15%</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>[ ] Conceal (free)</span>
                                            <span>15%</span>
                                        </div>
                                        <div className="border-b border-stone-300 h-4"></div>
                                        <div className="border-b border-stone-300 h-4"></div>
                                    </div>
                                </div>

                                <div className="border-2 border-black p-3 bg-stone-50">
                                    <div className="flex justify-between items-center border-b border-black pb-1 mb-2">
                                        <strong className="font-serif font-extrabold text-sm text-black">
                                            SOUL
                                        </strong>
                                        <span className="border border-black w-10 h-6 bg-white font-mono text-xs flex items-center justify-center">
                                            ______
                                        </span>
                                    </div>
                                    <div className="space-y-1.5 font-mono text-[10px]">
                                        <div className="flex justify-between">
                                            <span>[ ] Charm (free)</span>
                                            <span>15%</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>[ ] Lying (free)</span>
                                            <span>15%</span>
                                        </div>
                                        <div className="border-b border-stone-300 h-4"></div>
                                        <div className="border-b border-stone-300 h-4"></div>
                                        <div className="border-b border-stone-300 h-4"></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Madness Meters Block */}
                        <div className="border-2 border-black p-3 bg-stone-200 font-mono text-[10px] mb-6">
                            <strong className="font-serif text-xs font-black block border-b border-black pb-1 mb-2">
                                MADNESS METERS
                            </strong>
                            <div className="space-y-1.5">
                                {[
                                    'VIOLENCE',
                                    'THE UNNATURAL',
                                    'HELPLESSNESS',
                                    'ISOLATION',
                                    'SELF',
                                ].map((m, mIdx) => (
                                    <div
                                        key={mIdx}
                                        className="grid grid-cols-12 gap-1 items-center">
                                        <span className="col-span-3 font-bold">
                                            {m}
                                        </span>
                                        <span className="col-span-1 text-right">
                                            Hardened:
                                        </span>
                                        <div className="col-span-3 flex space-x-1">
                                            {[1, 2, 3, 4, 5].map((n) => (
                                                <span
                                                    key={n}
                                                    className="w-3.5 h-3.5 border border-black bg-white flex items-center justify-center text-[8px] font-bold"></span>
                                            ))}
                                        </div>
                                        <span className="col-span-1 text-right">
                                            Failed:
                                        </span>
                                        <div className="col-span-3 flex space-x-1">
                                            {[1, 2, 3, 4, 5].map((n) => (
                                                <span
                                                    key={n}
                                                    className="w-3.5 h-3.5 border border-black bg-white flex items-center justify-center text-[8px] font-bold"></span>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Notes Section Lined Blocks */}
                        <div className="border-2 border-black p-3 font-mono text-[10px]">
                            <strong className="font-serif text-xs font-black block border-b border-black pb-1 mb-2">
                                NOTES - ITEMS - MAGICK
                            </strong>
                            <div className="grid grid-cols-3 gap-4">
                                {[1, 2, 3].map((col) => (
                                    <div key={col} className="space-y-3">
                                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(
                                            (row) => (
                                                <div
                                                    key={row}
                                                    className="border-b border-stone-400 h-4"></div>
                                            ),
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[9px] font-mono text-stone-500">
                        <span>
                            Unknown Armies is (c)2002 and (TM) Greg Stolze &
                            John Tynes. Personal replication copy.
                        </span>
                        <span>PAGE 32</span>
                    </div>
                </div>

                {/* PAGE 33 - Character Sheet Back */}
                <div
                    id="ua-page-33"
                    className="border-4 border-black bg-[#FAF8F2] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1100px]">
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.05]"></div>

                    <div>
                        {/* Sheet Page Header Back */}
                        <div className="flex justify-between items-end border-b-4 border-black pb-2 mb-6">
                            <span className="font-mono text-[10px] font-bold text-black uppercase">
                                TRIGGER EVENT
                            </span>
                            <div className="text-center">
                                <span className="font-serif font-black text-xl tracking-tighter uppercase text-black block leading-none">
                                    UNKNOWN ARMIES
                                </span>
                                <span className="font-mono text-[9px] tracking-widest text-stone-600 uppercase">
                                    SCHOOL OR ARCHETYPE _______________________
                                </span>
                            </div>
                            <span className="font-mono text-[10px] font-bold text-black uppercase">
                                CABAL NOTES
                            </span>
                        </div>

                        {/* Taboos Field */}
                        <div className="border-2 border-black p-2 bg-stone-100 mb-6 font-mono text-xs">
                            <span className="font-bold">TABOOS:</span>{' '}
                            __________________________________________________________________________
                        </div>

                        {/* Firearms & Hand-to-Hand Weapons grids side-by-side */}
                        <div className="grid grid-cols-2 gap-4 mb-6 font-mono text-[9px]">
                            {/* Firearms */}
                            <div className="border-2 border-black p-2">
                                <strong className="font-serif text-[10px] font-bold block border-b border-black pb-0.5 mb-1 text-black">
                                    FIREARMS
                                </strong>
                                <div className="grid grid-cols-4 gap-1 font-bold border-b border-stone-400 pb-1 mb-1">
                                    <span>NAME</span>
                                    <span>CALIBER</span>
                                    <span>CAPACITY</span>
                                    <span>MAX DMG</span>
                                </div>
                                {[1, 2, 3, 4, 5].map((idx) => (
                                    <div
                                        key={idx}
                                        className="grid grid-cols-4 gap-1 h-5 border-b border-stone-200">
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                    </div>
                                ))}
                            </div>

                            {/* Hand-to-Hand Weapons */}
                            <div className="border-2 border-black p-2">
                                <strong className="font-serif text-[10px] font-bold block border-b border-black pb-0.5 mb-1 text-black">
                                    HAND-TO-HAND WEAPONS
                                </strong>
                                <div className="grid grid-cols-2 gap-1 font-bold border-b border-stone-400 pb-1 mb-1">
                                    <span>NAME</span>
                                    <span>DAMAGE BONUS</span>
                                </div>
                                {[1, 2, 3, 4, 5].map((idx) => (
                                    <div
                                        key={idx}
                                        className="grid grid-cols-2 gap-1 h-5 border-b border-stone-200">
                                        <span></span>
                                        <span></span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Rituals & Artifacts grids side-by-side */}
                        <div className="grid grid-cols-2 gap-4 mb-6 font-mono text-[9px]">
                            {/* Rituals */}
                            <div className="border-2 border-black p-2">
                                <strong className="font-serif text-[10px] font-bold block border-b border-black pb-0.5 mb-1 text-black">
                                    RITUALS
                                </strong>
                                <div className="grid grid-cols-3 gap-1 font-bold border-b border-stone-400 pb-1 mb-1">
                                    <span>NAME</span>
                                    <span>PWR LEVEL</span>
                                    <span>CHARGE COST</span>
                                </div>
                                {[1, 2, 3, 4].map((idx) => (
                                    <div
                                        key={idx}
                                        className="grid grid-cols-3 gap-1 h-5 border-b border-stone-200">
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                    </div>
                                ))}
                            </div>

                            {/* Artifacts */}
                            <div className="border-2 border-black p-2">
                                <strong className="font-serif text-[10px] font-bold block border-b border-black pb-0.5 mb-1 text-black">
                                    ARTIFACTS
                                </strong>
                                <div className="grid grid-cols-2 gap-1 font-bold border-b border-stone-400 pb-1 mb-1">
                                    <span>NAME</span>
                                    <span>POWER LEVEL</span>
                                </div>
                                {[1, 2, 3, 4].map((idx) => (
                                    <div
                                        key={idx}
                                        className="grid grid-cols-2 gap-1 h-5 border-b border-stone-200">
                                        <span></span>
                                        <span></span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Lower notes lines */}
                        <div className="border-2 border-black p-3 font-mono text-[10px]">
                            <strong className="font-serif text-xs font-black block border-b border-black pb-1 mb-2">
                                NOTES - ITEMS - MAGICK
                            </strong>
                            <div className="grid grid-cols-1 gap-1">
                                {[
                                    1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13,
                                    14, 15,
                                ].map((row) => (
                                    <div
                                        key={row}
                                        className="border-b border-stone-300 h-4"></div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[9px] font-mono text-stone-500">
                        <span>
                            Unknown Armies is (c)2002 and (TM) Greg Stolze &
                            John Tynes. Character sheet backup.
                        </span>
                        <span>PAGE 33</span>
                    </div>
                </div>
            </div>

            {/* =========================================================================
          SPREAD 3: PAGES 34 & 35 (PASSION EXAMPLES & PERSONALITY ROLE MODELS)
          ========================================================================= */}
            <div
                id="ua-conception-spread-34-35"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 34 */}
                <div
                    id="ua-page-34"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1100px]">
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.05]"></div>

                    <div>
                        <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                            <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                34
                            </span>
                            <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                BOOK ONE: THE SECRET NAMES OF STREETS
                            </span>
                        </div>

                        <div className="space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed">
                            <p className="text-stone-500 italic text-xs border-b border-stone-300 pb-1">
                                ...continued from p. 31 (Fear Passion Examples)
                            </p>
                            <div className="space-y-3">
                                {YOUR_PASSIONS.fearPassion.examples.map(
                                    (ex, idx) => (
                                        <div
                                            key={idx}
                                            className="pl-2 border-l border-stone-400">
                                            <strong className="font-serif font-bold text-black">
                                                {ex.title}.
                                            </strong>{' '}
                                            {ex.description}
                                        </div>
                                    ),
                                )}
                            </div>

                            {/* The Rage Passion */}
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 pt-4 text-black">
                                {YOUR_PASSIONS.ragePassion.header}
                            </h2>
                            {YOUR_PASSIONS.ragePassion.paragraphs.map(
                                (p, idx) => (
                                    <p key={idx}>{p}</p>
                                ),
                            )}

                            <h3 className="font-serif font-bold text-xs uppercase tracking-wider bg-stone-200 px-2 py-0.5 inline-block text-black">
                                RAGE PASSION EXAMPLES
                            </h3>
                            <div className="space-y-3 pt-1">
                                {YOUR_PASSIONS.ragePassion.examples.map(
                                    (ex, idx) => (
                                        <div
                                            key={idx}
                                            className="pl-2 border-l border-stone-400">
                                            <strong className="font-serif font-bold text-black">
                                                {ex.title}.
                                            </strong>{' '}
                                            {ex.description}
                                        </div>
                                    ),
                                )}
                            </div>

                            {/* The Noble Passion */}
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 pt-4 text-black">
                                {YOUR_PASSIONS.noblePassion.header}
                            </h2>
                            {YOUR_PASSIONS.noblePassion.paragraphs.map(
                                (p, idx) => (
                                    <p key={idx}>{p}</p>
                                ),
                            )}
                        </div>
                    </div>

                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 34</span>
                    </div>
                </div>

                {/* PAGE 35 */}
                <div
                    id="ua-page-35"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1100px]">
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.05]"></div>

                    <div className="flex-grow flex gap-4 md:gap-6">
                        <div className="flex-grow space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed">
                            <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                                <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                    CHAPTER THREE: CONCEPTION
                                </span>
                                <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                    35
                                </span>
                            </div>

                            <strong className="font-serif text-xs block bg-stone-100 p-2 border border-stone-300">
                                NOBLE PASSION EXAMPLES (cont):
                            </strong>
                            <div className="space-y-3">
                                {YOUR_PASSIONS.noblePassion.examples.map(
                                    (ex, idx) => (
                                        <div
                                            key={idx}
                                            className="pl-2 border-l border-stone-400 text-xs">
                                            <strong className="font-serif font-bold text-black">
                                                {ex.title}.
                                            </strong>{' '}
                                            {ex.description}
                                        </div>
                                    ),
                                )}
                            </div>

                            {/* Your Personality */}
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 pt-4 text-black">
                                {YOUR_PERSONALITY.header}
                            </h2>
                            {YOUR_PERSONALITY.paragraphs.map((p, idx) => (
                                <p key={idx}>{p}</p>
                            ))}

                            <h3 className="font-serif font-black text-xs uppercase bg-black text-white px-2 py-0.5 inline-block">
                                ROLE MODEL PERSONALITY EXAMPLES
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                                {YOUR_PERSONALITY.roleModels.map((ex, idx) => (
                                    <div
                                        key={idx}
                                        className="text-xs pl-2 border-l border-stone-800">
                                        <strong className="font-serif font-bold text-black block">
                                            {ex.title}
                                        </strong>
                                        <span className="text-stone-700">
                                            {ex.description}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <h3 className="font-serif font-black text-xs uppercase bg-black text-white px-2 py-0.5 inline-block mt-4">
                                ZODIAC PERSONALITY EXAMPLES
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-2 pt-1 text-[11px] leading-tight">
                                {YOUR_PERSONALITY.zodiac.map((ex, idx) => (
                                    <div
                                        key={idx}
                                        className="bg-stone-50 p-1.5 border border-stone-200">
                                        <strong className="font-serif font-bold text-black block">
                                            {ex.title}
                                        </strong>
                                        <span className="text-stone-600">
                                            {ex.description}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <h3 className="font-serif font-black text-xs uppercase bg-black text-white px-2 py-0.5 inline-block mt-4">
                                POP CULTURE PERSONALITY EXAMPLES
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                                {YOUR_PERSONALITY.popCulture.map((ex, idx) => (
                                    <div
                                        key={idx}
                                        className="text-xs pl-2 border-l border-stone-800">
                                        <strong className="font-serif font-bold text-black block">
                                            {ex.title}
                                        </strong>
                                        <span className="text-stone-700">
                                            {ex.description}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            {/* What Can You Do */}
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 pt-4 text-black">
                                {WHAT_CAN_YOU_DO.header}
                            </h2>
                            {WHAT_CAN_YOU_DO.paragraphs.map((p, idx) => (
                                <p
                                    key={idx}
                                    className="whitespace-pre-line font-mono text-xs bg-stone-100 p-2 border border-stone-300">
                                    {p}
                                </p>
                            ))}
                        </div>

                        <MarginSigilsColumn />
                    </div>

                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 35</span>
                    </div>
                </div>
            </div>

            {/* =========================================================================
          SPREAD 4: PAGES 36 & 37 (THE BODY & SPEED STATS + THOMAS MANNING ARTWORK)
          ========================================================================= */}
            <div
                id="ua-conception-spread-36-37"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 36 */}
                <div
                    id="ua-page-36"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1100px]">
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.05]"></div>

                    <div>
                        <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                            <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                36
                            </span>
                            <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                BOOK ONE: THE SECRET NAMES OF STREETS
                            </span>
                        </div>

                        <div className="space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed">
                            <p className="border-l-4 border-black pl-4 py-1 italic font-semibold">
                                {WHAT_CAN_YOU_DO.skillsIntro[0]}
                            </p>

                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 pt-4 text-black">
                                YOUR STATS
                            </h2>
                            {WHAT_CAN_YOU_DO.yourStatsIntro.map((p, idx) => (
                                <p key={idx}>{p}</p>
                            ))}

                            {/* The Body Stat */}
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 pt-4 text-black">
                                {WHAT_CAN_YOU_DO.body.header}
                            </h2>
                            <p>{WHAT_CAN_YOU_DO.body.description}</p>

                            <h3 className="font-mono text-xs font-bold uppercase tracking-wider bg-black text-white px-2 py-0.5 inline-block">
                                WHAT BODY MEANS
                            </h3>
                            <div className="space-y-1 bg-stone-100 p-3 border border-stone-300 font-mono text-[11px] leading-snug">
                                {WHAT_CAN_YOU_DO.body.levels.map((lvl, idx) => (
                                    <div
                                        key={idx}
                                        className="grid grid-cols-12 gap-1 border-b border-stone-200 pb-1">
                                        <span className="col-span-2 font-bold text-black">
                                            {lvl.range}
                                        </span>
                                        <span className="col-span-10 text-stone-800">
                                            {lvl.description}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            {/* Body & Wound Points */}
                            <h3 className="font-serif font-black text-sm tracking-tight uppercase bg-stone-200 px-2 py-0.5 inline-block text-black">
                                {WHAT_CAN_YOU_DO.body.wounds.header}
                            </h3>
                            {WHAT_CAN_YOU_DO.body.wounds.paragraphs.map(
                                (p, idx) => (
                                    <p key={idx} className="text-xs">
                                        {p}
                                    </p>
                                ),
                            )}
                        </div>
                    </div>

                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 36</span>
                    </div>
                </div>

                {/* PAGE 37 */}
                <div
                    id="ua-page-37"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1100px]">
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.05]"></div>

                    <div className="flex-grow flex gap-4 md:gap-6">
                        <div className="flex-grow space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed">
                            <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                                <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                    CHAPTER THREE: CONCEPTION
                                </span>
                                <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                    37
                                </span>
                            </div>

                            {/* The Speed Stat */}
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 pt-2 text-black">
                                {WHAT_CAN_YOU_DO.speed.header}
                            </h2>
                            <p className="text-xs">
                                {WHAT_CAN_YOU_DO.speed.description}
                            </p>

                            <h3 className="font-mono text-[10px] font-bold uppercase bg-black text-white px-2 py-0.5 inline-block">
                                WHAT SPEED MEANS
                            </h3>
                            <div className="space-y-1 bg-stone-100 p-2.5 border border-stone-300 font-mono text-[10px] leading-snug">
                                {WHAT_CAN_YOU_DO.speed.levels.map(
                                    (lvl, idx) => (
                                        <div
                                            key={idx}
                                            className="grid grid-cols-12 gap-1 border-b border-stone-200 pb-0.5">
                                            <span className="col-span-2 font-bold text-black">
                                                {lvl.range}
                                            </span>
                                            <span className="col-span-10 text-stone-800">
                                                {lvl.description}
                                            </span>
                                        </div>
                                    ),
                                )}
                            </div>

                            {/* The Mind Stat */}
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 pt-2 text-black">
                                {WHAT_CAN_YOU_DO.mind.header}
                            </h2>
                            <p className="text-xs">
                                {WHAT_CAN_YOU_DO.mind.description}
                            </p>

                            <h3 className="font-mono text-[10px] font-bold uppercase bg-black text-white px-2 py-0.5 inline-block">
                                WHAT MIND MEANS
                            </h3>
                            <div className="space-y-1 bg-stone-100 p-2.5 border border-stone-300 font-mono text-[10px] leading-snug">
                                {WHAT_CAN_YOU_DO.mind.levels
                                    .slice(0, 4)
                                    .map((lvl, idx) => (
                                        <div
                                            key={idx}
                                            className="grid grid-cols-12 gap-1 border-b border-stone-200 pb-0.5">
                                            <span className="col-span-2 font-bold text-black">
                                                {lvl.range}
                                            </span>
                                            <span className="col-span-10 text-stone-800">
                                                {lvl.description}
                                            </span>
                                        </div>
                                    ))}
                                <p className="text-stone-500 italic text-[9px]">
                                    ...continued on next page
                                </p>
                            </div>

                            {/* Thomas Manning Creepy Chest Artwork */}
                            <div className="border-2 border-black p-1 bg-white shadow mt-4">
                                <img
                                    src={ThomasManningArtwork}
                                    alt="Creepy chest illustration with roots and veins by Thomas Manning"
                                    className="w-full h-auto max-h-[220px] object-cover filter grayscale contrast-125"
                                    referrerPolicy="no-referrer"
                                />
                                <div className="text-[9px] font-mono text-stone-500 text-center mt-1 uppercase">
                                    Artwork by Thomas Manning
                                </div>
                            </div>
                        </div>

                        <MarginSigilsColumn />
                    </div>

                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 37</span>
                    </div>
                </div>
            </div>

            {/* =========================================================================
          SPREAD 5: PAGES 38 & 39 (MIND/SOUL STATS & THE SKILLS ENGINE)
          ========================================================================= */}
            <div
                id="ua-conception-spread-38-39"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 38 */}
                <div
                    id="ua-page-38"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1100px]">
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.05]"></div>

                    <div>
                        <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                            <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                38
                            </span>
                            <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                BOOK ONE: THE SECRET NAMES OF STREETS
                            </span>
                        </div>

                        <div className="space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed">
                            <strong className="font-serif text-xs block bg-stone-100 p-2 border border-stone-300">
                                WHAT MIND MEANS (cont):
                            </strong>
                            <div className="space-y-1 bg-stone-100 p-2.5 border border-stone-300 font-mono text-[10px] leading-snug">
                                {WHAT_CAN_YOU_DO.mind.levels
                                    .slice(4)
                                    .map((lvl, idx) => (
                                        <div
                                            key={idx}
                                            className="grid grid-cols-12 gap-1 border-b border-stone-200 pb-0.5">
                                            <span className="col-span-2 font-bold text-black">
                                                {lvl.range}
                                            </span>
                                            <span className="col-span-10 text-stone-800">
                                                {lvl.description}
                                            </span>
                                        </div>
                                    ))}
                            </div>

                            {/* Mind & Madness Meters */}
                            <h3 className="font-serif font-black text-sm tracking-tight uppercase bg-stone-200 px-2 py-0.5 inline-block text-black">
                                {WHAT_CAN_YOU_DO.mind.madness.header}
                            </h3>
                            {WHAT_CAN_YOU_DO.mind.madness.paragraphs.map(
                                (p, idx) => (
                                    <p key={idx} className="text-xs">
                                        {p}
                                    </p>
                                ),
                            )}

                            {/* The Soul Stat */}
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 pt-2 text-black">
                                {WHAT_CAN_YOU_DO.soul.header}
                            </h2>
                            <p className="text-xs">
                                {WHAT_CAN_YOU_DO.soul.description}
                            </p>

                            <h3 className="font-mono text-[10px] font-bold uppercase bg-black text-white px-2 py-0.5 inline-block">
                                WHAT SOUL MEANS
                            </h3>
                            <div className="space-y-1 bg-stone-100 p-2.5 border border-stone-300 font-mono text-[10px] leading-snug">
                                {WHAT_CAN_YOU_DO.soul.levels
                                    .slice(0, 4)
                                    .map((lvl, idx) => (
                                        <div
                                            key={idx}
                                            className="grid grid-cols-12 gap-1 border-b border-stone-200 pb-0.5">
                                            <span className="col-span-2 font-bold text-black">
                                                {lvl.range}
                                            </span>
                                            <span className="col-span-10 text-stone-800">
                                                {lvl.description}
                                            </span>
                                        </div>
                                    ))}
                                <p className="text-stone-500 italic text-[9px]">
                                    ...continued on next page
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 38</span>
                    </div>
                </div>

                {/* PAGE 39 */}
                <div
                    id="ua-page-39"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1100px]">
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.05]"></div>

                    <div className="flex-grow flex gap-4 md:gap-6">
                        <div className="flex-grow space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed">
                            <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                                <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                    CHAPTER THREE: CONCEPTION
                                </span>
                                <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                    39
                                </span>
                            </div>

                            <strong className="font-serif text-xs block bg-stone-100 p-2 border border-stone-300">
                                WHAT SOUL MEANS (cont):
                            </strong>
                            <div className="space-y-1 bg-stone-100 p-2.5 border border-stone-300 font-mono text-[10px] leading-snug">
                                {WHAT_CAN_YOU_DO.soul.levels
                                    .slice(4)
                                    .map((lvl, idx) => (
                                        <div
                                            key={idx}
                                            className="grid grid-cols-12 gap-1 border-b border-stone-200 pb-0.5">
                                            <span className="col-span-2 font-bold text-black">
                                                {lvl.range}
                                            </span>
                                            <span className="col-span-10 text-stone-800">
                                                {lvl.description}
                                            </span>
                                        </div>
                                    ))}
                            </div>

                            {/* Soul and Adepts & Avatars */}
                            <h3 className="font-serif font-black text-sm tracking-tight uppercase bg-stone-200 px-2 py-0.5 inline-block text-black">
                                {WHAT_CAN_YOU_DO.soul.adeptsAvatars.header}
                            </h3>
                            {WHAT_CAN_YOU_DO.soul.adeptsAvatars.paragraphs.map(
                                (p, idx) => (
                                    <p key={idx} className="text-xs">
                                        {p}
                                    </p>
                                ),
                            )}

                            {/* Your Skills */}
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 pt-2 text-black">
                                {YOUR_SKILLS.header}
                            </h2>
                            {YOUR_SKILLS.paragraphs
                                .slice(0, 5)
                                .map((p, idx) => (
                                    <p key={idx} className="text-xs">
                                        {p}
                                    </p>
                                ))}
                            <div className="bg-stone-100 p-3 border border-stone-300 font-mono text-[11px] space-y-1">
                                {YOUR_SKILLS.paragraphs
                                    .slice(5)
                                    .map((p, idx) => (
                                        <p key={idx}>{p}</p>
                                    ))}
                            </div>

                            {/* Buying Skills */}
                            <h3 className="font-serif font-black text-sm tracking-tight uppercase bg-stone-200 px-2 py-0.5 inline-block text-black">
                                {YOUR_SKILLS.buyingSkills.header}
                            </h3>
                            {YOUR_SKILLS.buyingSkills.paragraphs.map(
                                (p, idx) => (
                                    <p key={idx} className="text-xs">
                                        {p}
                                    </p>
                                ),
                            )}

                            {/* Free Skills & Names & Penumbras */}
                            <h3 className="font-serif font-black text-sm tracking-tight uppercase bg-stone-200 px-2 py-0.5 inline-block text-black">
                                {YOUR_SKILLS.freeSkills.header}
                            </h3>
                            {YOUR_SKILLS.freeSkills.paragraphs.map((p, idx) => (
                                <p
                                    key={idx}
                                    className="text-xs whitespace-pre-line">
                                    {p}
                                </p>
                            ))}
                        </div>

                        <MarginSigilsColumn />
                    </div>

                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 39</span>
                    </div>
                </div>
            </div>

            {/* =========================================================================
          SPREAD 6: PAGES 40 & 41 (BODY SKILLS, DODGE, DRIVING, PAUL CARRICK ARTWORK)
          ========================================================================= */}
            <div
                id="ua-conception-spread-40-41"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 40 */}
                <div
                    id="ua-page-40"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1100px]">
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.05]"></div>

                    <div>
                        <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                            <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                40
                            </span>
                            <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                BOOK ONE: THE SECRET NAMES OF STREETS
                            </span>
                        </div>

                        <div className="space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed">
                            <h3 className="font-serif font-black text-sm tracking-tight uppercase bg-stone-200 px-2 py-0.5 inline-block text-black">
                                {YOUR_SKILLS.skillNames.header}
                            </h3>
                            {YOUR_SKILLS.skillNames.paragraphs.map((p, idx) => (
                                <p key={idx}>{p}</p>
                            ))}

                            <h3 className="font-serif font-black text-sm tracking-tight uppercase bg-stone-200 px-2 py-0.5 inline-block text-black">
                                {YOUR_SKILLS.skillPenumbras.header}
                            </h3>
                            {YOUR_SKILLS.skillPenumbras.paragraphs.map(
                                (p, idx) => (
                                    <p key={idx}>{p}</p>
                                ),
                            )}

                            <h3 className="font-serif font-black text-sm tracking-tight uppercase bg-stone-200 px-2 py-0.5 inline-block text-black">
                                {YOUR_SKILLS.obsessionSkill.header}
                            </h3>
                            {YOUR_SKILLS.obsessionSkill.paragraphs.map(
                                (p, idx) => (
                                    <p key={idx}>{p}</p>
                                ),
                            )}

                            {/* The Body Skills */}
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 pt-2 text-black">
                                {BODY_SKILLS.header}
                            </h2>
                            <p className="whitespace-pre-line text-stone-800">
                                {BODY_SKILLS.intro}
                            </p>

                            <h3 className="font-serif font-black text-xs uppercase bg-black text-white px-2 py-0.5 inline-block">
                                {BODY_SKILLS.generalAthletics.header}
                            </h3>
                            <p className="text-xs">
                                {BODY_SKILLS.generalAthletics.text}
                            </p>
                            <div className="space-y-1 bg-stone-100 p-2 border border-stone-300 font-mono text-[10px] leading-tight">
                                {BODY_SKILLS.generalAthletics.levels
                                    .slice(0, 4)
                                    .map((lvl, idx) => (
                                        <div
                                            key={idx}
                                            className="grid grid-cols-12 gap-1 border-b border-stone-200 pb-0.5">
                                            <span className="col-span-2 font-bold text-black">
                                                {lvl.range}
                                            </span>
                                            <span className="col-span-10 text-stone-800">
                                                {lvl.description}
                                            </span>
                                        </div>
                                    ))}
                                <p className="text-stone-500 italic text-[9px]">
                                    ...continued on next page
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 40</span>
                    </div>
                </div>

                {/* PAGE 41 */}
                <div
                    id="ua-page-41"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1100px]">
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.05]"></div>

                    <div className="flex-grow flex gap-4 md:gap-6">
                        <div className="flex-grow space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed">
                            <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                                <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                    CHAPTER THREE: CONCEPTION
                                </span>
                                <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                    41
                                </span>
                            </div>

                            <strong className="font-serif text-xs block bg-stone-100 p-2 border border-stone-300">
                                GENERAL ATHLETICS LEVELS (cont):
                            </strong>
                            <div className="space-y-1 bg-stone-100 p-2 border border-stone-300 font-mono text-[10px] leading-tight">
                                {BODY_SKILLS.generalAthletics.levels
                                    .slice(4)
                                    .map((lvl, idx) => (
                                        <div
                                            key={idx}
                                            className="grid grid-cols-12 gap-1 border-b border-stone-200 pb-0.5">
                                            <span className="col-span-2 font-bold text-black">
                                                {lvl.range}
                                            </span>
                                            <span className="col-span-10 text-stone-800">
                                                {lvl.description}
                                            </span>
                                        </div>
                                    ))}
                            </div>

                            {/* Free Body Skill: Struggle */}
                            <h3 className="font-serif font-black text-xs uppercase bg-black text-white px-2 py-0.5 inline-block">
                                {BODY_SKILLS.struggle.header}
                            </h3>
                            <p className="text-xs whitespace-pre-line">
                                {BODY_SKILLS.struggle.text}
                            </p>
                            <div className="space-y-1 bg-stone-100 p-2 border border-stone-300 font-mono text-[10px] leading-tight">
                                {BODY_SKILLS.struggle.levels.map((lvl, idx) => (
                                    <div
                                        key={idx}
                                        className="grid grid-cols-12 gap-1 border-b border-stone-200 pb-0.5">
                                        <span className="col-span-2 font-bold text-black">
                                            {lvl.range}
                                        </span>
                                        <span className="col-span-10 text-stone-800">
                                            {lvl.description}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            {/* Body Skill Examples */}
                            <strong className="font-serif text-xs block bg-stone-200 px-2 py-0.5 inline-block text-black">
                                BODY SKILL EXAMPLES
                            </strong>
                            <div className="space-y-3">
                                {BODY_SKILLS.examples.map((ex, idx) => (
                                    <div
                                        key={idx}
                                        className="pl-2 border-l border-stone-400 text-xs">
                                        <strong className="font-serif font-bold text-black">
                                            {ex.title}.
                                        </strong>{' '}
                                        {ex.description}
                                    </div>
                                ))}
                            </div>

                            {/* Paul Carrick Twin Handguns Artwork */}
                            <div className="border-2 border-black p-1 bg-white shadow mt-4">
                                <img
                                    src={PaulCarrickArtwork}
                                    alt="Creepy figure with twin handguns raised by Paul Carrick"
                                    className="w-full h-auto max-h-[220px] object-cover filter grayscale contrast-125"
                                    referrerPolicy="no-referrer"
                                />
                                <div className="text-[9px] font-mono text-stone-500 text-center mt-1 uppercase">
                                    Artwork by Paul Carrick
                                </div>
                            </div>
                        </div>

                        <MarginSigilsColumn />
                    </div>

                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 41</span>
                    </div>
                </div>
            </div>

            {/* =========================================================================
          SPREAD 7: PAGES 42 & 43 (SPEED, MIND & SOUL SKILLS )
          ========================================================================= */}
            <div
                id="ua-conception-spread-42-43"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 42 */}
                <div
                    id="ua-page-42"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1100px]">
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.05]"></div>

                    <div>
                        <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                            <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                42
                            </span>
                            <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                BOOK ONE: THE SECRET NAMES OF STREETS
                            </span>
                        </div>

                        <div className="space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed">
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 text-black">
                                {SPEED_SKILLS.header}
                            </h2>
                            <p className="text-xs">{SPEED_SKILLS.intro}</p>

                            {/* Dodge */}
                            <h3 className="font-serif font-black text-xs uppercase bg-black text-white px-2 py-0.5 inline-block">
                                {SPEED_SKILLS.dodge.header}
                            </h3>
                            <p className="text-xs">{SPEED_SKILLS.dodge.text}</p>
                            <div className="space-y-1 bg-stone-100 p-2 border border-stone-300 font-mono text-[10px] leading-tight">
                                {SPEED_SKILLS.dodge.levels.map((lvl, idx) => (
                                    <div
                                        key={idx}
                                        className="grid grid-cols-12 gap-1 border-b border-stone-200 pb-0.5">
                                        <span className="col-span-2 font-bold text-black">
                                            {lvl.range}
                                        </span>
                                        <span className="col-span-10 text-stone-800">
                                            {lvl.description}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            {/* Driving */}
                            <h3 className="font-serif font-black text-xs uppercase bg-black text-white px-2 py-0.5 inline-block">
                                {SPEED_SKILLS.driving.header}
                            </h3>
                            <p className="text-xs">
                                {SPEED_SKILLS.driving.text}
                            </p>
                            <div className="space-y-1 bg-stone-100 p-2 border border-stone-300 font-mono text-[10px] leading-tight">
                                {SPEED_SKILLS.driving.levels.map((lvl, idx) => (
                                    <div
                                        key={idx}
                                        className="grid grid-cols-12 gap-1 border-b border-stone-200 pb-0.5">
                                        <span className="col-span-2 font-bold text-black">
                                            {lvl.range}
                                        </span>
                                        <span className="col-span-10 text-stone-800">
                                            {lvl.description}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            {/* Initiative */}
                            <h3 className="font-serif font-black text-xs uppercase bg-black text-white px-2 py-0.5 inline-block">
                                {SPEED_SKILLS.initiative.header}
                            </h3>
                            <p className="text-xs whitespace-pre-line">
                                {SPEED_SKILLS.initiative.text}
                            </p>
                            <div className="space-y-1 bg-stone-100 p-2 border border-stone-300 font-mono text-[10px] leading-tight">
                                {SPEED_SKILLS.initiative.levels.map(
                                    (lvl, idx) => (
                                        <div
                                            key={idx}
                                            className="grid grid-cols-12 gap-1 border-b border-stone-200 pb-0.5">
                                            <span className="col-span-2 font-bold text-black">
                                                {lvl.range}
                                            </span>
                                            <span className="col-span-10 text-stone-800">
                                                {lvl.description}
                                            </span>
                                        </div>
                                    ),
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 42</span>
                    </div>
                </div>

                {/* PAGE 43 */}
                <div
                    id="ua-page-43"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1100px]">
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.05]"></div>

                    <div className="flex-grow flex gap-4 md:gap-6">
                        <div className="flex-grow space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed">
                            <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                                <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                    CHAPTER THREE: CONCEPTION
                                </span>
                                <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                    43
                                </span>
                            </div>

                            <strong className="font-serif text-xs block bg-stone-200 px-2 py-0.5 inline-block text-black">
                                SPEED SKILL EXAMPLES
                            </strong>
                            <div className="space-y-3">
                                {SPEED_SKILLS.examples.map((ex, idx) => (
                                    <div
                                        key={idx}
                                        className="pl-2 border-l border-stone-400 text-xs">
                                        <strong className="font-serif font-bold text-black">
                                            {ex.title}.
                                        </strong>{' '}
                                        {ex.description}
                                    </div>
                                ))}
                            </div>
                            <p className="text-xs italic bg-stone-100 p-2 border border-stone-300 font-mono">
                                {SPEED_SKILLS.diy}
                            </p>

                            {/* The Mind Skills */}
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 text-black">
                                {MIND_SKILLS.header}
                            </h2>
                            <p className="text-xs">{MIND_SKILLS.intro}</p>

                            {/* Conceal */}
                            <h3 className="font-serif font-black text-xs uppercase bg-black text-white px-2 py-0.5 inline-block">
                                {MIND_SKILLS.conceal.header}
                            </h3>
                            <p className="text-xs">
                                {MIND_SKILLS.conceal.text}
                            </p>
                            <div className="space-y-1 bg-stone-100 p-2 border border-stone-300 font-mono text-[10px] leading-tight">
                                {MIND_SKILLS.conceal.levels.map((lvl, idx) => (
                                    <div
                                        key={idx}
                                        className="grid grid-cols-12 gap-1 border-b border-stone-200 pb-0.5">
                                        <span className="col-span-2 font-bold text-black">
                                            {lvl.range}
                                        </span>
                                        <span className="col-span-10 text-stone-800">
                                            {lvl.description}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            {/* General Education */}
                            <h3 className="font-serif font-black text-xs uppercase bg-black text-white px-2 py-0.5 inline-block">
                                {MIND_SKILLS.generalEducation.header}
                            </h3>
                            <p className="text-xs">
                                {MIND_SKILLS.generalEducation.text}
                            </p>
                            <div className="space-y-1 bg-stone-100 p-2 border border-stone-300 font-mono text-[10px] leading-tight">
                                {MIND_SKILLS.generalEducation.levels.map(
                                    (lvl, idx) => (
                                        <div
                                            key={idx}
                                            className="grid grid-cols-12 gap-1 border-b border-stone-200 pb-0.5">
                                            <span className="col-span-2 font-bold text-black">
                                                {lvl.range}
                                            </span>
                                            <span className="col-span-10 text-stone-800">
                                                {lvl.description}
                                            </span>
                                        </div>
                                    ),
                                )}
                            </div>
                        </div>

                        <MarginSigilsColumn />
                    </div>

                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 43</span>
                    </div>
                </div>
            </div>

            {/* =========================================================================
          SPREAD 8: PAGES 44 & 45 (MIND/SOUL SAMPLE SKILLS + SAMUEL ARAYA ARTWORK)
          ========================================================================= */}
            <div
                id="ua-conception-spread-44-45"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 44 */}
                <div
                    id="ua-page-44"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1100px]">
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.05]"></div>

                    <div>
                        <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                            <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                44
                            </span>
                            <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                BOOK ONE: THE SECRET NAMES OF STREETS
                            </span>
                        </div>

                        <div className="space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed">
                            {/* Notice */}
                            <h3 className="font-serif font-black text-xs uppercase bg-black text-white px-2 py-0.5 inline-block">
                                {MIND_SKILLS.notice.header}
                            </h3>
                            <p className="text-xs">{MIND_SKILLS.notice.text}</p>
                            <div className="space-y-1 bg-stone-100 p-2 border border-stone-300 font-mono text-[10px] leading-tight">
                                {MIND_SKILLS.notice.levels.map((lvl, idx) => (
                                    <div
                                        key={idx}
                                        className="grid grid-cols-12 gap-1 border-b border-stone-200 pb-0.5">
                                        <span className="col-span-2 font-bold text-black">
                                            {lvl.range}
                                        </span>
                                        <span className="col-span-10 text-stone-800">
                                            {lvl.description}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            {/* Mind Skill Examples */}
                            <strong className="font-serif text-xs block bg-stone-200 px-2 py-0.5 inline-block text-black">
                                MIND SKILL EXAMPLES
                            </strong>
                            <div className="space-y-3">
                                {MIND_SKILLS.examples.map((ex, idx) => (
                                    <div
                                        key={idx}
                                        className="pl-2 border-l border-stone-400 text-xs">
                                        <strong className="font-serif font-bold text-black">
                                            {ex.title}.
                                        </strong>{' '}
                                        {ex.description}
                                    </div>
                                ))}
                            </div>
                            <p className="text-xs italic bg-stone-100 p-2 border border-stone-300 font-mono">
                                {MIND_SKILLS.diy}
                            </p>

                            {/* Paradigm Mind Skills */}
                            <h3 className="font-serif font-black text-sm tracking-tight uppercase bg-stone-200 px-2 py-0.5 inline-block text-black">
                                {MIND_SKILLS.paradigm.header}
                            </h3>
                            {MIND_SKILLS.paradigm.paragraphs
                                .slice(0, 3)
                                .map((p, idx) => (
                                    <p key={idx} className="text-xs">
                                        {p}
                                    </p>
                                ))}
                            <div className="bg-stone-100 p-3 border border-stone-300 text-xs font-mono">
                                {MIND_SKILLS.paradigm.paragraphs
                                    .slice(3)
                                    .map((p, idx) => (
                                        <p key={idx}>{p}</p>
                                    ))}
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 text-[11px] leading-snug">
                                {MIND_SKILLS.paradigm.examples.map(
                                    (ex, idx) => (
                                        <div
                                            key={idx}
                                            className="bg-stone-50 p-2 border border-stone-200">
                                            <strong className="font-serif font-bold text-black block">
                                                {ex.title}
                                            </strong>
                                            <span className="text-stone-700">
                                                {ex.description}
                                            </span>
                                        </div>
                                    ),
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 44</span>
                    </div>
                </div>

                {/* PAGE 45 */}
                <div
                    id="ua-page-45"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1100px]">
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.05]"></div>

                    <div className="flex-grow flex gap-4 md:gap-6">
                        <div className="flex-grow space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed">
                            <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                                <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                    CHAPTER THREE: CONCEPTION
                                </span>
                                <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                    45
                                </span>
                            </div>

                            {/* The Soul Skills */}
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 text-black">
                                {SOUL_SKILLS.header}
                            </h2>
                            <p className="text-xs whitespace-pre-line">
                                {SOUL_SKILLS.intro}
                            </p>

                            {/* Charm */}
                            <h3 className="font-serif font-black text-xs uppercase bg-black text-white px-2 py-0.5 inline-block">
                                {SOUL_SKILLS.charm.header}
                            </h3>
                            <p className="text-xs">{SOUL_SKILLS.charm.text}</p>
                            <div className="space-y-1 bg-stone-100 p-2 border border-stone-300 font-mono text-[10px] leading-tight">
                                {SOUL_SKILLS.charm.levels.map((lvl, idx) => (
                                    <div
                                        key={idx}
                                        className="grid grid-cols-12 gap-1 border-b border-stone-200 pb-0.5">
                                        <span className="col-span-2 font-bold text-black">
                                            {lvl.range}
                                        </span>
                                        <span className="col-span-10 text-stone-800">
                                            {lvl.description}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            {/* Lying */}
                            <h3 className="font-serif font-black text-xs uppercase bg-black text-white px-2 py-0.5 inline-block">
                                {SOUL_SKILLS.lying.header}
                            </h3>
                            <p className="text-xs">{SOUL_SKILLS.lying.text}</p>
                            <div className="space-y-1 bg-stone-100 p-2 border border-stone-300 font-mono text-[10px] leading-tight">
                                {SOUL_SKILLS.lying.levels.map((lvl, idx) => (
                                    <div
                                        key={idx}
                                        className="grid grid-cols-12 gap-1 border-b border-stone-200 pb-0.5">
                                        <span className="col-span-2 font-bold text-black">
                                            {lvl.range}
                                        </span>
                                        <span className="col-span-10 text-stone-800">
                                            {lvl.description}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            {/* Soul Skill Examples */}
                            <strong className="font-serif text-xs block bg-stone-200 px-2 py-0.5 inline-block text-black">
                                SOUL SKILL EXAMPLES
                            </strong>
                            <div className="space-y-3">
                                {SOUL_SKILLS.examples.map((ex, idx) => (
                                    <div
                                        key={idx}
                                        className="pl-2 border-l border-stone-400 text-xs">
                                        <strong className="font-serif font-bold text-black">
                                            {ex.title}.
                                        </strong>{' '}
                                        {ex.description}
                                    </div>
                                ))}
                            </div>
                            <p className="text-xs italic bg-stone-100 p-2 border border-stone-300 font-mono">
                                {SOUL_SKILLS.diy}
                            </p>

                            {/* Samuel Araya Graveyard Artwork */}
                            <div className="border-2 border-black p-1 bg-white shadow mt-4">
                                <img
                                    src={SamuelArayaArtwork}
                                    alt="Creepy graveyard figures illustration by Samuel Araya"
                                    className="w-full h-auto max-h-[180px] object-cover filter grayscale contrast-125"
                                    referrerPolicy="no-referrer"
                                />
                                <div className="text-[9px] font-mono text-stone-500 text-center mt-1 uppercase">
                                    Artwork by Samuel Araya
                                </div>
                            </div>
                        </div>

                        <MarginSigilsColumn />
                    </div>

                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 45</span>
                    </div>
                </div>
            </div>

            {/* =========================================================================
          PAGE 46: THE FINAL PAGES (UNSKILLED ACTIONS, XP ENGINE, HOW YOU CHANGE, WHY NO SKILL LIST)
          ========================================================================= */}
            <div
                id="ua-conception-page-46-wrapper"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 45B (Transcribing Unskilled & Experience systems in full) */}
                <div
                    id="ua-page-45b"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1100px]">
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.05]"></div>

                    <div>
                        <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                            <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                45*
                            </span>
                            <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                BOOK ONE: THE SECRET NAMES OF STREETS
                            </span>
                        </div>

                        <div className="space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed">
                            {/* Unskilled Actions */}
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 text-black">
                                {UNSKILLED_ACTIONS.header}
                            </h2>
                            {UNSKILLED_ACTIONS.paragraphs.map((p, idx) => (
                                <p key={idx} className="text-xs">
                                    {p}
                                </p>
                            ))}

                            {/* How Do You Change */}
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 pt-4 text-black">
                                {HOW_DO_YOU_CHANGE.header}
                            </h2>
                            {HOW_DO_YOU_CHANGE.paragraphs.map((p, idx) => (
                                <p key={idx}>{p}</p>
                            ))}

                            <h3 className="font-serif font-black text-xs uppercase bg-black text-white px-2 py-0.5 inline-block">
                                {HOW_DO_YOU_CHANGE.instantImprovement.header}
                            </h3>
                            {HOW_DO_YOU_CHANGE.instantImprovement.paragraphs.map(
                                (p, idx) => (
                                    <p
                                        key={idx}
                                        className="text-xs bg-stone-100 p-2 border border-stone-200 font-mono">
                                        {p}
                                    </p>
                                ),
                            )}

                            <h3 className="font-serif font-black text-xs uppercase bg-black text-white px-2 py-0.5 inline-block">
                                {HOW_DO_YOU_CHANGE.gainingXP.header}
                            </h3>
                            {HOW_DO_YOU_CHANGE.gainingXP.paragraphs.map(
                                (p, idx) => (
                                    <p key={idx} className="text-xs">
                                        {p}
                                    </p>
                                ),
                            )}

                            <h3 className="font-serif font-black text-xs uppercase bg-black text-white px-2 py-0.5 inline-block">
                                {HOW_DO_YOU_CHANGE.spendingXP.header}
                            </h3>
                            {HOW_DO_YOU_CHANGE.spendingXP.paragraphs.map(
                                (p, idx) => (
                                    <p
                                        key={idx}
                                        className="text-xs font-mono bg-stone-50 p-2 border border-stone-200">
                                        {p}
                                    </p>
                                ),
                            )}
                        </div>
                    </div>

                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>SYSTEM APPENDIX</span>
                    </div>
                </div>

                {/* PAGE 46 */}
                <div
                    id="ua-page-46"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1100px]">
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.05]"></div>

                    <div className="flex-grow flex gap-4 md:gap-6">
                        <div className="flex-grow space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed">
                            <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                                <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                    CHAPTER THREE: CONCEPTION
                                </span>
                                <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                    46
                                </span>
                            </div>

                            {/* Something To Think About */}
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 text-black">
                                {SOMETHING_TO_THINK_ABOUT.header}
                            </h2>
                            <h3 className="font-serif font-black text-xs uppercase bg-black text-white px-2 py-0.5 inline-block">
                                {
                                    SOMETHING_TO_THINK_ABOUT.characterCreation
                                        .header
                                }
                            </h3>
                            {SOMETHING_TO_THINK_ABOUT.characterCreation.paragraphs.map(
                                (p, idx) => (
                                    <p key={idx} className="text-xs">
                                        {p}
                                    </p>
                                ),
                            )}

                            {/* Obsessed Skills Table */}
                            <h3 className="font-serif font-black text-xs uppercase bg-black text-white px-2 py-0.5 inline-block">
                                {SOMETHING_TO_THINK_ABOUT.obsessedSkills.header}
                            </h3>
                            {SOMETHING_TO_THINK_ABOUT.obsessedSkills.paragraphs.map(
                                (p, idx) => (
                                    <p key={idx} className="text-xs">
                                        {p}
                                    </p>
                                ),
                            )}

                            <div className="max-w-xs mx-auto border-2 border-black bg-stone-100 p-2 font-mono text-xs">
                                <div className="grid grid-cols-2 border-b-2 border-black pb-1 font-bold text-center">
                                    <span>ACTUAL SKILL</span>
                                    <span>EFFECTIVE SKILL</span>
                                </div>
                                {SOMETHING_TO_THINK_ABOUT.obsessedSkills.table.map(
                                    (row, idx) => (
                                        <div
                                            key={idx}
                                            className="grid grid-cols-2 text-center border-b border-stone-200 py-0.5">
                                            <span>{row.actual}%</span>
                                            <span className="font-bold">
                                                {row.effective}%
                                            </span>
                                        </div>
                                    ),
                                )}
                            </div>
                            {SOMETHING_TO_THINK_ABOUT.obsessedSkills.paragraphs2.map(
                                (p, idx) => (
                                    <p key={idx} className="text-xs">
                                        {p}
                                    </p>
                                ),
                            )}

                            {/* Why No Skill List */}
                            <h3 className="font-serif font-black text-xs uppercase bg-black text-white px-2 py-0.5 inline-block">
                                {SOMETHING_TO_THINK_ABOUT.whyNoSkillList.header}
                            </h3>
                            {SOMETHING_TO_THINK_ABOUT.whyNoSkillList.paragraphs.map(
                                (p, idx) => (
                                    <p
                                        key={idx}
                                        className="text-xs leading-snug">
                                        {p}
                                    </p>
                                ),
                            )}

                            {/* Why the Weak Skills */}
                            <h3 className="font-serif font-black text-xs uppercase bg-black text-white px-2 py-0.5 inline-block">
                                {
                                    SOMETHING_TO_THINK_ABOUT.whyTheWeakSkills
                                        .header
                                }
                            </h3>
                            {SOMETHING_TO_THINK_ABOUT.whyTheWeakSkills.paragraphs.map(
                                (p, idx) => (
                                    <p
                                        key={idx}
                                        className="text-xs leading-snug">
                                        {p}
                                    </p>
                                ),
                            )}
                        </div>

                        <MarginSigilsColumn />
                    </div>

                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 46 * END OF CHAPTER THREE</span>
                    </div>
                </div>
            </div>
        </div>
    )
}
