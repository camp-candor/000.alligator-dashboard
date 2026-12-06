import React from 'react'
import {
    TRIGGER_EVENTS_INTRO,
    TRIGGER_EVENTS_EXAMPLES,
    CREATING_YOUR_GROUP_INTRO,
    GROUP_TYPES,
} from './streetCampaignData'
// @ts-expect-error - Expected error due to missing asset typing
import RobNemethArtwork from './assets/images/rob_nemeth_street_campaign_1782772893740.jpg'

// High-fidelity SVG sigils for margin columns and horizontal headers
const Sigil1 = () => (
    <svg
        className="w-8 h-8 text-black"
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
)

const Sigil2 = () => (
    <svg
        className="w-8 h-8 text-black"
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
)

const Sigil3 = () => (
    <svg
        className="w-8 h-8 text-black"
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
)

const Sigil4 = () => (
    <svg
        className="w-8 h-8 text-black"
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
)

const Sigil5 = () => (
    <svg
        className="w-8 h-8 text-black"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <circle cx="20" cy="16" r="8" />
        <line x1="20" y1="24" x2="20" y2="34" />
        <line x1="15" y1="29" x2="25" y2="29" />
        <circle cx="20" cy="34" r="2.5" />
    </svg>
)

const Sigil6 = () => (
    <svg
        className="w-8 h-8 text-black"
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
)

const Sigil7 = () => (
    <svg
        className="w-8 h-8 text-black"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <path d="M15,8 C22,8 28,14 28,20 C28,26 22,32 15,32 C20,29 23,25 23,20 C23,15 20,11 15,8 Z" />
        <path d="M10,20 L32,20" />
        <path d="M32,20 L28,15" />
        <path d="M32,20 L28,25" />
    </svg>
)

const Sigil8 = () => (
    <svg
        className="w-8 h-8 text-black"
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
)

const VerticalSigils = () => (
    <div className="hidden lg:flex flex-col items-center justify-between h-full py-12 w-10 border-l border-stone-300 pl-4 select-text">
        <Sigil1 />
        <Sigil2 />
        <Sigil3 />
        <Sigil4 />
        <Sigil5 />
        <Sigil6 />
        <Sigil7 />
        <Sigil8 />
    </div>
)

