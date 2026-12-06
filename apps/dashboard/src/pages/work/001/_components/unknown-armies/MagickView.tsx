import React from 'react'
import { MAGICK_DATA } from './magickData'

// Chapter Nine Margin Sigils
const SigilSpiralEye = () => (
    <svg
        className="w-12 h-12 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <path
            d="M20,12 C24,12 26,15 26,18 C26,22 20,24 18,22 C16,20 18,16 21,17 C23,18 22,21 20,20"
            strokeLinecap="round"
        />
        <path d="M10,20 C15,13 25,13 30,20 C25,27 15,27 10,20 Z" />
        <circle cx="20" cy="20" r="1.5" fill="currentColor" />
    </svg>
)

const SigilStarCross = () => (
    <svg
        className="w-12 h-12 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <line x1="20" y1="6" x2="20" y2="34" />
        <line x1="6" y1="20" x2="34" y2="20" />
        <line x1="10" y1="10" x2="30" y2="30" />
        <line x1="30" y1="10" x2="10" y2="30" strokeDasharray="2,2" />
        <circle cx="20" cy="20" r="4" fill="currentColor" stroke="black" />
    </svg>
)

const SigilBrokenMirror = () => (
    <svg
        className="w-12 h-12 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <rect x="10" y="10" width="20" height="20" />
        <line x1="10" y1="10" x2="30" y2="30" />
        <line x1="10" y1="22" x2="24" y2="10" />
        <line x1="22" y1="30" x2="30" y2="18" />
        <circle cx="17" cy="15" r="1.5" fill="currentColor" />
        <circle cx="23" cy="25" r="1.5" fill="currentColor" />
    </svg>
)

const SigilInfinityCircle = () => (
    <svg
        className="w-12 h-12 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <path d="M14,20 C14,24 19,24 20,20 C21,16 26,16 26,20 C26,24 21,24 20,20 C19,16 14,16 14,20 Z" />
        <circle cx="20" cy="20" r="11" strokeDasharray="3,3" />
    </svg>
)

const SigilThreeCircles = () => (
    <svg
        className="w-12 h-12 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <circle cx="20" cy="14" r="5" />
        <circle cx="15" cy="24" r="5" />
        <circle cx="25" cy="24" r="5" />
        <line x1="20" y1="14" x2="15" y2="24" />
        <line x1="20" y1="14" x2="25" y2="24" />
        <line x1="15" y1="24" x2="25" y2="24" strokeDasharray="1,1" />
    </svg>
)

// High-fidelity margins for Chapter Nine
const MarginSigilsNine = () => (
    <div className="hidden lg:flex flex-col items-center justify-between h-full py-12 w-10 border-l border-stone-300 pl-4 select-text">
        <SigilSpiralEye />
        <SigilStarCross />
        <SigilBrokenMirror />
        <SigilInfinityCircle />
        <SigilThreeCircles />
        <SigilSpiralEye />
        <SigilStarCross />
        <SigilBrokenMirror />
        <SigilInfinityCircle />
        <SigilThreeCircles />
        <SigilSpiralEye />
    </div>
)

// White on Black Header Sigils for Chapter Nine Cover
const WhiteSigilOrbit = () => (
    <svg
        className="w-12 h-12 text-white opacity-90"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <circle cx="20" cy="20" r="12" />
        <circle cx="20" cy="20" r="6" strokeDasharray="2,2" />
        <line x1="20" y1="4" x2="20" y2="36" />
        <line x1="4" y1="20" x2="36" y2="20" />
    </svg>
)

const WhiteSigilAlchemy = () => (
    <svg
        className="w-12 h-12 text-white opacity-90"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <path d="M20,6 L32,28 H8 Z" />
        <circle cx="20" cy="17" r="3" fill="currentColor" />
        <line x1="20" y1="20" x2="20" y2="28" />
    </svg>
)

