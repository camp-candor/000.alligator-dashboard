import React from 'react'
import {
    MADNESS_INTRO,
    STRESS_GAUGES,
    GETTING_CALLOUS,
    GETTING_CRAZY,
    MENTAL_HELP_PRE,
    PERMANENT_MADNESS,
    MENTAL_HELP_POST,
    SOMETHING_TO_THINK_ABOUT_MADNESS,
} from './madnessData'

// Inline High-fidelity SVG Madness Sigils for margin decoration
const SigilVortex = () => (
    <svg
        className="w-8 h-8 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <path
            d="M20,20 C22,14 14,12 12,18 C10,24 22,26 26,18 C30,10 14,6 8,18 C2,30 26,34 32,18 C38,2 14,-2 4,18"
            strokeLinecap="round"
        />
        <circle cx="20" cy="20" r="1" fill="currentColor" />
    </svg>
)

const SigilFracturedCircle = () => (
    <svg
        className="w-8 h-8 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <circle cx="20" cy="20" r="14" />
        <path
            d="M20,6 L20,34 M14,12 L26,12 M10,20 L30,20 M14,28 L26,28"
            strokeDasharray="2,2"
        />
        <path d="M11,11 L29,29" />
        <path d="M29,11 L11,29" strokeDasharray="1,2" />
    </svg>
)

const SigilCage = () => (
    <svg
        className="w-8 h-8 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <rect x="10" y="10" width="20" height="20" rx="1" />
        <line x1="14" y1="10" x2="14" y2="30" />
        <line x1="18" y1="10" x2="18" y2="30" strokeWidth="2" />
        <line x1="22" y1="10" x2="22" y2="30" strokeWidth="2" />
        <line x1="26" y1="10" x2="26" y2="30" />
        <line x1="10" y1="15" x2="30" y2="15" />
        <line x1="10" y1="20" x2="30" y2="20" strokeDasharray="2,1" />
        <line x1="10" y1="25" x2="30" y2="25" />
    </svg>
)

const SigilAllSeeingEye = () => (
    <svg
        className="w-8 h-8 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <path d="M6,20 C12,12 28,12 34,20 C28,28 12,28 6,20 Z" />
        <circle cx="20" cy="20" r="6" />
        <circle cx="20" cy="20" r="2.5" fill="currentColor" />
        <line x1="20" y1="6" x2="20" y2="9" />
        <line x1="20" y1="31" x2="20" y2="34" />
        <line x1="6" y1="20" x2="9" y2="20" />
        <line x1="31" y1="20" x2="34" y2="20" />
    </svg>
)

const SigilRorschach = () => (
    <svg
        className="w-8 h-8 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <path
            d="M12,10 C15,15 10,25 15,30 C18,30 20,25 20,20 C20,25 22,30 25,30 C30,25 25,15 28,10 C24,12 20,15 20,18 C20,15 16,12 12,10 Z"
            fill="currentColor"
        />
        <circle cx="20" cy="34" r="1.5" fill="currentColor" />
    </svg>
)

const MarginSigilsColumn = () => (
    <div className="hidden lg:flex flex-col items-center justify-between h-full py-12 w-10 border-l border-stone-300 pl-4 select-text">
        <SigilVortex />
        <SigilFracturedCircle />
        <SigilCage />
        <SigilAllSeeingEye />
        <SigilRorschach />
        <SigilVortex />
        <SigilFracturedCircle />
        <SigilCage />
    </div>
)