export default function StreetCampaignView() {
    const friendsGroup = GROUP_TYPES[0]
    const investigatorsGroup = GROUP_TYPES[1]
    const vigilantesGroup = GROUP_TYPES[2]

    return (
        <div
            id="ua-street-campaign-four-page-container"
            className="space-y-16 select-text mt-16 border-t-4 border-black pt-16">
            {/* Visual Header divider */}
            <div className="text-center font-mono text-xs text-stone-500 uppercase tracking-widest max-w-xl mx-auto border-y border-stone-300 py-3">
                OFFICIAL RULEBOOK REPLICA * CHAPTER TWO: STREET CAMPAIGN
                <br />
                <span className="text-[10px] text-stone-400 font-normal">
                    Pages 26-29 transcribed with high fidelity and full text
                    preservation.
                </span>
            </div>

            {/* Pages Container Grid */}
            <div
                id="ua-street-campaign-pages-grid"
                className="grid grid-cols-1 gap-16">
                {/* ================= PAGE 26 (LEFT PAGE) ================= */}
                <div
                    id="ua-page-sheet-26"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-10 relative shadow-lg min-h-[1050px] flex flex-col justify-between"
                    style={{
                        backgroundImage:
                            'linear-gradient(rgba(0,0,0,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.015) 1px, transparent 1px)',
                        backgroundSize: '20px 20px',
                    }}>
                    {/* Left page gutter seam shadow (right side) */}
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.06]"></div>

                    {/* Page Header */}
                    <div className="border-b-2 border-black pb-3 mb-6 flex justify-between items-end">
                        <span className="font-serif font-black text-2xl tracking-tighter text-black">
                            26
                        </span>
                        <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-black">
                            BOOK ONE: THE SECRET NAMES OF STREETS
                        </span>
                    </div>

                    {/* Page Content */}
                    <div className="flex-grow flex flex-col">
                        {/* Massive Grunge Chapter Header Banner */}
                        <div className="relative border-y-4 border-black py-6 my-4 bg-black text-white text-center flex flex-col items-center justify-center space-y-4 overflow-hidden">
                            <div className="absolute inset-0 opacity-10 bg-radial-gradient from-white to-black pointer-events-none"></div>

                            {/* Top horizontal row of 8 sigils */}
                            <div className="flex gap-4 md:gap-8 justify-center invert opacity-80 scale-75 md:scale-90">
                                <Sigil1 />
                                <Sigil2 />
                                <Sigil3 />
                                <Sigil4 />
                                <Sigil5 />
                                <Sigil6 />
                                <Sigil7 />
                                <Sigil8 />
                            </div>

                            <div className="text-center px-4">
                                <span className="font-mono text-[10px] md:text-xs tracking-[0.25em] text-stone-400 uppercase font-black block">
                                    CHAPTER TWO
                                </span>
                                <h1 className="font-serif text-3xl md:text-5xl font-black tracking-tight text-white uppercase mt-1">
                                    STREET CAMPAIGN
                                </h1>
                            </div>

                            {/* Smaller row of 4 sigils */}
                            <div className="flex gap-4 md:gap-8 justify-center invert opacity-60 scale-75">
                                <Sigil5 />
                                <Sigil6 />
                                <Sigil7 />
                                <Sigil8 />
                            </div>
                        </div>

                        {/* Two-column layout */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 mt-6">
                            {/* Left Column: Intro & Trigger Events */}
                            <div className="space-y-6">
                                <p className="font-serif text-[13px] md:text-[14px] leading-relaxed text-stone-900 text-justify">
                                    {TRIGGER_EVENTS_INTRO[0]}
                                </p>

                                <div className="border-t-2 border-black pt-4">
                                    <h2 className="font-serif text-xl font-black text-black uppercase tracking-tight mb-3">
                                        TRIGGER EVENTS
                                    </h2>
                                    <div className="space-y-4 font-serif text-[13px] md:text-[14px] leading-relaxed text-stone-900 text-justify">
                                        <p className="indent-6">
                                            {TRIGGER_EVENTS_INTRO[1]}
                                        </p>
                                        <p className="indent-6">
                                            {TRIGGER_EVENTS_INTRO[2]}
                                        </p>
                                        <p className="indent-6 font-bold italic">
                                            {TRIGGER_EVENTS_INTRO[3]}
                                        </p>
                                        <p className="indent-6">
                                            {TRIGGER_EVENTS_INTRO[4]}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Right Column: Examples Section */}
                            <div className="space-y-6">
                                <div className="bg-stone-100 p-4 border border-stone-400 font-mono text-[11px] uppercase tracking-wider font-bold">
                                    EXAMPLES OF REAL TRIGGER EVENTS
                                </div>

                                <h3 className="font-serif text-lg font-bold text-stone-800 uppercase tracking-tight">
                                    TRIGGER EVENT EXAMPLES
                                </h3>

                                <div className="space-y-6">
                                    {/* Example 1 */}
                                    <div className="border-l-4 border-black pl-4 py-1">
                                        <span className="font-mono text-[10px] uppercase tracking-widest font-black text-stone-500 block mb-1">
                                            [CASE STUDY I: THE COLD CHEST]
                                        </span>
                                        <p className="font-serif text-xs md:text-[13px] leading-relaxed text-stone-800 text-justify">
                                            {TRIGGER_EVENTS_EXAMPLES[0].text}
                                        </p>
                                    </div>

                                    {/* Example 2 */}
                                    <div className="border-l-4 border-black pl-4 py-1">
                                        <span className="font-mono text-[10px] uppercase tracking-widest font-black text-stone-500 block mb-1">
                                            [CASE STUDY II: THE GRANDFATHER'S
                                            PORTENT]
                                        </span>
                                        <p className="font-serif text-xs md:text-[13px] leading-relaxed text-stone-800 text-justify">
                                            {TRIGGER_EVENTS_EXAMPLES[1].text}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Book Footer */}
                    <div className="border-t border-stone-300 pt-6 mt-8 flex flex-col items-center">
                        <div className="font-serif text-2xl font-black tracking-tighter uppercase text-stone-950 select-text">
                            UNKNOWN ARMIES
                        </div>
                        <div className="font-mono text-[8px] tracking-widest text-stone-500 uppercase mt-1">
                            BOOK ONE: STREET CAMPAIGNS * EXCLUSIVE REPLICA
                            EDITION
                        </div>
                    </div>
                </div>

                {/* ================= PAGE 27 (RIGHT PAGE) ================= */}
                <div
                    id="ua-page-sheet-27"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-10 relative shadow-lg min-h-[1050px] flex flex-col justify-between"
                    style={{
                        backgroundImage:
                            'linear-gradient(rgba(0,0,0,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.015) 1px, transparent 1px)',
                        backgroundSize: '20px 20px',
                    }}>
                    {/* Right page gutter seam shadow (left side) */}
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.06]"></div>

                    {/* Page Header */}
                    <div className="border-b-2 border-black pb-3 mb-6 flex justify-between items-end">
                        <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-black">
                            CHAPTER TWO: STREET CAMPAIGN
                        </span>
                        <span className="font-serif font-black text-2xl tracking-tighter text-black">
                            27
                        </span>
                    </div>

                    {/* Page Content: 2 Columns + Right margin vertical sigils */}
                    <div className="flex-grow flex gap-4 md:gap-8 relative">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 flex-grow">
                            {/* Left Column: Continuing Examples from p. 26 */}
                            <div className="space-y-6 pr-2">
                                <div className="bg-stone-100 p-3 border border-stone-300 font-mono text-[10px] uppercase font-bold text-stone-700">
                                    TRIGGER EVENT EXAMPLES // CONTINUED FROM
                                    PAGE 26
                                </div>

                                <div className="space-y-6">
                                    {/* Example 3 */}
                                    <div className="border-l-4 border-black pl-4 py-1">
                                        <span className="font-mono text-[10px] uppercase tracking-widest font-black text-stone-500 block mb-1">
                                            [CASE STUDY III: THE PINCHED NOSE AT
                                            JOLLY ROGER'S]
                                        </span>
                                        <p className="font-serif text-xs md:text-[13px] leading-relaxed text-stone-800 text-justify">
                                            {TRIGGER_EVENTS_EXAMPLES[2].text}
                                        </p>
                                    </div>

                                    {/* Example 4 */}
                                    <div className="border-l-4 border-black pl-4 py-1">
                                        <span className="font-mono text-[10px] uppercase tracking-widest font-black text-stone-500 block mb-1">
                                            [CASE STUDY IV: HIGHWAY OVERPASS
                                            AUTOMATONS]
                                        </span>
                                        <p className="font-serif text-xs md:text-[13px] leading-relaxed text-stone-800 text-justify">
                                            {TRIGGER_EVENTS_EXAMPLES[3].text}
                                        </p>
                                    </div>

                                    {/* Example 5 */}
                                    <div className="border-l-4 border-black pl-4 py-1">
                                        <span className="font-mono text-[10px] uppercase tracking-widest font-black text-stone-500 block mb-1">
                                            [CASE STUDY V: CINNAMON NANCY & THE
                                            PLATINUM THEATER]
                                        </span>
                                        <p className="font-serif text-xs md:text-[13px] leading-relaxed text-stone-800 text-justify">
                                            {TRIGGER_EVENTS_EXAMPLES[4].text}
                                        </p>
                                    </div>

                                    {/* Example 6 */}
                                    <div className="border-l-4 border-black pl-4 py-1">
                                        <span className="font-mono text-[10px] uppercase tracking-widest font-black text-stone-500 block mb-1">
                                            [CASE STUDY VI: THE MAN WITH
                                            MISMATCHED EYES]
                                        </span>
                                        <p className="font-serif text-xs md:text-[13px] leading-relaxed text-stone-800 text-justify">
                                            {TRIGGER_EVENTS_EXAMPLES[5].text}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Right Column: Creating Your Group */}
                            <div className="space-y-6">
                                <div className="border-b-2 border-black pb-2">
                                    <h2 className="font-serif text-xl font-black text-black uppercase tracking-tight">
                                        CREATING YOUR GROUP
                                    </h2>
                                </div>

                                <div className="font-serif text-[13px] md:text-[14px] leading-relaxed text-stone-900 space-y-4 text-justify">
                                    {CREATING_YOUR_GROUP_INTRO.map(
                                        (para, pIdx) => (
                                            <p key={pIdx} className="indent-6">
                                                {para}
                                            </p>
                                        ),
                                    )}
                                </div>

                                <div className="border-t-2 border-black pt-4 space-y-4">
                                    <h3 className="font-serif text-lg font-black text-black uppercase tracking-tight">
                                        1. {friendsGroup.name.toUpperCase()}
                                    </h3>
                                    <p className="font-serif text-[13px] leading-relaxed text-stone-800 text-justify italic">
                                        {friendsGroup.description}
                                    </p>

                                    <div className="space-y-3 pl-3 border-l-2 border-stone-400">
                                        <div>
                                            <span className="font-mono text-[10px] font-bold text-black uppercase tracking-wider block">
                                                GOALS
                                            </span>
                                            <p className="font-serif text-xs leading-relaxed text-stone-700 text-justify">
                                                {friendsGroup.goals}
                                            </p>
                                        </div>
                                        <div>
                                            <span className="font-mono text-[10px] font-bold text-black uppercase tracking-wider block">
                                                ASSETS
                                            </span>
                                            <p className="font-serif text-xs leading-relaxed text-stone-700 text-justify">
                                                {friendsGroup.assets}
                                            </p>
                                        </div>
                                        <div>
                                            <span className="font-mono text-[10px] font-bold text-black uppercase tracking-wider block">
                                                LIABILITIES
                                            </span>
                                            <p className="font-serif text-xs leading-relaxed text-stone-700 text-justify">
                                                {friendsGroup.liabilities}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="bg-stone-50 p-3 border border-stone-300 space-y-3">
                                        <span className="font-mono text-[9px] font-black tracking-widest text-stone-500 uppercase block">
                                            CIRCLE OF FRIENDS EXAMPLES
                                        </span>

                                        <div>
                                            <span className="font-sans font-bold text-xs text-black block">
                                                Dot Gone
                                            </span>
                                            <p className="font-serif text-[11px] leading-relaxed text-stone-700 mt-1 text-justify">
                                                {friendsGroup.examples[0].text}
                                            </p>
                                        </div>

                                        <div className="border-t border-stone-200 pt-2">
                                            <span className="font-sans font-bold text-xs text-black block">
                                                The Friends of Charlie Verrick
                                                (Begins)
                                            </span>
                                            <p className="font-serif text-[11px] leading-relaxed text-stone-700 mt-1 text-justify">
                                                {friendsGroup.examples[1].text.substring(
                                                    0,
                                                    310,
                                                )}
                                                ...
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Vertical Occult Sigils Strip */}
                        <VerticalSigils />
                    </div>

                    {/* Book Footer */}
                    <div className="border-t border-stone-300 pt-6 mt-8 flex flex-col items-center">
                        <div className="font-serif text-2xl font-black tracking-tighter uppercase text-stone-950 select-text">
                            UNKNOWN ARMIES
                        </div>
                        <div className="font-mono text-[8px] tracking-widest text-stone-500 uppercase mt-1">
                            BOOK ONE: STREET CAMPAIGNS * EXCLUSIVE REPLICA
                            EDITION
                        </div>
                    </div>
                </div>

                {/* ================= PAGE 28 (LEFT PAGE) ================= */}
                <div
                    id="ua-page-sheet-28"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-10 relative shadow-lg min-h-[1050px] flex flex-col justify-between"
                    style={{
                        backgroundImage:
                            'linear-gradient(rgba(0,0,0,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.015) 1px, transparent 1px)',
                        backgroundSize: '20px 20px',
                    }}>
                    {/* Left page gutter seam shadow (right side) */}
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.06]"></div>

                    {/* Page Header */}
                    <div className="border-b-2 border-black pb-3 mb-6 flex justify-between items-end">
                        <span className="font-serif font-black text-2xl tracking-tighter text-black">
                            28
                        </span>
                        <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-black">
                            BOOK ONE: THE SECRET NAMES OF STREETS
                        </span>
                    </div>

                    {/* Page Content: Two Columns with a massive artwork box spanning the bottom */}
                    <div className="flex-grow flex flex-col justify-between">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-start">
                            {/* Left Column */}
                            <div className="space-y-6">
                                <div className="bg-stone-50 p-3 border border-stone-300 space-y-3">
                                    <span className="font-mono text-[9px] font-black tracking-widest text-stone-500 uppercase block">
                                        CIRCLE OF FRIENDS EXAMPLES (CONTINUED)
                                    </span>

                                    <div>
                                        <span className="font-sans font-bold text-xs text-black block">
                                            The Friends of Charlie Verrick
                                            (Concluded)
                                        </span>
                                        <p className="font-serif text-[11px] leading-relaxed text-stone-700 mt-1 text-justify">
                                            ...{' '}
                                            {friendsGroup.examples[1].text.substring(
                                                310,
                                            )}
                                        </p>
                                    </div>

                                    <div className="border-t border-stone-200 pt-2">
                                        <span className="font-sans font-bold text-xs text-black block">
                                            Cabana Boys
                                        </span>
                                        <p className="font-serif text-[11px] leading-relaxed text-stone-700 mt-1 text-justify">
                                            {friendsGroup.examples[2].text}
                                        </p>
                                    </div>
                                </div>

                                <div className="border-t-2 border-black pt-4 space-y-4">
                                    <h3 className="font-serif text-lg font-black text-black uppercase tracking-tight">
                                        2.{' '}
                                        {investigatorsGroup.name.toUpperCase()}
                                    </h3>
                                    <p className="font-serif text-[13px] leading-relaxed text-stone-800 text-justify italic">
                                        {investigatorsGroup.description}
                                    </p>
                                </div>
                            </div>

                            {/* Right Column */}
                            <div className="space-y-6">
                                <div className="border-l-2 border-stone-400 pl-3 space-y-3 mt-2">
                                    <div>
                                        <span className="font-mono text-[10px] font-bold text-black uppercase tracking-wider block">
                                            GOALS
                                        </span>
                                        <p className="font-serif text-xs leading-relaxed text-stone-700 text-justify">
                                            {investigatorsGroup.goals}
                                        </p>
                                    </div>
                                    <div>
                                        <span className="font-mono text-[10px] font-bold text-black uppercase tracking-wider block">
                                            ASSETS
                                        </span>
                                        <p className="font-serif text-xs leading-relaxed text-stone-700 text-justify">
                                            {investigatorsGroup.assets}
                                        </p>
                                    </div>
                                    <div>
                                        <span className="font-mono text-[10px] font-bold text-black uppercase tracking-wider block">
                                            LIABILITIES
                                        </span>
                                        <p className="font-serif text-xs leading-relaxed text-stone-700 text-justify">
                                            {investigatorsGroup.liabilities}
                                        </p>
                                    </div>
                                </div>

                                <div className="bg-stone-50 p-3 border border-stone-300 space-y-3">
                                    <span className="font-mono text-[9px] font-black tracking-widest text-stone-500 uppercase block">
                                        OCCULT INVESTIGATORS EXAMPLES
                                    </span>
                                    <div>
                                        <span className="font-sans font-bold text-xs text-black block">
                                            Lab Section Six (Begins)
                                        </span>
                                        <p className="font-serif text-[11px] leading-relaxed text-stone-700 mt-1 text-justify">
                                            {investigatorsGroup.examples[0].text.substring(
                                                0,
                                                310,
                                            )}
                                            ...
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Bottom Half: Rob Nemeth Art Replica Section */}
                        <div className="border-2 border-black p-4 mt-8 bg-[#FAF8F5] shadow-inner relative flex flex-col items-center">
                            <div className="w-full max-w-2xl h-80 relative overflow-hidden border border-stone-400 bg-stone-900 flex items-center justify-center">
                                <img
                                    src={RobNemethArtwork}
                                    alt="Unknown Armies Occult Investigators Art"
                                    className="w-full h-full object-cover filter contrast-125 saturate-0"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>

                                {/* Vintage signature block overlay */}
                                <div className="absolute bottom-2 left-3 font-serif italic text-white text-xs opacity-80">
                                    ZN
                                </div>
                            </div>

                            {/* Attribution and captions */}
                            <div className="w-full flex justify-between items-center mt-2 px-2 text-[10px] font-mono text-stone-500">
                                <span>OCCULT_INVESTIGATION_DIAGRAM_#028</span>
                                <span className="uppercase tracking-widest">
                                    artwork by Rob Nemeth
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Book Footer */}
                    <div className="border-t border-stone-300 pt-6 mt-8 flex flex-col items-center">
                        <div className="font-serif text-2xl font-black tracking-tighter uppercase text-stone-950 select-text">
                            UNKNOWN ARMIES
                        </div>
                        <div className="font-mono text-[8px] tracking-widest text-stone-500 uppercase mt-1">
                            BOOK ONE: STREET CAMPAIGNS * EXCLUSIVE REPLICA
                            EDITION
                        </div>
                    </div>
                </div>

                {/* ================= PAGE 29 (RIGHT PAGE) ================= */}
                <div
                    id="ua-page-sheet-29"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-10 relative shadow-lg min-h-[1050px] flex flex-col justify-between"
                    style={{
                        backgroundImage:
                            'linear-gradient(rgba(0,0,0,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.015) 1px, transparent 1px)',
                        backgroundSize: '20px 20px',
                    }}>
                    {/* Right page gutter seam shadow (left side) */}
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.06]"></div>

                    {/* Page Header */}
                    <div className="border-b-2 border-black pb-3 mb-6 flex justify-between items-end">
                        <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-black">
                            CHAPTER TWO: STREET CAMPAIGN
                        </span>
                        <span className="font-serif font-black text-2xl tracking-tighter text-black">
                            29
                        </span>
                    </div>

                    {/* Page Content: 2 Columns + Right Margin */}
                    <div className="flex-grow flex gap-4 md:gap-8 relative">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 flex-grow">
                            {/* Left Column */}
                            <div className="space-y-6">
                                <div className="bg-stone-50 p-3 border border-stone-300 space-y-3">
                                    <span className="font-mono text-[9px] font-black tracking-widest text-stone-500 uppercase block">
                                        OCCULT INVESTIGATORS EXAMPLES
                                        (CONTINUED)
                                    </span>

                                    <div>
                                        <span className="font-sans font-bold text-xs text-black block">
                                            Lab Section Six (Concluded)
                                        </span>
                                        <p className="font-serif text-[11px] leading-relaxed text-stone-700 mt-1 text-justify">
                                            ...{' '}
                                            {investigatorsGroup.examples[0].text.substring(
                                                310,
                                            )}
                                        </p>
                                    </div>

                                    <div className="border-t border-stone-200 pt-2">
                                        <span className="font-sans font-bold text-xs text-black block">
                                            Sleepy Holler
                                        </span>
                                        <p className="font-serif text-[11px] leading-relaxed text-stone-700 mt-1 text-justify">
                                            {
                                                investigatorsGroup.examples[1]
                                                    .text
                                            }
                                        </p>
                                    </div>

                                    <div className="border-t border-stone-200 pt-2">
                                        <span className="font-sans font-bold text-xs text-black block">
                                            The DEA's Dirty Dawgs
                                        </span>
                                        <p className="font-serif text-[11px] leading-relaxed text-stone-700 mt-1 text-justify">
                                            {
                                                investigatorsGroup.examples[2]
                                                    .text
                                            }
                                        </p>
                                    </div>
                                </div>

                                <div className="border-t-2 border-black pt-4 space-y-4">
                                    <h3 className="font-serif text-lg font-black text-black uppercase tracking-tight">
                                        3. {vigilantesGroup.name.toUpperCase()}
                                    </h3>
                                    <p className="font-serif text-[13px] leading-relaxed text-stone-800 text-justify italic">
                                        {vigilantesGroup.description}
                                    </p>
                                    <div className="space-y-3">
                                        <span className="font-mono text-[10px] font-bold text-black uppercase tracking-wider block">
                                            GOALS
                                        </span>
                                        <p className="font-serif text-xs leading-relaxed text-stone-700 text-justify">
                                            {vigilantesGroup.goals}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Right Column */}
                            <div className="space-y-6">
                                <div className="border-l-2 border-stone-400 pl-3 space-y-3 mt-2">
                                    <div>
                                        <span className="font-mono text-[10px] font-bold text-black uppercase tracking-wider block">
                                            ASSETS
                                        </span>
                                        <p className="font-serif text-xs leading-relaxed text-stone-700 text-justify">
                                            {vigilantesGroup.assets}
                                        </p>
                                    </div>
                                    <div>
                                        <span className="font-mono text-[10px] font-bold text-black uppercase tracking-wider block">
                                            LIABILITIES
                                        </span>
                                        <p className="font-serif text-xs leading-relaxed text-stone-700 text-justify">
                                            {vigilantesGroup.liabilities}
                                        </p>
                                    </div>
                                </div>

                                <div className="bg-stone-50 p-3 border border-stone-300 space-y-3">
                                    <span className="font-mono text-[9px] font-black tracking-widest text-stone-500 uppercase block">
                                        VIGILANTES EXAMPLES
                                    </span>

                                    <div>
                                        <span className="font-sans font-bold text-xs text-black block">
                                            Curb Service
                                        </span>
                                        <p className="font-serif text-[11px] leading-relaxed text-stone-700 mt-1 text-justify">
                                            {vigilantesGroup.examples[0].text}
                                        </p>
                                    </div>

                                    <div className="border-t border-stone-200 pt-2">
                                        <span className="font-sans font-bold text-xs text-black block">
                                            The Star Chamber
                                        </span>
                                        <p className="font-serif text-[11px] leading-relaxed text-stone-700 mt-1 text-justify">
                                            {vigilantesGroup.examples[1].text}
                                        </p>
                                    </div>

                                    <div className="border-t border-stone-200 pt-2">
                                        <span className="font-sans font-bold text-xs text-black block">
                                            The Lifers
                                        </span>
                                        <p className="font-serif text-[11px] leading-relaxed text-stone-700 mt-1 text-justify font-sans">
                                            {vigilantesGroup.examples[2].text}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Vertical Occult Sigils Strip */}
                        <VerticalSigils />
                    </div>

                    {/* Book Footer */}
                    <div className="border-t border-stone-300 pt-6 mt-8 flex flex-col items-center">
                        <div className="font-serif text-2xl font-black tracking-tighter uppercase text-stone-950 select-text">
                            UNKNOWN ARMIES
                        </div>
                        <div className="font-mono text-[8px] tracking-widest text-stone-500 uppercase mt-1">
                            BOOK ONE: STREET CAMPAIGNS * EXCLUSIVE REPLICA
                            EDITION
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