export default function MagickView() {
    const rMinor = MAGICK_DATA.minorRituals
    const rSig = MAGICK_DATA.significantRituals
    const thaum = MAGICK_DATA.authenticThaumaturgy
    const proxy = MAGICK_DATA.proxyRituals
    const tilt = MAGICK_DATA.tiltRituals

    return (
        <div
            id="ua-magick-chapter-container"
            className="space-y-16 mt-16 select-text border-t-4 border-black pt-16">
            {/* Chapter Marker Header */}
            <div className="text-center font-mono text-xs text-stone-500 uppercase tracking-widest max-w-xl mx-auto border-y border-stone-300 py-3">
                OFFICIAL RULEBOOK REPLICA * CHAPTER NINE: MAGICK
                <br />
                <span className="text-[10px] text-stone-400 font-normal">
                    All pages are fully transcribed and highlighted standard
                    text. No interactivity, no scrollbars.
                </span>
            </div>

            {/* =========================================================================
          SPREAD 1: PAGES 95 & 96 (CHAPTER COVER & INTROS)
          ========================================================================= */}
            <div
                id="ua-magick-spread-95-96"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 95 */}
                <div
                    id="ua-page-95"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.05]"></div>

                    <div>
                        {/* Page Header */}
                        <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                            <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                95
                            </span>
                            <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                BOOK TWO: THE WORLD OF OUR DESIRES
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

                            <div className="flex justify-center gap-8 mb-4">
                                <WhiteSigilOrbit />
                                <WhiteSigilAlchemy />
                                <WhiteSigilOrbit />
                                <WhiteSigilAlchemy />
                            </div>

                            <div className="text-xs font-mono tracking-widest opacity-80 uppercase mb-1">
                                {MAGICK_DATA.chapter}
                            </div>
                            <div className="text-3.5xl md:text-4xl font-serif font-black tracking-tight uppercase leading-tight">
                                {MAGICK_DATA.title}
                            </div>

                            <div className="flex justify-center gap-8 mt-4">
                                <WhiteSigilOrbit />
                                <WhiteSigilAlchemy />
                                <WhiteSigilOrbit />
                                <WhiteSigilAlchemy />
                            </div>
                        </div>

                        {/* Intro text */}
                        <div className="space-y-4 mb-6 text-stone-900 text-xs md:text-sm leading-relaxed font-serif">
                            <p className="first-letter:text-4xl first-letter:font-black first-letter:float-left first-letter:mr-2 first-letter:text-black">
                                {MAGICK_DATA.intro}
                            </p>
                        </div>

                        {/* Nature of Magick */}
                        <div className="space-y-4">
                            <h3 className="font-serif font-black text-sm tracking-wide text-black uppercase border-b-2 border-stone-300 pb-1">
                                THE NATURE OF MAGICK
                            </h3>
                            <p className="font-serif text-xs md:text-sm leading-relaxed text-stone-900">
                                {MAGICK_DATA.natureOfMagick}
                            </p>
                        </div>
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 95</span>
                    </div>
                </div>

                {/* PAGE 96 */}
                <div
                    id="ua-page-96"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.05]"></div>

                    <div className="flex-grow flex gap-4 md:gap-6">
                        <div className="flex-grow space-y-6">
                            {/* Page Header */}
                            <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                                <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                    CHAPTER NINE: MAGICK
                                </span>
                                <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                    96
                                </span>
                            </div>

                            {/* Ritual, Adept, Avatar, and Multiple Magicks */}
                            <div className="space-y-4 text-xs md:text-sm font-serif leading-relaxed text-stone-900">
                                <div>
                                    <h4 className="font-serif font-bold text-black uppercase tracking-wide border-b border-stone-300 pb-1 mb-1">
                                        RITUAL MAGICK
                                    </h4>
                                    <p>{MAGICK_DATA.ritualMagickIntro}</p>
                                </div>
                                <div>
                                    <h4 className="font-serif font-bold text-black uppercase tracking-wide border-b border-stone-300 pb-1 mb-1">
                                        ADEPT MAGICK
                                    </h4>
                                    <p>{MAGICK_DATA.adeptMagickIntro}</p>
                                </div>
                                <div>
                                    <h4 className="font-serif font-bold text-black uppercase tracking-wide border-b border-stone-300 pb-1 mb-1">
                                        AVATAR MAGICK
                                    </h4>
                                    <p>{MAGICK_DATA.avatarMagickIntro}</p>
                                </div>
                                <div>
                                    <h4 className="font-serif font-bold text-black uppercase tracking-wide border-b border-stone-300 pb-1 mb-1">
                                        MULTIPLE MAGICKS
                                    </h4>
                                    <p>{MAGICK_DATA.multipleMagicksIntro}</p>
                                </div>
                            </div>
                        </div>

                        <MarginSigilsNine />
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 96</span>
                    </div>
                </div>
            </div>

            {/* =========================================================================
          SPREAD 2: PAGES 97 & 98 (MINOR RITUALS PART 1)
          ========================================================================= */}
            <div
                id="ua-magick-spread-97-98"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 97 */}
                <div
                    id="ua-page-97"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.05]"></div>

                    <div className="space-y-6">
                        {/* Page Header */}
                        <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                            <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                97
                            </span>
                            <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                BOOK TWO: THE WORLD OF OUR DESIRES
                            </span>
                        </div>

                        <div className="space-y-4">
                            <h2 className="font-serif font-black text-xl tracking-tight text-black border-b-2 border-black pb-2 uppercase">
                                MINOR RITUALS
                            </h2>
                            <p className="font-serif text-xs md:text-sm text-stone-900 leading-relaxed italic">
                                {MAGICK_DATA.minorRitualsIntro}
                            </p>
                        </div>

                        {/* Rituals 1, 2, 3 */}
                        <div className="space-y-6">
                            {rMinor.slice(0, 3).map((r, idx) => (
                                <div
                                    key={idx}
                                    className="border border-stone-300 bg-stone-100/50 p-4 space-y-2">
                                    <h3 className="font-mono text-xs font-bold text-black border-b border-stone-400 pb-1">
                                        {r.name}
                                    </h3>
                                    <div className="grid grid-cols-2 text-[10px] font-mono text-stone-600 mb-2">
                                        <div>
                                            POWER: {r.power.toUpperCase()}
                                        </div>
                                        <div>COST: {r.cost}</div>
                                    </div>
                                    <p className="font-serif text-xs leading-relaxed text-stone-850">
                                        <strong>Effect:</strong> {r.effect}
                                    </p>
                                    <p className="font-serif text-xs leading-relaxed text-stone-850">
                                        <strong>Ritual Action:</strong>{' '}
                                        {r.action}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 97</span>
                    </div>
                </div>

                {/* PAGE 98 */}
                <div
                    id="ua-page-98"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.05]"></div>

                    <div className="flex-grow flex gap-4 md:gap-6">
                        <div className="flex-grow space-y-6">
                            {/* Page Header */}
                            <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                                <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                    CHAPTER NINE: MAGICK
                                </span>
                                <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                    98
                                </span>
                            </div>

                            {/* Rituals 4, 5, 6, 7 */}
                            <div className="space-y-6">
                                {rMinor.slice(3).map((r, idx) => (
                                    <div
                                        key={idx}
                                        className="border border-stone-300 bg-stone-100/50 p-4 space-y-2">
                                        <h3 className="font-mono text-xs font-bold text-black border-b border-stone-400 pb-1">
                                            {r.name}
                                        </h3>
                                        <div className="grid grid-cols-2 text-[10px] font-mono text-stone-600 mb-2">
                                            <div>
                                                POWER: {r.power.toUpperCase()}
                                            </div>
                                            <div>COST: {r.cost}</div>
                                        </div>
                                        <p className="font-serif text-xs leading-relaxed text-stone-850">
                                            <strong>Effect:</strong> {r.effect}
                                        </p>
                                        <p className="font-serif text-xs leading-relaxed text-stone-850">
                                            <strong>Ritual Action:</strong>{' '}
                                            {r.action}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <MarginSigilsNine />
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 98</span>
                    </div>
                </div>
            </div>

            {/* =========================================================================
          SPREAD 3: PAGES 99 & 100 (SIGNIFICANT RITUALS)
          ========================================================================= */}
            <div
                id="ua-magick-spread-99-100"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 99 */}
                <div
                    id="ua-page-99"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.05]"></div>

                    <div className="space-y-6">
                        {/* Page Header */}
                        <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                            <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                99
                            </span>
                            <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                BOOK TWO: THE WORLD OF OUR DESIRES
                            </span>
                        </div>

                        <div className="space-y-4">
                            <h2 className="font-serif font-black text-xl tracking-tight text-black border-b-2 border-black pb-2 uppercase">
                                SIGNIFICANT RITUALS
                            </h2>
                            <p className="font-serif text-xs md:text-sm text-stone-900 leading-relaxed italic">
                                {MAGICK_DATA.significantRitualsIntro}
                            </p>
                        </div>

                        {/* Significant Rituals 1, 2, 3, 4 */}
                        <div className="space-y-6">
                            {rSig.slice(0, 4).map((r, idx) => (
                                <div
                                    key={idx}
                                    className="border border-stone-300 bg-stone-100/50 p-4 space-y-2">
                                    <h3 className="font-mono text-xs font-bold text-black border-b border-stone-400 pb-1">
                                        {r.name}
                                    </h3>
                                    <div className="grid grid-cols-2 text-[10px] font-mono text-stone-600 mb-2">
                                        <div>
                                            POWER: {r.power.toUpperCase()}
                                        </div>
                                        <div>COST: {r.cost}</div>
                                    </div>
                                    <p className="font-serif text-xs leading-relaxed text-stone-850">
                                        <strong>Effect:</strong> {r.effect}
                                    </p>
                                    <p className="font-serif text-xs leading-relaxed text-stone-850">
                                        <strong>Ritual Action:</strong>{' '}
                                        {r.action}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 99</span>
                    </div>
                </div>

                {/* PAGE 100 */}
                <div
                    id="ua-page-100"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.05]"></div>

                    <div className="flex-grow flex gap-4 md:gap-6">
                        <div className="flex-grow space-y-6">
                            {/* Page Header */}
                            <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                                <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                    CHAPTER NINE: MAGICK
                                </span>
                                <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                    100
                                </span>
                            </div>

                            {/* Significant Rituals 5, 6, 7, 8 */}
                            <div className="space-y-6">
                                {rSig.slice(4).map((r, idx) => (
                                    <div
                                        key={idx}
                                        className="border border-stone-300 bg-stone-100/50 p-4 space-y-2">
                                        <h3 className="font-mono text-xs font-bold text-black border-b border-stone-400 pb-1">
                                            {r.name}
                                        </h3>
                                        <div className="grid grid-cols-2 text-[10px] font-mono text-stone-600 mb-2">
                                            <div>
                                                POWER: {r.power.toUpperCase()}
                                            </div>
                                            <div>COST: {r.cost}</div>
                                        </div>
                                        <p className="font-serif text-xs leading-relaxed text-stone-850">
                                            <strong>Effect:</strong> {r.effect}
                                        </p>
                                        <p className="font-serif text-xs leading-relaxed text-stone-850">
                                            <strong>Ritual Action:</strong>{' '}
                                            {r.action}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <MarginSigilsNine />
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 100</span>
                    </div>
                </div>
            </div>

            {/* =========================================================================
          SPREAD 4: PAGES 101 & 102 (MAJOR RITUALS, THAUMATURGY & PROXIES INTRO)
          ========================================================================= */}
            <div
                id="ua-magick-spread-101-102"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 101 */}
                <div
                    id="ua-page-101"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.05]"></div>

                    <div className="space-y-6">
                        {/* Page Header */}
                        <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                            <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                101
                            </span>
                            <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                BOOK TWO: THE WORLD OF OUR DESIRES
                            </span>
                        </div>

                        {/* Major Rituals */}
                        <div className="space-y-3">
                            <h2 className="font-serif font-black text-lg text-black uppercase border-b-2 border-black pb-1">
                                MAJOR RITUALS
                            </h2>
                            <p className="font-serif text-xs md:text-sm text-stone-900 leading-relaxed">
                                {MAGICK_DATA.majorRitualsIntro}
                            </p>
                        </div>

                        {/* Authentic Thaumaturgy */}
                        <div className="space-y-4 pt-4 border-t border-stone-300">
                            <h2 className="font-serif font-black text-lg text-black uppercase border-b-2 border-black pb-1">
                                {thaum.title}
                            </h2>
                            <p className="font-serif text-xs md:text-sm text-stone-900 leading-relaxed">
                                {thaum.description}
                            </p>

                            <div className="space-y-3 bg-stone-100 p-4 border border-stone-300 text-xs">
                                <div>
                                    <strong>Generate a Minor Charge:</strong>{' '}
                                    {thaum.stats.minor}
                                </div>
                                <div>
                                    <strong>
                                        Generate a Significant Charge:
                                    </strong>{' '}
                                    {thaum.stats.significant}
                                </div>
                                <div>
                                    <strong>Generate a Major Charge:</strong>{' '}
                                    {thaum.stats.major}
                                </div>
                                <div>
                                    <strong>Starting Charges:</strong>{' '}
                                    {thaum.stats.starting}
                                </div>
                                <div>
                                    <strong>Memorizing Rituals:</strong>{' '}
                                    {thaum.stats.memorizing}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 101</span>
                    </div>
                </div>

                {/* PAGE 102 */}
                <div
                    id="ua-page-102"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.05]"></div>

                    <div className="flex-grow flex gap-4 md:gap-6">
                        <div className="flex-grow space-y-6">
                            {/* Page Header */}
                            <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                                <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                    CHAPTER NINE: MAGICK
                                </span>
                                <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                    102
                                </span>
                            </div>

                            {/* Proxy Rituals Intro */}
                            <div className="space-y-4">
                                <h2 className="font-serif font-black text-lg text-black uppercase border-b-2 border-black pb-1">
                                    {proxy.title}
                                </h2>
                                <p className="font-serif text-xs md:text-sm text-stone-900 leading-relaxed">
                                    {proxy.intro}
                                </p>
                                <p className="font-serif text-xs md:text-sm text-stone-900 leading-relaxed italic">
                                    {proxy.minorSignificantIntro}
                                </p>
                            </div>

                            {/* Rooted Seed & Mirror of Lies */}
                            <div className="space-y-4 pt-4 border-t border-stone-300">
                                <div className="border border-stone-300 bg-stone-50 p-4 space-y-2">
                                    <h4 className="font-mono text-xs font-bold text-black border-b border-stone-300 pb-1">
                                        {proxy.rootedSeed.name}
                                    </h4>
                                    <div className="text-[10px] font-mono text-stone-600">
                                        POWER:{' '}
                                        {proxy.rootedSeed.power.toUpperCase()} *
                                        COST: {proxy.rootedSeed.cost}
                                    </div>
                                    <p className="font-serif text-xs text-stone-850">
                                        <strong>Effect:</strong>{' '}
                                        {proxy.rootedSeed.effect}
                                    </p>
                                    <p className="font-serif text-xs text-stone-850">
                                        <strong>Action:</strong>{' '}
                                        {proxy.rootedSeed.action}
                                    </p>
                                </div>

                                <div className="border border-stone-300 bg-stone-50 p-4 space-y-2">
                                    <h4 className="font-mono text-xs font-bold text-black border-b border-stone-300 pb-1">
                                        {proxy.mirrorOfLies.name}
                                    </h4>
                                    <div className="text-[10px] font-mono text-stone-600">
                                        POWER:{' '}
                                        {proxy.mirrorOfLies.power.toUpperCase()}{' '}
                                        * COST: {proxy.mirrorOfLies.cost}
                                    </div>
                                    <p className="font-serif text-xs text-stone-850">
                                        <strong>Effect:</strong>{' '}
                                        {proxy.mirrorOfLies.effect}
                                    </p>
                                    <p className="font-serif text-xs text-stone-850">
                                        <strong>Action:</strong>{' '}
                                        {proxy.mirrorOfLies.action}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <MarginSigilsNine />
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 102</span>
                    </div>
                </div>
            </div>

            {/* =========================================================================
          SPREAD 5: PAGES 103 & 104 (PROXIES SPECS & EFFECTS)
          ========================================================================= */}
            <div
                id="ua-magick-spread-103-104"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 103 */}
                <div
                    id="ua-page-103"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.05]"></div>

                    <div className="space-y-6">
                        {/* Page Header */}
                        <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                            <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                103
                            </span>
                            <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                BOOK TWO: THE WORLD OF OUR DESIRES
                            </span>
                        </div>

                        <div className="space-y-4">
                            <h3 className="font-serif font-bold text-sm text-black uppercase border-b-2 border-stone-300 pb-1">
                                CREATING A PROXY
                            </h3>
                            <p className="font-serif text-xs md:text-sm text-stone-900 leading-relaxed">
                                {proxy.creating}
                            </p>
                        </div>

                        {/* Similarity Factors Table */}
                        <div className="border border-stone-400">
                            <div className="bg-black text-white p-2 text-center font-mono text-[10px] uppercase tracking-wider">
                                SIMILARITY FACTORS FOR PROXY BIND
                            </div>
                            <table className="w-full text-left border-collapse text-[11px] font-serif">
                                <thead>
                                    <tr className="bg-stone-200 font-mono text-[10px] border-b border-stone-400">
                                        <th className="p-2 border-r border-stone-400">
                                            BONUS
                                        </th>
                                        <th className="p-2">
                                            SIMILARITY FACTOR
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-stone-300">
                                    {proxy.similarityFactors.map((f, idx) => (
                                        <tr
                                            key={idx}
                                            className="hover:bg-stone-100">
                                            <td className="p-2 border-r border-stone-400 font-mono font-bold text-center">
                                                {f.bonus}
                                            </td>
                                            <td className="p-2 text-stone-900">
                                                {f.factor}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Strengthening, Recognizing, Breaking, and Using Proxies */}
                        <div className="space-y-4 pt-4 border-t border-stone-300 font-serif text-xs md:text-sm leading-relaxed text-stone-900">
                            <div>
                                <strong className="text-black uppercase font-mono block mb-1">
                                    Strengthening a Proxy:
                                </strong>
                                {proxy.strengthening}
                            </div>
                            <div>
                                <strong className="text-black uppercase font-mono block mb-1">
                                    Recognizing a Proxy:
                                </strong>
                                {proxy.recognizing}
                            </div>
                        </div>
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 103</span>
                    </div>
                </div>

                {/* PAGE 104 */}
                <div
                    id="ua-page-104"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.05]"></div>

                    <div className="flex-grow flex gap-4 md:gap-6">
                        <div className="flex-grow space-y-6">
                            {/* Page Header */}
                            <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                                <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                    CHAPTER NINE: MAGICK
                                </span>
                                <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                    104
                                </span>
                            </div>

                            <div className="space-y-4 font-serif text-xs md:text-sm leading-relaxed text-stone-900">
                                <div>
                                    <strong className="text-black uppercase font-mono block mb-1">
                                        Breaking a Proxy:
                                    </strong>
                                    {proxy.breaking}
                                </div>
                                <div>
                                    <strong className="text-black uppercase font-mono block mb-1">
                                        Using a Proxy:
                                    </strong>
                                    {proxy.using}
                                </div>
                            </div>

                            {/* Minor and Significant Proxy Effects */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-stone-300">
                                <div className="space-y-3">
                                    <h4 className="font-mono text-xs font-bold text-black border-b border-stone-400 pb-1">
                                        {proxy.minorEffects.title}
                                    </h4>
                                    <div className="space-y-2 text-xs font-serif leading-relaxed text-stone-850">
                                        <p>
                                            <strong>
                                                Consciousness Peeping:
                                            </strong>{' '}
                                            {
                                                proxy.minorEffects
                                                    .consciousnessPeeping
                                            }
                                        </p>
                                        <p>
                                            <strong>
                                                Long Distance Blocking:
                                            </strong>{' '}
                                            {
                                                proxy.minorEffects
                                                    .longDistanceBlocking
                                            }
                                        </p>
                                        <p>
                                            <strong>Remote Charging:</strong>{' '}
                                            {proxy.minorEffects.remoteCharging}
                                        </p>
                                        <p>
                                            <strong>Taboo Fuzz:</strong>{' '}
                                            {proxy.minorEffects.tabooFuzz}
                                        </p>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <h4 className="font-mono text-xs font-bold text-black border-b border-stone-400 pb-1">
                                        {proxy.significantEffects.title}
                                    </h4>
                                    <div className="space-y-2 text-xs font-serif leading-relaxed text-stone-850">
                                        <p>
                                            <strong>Charge Theft:</strong>{' '}
                                            {
                                                proxy.significantEffects
                                                    .chargeTheft
                                            }
                                        </p>
                                        <p>
                                            <strong>
                                                Consciousness Swapping:
                                            </strong>{' '}
                                            {
                                                proxy.significantEffects
                                                    .consciousnessSwapping
                                            }
                                        </p>
                                        <p>
                                            <strong>Death Dumping:</strong>{' '}
                                            {
                                                proxy.significantEffects
                                                    .deathDumping
                                            }
                                        </p>
                                        <p>
                                            <strong>Taboo Dumping:</strong>{' '}
                                            {
                                                proxy.significantEffects
                                                    .tabooDumping
                                            }
                                        </p>
                                        <p>
                                            <strong>Taboo Static:</strong>{' '}
                                            {
                                                proxy.significantEffects
                                                    .tabooStatic
                                            }
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <MarginSigilsNine />
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 104</span>
                    </div>
                </div>
            </div>

            {/* =========================================================================
          SPREAD 6: PAGES 105 & 106 (TILT RITUALS INTRO & BONDS)
          ========================================================================= */}
            <div
                id="ua-magick-spread-105-106"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 105 */}
                <div
                    id="ua-page-105"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.05]"></div>

                    <div className="space-y-6">
                        {/* Page Header */}
                        <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                            <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                105
                            </span>
                            <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                BOOK TWO: THE WORLD OF OUR DESIRES
                            </span>
                        </div>

                        {/* Tilt Rituals Intro */}
                        <div className="space-y-4">
                            <h2 className="font-serif font-black text-lg text-black uppercase border-b-2 border-black pb-1">
                                {tilt.title}
                            </h2>
                            <p className="font-serif text-xs md:text-sm text-stone-900 leading-relaxed">
                                {tilt.intro}
                            </p>
                            <p className="font-serif text-xs md:text-sm text-stone-900 leading-relaxed italic border-l-2 border-black pl-3 bg-stone-50 py-1">
                                {tilt.overview}
                            </p>
                        </div>
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 105</span>
                    </div>
                </div>

                {/* PAGE 106 */}
                <div
                    id="ua-page-106"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.05]"></div>

                    <div className="flex-grow flex gap-4 md:gap-6">
                        <div className="flex-grow space-y-6">
                            {/* Page Header */}
                            <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                                <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                    CHAPTER NINE: MAGICK
                                </span>
                                <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                    106
                                </span>
                            </div>

                            {/* Learning Tilts & Bonds */}
                            <div className="space-y-4">
                                <div>
                                    <h4 className="font-serif font-bold text-black uppercase tracking-wide border-b border-stone-300 pb-1 mb-1">
                                        LEARNING TILTS
                                    </h4>
                                    <p className="font-serif text-xs md:text-sm leading-relaxed text-stone-900">
                                        {tilt.learning}
                                    </p>
                                </div>

                                <div className="border border-stone-300 bg-stone-100/50 p-4 space-y-3">
                                    <h4 className="font-mono text-xs font-bold text-black border-b border-stone-400 pb-1">
                                        {tilt.bonds.title}
                                    </h4>
                                    <p className="font-serif text-xs leading-relaxed text-stone-850">
                                        <strong>Rules:</strong>{' '}
                                        {tilt.bonds.rules}
                                    </p>
                                    <div className="space-y-2 text-[11px] font-serif border-t border-stone-300 pt-2 text-stone-800">
                                        <p>
                                            <strong>Minor Effect:</strong>{' '}
                                            {tilt.bonds.effects.minor}
                                        </p>
                                        <p>
                                            <strong>Significant Effect:</strong>{' '}
                                            {tilt.bonds.effects.significant}
                                        </p>
                                        <p>
                                            <strong>Major Effect:</strong>{' '}
                                            {tilt.bonds.effects.major}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <MarginSigilsNine />
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 106</span>
                    </div>
                </div>
            </div>

            {/* =========================================================================
          SPREAD 7: PAGES 107 & 108 (BOONS, HEXES & WARDS)
          ========================================================================= */}
            <div
                id="ua-magick-spread-107-108"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 107 */}
                <div
                    id="ua-page-107"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.05]"></div>

                    <div className="space-y-6">
                        {/* Page Header */}
                        <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                            <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                107
                            </span>
                            <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                BOOK TWO: THE WORLD OF OUR DESIRES
                            </span>
                        </div>

                        {/* Boons */}
                        <div className="border border-stone-300 bg-stone-100/50 p-4 space-y-3">
                            <h4 className="font-mono text-xs font-bold text-black border-b border-stone-400 pb-1">
                                {tilt.boons.title}
                            </h4>
                            <p className="font-serif text-xs leading-relaxed text-stone-850">
                                <strong>Rules:</strong> {tilt.boons.rules}
                            </p>
                            <div className="space-y-2 text-[11px] font-serif border-t border-stone-300 pt-2 text-stone-800">
                                <p>
                                    <strong>Minor Effect:</strong>{' '}
                                    {tilt.boons.effects.minor}
                                </p>
                                <p>
                                    <strong>Significant Effect:</strong>{' '}
                                    {tilt.boons.effects.significant}
                                </p>
                                <p>
                                    <strong>Major Effect:</strong>{' '}
                                    {tilt.boons.effects.major}
                                </p>
                            </div>
                        </div>

                        {/* Hexes */}
                        <div className="border border-stone-300 bg-stone-100/50 p-4 space-y-3">
                            <h4 className="font-mono text-xs font-bold text-black border-b border-stone-400 pb-1">
                                {tilt.hexes.title}
                            </h4>
                            <p className="font-serif text-xs leading-relaxed text-stone-850">
                                <strong>Rules:</strong> {tilt.hexes.rules}
                            </p>
                            <div className="space-y-2 text-[11px] font-serif border-t border-stone-300 pt-2 text-stone-800">
                                <p>
                                    <strong>Minor Effect:</strong>{' '}
                                    {tilt.hexes.effects.minor}
                                </p>
                                <p>
                                    <strong>Significant Effect:</strong>{' '}
                                    {tilt.hexes.effects.significant}
                                </p>
                                <p>
                                    <strong>Major Effect:</strong>{' '}
                                    {tilt.hexes.effects.major}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 107</span>
                    </div>
                </div>

                {/* PAGE 108 */}
                <div
                    id="ua-page-108"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.05]"></div>

                    <div className="flex-grow flex gap-4 md:gap-6">
                        <div className="flex-grow space-y-6">
                            {/* Page Header */}
                            <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                                <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                    CHAPTER NINE: MAGICK
                                </span>
                                <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                    108
                                </span>
                            </div>

                            {/* Wards */}
                            <div className="border border-stone-300 bg-stone-100/50 p-4 space-y-3">
                                <h4 className="font-mono text-xs font-bold text-black border-b border-stone-400 pb-1">
                                    {tilt.wards.title}
                                </h4>
                                <p className="font-serif text-xs leading-relaxed text-stone-850">
                                    <strong>Rules:</strong> {tilt.wards.rules}
                                </p>
                                <div className="space-y-2 text-[11px] font-serif border-t border-stone-300 pt-2 text-stone-800">
                                    <p>
                                        <strong>Minor Effect:</strong>{' '}
                                        {tilt.wards.effects.minor}
                                    </p>
                                    <p>
                                        <strong>Significant Effect:</strong>{' '}
                                        {tilt.wards.effects.significant}
                                    </p>
                                    <p>
                                        <strong>Major Effect:</strong>{' '}
                                        {tilt.wards.effects.major}
                                    </p>
                                </div>
                            </div>

                            {/* Other Tilts, Detecting, Renouncing, Targeting */}
                            <div className="space-y-4 text-xs md:text-sm font-serif leading-relaxed text-stone-900 border-t border-stone-300 pt-4">
                                <div>
                                    <strong className="text-black uppercase font-mono block mb-1">
                                        Other Tilts:
                                    </strong>
                                    {tilt.otherTilts}
                                </div>
                                <div>
                                    <strong className="text-black uppercase font-mono block mb-1">
                                        Detecting Tilts:
                                    </strong>
                                    {tilt.detecting}
                                </div>
                                <div>
                                    <strong className="text-black uppercase font-mono block mb-1">
                                        Renouncing Tilts:
                                    </strong>
                                    {tilt.renouncing}
                                </div>
                            </div>
                        </div>

                        <MarginSigilsNine />
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 108</span>
                    </div>
                </div>
            </div>

            {/* =========================================================================
          SPREAD 8: PAGE 109 (TARGETING, TILTS & PROXIES, SYMBOLIC ELEMENTS, INVESTED ELEMENTS)
          ========================================================================= */}
            <div
                id="ua-magick-spread-109"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 109 */}
                <div
                    id="ua-page-109"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.05]"></div>

                    <div className="space-y-6">
                        {/* Page Header */}
                        <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                            <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                109
                            </span>
                            <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                BOOK TWO: THE WORLD OF OUR DESIRES
                            </span>
                        </div>

                        <div className="space-y-4 text-xs md:text-sm font-serif leading-relaxed text-stone-900">
                            <div>
                                <strong className="text-black uppercase font-mono block mb-1">
                                    Targeting Tilts:
                                </strong>
                                {tilt.targeting}
                            </div>
                            <div>
                                <strong className="text-black uppercase font-mono block mb-1">
                                    Tilts and Proxies:
                                </strong>
                                {tilt.tiltsAndProxies}
                            </div>
                            <div>
                                <strong className="text-black uppercase font-mono block mb-1">
                                    About Symbolic Elements:
                                </strong>
                                {tilt.symbolicElements}
                            </div>
                        </div>
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 109</span>
                    </div>
                </div>

                {/* PAGE 109B */}
                <div
                    id="ua-page-109b"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.05]"></div>

                    <div className="flex-grow flex gap-4 md:gap-6">
                        <div className="flex-grow space-y-6">
                            {/* Page Header */}
                            <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                                <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                    CHAPTER NINE: MAGICK
                                </span>
                                <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                    109B
                                </span>
                            </div>

                            {/* Invested Elements, Limits on Symbolic Elements */}
                            <div className="space-y-4 text-xs md:text-sm font-serif leading-relaxed text-stone-900">
                                <div>
                                    <strong className="text-black uppercase font-mono block mb-1">
                                        Invested Elements:
                                    </strong>
                                    {tilt.investedElements}
                                </div>
                                <div>
                                    <strong className="text-black uppercase font-mono block mb-1">
                                        Limits on Symbolic Elements:
                                    </strong>
                                    {tilt.limitsOnElements}
                                </div>
                            </div>
                        </div>

                        <MarginSigilsNine />
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 109 (CONT.)</span>
                    </div>
                </div>
            </div>
        </div>
    )
}