export default function MadnessView() {
    const violenceGauge = STRESS_GAUGES[0]
    const unnaturalGauge = STRESS_GAUGES[1]
    const helplessnessGauge = STRESS_GAUGES[2]
    const isolationGauge = STRESS_GAUGES[3]
    const selfGauge = STRESS_GAUGES[4]

    return (
        <div
            id="ua-madness-chapter-container"
            className="space-y-16 select-text">
            {/* Visual Header Strip */}
            <div className="text-center font-mono text-xs text-stone-500 uppercase tracking-widest max-w-xl mx-auto border-y border-stone-300 py-3">
                OFFICIAL RULEBOOK REPLICA * CHAPTER FIVE: MADNESS
                <br />
                <span className="text-[10px] text-stone-400 font-normal">
                    All sections are fully transcribed and highlighted standard
                    text. No interactivity.
                </span>
            </div>

            {/* =========================================================================
          SPREAD 1: PAGES 64 & 65 (INTRO, STRESS CHECKS, VIOLENCE & UNNATURAL)
          ========================================================================= */}
            <div
                id="ua-madness-spread-64-65"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 64 */}
                <div
                    id="ua-page-64"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1200px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.05]"></div>

                    <div>
                        {/* Page Header */}
                        <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                            <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                64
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
                                {MADNESS_INTRO.chapter}
                            </div>
                            <div className="text-4xl font-serif font-black tracking-tight uppercase">
                                {MADNESS_INTRO.title}
                            </div>
                        </div>

                        {/* Content text */}
                        <div className="space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed">
                            {MADNESS_INTRO.openingParagraphs.map((p, idx) => (
                                <p key={idx} className="font-serif">
                                    {p}
                                </p>
                            ))}

                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 pt-4 text-black">
                                {MADNESS_INTRO.stressChecksHeader}
                            </h2>

                            <div className="space-y-3 pt-2">
                                {MADNESS_INTRO.stressChecksParagraphs.map(
                                    (p, idx) => (
                                        <p
                                            key={idx}
                                            className="text-xs font-serif leading-relaxed">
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
                        <span>PAGE 64</span>
                    </div>
                </div>

                {/* PAGE 65 */}
                <div
                    id="ua-page-65"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1200px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.05]"></div>

                    <div className="flex-grow flex gap-4 md:gap-6">
                        <div className="flex-grow space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed">
                            {/* Page Header */}
                            <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                                <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                    CHAPTER FIVE: MADNESS
                                </span>
                                <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                    65
                                </span>
                            </div>

                            {/* Stress Check Examples Column / Rules explanation */}
                            <div className="space-y-3 select-text bg-stone-50/50 p-4 border border-stone-200">
                                <span className="font-mono text-[10px] font-bold text-stone-500 block uppercase mb-1">
                                    STRESS RESOLUTION & EXAMPLES
                                </span>
                                {MADNESS_INTRO.rightColumnParagraphs.map(
                                    (p, idx) => {
                                        const isExample =
                                            p.startsWith('Example:')
                                        return (
                                            <p
                                                key={idx}
                                                className={`text-xs font-serif leading-relaxed ${isExample ? 'italic border-l-2 border-black pl-3 bg-stone-100/50 py-1' : ''}`}>
                                                {p}
                                            </p>
                                        )
                                    },
                                )}
                            </div>

                            {/* Abstract spiral graphic */}
                            <div className="py-4 flex justify-center">
                                <svg
                                    className="w-16 h-16 text-black opacity-80"
                                    viewBox="0 0 40 40"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5">
                                    <path d="M20,20 C20,12 28,12 28,20 C28,28 12,28 12,20 C12,12 32,12 32,20 C32,32 8,32 8,20 C8,8 36,8 36,20" />
                                    <circle
                                        cx="20"
                                        cy="20"
                                        r="2"
                                        fill="currentColor"
                                    />
                                </svg>
                            </div>
                        </div>

                        <MarginSigilsColumn />
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 65</span>
                    </div>
                </div>
            </div>

            {/* =========================================================================
          SPREAD 2: PAGES 65_STRESS & 66 (VIOLENCE STRESS & UNNATURAL STRESS DETAILS)
          ========================================================================= */}
            <div
                id="ua-madness-spread-details"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 65B - VIOLENCE */}
                <div
                    id="ua-page-65b"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.05]"></div>

                    <div>
                        {/* Page Header */}
                        <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                            <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                65A
                            </span>
                            <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                THE STRESS AXES
                            </span>
                        </div>

                        {/* Violence header */}
                        <div className="bg-stone-900 text-white px-4 py-2 font-serif font-black text-base uppercase tracking-wider mb-3">
                            THE VIOLENCE STRESS
                        </div>

                        <div className="space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed">
                            <p className="font-serif italic text-stone-800 leading-normal bg-stone-50 border border-stone-200 p-3">
                                {violenceGauge.description}
                            </p>

                            {/* Sample Checks */}
                            <h3 className="font-mono text-xs font-bold text-black uppercase tracking-wider border-b border-black pb-1 pt-2">
                                SAMPLE VIOLENCE CHECKS
                            </h3>
                            <div className="space-y-1 bg-stone-100/40 p-3 font-serif text-xs">
                                {violenceGauge.checks.map((check, idx) => (
                                    <div
                                        key={idx}
                                        className="flex gap-2 py-0.5 border-b border-stone-200/50">
                                        <span className="font-mono font-bold text-stone-600 min-w-[20px]">
                                            {idx + 1}
                                        </span>
                                        <span>{check}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Failed Notches */}
                            <h3 className="font-mono text-xs font-bold text-red-800 uppercase tracking-wider border-b border-red-700 pb-1 pt-2">
                                FAILED VIOLENCE NOTCHES
                            </h3>
                            <div className="space-y-2 pt-1 font-serif text-xs">
                                {violenceGauge.failedNotches.map(
                                    (desc, idx) => (
                                        <div
                                            key={idx}
                                            className="pl-3 border-l-2 border-red-700 py-0.5">
                                            <strong className="font-mono text-[10px] text-red-900 block uppercase">
                                                NOTCH {idx + 1}
                                            </strong>
                                            <p>{desc}</p>
                                        </div>
                                    ),
                                )}
                            </div>

                            {/* Hardened Notches */}
                            <h3 className="font-mono text-xs font-bold text-black uppercase tracking-wider border-b border-black pb-1 pt-2">
                                HARDENED VIOLENCE NOTCHES
                            </h3>
                            <div className="space-y-2 pt-1 font-serif text-xs">
                                {violenceGauge.hardenedNotches.map(
                                    (desc, idx) => {
                                        const parts = desc.split(' ')
                                        const range = parts[0]
                                        const content = parts.slice(1).join(' ')
                                        return (
                                            <div
                                                key={idx}
                                                className="pl-3 border-l-2 border-stone-800 py-0.5">
                                                <strong className="font-mono text-[10px] text-stone-900 block">
                                                    NOTCHES {range}
                                                </strong>
                                                <p>{content}</p>
                                            </div>
                                        )
                                    },
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 65 (V)</span>
                    </div>
                </div>

                {/* PAGE 65C - UNNATURAL */}
                <div
                    id="ua-page-65c"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.05]"></div>

                    <div className="flex-grow flex gap-4 md:gap-6">
                        <div className="flex-grow space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed">
                            {/* Page Header */}
                            <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                                <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                    THE STRESS AXES
                                </span>
                                <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                    65B
                                </span>
                            </div>

                            {/* Unnatural header */}
                            <div className="bg-stone-900 text-white px-4 py-2 font-serif font-black text-base uppercase tracking-wider mb-3">
                                THE UNNATURAL STRESS
                            </div>

                            <p className="font-serif italic text-stone-800 leading-normal bg-stone-50 border border-stone-200 p-3">
                                {unnaturalGauge.description}
                            </p>

                            {/* Sample Checks */}
                            <h3 className="font-mono text-xs font-bold text-black uppercase tracking-wider border-b border-black pb-1 pt-2">
                                SAMPLE UNNATURAL CHECKS
                            </h3>
                            <div className="space-y-1 bg-stone-100/40 p-3 font-serif text-xs">
                                {unnaturalGauge.checks.map((check, idx) => (
                                    <div
                                        key={idx}
                                        className="flex gap-2 py-0.5 border-b border-stone-200/50">
                                        <span className="font-mono font-bold text-stone-600 min-w-[20px]">
                                            {idx + 1}
                                        </span>
                                        <span>{check}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Failed Notches */}
                            <h3 className="font-mono text-xs font-bold text-red-800 uppercase tracking-wider border-b border-red-700 pb-1 pt-2">
                                FAILED UNNATURAL NOTCHES
                            </h3>
                            <div className="space-y-2 pt-1 font-serif text-xs">
                                {unnaturalGauge.failedNotches.map(
                                    (desc, idx) => (
                                        <div
                                            key={idx}
                                            className="pl-3 border-l-2 border-red-700 py-0.5">
                                            <strong className="font-mono text-[10px] text-red-900 block uppercase">
                                                NOTCH {idx + 1}
                                            </strong>
                                            <p>{desc}</p>
                                        </div>
                                    ),
                                )}
                            </div>

                            {/* Hardened Notches */}
                            <h3 className="font-mono text-xs font-bold text-black uppercase tracking-wider border-b border-black pb-1 pt-2">
                                HARDENED UNNATURAL NOTCHES
                            </h3>
                            <div className="space-y-2 pt-1 font-serif text-xs">
                                {unnaturalGauge.hardenedNotches.map(
                                    (desc, idx) => {
                                        const parts = desc.split(' ')
                                        const range = parts[0]
                                        const content = parts.slice(1).join(' ')
                                        return (
                                            <div
                                                key={idx}
                                                className="pl-3 border-l-2 border-stone-800 py-0.5">
                                                <strong className="font-mono text-[10px] text-stone-900 block">
                                                    NOTCHES {range}
                                                </strong>
                                                <p>{content}</p>
                                            </div>
                                        )
                                    },
                                )}
                            </div>
                        </div>

                        <MarginSigilsColumn />
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 65 (U)</span>
                    </div>
                </div>
            </div>

            {/* =========================================================================
          SPREAD 3: PAGES 66 & 67 (HELPLESSNESS STRESS & ISOLATION STRESS)
          ========================================================================= */}
            <div
                id="ua-madness-spread-66-67"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 66 */}
                <div
                    id="ua-page-66"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.05]"></div>

                    <div>
                        {/* Page Header */}
                        <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                            <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                66
                            </span>
                            <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                BOOK ONE: THE SECRET NAMES OF STREETS
                            </span>
                        </div>

                        {/* Helplessness header */}
                        <div className="bg-stone-900 text-white px-4 py-2 font-serif font-black text-base uppercase tracking-wider mb-3">
                            THE HELPLESSNESS STRESS
                        </div>

                        <div className="space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed">
                            <p className="font-serif italic text-stone-800 leading-normal bg-stone-50 border border-stone-200 p-3">
                                {helplessnessGauge.description}
                            </p>

                            {/* Sample Checks */}
                            <h3 className="font-mono text-xs font-bold text-black uppercase tracking-wider border-b border-black pb-1 pt-2">
                                SAMPLE HELPLESSNESS CHECKS
                            </h3>
                            <div className="space-y-1 bg-stone-100/40 p-3 font-serif text-xs">
                                {helplessnessGauge.checks.map((check, idx) => (
                                    <div
                                        key={idx}
                                        className="flex gap-2 py-0.5 border-b border-stone-200/50">
                                        <span className="font-mono font-bold text-stone-600 min-w-[20px]">
                                            {idx + 1}
                                        </span>
                                        <span>{check}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Failed Notches */}
                            <h3 className="font-mono text-xs font-bold text-red-800 uppercase tracking-wider border-b border-red-700 pb-1 pt-2">
                                FAILED HELPLESSNESS NOTCHES
                            </h3>
                            <div className="space-y-2 pt-1 font-serif text-xs">
                                {helplessnessGauge.failedNotches.map(
                                    (desc, idx) => (
                                        <div
                                            key={idx}
                                            className="pl-3 border-l-2 border-red-700 py-0.5">
                                            <strong className="font-mono text-[10px] text-red-900 block uppercase">
                                                NOTCH {idx + 1}
                                            </strong>
                                            <p>{desc}</p>
                                        </div>
                                    ),
                                )}
                            </div>

                            {/* Hardened Notches */}
                            <h3 className="font-mono text-xs font-bold text-black uppercase tracking-wider border-b border-black pb-1 pt-2">
                                HARDENED HELPLESSNESS NOTCHES
                            </h3>
                            <div className="space-y-2 pt-1 font-serif text-xs">
                                {helplessnessGauge.hardenedNotches.map(
                                    (desc, idx) => {
                                        const parts = desc.split(' ')
                                        const range = parts[0]
                                        const content = parts.slice(1).join(' ')
                                        return (
                                            <div
                                                key={idx}
                                                className="pl-3 border-l-2 border-stone-800 py-0.5">
                                                <strong className="font-mono text-[10px] text-stone-900 block">
                                                    NOTCHES {range}
                                                </strong>
                                                <p>{content}</p>
                                            </div>
                                        )
                                    },
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 66</span>
                    </div>
                </div>

                {/* PAGE 67 */}
                <div
                    id="ua-page-67"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.05]"></div>

                    <div className="flex-grow flex gap-4 md:gap-6">
                        <div className="flex-grow space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed">
                            {/* Page Header */}
                            <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                                <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                    CHAPTER FIVE: MADNESS
                                </span>
                                <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                    67
                                </span>
                            </div>

                            {/* Isolation header */}
                            <div className="bg-stone-900 text-white px-4 py-2 font-serif font-black text-base uppercase tracking-wider mb-3">
                                THE ISOLATION STRESS
                            </div>

                            <p className="font-serif italic text-stone-800 leading-normal bg-stone-50 border border-stone-200 p-3">
                                {isolationGauge.description}
                            </p>

                            {/* Sample Checks */}
                            <h3 className="font-mono text-xs font-bold text-black uppercase tracking-wider border-b border-black pb-1 pt-2">
                                SAMPLE ISOLATION CHECKS
                            </h3>
                            <div className="space-y-1 bg-stone-100/40 p-3 font-serif text-xs">
                                {isolationGauge.checks.map((check, idx) => (
                                    <div
                                        key={idx}
                                        className="flex gap-2 py-0.5 border-b border-stone-200/50">
                                        <span className="font-mono font-bold text-stone-600 min-w-[20px]">
                                            {idx + 1}
                                        </span>
                                        <span>{check}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Failed Notches */}
                            <h3 className="font-mono text-xs font-bold text-red-800 uppercase tracking-wider border-b border-red-700 pb-1 pt-2">
                                FAILED ISOLATION NOTCHES
                            </h3>
                            <div className="space-y-2 pt-1 font-serif text-xs">
                                {isolationGauge.failedNotches.map(
                                    (desc, idx) => (
                                        <div
                                            key={idx}
                                            className="pl-3 border-l-2 border-red-700 py-0.5">
                                            <strong className="font-mono text-[10px] text-red-900 block uppercase">
                                                NOTCH {idx + 1}
                                            </strong>
                                            <p>{desc}</p>
                                        </div>
                                    ),
                                )}
                            </div>
                        </div>

                        <MarginSigilsColumn />
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 67</span>
                    </div>
                </div>
            </div>

            {/* =========================================================================
          SPREAD 4: PAGES 68 & 69 (SELF STRESS, HARDENED ISOLATION, GETTING CALLOUS/CRAZY)
          ========================================================================= */}
            <div
                id="ua-madness-spread-68-69"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 68 */}
                <div
                    id="ua-page-68"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1550px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.05]"></div>

                    <div>
                        {/* Page Header */}
                        <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                            <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                68
                            </span>
                            <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                BOOK ONE: THE SECRET NAMES OF STREETS
                            </span>
                        </div>

                        <div className="space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed">
                            {/* Hardened Isolation Notches */}
                            <h3 className="font-mono text-xs font-bold text-black uppercase tracking-wider border-b border-black pb-1">
                                HARDENED ISOLATION NOTCHES
                            </h3>
                            <div className="space-y-2 pt-1 font-serif text-xs">
                                {isolationGauge.hardenedNotches.map(
                                    (desc, idx) => {
                                        const parts = desc.split(' ')
                                        const range = parts[0]
                                        const content = parts.slice(1).join(' ')
                                        return (
                                            <div
                                                key={idx}
                                                className="pl-3 border-l-2 border-stone-800 py-0.5">
                                                <strong className="font-mono text-[10px] text-stone-900 block">
                                                    NOTCHES {range}
                                                </strong>
                                                <p>{content}</p>
                                            </div>
                                        )
                                    },
                                )}
                            </div>

                            {/* The Self Stress */}
                            <div className="bg-stone-900 text-white px-4 py-2 font-serif font-black text-base uppercase tracking-wider mb-3 mt-6">
                                THE SELF STRESS
                            </div>

                            <p className="font-serif italic text-stone-800 leading-normal bg-stone-50 border border-stone-200 p-3">
                                {selfGauge.description}
                            </p>

                            {/* Sample Checks */}
                            <h3 className="font-mono text-xs font-bold text-black uppercase tracking-wider border-b border-black pb-1 pt-2">
                                SAMPLE SELF CHECKS
                            </h3>
                            <div className="space-y-1 bg-stone-100/40 p-3 font-serif text-xs">
                                {selfGauge.checks.map((check, idx) => (
                                    <div
                                        key={idx}
                                        className="flex gap-2 py-0.5 border-b border-stone-200/50">
                                        <span className="font-mono font-bold text-stone-600 min-w-[20px]">
                                            {idx + 1}
                                        </span>
                                        <span>{check}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Failed Self Notches */}
                            <h3 className="font-mono text-xs font-bold text-red-800 uppercase tracking-wider border-b border-red-700 pb-1 pt-2">
                                FAILED SELF NOTCHES
                            </h3>
                            <div className="space-y-2 pt-1 font-serif text-xs">
                                {selfGauge.failedNotches.map((desc, idx) => (
                                    <div
                                        key={idx}
                                        className="pl-3 border-l-2 border-red-700 py-0.5">
                                        <strong className="font-mono text-[10px] text-red-900 block uppercase">
                                            NOTCH {idx + 1}
                                        </strong>
                                        <p>{desc}</p>
                                    </div>
                                ))}
                            </div>

                            {/* Hardened Self Notches */}
                            <h3 className="font-mono text-xs font-bold text-black uppercase tracking-wider border-b border-black pb-1 pt-2">
                                HARDENED SELF NOTCHES
                            </h3>
                            <div className="space-y-2 pt-1 font-serif text-xs">
                                {selfGauge.hardenedNotches.map((desc, idx) => {
                                    const parts = desc.split(' ')
                                    const range = parts[0]
                                    const content = parts.slice(1).join(' ')
                                    return (
                                        <div
                                            key={idx}
                                            className="pl-3 border-l-2 border-stone-800 py-0.5">
                                            <strong className="font-mono text-[10px] text-stone-900 block">
                                                NOTCHES {range}
                                            </strong>
                                            <p>{content}</p>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 68</span>
                    </div>
                </div>

                {/* PAGE 69 */}
                <div
                    id="ua-page-69"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1550px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.05]"></div>

                    <div className="flex-grow flex gap-4 md:gap-6">
                        <div className="flex-grow space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed">
                            {/* Page Header */}
                            <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                                <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                    CHAPTER FIVE: MADNESS
                                </span>
                                <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                    69
                                </span>
                            </div>

                            {/* Getting Callous */}
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 text-black">
                                {GETTING_CALLOUS.title}
                            </h2>
                            <div className="space-y-3 pt-1">
                                {GETTING_CALLOUS.text.map((p, idx) => (
                                    <p
                                        key={idx}
                                        className="text-xs leading-relaxed">
                                        {p}
                                    </p>
                                ))}
                                <ul className="list-disc pl-5 space-y-1 text-xs">
                                    {GETTING_CALLOUS.sociopathBullets.map(
                                        (bullet, idx) => (
                                            <li
                                                key={idx}
                                                className="leading-relaxed">
                                                {bullet}
                                            </li>
                                        ),
                                    )}
                                </ul>
                            </div>

                            {/* Getting Crazy */}
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 pt-4 text-black">
                                {GETTING_CRAZY.title}
                            </h2>
                            <div className="space-y-3 pt-1">
                                {GETTING_CRAZY.paragraphs.map((p, idx) => {
                                    const isExample = p.startsWith('Example:')
                                    return (
                                        <p
                                            key={idx}
                                            className={`text-xs leading-relaxed ${isExample ? 'italic border-l-2 border-black pl-3 bg-stone-100/50 py-1' : ''}`}>
                                            {p}
                                        </p>
                                    )
                                })}
                            </div>

                            {/* Mental Help: Pre-Insanity */}
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 pt-4 text-black">
                                {MENTAL_HELP_PRE.title}
                            </h2>
                            <div className="space-y-3 pt-1">
                                {MENTAL_HELP_PRE.paragraphs.map((p, idx) => (
                                    <p
                                        key={idx}
                                        className="text-xs leading-relaxed">
                                        {p}
                                    </p>
                                ))}
                                <div className="bg-stone-50 border border-stone-200 p-3 space-y-2">
                                    <span className="font-mono text-[9px] font-bold text-stone-500 block uppercase">
                                        [THERAPEUTIC OUTCOMES RULE SHEET]
                                    </span>
                                    <ul className="list-decimal pl-5 space-y-1 text-xs font-serif text-stone-850">
                                        {MENTAL_HELP_PRE.rules.map(
                                            (rule, idx) => (
                                                <li
                                                    key={idx}
                                                    className="leading-relaxed">
                                                    {rule}
                                                </li>
                                            ),
                                        )}
                                    </ul>
                                </div>
                                <p className="text-xs leading-relaxed italic bg-amber-50/50 p-3 border border-amber-200/50">
                                    {MENTAL_HELP_PRE.psychFirstAid}
                                </p>
                            </div>
                        </div>

                        <MarginSigilsColumn />
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 69</span>
                    </div>
                </div>
            </div>

            {/* =========================================================================
          SPREAD 5: PAGES 70 & 71 (PERMANENT MADNESS & SCHIZOPHRENIA)
          ========================================================================= */}
            <div
                id="ua-madness-spread-70-71"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 70 */}
                <div
                    id="ua-page-70"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.05]"></div>

                    <div>
                        {/* Page Header */}
                        <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                            <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                70
                            </span>
                            <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                BOOK ONE: THE SECRET NAMES OF STREETS
                            </span>
                        </div>

                        {/* Permanent Madness */}
                        <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 text-black">
                            {PERMANENT_MADNESS.title}
                        </h2>

                        <div className="space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed pt-2">
                            {PERMANENT_MADNESS.paragraphs
                                .slice(0, 3)
                                .map((p, idx) => (
                                    <p
                                        key={idx}
                                        className="text-xs font-serif leading-relaxed">
                                        {p}
                                    </p>
                                ))}

                            <div className="space-y-3 pt-2">
                                {PERMANENT_MADNESS.forms.map((form, idx) => (
                                    <div
                                        key={idx}
                                        className="pl-3 border-l-2 border-red-900 bg-stone-100/30 p-2 text-xs">
                                        <strong className="font-serif font-bold text-black uppercase tracking-wide">
                                            {form.name}:{' '}
                                        </strong>
                                        <span className="text-stone-850 font-serif leading-relaxed">
                                            {form.description}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 70</span>
                    </div>
                </div>

                {/* PAGE 71 */}
                <div
                    id="ua-page-71"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.05]"></div>

                    <div className="flex-grow flex gap-4 md:gap-6">
                        <div className="flex-grow space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed">
                            {/* Page Header */}
                            <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                                <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                    CHAPTER FIVE: MADNESS
                                </span>
                                <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                    71
                                </span>
                            </div>

                            {/* Mental Help: Post-Insanity */}
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 text-black">
                                {MENTAL_HELP_POST.title}
                            </h2>
                            <div className="space-y-3 pt-1">
                                {MENTAL_HELP_POST.paragraphs.map((p, idx) => (
                                    <p
                                        key={idx}
                                        className="text-xs leading-relaxed">
                                        {p}
                                    </p>
                                ))}
                            </div>

                            {/* Something To Think About: Missing Madness */}
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 pt-6 text-black">
                                {SOMETHING_TO_THINK_ABOUT_MADNESS.header} //{' '}
                                {SOMETHING_TO_THINK_ABOUT_MADNESS.title}
                            </h2>
                            <div className="space-y-3 pt-1 bg-[#F5F2E9] border border-stone-300 p-4 font-serif text-xs text-stone-850 italic">
                                {SOMETHING_TO_THINK_ABOUT_MADNESS.paragraphs.map(
                                    (p, idx) => (
                                        <p
                                            key={idx}
                                            className="leading-relaxed mb-2">
                                            {p}
                                        </p>
                                    ),
                                )}
                            </div>
                        </div>

                        <MarginSigilsColumn />
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 71 * END OF CHAPTER FIVE</span>
                    </div>
                </div>
            </div>
        </div>
    )
}
