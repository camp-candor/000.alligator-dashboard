import React from 'react'
import { GLOBAL_OVERVIEW } from './globalOverviewData'

// Chapter Seven Cover Banner SVGs (Mystical Sigils for Global Overview)
const SigilOrbitCircles = () => (
    <svg
        className="w-12 h-12 text-white opacity-90"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <circle cx="20" cy="20" r="14" />
        <circle cx="20" cy="20" r="8" strokeDasharray="2,2" />
        <circle cx="20" cy="6" r="3" fill="currentColor" />
        <circle cx="20" cy="34" r="3" fill="currentColor" stroke="black" />
        <circle cx="6" cy="20" r="2.5" fill="currentColor" />
        <circle cx="34" cy="20" r="2.5" fill="currentColor" />
        <line x1="20" y1="6" x2="20" y2="34" />
        <line x1="6" y1="20" x2="34" y2="20" />
    </svg>
)

const SigilKeyOfKnowledge = () => (
    <svg
        className="w-12 h-12 text-white opacity-90"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <path d="M20,6 L28,14 L20,22 L12,14 Z" />
        <line x1="20" y1="22" x2="20" y2="34" />
        <line x1="16" y1="28" x2="24" y2="28" strokeWidth="2" />
        <circle cx="20" cy="34" r="2" fill="currentColor" />
        <circle cx="20" cy="14" r="1.5" fill="currentColor" />
    </svg>
)

const SigilThreeCrescents = () => (
    <svg
        className="w-12 h-12 text-white opacity-90"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <path
            d="M12,12 C18,12 20,16 20,20 C20,24 18,28 12,28 C16,28 18,24 18,20 C18,16 16,12 12,12 Z"
            fill="currentColor"
        />
        <path
            d="M28,12 C22,12 20,16 20,20 C20,24 22,28 28,28 C24,28 22,24 22,20 C22,16 24,12 28,12 Z"
            fill="currentColor"
        />
        <circle cx="20" cy="20" r="2" fill="currentColor" />
        <path d="M20,8 L20,12 M20,28 L20,32" />
    </svg>
)

const SigilCrownedPyramid = () => (
    <svg
        className="w-12 h-12 text-white opacity-90"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <path d="M20,6 L32,30 H8 Z" />
        <line x1="14" y1="18" x2="26" y2="18" />
        <line x1="11" y1="24" x2="29" y2="24" />
        <circle cx="20" cy="13" r="2.5" fill="currentColor" />
        <path d="M16,5 L20,3 L24,5" strokeWidth="1" />
    </svg>
)

const SigilMercuryEye = () => (
    <svg
        className="w-12 h-12 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <path d="M10,20 C15,13 25,13 30,20 C25,27 15,27 10,20 Z" />
        <circle cx="20" cy="20" r="4.5" />
        <circle cx="20" cy="20" r="1.5" fill="currentColor" />
        <path d="M16,12 C18,10 22,10 24,12" />
        <line x1="20" y1="24.5" x2="20" y2="30" />
        <line x1="17" y1="30" x2="23" y2="30" />
    </svg>
)

const SigilTiltedScales = () => (
    <svg
        className="w-12 h-12 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <line x1="20" y1="10" x2="20" y2="32" />
        <line x1="12" y1="14" x2="28" y2="18" strokeWidth="2" />
        <path d="M12,14 L10,24 H14 Z" />
        <path d="M28,18 L26,28 H30 Z" />
        <circle cx="20" cy="8" r="1.5" fill="currentColor" />
    </svg>
)

const SigilSunExplosion = () => (
    <svg
        className="w-12 h-12 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <circle cx="20" cy="20" r="6" />
        <circle cx="20" cy="20" r="1" fill="currentColor" />
        <path d="M20,8 L20,12 M20,28 L20,32 M8,20 L12,20 M28,20 L32,20 M11,11 L14,14 M26,26 L29,29 M11,29 L14,26 M26,14 L29,11" />
    </svg>
)

const SigilHourglassSpirals = () => (
    <svg
        className="w-12 h-12 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <path d="M14,10 H26 L14,30 H26 Z" />
        <path d="M20,15 C21,15 22,16 22,17 C22,18 18,19 18,20 C18,21 22,22 20,23" />
        <circle cx="20" cy="33" r="1" fill="currentColor" />
        <circle cx="20" cy="7" r="1" fill="currentColor" />
    </svg>
)

// High-fidelity margins for Chapter Seven
const MarginSigilsSeven = () => (
    <div className="hidden lg:flex flex-col items-center justify-between h-full py-12 w-10 border-l border-stone-300 pl-4 select-text">
        <SigilMercuryEye />
        <SigilTiltedScales />
        <SigilSunExplosion />
        <SigilHourglassSpirals />
        <SigilMercuryEye />
        <SigilTiltedScales />
        <SigilSunExplosion />
        <SigilHourglassSpirals />
    </div>
)

export default function GlobalOverviewView() {
    const rumorsLeft = GLOBAL_OVERVIEW.rumorsLeft
    const rumorsRight = GLOBAL_OVERVIEW.rumorsRight
    const witnesses = GLOBAL_OVERVIEW.witnesses
    const timeline = GLOBAL_OVERVIEW.timeline

    return (
        <div
            id="ua-global-chapter-container"
            className="space-y-16 mt-16 select-text border-t-4 border-black pt-16">
            {/* Chapter Marker Header */}
            <div className="text-center font-mono text-xs text-stone-500 uppercase tracking-widest max-w-xl mx-auto border-y border-stone-300 py-3">
                OFFICIAL RULEBOOK REPLICA * CHAPTER SEVEN: GLOBAL OVERVIEW
                <br />
                <span className="text-[10px] text-stone-400 font-normal">
                    All pages are fully transcribed and highlighted standard
                    text. No interactivity, no scrollbars.
                </span>
            </div>

            {/* =========================================================================
          SPREAD 1: PAGES 76 & 77 (CHAPTER COVER & GLOBAL RUMORS)
          ========================================================================= */}
            <div
                id="ua-global-spread-76-77"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 76 */}
                <div
                    id="ua-page-76"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.05]"></div>

                    <div>
                        {/* Page Header */}
                        <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                            <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                76
                            </span>
                            <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                BOOK TWO: THE OCCULT UNDERGROUND
                            </span>
                        </div>

                        {/* Immersive Chapter Cover Graphic */}
                        <div className="bg-black text-white p-6 md:p-8 mb-6 text-center select-text relative overflow-hidden">
                            <div
                                className="absolute inset-0 opacity-10"
                                style={{
                                    backgroundImage:
                                        'radial-gradient(circle, white 10%, transparent 11%)',
                                    backgroundSize: '6px 6px',
                                }}></div>

                            {/* Top Row Sigils */}
                            <div className="flex justify-center gap-8 mb-4">
                                <SigilOrbitCircles />
                                <SigilKeyOfKnowledge />
                                <SigilThreeCrescents />
                                <SigilCrownedPyramid />
                            </div>

                            {/* Title texts */}
                            <div className="text-xs font-mono tracking-widest opacity-80 uppercase mb-1">
                                {GLOBAL_OVERVIEW.chapter}
                            </div>
                            <div className="text-3.5xl md:text-4xl font-serif font-black tracking-tight uppercase leading-tight">
                                {GLOBAL_OVERVIEW.title}
                            </div>

                            {/* Bottom Row Sigils */}
                            <div className="flex justify-center gap-8 mt-4">
                                <SigilOrbitCircles />
                                <SigilKeyOfKnowledge />
                                <SigilThreeCrescents />
                                <SigilCrownedPyramid />
                            </div>
                        </div>

                        {/* Content Two-Column Rumors Part 1 */}
                        <div className="space-y-4">
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 text-black">
                                WHAT YOU HEAR IN THE UNDERGROUND (I)
                            </h2>
                            <div className="space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed font-serif">
                                {rumorsLeft.map((r, idx) => (
                                    <div
                                        key={r.id}
                                        className="pl-3 border-l-2 border-black bg-stone-100/60 p-2">
                                        <span className="font-mono text-[9px] text-stone-500 block font-bold mb-1">
                                            [RUMOR #{idx + 1}]
                                        </span>
                                        <p className="font-serif italic leading-relaxed">
                                            "{r.text}"
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 76</span>
                    </div>
                </div>

                {/* PAGE 77 */}
                <div
                    id="ua-page-77"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.05]"></div>

                    <div className="flex-grow flex gap-4 md:gap-6">
                        <div className="flex-grow space-y-4">
                            {/* Page Header */}
                            <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                                <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                    CHAPTER SEVEN: GLOBAL OVERVIEW
                                </span>
                                <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                    77
                                </span>
                            </div>

                            {/* Rumors Part 2 */}
                            <div className="space-y-4">
                                <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 text-black">
                                    WHAT YOU HEAR IN THE UNDERGROUND (II)
                                </h2>
                                <div className="space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed font-serif">
                                    {rumorsRight.map((r, idx) => (
                                        <div
                                            key={r.id}
                                            className="pl-3 border-l-2 border-stone-800 bg-stone-100/30 p-2">
                                            <span className="font-mono text-[9px] text-stone-500 block font-bold mb-1">
                                                [RUMOR #{idx + 22}]
                                            </span>
                                            <p className="font-serif italic leading-relaxed">
                                                "{r.text}"
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <MarginSigilsSeven />
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 77</span>
                    </div>
                </div>
            </div>

            {/* =========================================================================
          SPREAD 2: PAGES 78 & 79 (WELCOME TO OCCULT UNDERGROUND & WITNESS 1: AMANDA WILKES)
          ========================================================================= */}
            <div
                id="ua-global-spread-78-79"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 78 */}
                <div
                    id="ua-page-78"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.05]"></div>

                    <div>
                        {/* Page Header */}
                        <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                            <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                78
                            </span>
                            <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                BOOK TWO: THE OCCULT UNDERGROUND
                            </span>
                        </div>

                        <div className="space-y-6 text-stone-900 text-xs md:text-sm leading-relaxed">
                            <h1 className="font-serif font-black text-2.5xl tracking-tight text-black border-b-2 border-black pb-2 uppercase">
                                {GLOBAL_OVERVIEW.welcomeTitle}
                            </h1>

                            <div className="space-y-4 font-serif">
                                {GLOBAL_OVERVIEW.welcomeParagraphs.map(
                                    (p, idx) => (
                                        <p
                                            key={idx}
                                            className={
                                                idx < 4
                                                    ? 'font-bold text-black'
                                                    : ''
                                            }>
                                            {p}
                                        </p>
                                    ),
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 78</span>
                    </div>
                </div>

                {/* PAGE 79 */}
                <div
                    id="ua-page-79"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.05]"></div>

                    <div className="flex-grow flex gap-4 md:gap-6">
                        <div className="flex-grow space-y-4">
                            {/* Page Header */}
                            <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                                <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                    CHAPTER SEVEN: GLOBAL OVERVIEW
                                </span>
                                <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                    79
                                </span>
                            </div>

                            {/* Witness: Amanda Wilkes */}
                            <div className="space-y-4 font-serif text-xs md:text-sm leading-relaxed">
                                <div className="border-l-4 border-red-700 bg-red-50/20 p-3 mb-4">
                                    <h3 className="font-mono text-xs font-bold text-red-800 tracking-wider">
                                        {witnesses[0].name}
                                    </h3>
                                    <span className="font-mono text-[9px] text-stone-500 uppercase block font-medium">
                                        {witnesses[0].title}
                                    </span>
                                </div>

                                {witnesses[0].paragraphs.map((p, idx) => (
                                    <p
                                        key={idx}
                                        className="italic text-stone-850">
                                        {p}
                                    </p>
                                ))}
                            </div>
                        </div>

                        <MarginSigilsSeven />
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 79</span>
                    </div>
                </div>
            </div>

            {/* =========================================================================
          SPREAD 3: PAGES 80 & 81 (WITNESS 2: STAN ABRONSKI & WITNESS 3: LYDIA SOBRETADO)
          ========================================================================= */}
            <div
                id="ua-global-spread-80-81"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 80 */}
                <div
                    id="ua-page-80"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.05]"></div>

                    <div>
                        {/* Page Header */}
                        <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                            <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                80
                            </span>
                            <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                BOOK TWO: THE OCCULT UNDERGROUND
                            </span>
                        </div>

                        {/* Witness: Stan Abronski */}
                        <div className="space-y-4 font-serif text-xs md:text-sm leading-relaxed">
                            <div className="border-l-4 border-amber-600 bg-amber-50/20 p-3 mb-4">
                                <h3 className="font-mono text-xs font-bold text-amber-800 tracking-wider">
                                    {witnesses[1].name}
                                </h3>
                                <span className="font-mono text-[9px] text-stone-500 uppercase block font-medium">
                                    {witnesses[1].title}
                                </span>
                            </div>

                            {witnesses[1].paragraphs.map((p, idx) => (
                                <p key={idx} className="italic text-stone-850">
                                    {p}
                                </p>
                            ))}
                        </div>
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 80</span>
                    </div>
                </div>

                {/* PAGE 81 */}
                <div
                    id="ua-page-81"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.05]"></div>

                    <div className="flex-grow flex gap-4 md:gap-6">
                        <div className="flex-grow space-y-4">
                            {/* Page Header */}
                            <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                                <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                    CHAPTER SEVEN: GLOBAL OVERVIEW
                                </span>
                                <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                    81
                                </span>
                            </div>

                            {/* Witness: Lydia Sobretado */}
                            <div className="space-y-4 font-serif text-xs md:text-sm leading-relaxed">
                                <div className="border-l-4 border-indigo-700 bg-indigo-50/20 p-3 mb-4">
                                    <h3 className="font-mono text-xs font-bold text-indigo-800 tracking-wider">
                                        {witnesses[2].name}
                                    </h3>
                                    <span className="font-mono text-[9px] text-stone-500 uppercase block font-medium">
                                        {witnesses[2].title}
                                    </span>
                                </div>

                                {witnesses[2].paragraphs.map((p, idx) => (
                                    <p
                                        key={idx}
                                        className="italic text-stone-850">
                                        {p}
                                    </p>
                                ))}
                            </div>
                        </div>

                        <MarginSigilsSeven />
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 81</span>
                    </div>
                </div>
            </div>

            {/* =========================================================================
          SPREAD 4: PAGES 82 & 83 (WHAT YOU KNOW, THE AFTERLIFE, MAGICK INTRO)
          ========================================================================= */}
            <div
                id="ua-global-spread-82-83"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 82 */}
                <div
                    id="ua-page-82"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.05]"></div>

                    <div className="space-y-6">
                        {/* Page Header */}
                        <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                            <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                82
                            </span>
                            <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                BOOK TWO: THE OCCULT UNDERGROUND
                            </span>
                        </div>

                        {/* What You Know */}
                        <div className="space-y-3">
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 text-black">
                                {GLOBAL_OVERVIEW.whatYouKnowTitle}
                            </h2>
                            {GLOBAL_OVERVIEW.whatYouKnowParagraphs.map(
                                (p, idx) => (
                                    <p
                                        key={idx}
                                        className="font-serif text-xs md:text-sm leading-relaxed text-stone-900">
                                        {p}
                                    </p>
                                ),
                            )}
                        </div>

                        {/* The Afterlife */}
                        <div className="space-y-3 pt-4">
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 text-black">
                                {GLOBAL_OVERVIEW.afterlifeTitle}
                            </h2>
                            {GLOBAL_OVERVIEW.afterlifeParagraphs.map(
                                (p, idx) => (
                                    <p
                                        key={idx}
                                        className="font-serif text-xs md:text-sm leading-relaxed text-stone-900">
                                        {p}
                                    </p>
                                ),
                            )}
                        </div>
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 82</span>
                    </div>
                </div>

                {/* PAGE 83 */}
                <div
                    id="ua-page-83"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.05]"></div>

                    <div className="flex-grow flex gap-4 md:gap-6">
                        <div className="flex-grow space-y-4">
                            {/* Page Header */}
                            <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                                <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                    CHAPTER SEVEN: GLOBAL OVERVIEW
                                </span>
                                <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                    83
                                </span>
                            </div>

                            {/* Magick (Part 1) */}
                            <div className="space-y-3">
                                <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 text-black">
                                    {GLOBAL_OVERVIEW.magickTitle}
                                </h2>
                                {GLOBAL_OVERVIEW.magickParagraphs
                                    .slice(0, 7)
                                    .map((p, idx) => (
                                        <p
                                            key={idx}
                                            className="font-serif text-xs md:text-sm leading-relaxed text-stone-900">
                                            {p}
                                        </p>
                                    ))}
                            </div>
                        </div>

                        <MarginSigilsSeven />
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 83</span>
                    </div>
                </div>
            </div>

            {/* =========================================================================
          SPREAD 5: PAGES 84 & 85 (MAGICK CONT, ADEPTS & AVATARS)
          ========================================================================= */}
            <div
                id="ua-global-spread-84-85"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 84 */}
                <div
                    id="ua-page-84"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.05]"></div>

                    <div className="space-y-6">
                        {/* Page Header */}
                        <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                            <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                84
                            </span>
                            <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                BOOK TWO: THE OCCULT UNDERGROUND
                            </span>
                        </div>

                        {/* Magick remainder */}
                        <div className="space-y-3 font-serif text-xs md:text-sm leading-relaxed text-stone-900">
                            {GLOBAL_OVERVIEW.magickParagraphs
                                .slice(7)
                                .map((p, idx) => (
                                    <p key={idx}>{p}</p>
                                ))}
                        </div>

                        {/* Adepts */}
                        <div className="space-y-3 pt-4">
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 text-black">
                                {GLOBAL_OVERVIEW.adeptsTitle}
                            </h2>
                            {GLOBAL_OVERVIEW.adeptsParagraphs.map((p, idx) => (
                                <p
                                    key={idx}
                                    className="font-serif text-xs md:text-sm leading-relaxed text-stone-900">
                                    {p}
                                </p>
                            ))}
                        </div>
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 84</span>
                    </div>
                </div>

                {/* PAGE 85 */}
                <div
                    id="ua-page-85"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.05]"></div>

                    <div className="flex-grow flex gap-4 md:gap-6">
                        <div className="flex-grow space-y-4">
                            {/* Page Header */}
                            <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                                <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                    CHAPTER SEVEN: GLOBAL OVERVIEW
                                </span>
                                <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                    85
                                </span>
                            </div>

                            {/* Avatars */}
                            <div className="space-y-3">
                                <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 text-black">
                                    {GLOBAL_OVERVIEW.avatarsTitle}
                                </h2>
                                {GLOBAL_OVERVIEW.avatarsParagraphs.map(
                                    (p, idx) => (
                                        <p
                                            key={idx}
                                            className="font-serif text-xs md:text-sm leading-relaxed text-stone-900">
                                            {p}
                                        </p>
                                    ),
                                )}
                            </div>

                            {/* Other Magick */}
                            <div className="space-y-3 pt-4">
                                <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 text-black">
                                    {GLOBAL_OVERVIEW.otherMagickTitle}
                                </h2>
                                {GLOBAL_OVERVIEW.otherMagickParagraphs.map(
                                    (p, idx) => (
                                        <p
                                            key={idx}
                                            className="font-serif text-xs md:text-sm leading-relaxed text-stone-900">
                                            {p}
                                        </p>
                                    ),
                                )}
                            </div>
                        </div>

                        <MarginSigilsSeven />
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 85</span>
                    </div>
                </div>
            </div>

            {/* =========================================================================
          SPREAD 6: PAGES 85B & 86 (DUKES & CABALS, CABAL LISTS)
          ========================================================================= */}
            <div
                id="ua-global-spread-85b-86"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 85B */}
                <div
                    id="ua-page-85b"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.05]"></div>

                    <div className="space-y-6">
                        {/* Page Header */}
                        <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                            <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                85A
                            </span>
                            <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                POWER STRUCTURES IN THE UNDERGROUND
                            </span>
                        </div>

                        {/* Dukes & Cabals */}
                        <div className="space-y-3">
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 text-black">
                                {GLOBAL_OVERVIEW.dukesAndCabalsTitle}
                            </h2>
                            {GLOBAL_OVERVIEW.dukesAndCabalsParagraphs.map(
                                (p, idx) => (
                                    <p
                                        key={idx}
                                        className="font-serif text-xs md:text-sm leading-relaxed text-stone-900">
                                        {p}
                                    </p>
                                ),
                            )}
                        </div>

                        {/* Sleepers details */}
                        <div className="bg-stone-100 p-4 border border-stone-300 space-y-3 font-serif italic text-stone-850 text-xs">
                            <span className="font-mono text-[9px] font-bold text-stone-500 block uppercase">
                                [CABAL PROFILE: THE SLEEPERS]
                            </span>
                            <p>{GLOBAL_OVERVIEW.cabals[0].description}</p>
                        </div>
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 85 (CONT.)</span>
                    </div>
                </div>

                {/* PAGE 86 */}
                <div
                    id="ua-page-86"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.05]"></div>

                    <div className="flex-grow flex gap-4 md:gap-6">
                        <div className="flex-grow space-y-4 overflow-hidden">
                            {/* Page Header */}
                            <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                                <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                    CHAPTER SEVEN: GLOBAL OVERVIEW
                                </span>
                                <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                    86
                                </span>
                            </div>

                            {/* Major Cabals List */}
                            <div className="space-y-3">
                                <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 text-black">
                                    {GLOBAL_OVERVIEW.cabalsDetailTitle}
                                </h2>
                                <div className="space-y-3 overflow-hidden select-text">
                                    {GLOBAL_OVERVIEW.cabals
                                        .slice(1)
                                        .map((c, idx) => (
                                            <div
                                                key={idx}
                                                className="pl-3 border-l-2 border-stone-800 bg-stone-100/30 p-2 text-xs font-serif leading-relaxed">
                                                <strong className="font-serif font-bold text-black uppercase tracking-wide">
                                                    * {c.name}:{' '}
                                                </strong>
                                                <span>{c.description}</span>
                                            </div>
                                        ))}
                                </div>
                            </div>
                        </div>

                        <MarginSigilsSeven />
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 86</span>
                    </div>
                </div>
            </div>

            {/* =========================================================================
          SPREAD 7: PAGES 87 & 88 (OCCULT MAINSTREAM & OCCULT UNDERGROUND DETAILS)
          ========================================================================= */}
            <div
                id="ua-global-spread-87-88"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 87 */}
                <div
                    id="ua-page-87"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.05]"></div>

                    <div className="space-y-6">
                        {/* Page Header */}
                        <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                            <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                87
                            </span>
                            <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                BOOK TWO: THE OCCULT UNDERGROUND
                            </span>
                        </div>

                        {/* Occult Mainstream */}
                        <div className="space-y-3">
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 text-black">
                                {GLOBAL_OVERVIEW.occultMainstreamTitle}
                            </h2>
                            {GLOBAL_OVERVIEW.occultMainstreamParagraphs.map(
                                (p, idx) => (
                                    <p
                                        key={idx}
                                        className="font-serif text-xs md:text-sm leading-relaxed text-stone-900">
                                        {p}
                                    </p>
                                ),
                            )}
                        </div>

                        {/* Mainstream subsections */}
                        <div className="space-y-4">
                            {GLOBAL_OVERVIEW.mainstreamSubSections.map(
                                (s, idx) => (
                                    <div
                                        key={idx}
                                        className="bg-stone-100/50 p-3 border border-stone-200">
                                        <h4 className="font-serif font-bold text-xs text-black uppercase tracking-wide border-b border-stone-300 pb-1 mb-1">
                                            {s.title}
                                        </h4>
                                        {s.paragraphs.map((p, pIdx) => (
                                            <p
                                                key={pIdx}
                                                className="font-serif text-xs leading-relaxed text-stone-850">
                                                {p}
                                            </p>
                                        ))}
                                    </div>
                                ),
                            )}
                        </div>
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 87</span>
                    </div>
                </div>

                {/* PAGE 88 */}
                <div
                    id="ua-page-88"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.05]"></div>

                    <div className="flex-grow flex gap-4 md:gap-6">
                        <div className="flex-grow space-y-4">
                            {/* Page Header */}
                            <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                                <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                    CHAPTER SEVEN: GLOBAL OVERVIEW
                                </span>
                                <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                    88
                                </span>
                            </div>

                            {/* Occult Underground */}
                            <div className="space-y-3">
                                <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 text-black">
                                    {GLOBAL_OVERVIEW.occultUndergroundTitle}
                                </h2>
                                {GLOBAL_OVERVIEW.occultUndergroundParagraphs.map(
                                    (p, idx) => (
                                        <p
                                            key={idx}
                                            className="font-serif text-xs md:text-sm leading-relaxed text-stone-900">
                                            {p}
                                        </p>
                                    ),
                                )}
                            </div>

                            {/* Underground subsections */}
                            <div className="space-y-4">
                                {GLOBAL_OVERVIEW.undergroundSubSections.map(
                                    (s, idx) => (
                                        <div
                                            key={idx}
                                            className="bg-stone-100/50 p-3 border border-stone-200">
                                            <h4 className="font-serif font-bold text-xs text-black uppercase tracking-wide border-b border-stone-300 pb-1 mb-1">
                                                {s.title}
                                            </h4>
                                            {s.paragraphs.map((p, pIdx) => (
                                                <p
                                                    key={pIdx}
                                                    className="font-serif text-xs leading-relaxed text-stone-850">
                                                    {p}
                                                </p>
                                            ))}
                                        </div>
                                    ),
                                )}
                            </div>
                        </div>

                        <MarginSigilsSeven />
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 88</span>
                    </div>
                </div>
            </div>

            {/* =========================================================================
          SPREAD 8: PAGES 89 & 90 (UNDER-UNDERGROUNDS, ADEPT & AVATAR UNDERGROUNDS)
          ========================================================================= */}
            <div
                id="ua-global-spread-89-90"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 89 */}
                <div
                    id="ua-page-89"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.05]"></div>

                    <div className="space-y-6">
                        {/* Page Header */}
                        <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                            <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                89
                            </span>
                            <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                BOOK TWO: THE OCCULT UNDERGROUND
                            </span>
                        </div>

                        {/* Under-Undergrounds */}
                        <div className="space-y-3">
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 text-black">
                                {GLOBAL_OVERVIEW.underUndergroundsTitle}
                            </h2>
                            {GLOBAL_OVERVIEW.underUndergroundsParagraphs.map(
                                (p, idx) => (
                                    <p
                                        key={idx}
                                        className="font-serif text-xs md:text-sm leading-relaxed text-stone-900">
                                        {p}
                                    </p>
                                ),
                            )}
                        </div>

                        {/* The Adept Underground */}
                        <div className="space-y-3 pt-2">
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 text-black">
                                {GLOBAL_OVERVIEW.adeptUndergroundTitle}
                            </h2>
                            {GLOBAL_OVERVIEW.adeptUndergroundParagraphs.map(
                                (p, idx) => (
                                    <p
                                        key={idx}
                                        className="font-serif text-xs md:text-sm leading-relaxed text-stone-900">
                                        {p}
                                    </p>
                                ),
                            )}
                        </div>
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 89</span>
                    </div>
                </div>

                {/* PAGE 90 */}
                <div
                    id="ua-page-90"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.05]"></div>

                    <div className="flex-grow flex gap-4 md:gap-6">
                        <div className="flex-grow space-y-4">
                            {/* Page Header */}
                            <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                                <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                    CHAPTER SEVEN: GLOBAL OVERVIEW
                                </span>
                                <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                    90
                                </span>
                            </div>

                            {/* The Avatar Underground */}
                            <div className="space-y-3">
                                <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 text-black">
                                    {GLOBAL_OVERVIEW.avatarUndergroundTitle}
                                </h2>
                                {GLOBAL_OVERVIEW.avatarUndergroundParagraphs.map(
                                    (p, idx) => (
                                        <p
                                            key={idx}
                                            className="font-serif text-xs md:text-sm leading-relaxed text-stone-900">
                                            {p}
                                        </p>
                                    ),
                                )}
                            </div>
                        </div>

                        <MarginSigilsSeven />
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 90</span>
                    </div>
                </div>
            </div>

            {/* =========================================================================
          SPREAD 9: PAGES 91 & 92 (COMPETING UNDERGROUNDS & CLAWS OF THE TIGER)
          ========================================================================= */}
            <div
                id="ua-global-spread-91-92"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 91 */}
                <div
                    id="ua-page-91"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.05]"></div>

                    <div className="space-y-6">
                        {/* Page Header */}
                        <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                            <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                91
                            </span>
                            <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                BOOK TWO: THE OCCULT UNDERGROUND
                            </span>
                        </div>

                        {/* Competing Undergrounds */}
                        <div className="space-y-3">
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 text-black">
                                {GLOBAL_OVERVIEW.competingUndergroundsTitle}
                            </h2>
                            {GLOBAL_OVERVIEW.competingUndergroundsParagraphs.map(
                                (p, idx) => (
                                    <p
                                        key={idx}
                                        className="font-serif text-xs md:text-sm leading-relaxed text-stone-900">
                                        {p}
                                    </p>
                                ),
                            )}
                        </div>
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 91</span>
                    </div>
                </div>

                {/* PAGE 92 */}
                <div
                    id="ua-page-92"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.05]"></div>

                    <div className="flex-grow flex gap-4 md:gap-6">
                        <div className="flex-grow space-y-4">
                            {/* Page Header */}
                            <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                                <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                    CHAPTER SEVEN: GLOBAL OVERVIEW
                                </span>
                                <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                    92
                                </span>
                            </div>

                            {/* Claws of the Tiger */}
                            <div className="space-y-3">
                                <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 text-black">
                                    {GLOBAL_OVERVIEW.clawsOfTigerTitle}
                                </h2>
                                {GLOBAL_OVERVIEW.clawsOfTigerParagraphs.map(
                                    (p, idx) => (
                                        <p
                                            key={idx}
                                            className="font-serif text-xs md:text-sm leading-relaxed text-stone-900">
                                            {p}
                                        </p>
                                    ),
                                )}
                            </div>
                        </div>

                        <MarginSigilsSeven />
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 92</span>
                    </div>
                </div>
            </div>

            {/* =========================================================================
          SPREAD 10: PAGES 93 & 94 (CLAWS CONT, TIMELINE & WHAT YOU HEAR END)
          ========================================================================= */}
            <div
                id="ua-global-spread-93-94"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 93 */}
                <div
                    id="ua-page-93"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.05]"></div>

                    <div className="space-y-6">
                        {/* Page Header */}
                        <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                            <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                93
                            </span>
                            <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                BOOK TWO: THE OCCULT UNDERGROUND
                            </span>
                        </div>

                        {/* Historical Timeline */}
                        <div className="space-y-3">
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 text-black">
                                CHRONOLOGY OF COGNIZANCE: HISTORICAL TIGER
                                INCIDENTS (I)
                            </h2>
                            <div className="space-y-3 text-stone-900 text-xs md:text-sm leading-relaxed font-serif">
                                {timeline.slice(0, 10).map((t, idx) => (
                                    <div
                                        key={idx}
                                        className="p-2 border-b border-stone-200">
                                        <span className="font-mono text-[9px] text-stone-500 block font-bold uppercase">
                                            {t.year} * {t.location}
                                        </span>
                                        <p className="font-serif text-xs text-stone-850 mt-0.5">
                                            {t.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 93</span>
                    </div>
                </div>

                {/* PAGE 94 */}
                <div
                    id="ua-page-94"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.05]"></div>

                    <div className="flex-grow flex gap-4 md:gap-6">
                        <div className="flex-grow space-y-4">
                            {/* Page Header */}
                            <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                                <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                    CHAPTER SEVEN: GLOBAL OVERVIEW
                                </span>
                                <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                    94
                                </span>
                            </div>

                            {/* Historical Timeline (part 2) */}
                            <div className="space-y-3">
                                <h2 className="font-serif font-bold text-xs uppercase text-stone-500 tracking-wider">
                                    HISTORICAL TIGER INCIDENTS (II)
                                </h2>
                                <div className="space-y-3 text-stone-900 text-xs md:text-sm leading-relaxed font-serif">
                                    {timeline.slice(10).map((t, idx) => (
                                        <div
                                            key={idx}
                                            className="p-2 border-b border-stone-200">
                                            <span className="font-mono text-[9px] text-stone-500 block font-bold uppercase">
                                                {t.year} * {t.location}
                                            </span>
                                            <p className="font-serif text-xs text-stone-850 mt-0.5">
                                                {t.description}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* What You Hear end of chapter */}
                            <div className="space-y-3 pt-4">
                                <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 text-black">
                                    {GLOBAL_OVERVIEW.whatYouHearTitle}
                                </h2>
                                <div className="space-y-2 text-stone-900 text-xs md:text-sm leading-relaxed font-serif">
                                    <p>
                                        {
                                            GLOBAL_OVERVIEW
                                                .whatYouHearParagraphs[0]
                                        }
                                    </p>
                                    {GLOBAL_OVERVIEW.whatYouHearParagraphs
                                        .slice(1)
                                        .map((p, idx) => (
                                            <div
                                                key={idx}
                                                className="pl-3 border-l-2 border-stone-850 bg-stone-100/40 p-2 italic">
                                                "{p}"
                                            </div>
                                        ))}
                                </div>
                            </div>
                        </div>

                        <MarginSigilsSeven />
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 94 * END OF CHAPTER SEVEN</span>
                    </div>
                </div>
            </div>
        </div>
    )
}
