import React from 'react'
import { GLOBAL_CAMPAIGN } from './globalCampaignData'

// Chapter Eight Cover Banner SVGs (Mystical Sigils for Global Campaign)
const SigilGoldenArches = () => (
    <svg
        className="w-12 h-12 text-white opacity-90"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <path
            d="M10,32 C10,18 19,14 20,24 C21,14 30,18 30,32"
            strokeWidth="2"
            strokeLinecap="round"
        />
        <circle cx="20" cy="12" r="2.5" fill="currentColor" />
    </svg>
)

const SigilAnchorMelville = () => (
    <svg
        className="w-12 h-12 text-white opacity-90"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <line x1="20" y1="8" x2="20" y2="30" />
        <line x1="14" y1="14" x2="26" y2="14" />
        <circle cx="20" cy="8" r="3" />
        <path d="M10,22 C10,32 30,32 30,22" strokeWidth="1.5" />
        <path d="M8,20 L10,22 L12,20" />
        <path d="M28,20 L30,22 L32,20" />
    </svg>
)

const SigilNakedGoddess = () => (
    <svg
        className="w-12 h-12 text-white opacity-90"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <circle cx="20" cy="20" r="12" strokeDasharray="3,3" />
        <path
            d="M20,10 L23,16 L30,17 L25,22 L26,29 L20,25 L14,29 L15,22 L10,17 L17,16 Z"
            fill="currentColor"
            stroke="black"
            strokeWidth="1"
        />
    </svg>
)

const SigilCrowsSecrets = () => (
    <svg
        className="w-12 h-12 text-white opacity-90"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <path
            d="M8,20 C14,14 18,14 20,20 C22,14 26,14 32,20 C26,26 22,26 20,20 C18,26 14,26 8,20 Z"
            fill="currentColor"
        />
        <circle cx="20" cy="20" r="2.5" fill="black" />
    </svg>
)

const SigilGunsMundane = () => (
    <svg
        className="w-12 h-12 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <line x1="8" y1="8" x2="32" y2="32" strokeWidth="2" />
        <line x1="32" y1="8" x2="8" y2="32" strokeWidth="2" />
        <rect x="17" y="17" width="6" height="6" fill="currentColor" />
    </svg>
)

// High-fidelity margins for Chapter Eight
const MarginSigilsEight = () => (
    <div className="hidden lg:flex flex-col items-center justify-between h-full py-12 w-10 border-l border-stone-300 pl-4 select-text">
        <SigilGoldenArches />
        <SigilAnchorMelville />
        <SigilNakedGoddess />
        <SigilCrowsSecrets />
        <SigilGunsMundane />
        <SigilGoldenArches />
        <SigilAnchorMelville />
        <SigilNakedGoddess />
        <SigilCrowsSecrets />
    </div>
)

export default function GlobalCampaignView() {
    const tni = GLOBAL_CAMPAIGN.cabals[0]
    const sleepers = GLOBAL_CAMPAIGN.cabals[1]
    const nakedGoddess = GLOBAL_CAMPAIGN.cabals[2]
    const makAttax = GLOBAL_CAMPAIGN.cabals[3]
    const magickCabal = GLOBAL_CAMPAIGN.cabals[4]
    const mundanes = GLOBAL_CAMPAIGN.cabals[5]

    return (
        <div
            id="ua-campaign-chapter-container"
            className="space-y-16 mt-16 select-text border-t-4 border-black pt-16">
            {/* Chapter Marker Header */}
            <div className="text-center font-mono text-xs text-stone-500 uppercase tracking-widest max-w-xl mx-auto border-y border-stone-300 py-3">
                OFFICIAL RULEBOOK REPLICA * CHAPTER EIGHT: GLOBAL CAMPAIGN
                <br />
                <span className="text-[10px] text-stone-400 font-normal">
                    All pages are fully transcribed and highlighted standard
                    text. No interactivity, no scrollbars.
                </span>
            </div>

            {/* =========================================================================
          SPREAD 1: PAGES 90 & 91 (CHAPTER COVER & THE NEW INQUISITION / THE SLEEPERS)
          ========================================================================= */}
            <div
                id="ua-campaign-spread-90-91"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 90 */}
                <div
                    id="ua-page-90"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.05]"></div>

                    <div>
                        {/* Page Header */}
                        <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                            <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                90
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
                                <SigilGoldenArches />
                                <SigilAnchorMelville />
                                <SigilNakedGoddess />
                                <SigilCrowsSecrets />
                            </div>

                            <div className="text-xs font-mono tracking-widest opacity-80 uppercase mb-1">
                                {GLOBAL_CAMPAIGN.chapter}
                            </div>
                            <div className="text-3.5xl md:text-4xl font-serif font-black tracking-tight uppercase leading-tight">
                                {GLOBAL_CAMPAIGN.title}
                            </div>

                            <div className="flex justify-center gap-8 mt-4">
                                <SigilGoldenArches />
                                <SigilAnchorMelville />
                                <SigilNakedGoddess />
                                <SigilCrowsSecrets />
                            </div>
                        </div>

                        {/* Intro text */}
                        <div className="space-y-4 mb-6">
                            <p className="font-serif text-xs md:text-sm leading-relaxed text-stone-900 first-letter:text-4xl first-letter:font-black first-letter:font-serif first-letter:float-left first-letter:mr-2 first-letter:text-black">
                                {GLOBAL_CAMPAIGN.intro}
                            </p>
                        </div>

                        {/* Creating Cabal */}
                        <div className="space-y-4 mb-6">
                            <h3 className="font-serif font-black text-sm tracking-wide text-black uppercase border-b-2 border-stone-300 pb-1">
                                CREATING YOUR CABAL
                            </h3>
                            <p className="font-serif text-xs md:text-sm leading-relaxed text-stone-900 italic">
                                {GLOBAL_CAMPAIGN.creatingCabal}
                            </p>
                        </div>

                        {/* TNI Section */}
                        <div className="space-y-4">
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b-2 border-black pb-1 text-black">
                                {tni.name}
                            </h2>
                            <p className="font-serif text-xs md:text-sm leading-relaxed text-stone-900">
                                {tni.description}
                            </p>
                        </div>
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 90</span>
                    </div>
                </div>

                {/* PAGE 91 */}
                <div
                    id="ua-page-91"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.05]"></div>

                    <div className="flex-grow flex gap-4 md:gap-6">
                        <div className="flex-grow space-y-6">
                            {/* Page Header */}
                            <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                                <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                    CHAPTER EIGHT: GLOBAL CAMPAIGN
                                </span>
                                <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                    91
                                </span>
                            </div>

                            {/* TNI Specs */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border border-stone-300 p-4 bg-stone-100/50">
                                <div>
                                    <h4 className="font-mono text-xs font-bold text-black uppercase tracking-wider mb-2 border-b border-stone-400 pb-1">
                                        GOALS
                                    </h4>
                                    <p className="font-serif text-[11px] md:text-xs leading-relaxed text-stone-850">
                                        {tni.goals}
                                    </p>
                                </div>
                                <div>
                                    <h4 className="font-mono text-xs font-bold text-black uppercase tracking-wider mb-2 border-b border-stone-400 pb-1">
                                        ASSETS
                                    </h4>
                                    <p className="font-serif text-[11px] md:text-xs leading-relaxed text-stone-850">
                                        {tni.assets}
                                    </p>
                                </div>
                                <div>
                                    <h4 className="font-mono text-xs font-bold text-red-800 uppercase tracking-wider mb-2 border-b border-stone-400 pb-1">
                                        LIABILITIES
                                    </h4>
                                    <p className="font-serif text-[11px] md:text-xs leading-relaxed text-stone-850">
                                        {tni.liabilities}
                                    </p>
                                </div>
                            </div>

                            {/* TNI Examples */}
                            <div className="space-y-3">
                                <h3 className="font-mono text-xs font-bold text-black uppercase tracking-wider">
                                    TNI TEAM EXAMPLES
                                </h3>
                                <div className="space-y-3">
                                    {tni.examples.map((ex, idx) => (
                                        <div
                                            key={idx}
                                            className="pl-3 border-l-2 border-black">
                                            <strong className="font-serif font-bold text-xs uppercase text-black">
                                                {ex.name}:{' '}
                                            </strong>
                                            <span className="font-serif text-xs md:text-sm leading-relaxed text-stone-850">
                                                {ex.description}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Sleepers Intro */}
                            <div className="space-y-4 pt-4 border-t border-stone-300">
                                <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b-2 border-black pb-1 text-black">
                                    {sleepers.name}
                                </h2>
                                <p className="font-serif text-xs md:text-sm leading-relaxed text-stone-900">
                                    {sleepers.description}
                                </p>
                            </div>
                        </div>

                        <MarginSigilsEight />
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 91</span>
                    </div>
                </div>
            </div>

            {/* =========================================================================
          SPREAD 2: PAGES 92 & 93 (SLEEPERS SPECS, SECT & MAK ATTAX)
          ========================================================================= */}
            <div
                id="ua-campaign-spread-92-93"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 92 */}
                <div
                    id="ua-page-92"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.05]"></div>

                    <div className="space-y-6">
                        {/* Page Header */}
                        <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                            <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                92
                            </span>
                            <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                BOOK TWO: THE WORLD OF OUR DESIRES
                            </span>
                        </div>

                        {/* Sleepers Specs */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border border-stone-300 p-4 bg-stone-100/50">
                            <div>
                                <h4 className="font-mono text-xs font-bold text-black uppercase tracking-wider mb-2 border-b border-stone-400 pb-1">
                                    GOALS
                                </h4>
                                <p className="font-serif text-[11px] md:text-xs leading-relaxed text-stone-850">
                                    {sleepers.goals}
                                </p>
                            </div>
                            <div>
                                <h4 className="font-mono text-xs font-bold text-black uppercase tracking-wider mb-2 border-b border-stone-400 pb-1">
                                    ASSETS
                                </h4>
                                <p className="font-serif text-[11px] md:text-xs leading-relaxed text-stone-850">
                                    {sleepers.assets}
                                </p>
                            </div>
                            <div>
                                <h4 className="font-mono text-xs font-bold text-red-800 uppercase tracking-wider mb-2 border-b border-stone-400 pb-1">
                                    LIABILITIES
                                </h4>
                                <p className="font-serif text-[11px] md:text-xs leading-relaxed text-stone-850">
                                    {sleepers.liabilities}
                                </p>
                            </div>
                        </div>

                        {/* Sleepers Examples */}
                        <div className="space-y-3">
                            <h3 className="font-mono text-xs font-bold text-black uppercase tracking-wider">
                                SLEEPERS TEAM EXAMPLES
                            </h3>
                            <div className="space-y-3">
                                {sleepers.examples.map((ex, idx) => (
                                    <div
                                        key={idx}
                                        className="pl-3 border-l-2 border-black">
                                        <strong className="font-serif font-bold text-xs uppercase text-black">
                                            {ex.name}:{' '}
                                        </strong>
                                        <span className="font-serif text-xs md:text-sm leading-relaxed text-stone-850">
                                            {ex.description}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Sect of Naked Goddess */}
                        <div className="space-y-4 pt-4 border-t border-stone-300">
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b-2 border-black pb-1 text-black">
                                {nakedGoddess.name}
                            </h2>
                            <p className="font-serif text-xs md:text-sm leading-relaxed text-stone-900">
                                {nakedGoddess.description}
                            </p>
                        </div>
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 92</span>
                    </div>
                </div>

                {/* PAGE 93 */}
                <div
                    id="ua-page-93"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.05]"></div>

                    <div className="flex-grow flex gap-4 md:gap-6">
                        <div className="flex-grow space-y-6">
                            {/* Page Header */}
                            <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                                <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                    CHAPTER EIGHT: GLOBAL CAMPAIGN
                                </span>
                                <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                    93
                                </span>
                            </div>

                            {/* Naked Goddess Specs */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border border-stone-300 p-4 bg-stone-100/50">
                                <div>
                                    <h4 className="font-mono text-xs font-bold text-black uppercase tracking-wider mb-2 border-b border-stone-400 pb-1">
                                        GOALS
                                    </h4>
                                    <p className="font-serif text-[11px] md:text-xs leading-relaxed text-stone-850">
                                        {nakedGoddess.goals}
                                    </p>
                                </div>
                                <div>
                                    <h4 className="font-mono text-xs font-bold text-black uppercase tracking-wider mb-2 border-b border-stone-400 pb-1">
                                        ASSETS
                                    </h4>
                                    <p className="font-serif text-[11px] md:text-xs leading-relaxed text-stone-850">
                                        {nakedGoddess.assets}
                                    </p>
                                </div>
                                <div>
                                    <h4 className="font-mono text-xs font-bold text-red-800 uppercase tracking-wider mb-2 border-b border-stone-400 pb-1">
                                        LIABILITIES
                                    </h4>
                                    <p className="font-serif text-[11px] md:text-xs leading-relaxed text-stone-850">
                                        {nakedGoddess.liabilities}
                                    </p>
                                </div>
                            </div>

                            {/* Naked Goddess Examples */}
                            <div className="space-y-3">
                                <h3 className="font-mono text-xs font-bold text-black uppercase tracking-wider">
                                    SECT EXAMPLES
                                </h3>
                                <div className="space-y-3">
                                    {nakedGoddess.examples.map((ex, idx) => (
                                        <div
                                            key={idx}
                                            className="pl-3 border-l-2 border-black">
                                            <strong className="font-serif font-bold text-xs uppercase text-black">
                                                {ex.name}:{' '}
                                            </strong>
                                            <span className="font-serif text-xs md:text-sm leading-relaxed text-stone-850">
                                                {ex.description}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Mak Attax Intro */}
                            <div className="space-y-4 pt-4 border-t border-stone-300">
                                <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b-2 border-black pb-1 text-black">
                                    {makAttax.name}
                                </h2>
                                <p className="font-serif text-xs md:text-sm leading-relaxed text-stone-900">
                                    {makAttax.description}
                                </p>
                            </div>
                        </div>

                        <MarginSigilsEight />
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 93</span>
                    </div>
                </div>
            </div>

            {/* =========================================================================
          SPREAD 3: PAGES 94 & 95 (MAK ATTAX SPECS, MAGICK CABAL, & CLUED-IN MUNDANES)
          ========================================================================= */}
            <div
                id="ua-campaign-spread-94-95"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 94 */}
                <div
                    id="ua-page-94"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.05]"></div>

                    <div className="space-y-6">
                        {/* Page Header */}
                        <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                            <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                94
                            </span>
                            <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                BOOK TWO: THE WORLD OF OUR DESIRES
                            </span>
                        </div>

                        {/* Mak Attax Specs */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border border-stone-300 p-4 bg-stone-100/50">
                            <div>
                                <h4 className="font-mono text-xs font-bold text-black uppercase tracking-wider mb-2 border-b border-stone-400 pb-1">
                                    GOALS
                                </h4>
                                <p className="font-serif text-[11px] md:text-xs leading-relaxed text-stone-850">
                                    {makAttax.goals}
                                </p>
                            </div>
                            <div>
                                <h4 className="font-mono text-xs font-bold text-black uppercase tracking-wider mb-2 border-b border-stone-400 pb-1">
                                    ASSETS
                                </h4>
                                <p className="font-serif text-[11px] md:text-xs leading-relaxed text-stone-850">
                                    {makAttax.assets}
                                </p>
                            </div>
                            <div>
                                <h4 className="font-mono text-xs font-bold text-red-800 uppercase tracking-wider mb-2 border-b border-stone-400 pb-1">
                                    LIABILITIES
                                </h4>
                                <p className="font-serif text-[11px] md:text-xs leading-relaxed text-stone-850">
                                    {makAttax.liabilities}
                                </p>
                            </div>
                        </div>

                        {/* Mak Attax Examples */}
                        <div className="space-y-3">
                            <h3 className="font-mono text-xs font-bold text-black uppercase tracking-wider">
                                MAK ATTAX EXAMPLES
                            </h3>
                            <div className="space-y-3">
                                {makAttax.examples.map((ex, idx) => (
                                    <div
                                        key={idx}
                                        className="pl-3 border-l-2 border-black">
                                        <strong className="font-serif font-bold text-xs uppercase text-black">
                                            {ex.name}:{' '}
                                        </strong>
                                        <span className="font-serif text-xs md:text-sm leading-relaxed text-stone-850">
                                            {ex.description}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Magick Cabal Profile */}
                        <div className="space-y-4 pt-4 border-t border-stone-300">
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b-2 border-black pb-1 text-black">
                                {magickCabal.name}
                            </h2>
                            <p className="font-serif text-xs md:text-sm leading-relaxed text-stone-900">
                                {magickCabal.description}
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border border-stone-300 p-3 bg-stone-100/30 text-xs">
                                <div>
                                    <strong className="text-black uppercase font-mono block mb-1">
                                        Goals:
                                    </strong>
                                    {magickCabal.goals}
                                </div>
                                <div>
                                    <strong className="text-black uppercase font-mono block mb-1">
                                        Assets:
                                    </strong>
                                    {magickCabal.assets}
                                </div>
                                <div>
                                    <strong className="text-red-800 uppercase font-mono block mb-1">
                                        Liabilities:
                                    </strong>
                                    {magickCabal.liabilities}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 94</span>
                    </div>
                </div>

                {/* PAGE 94B */}
                <div
                    id="ua-page-94b"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.05]"></div>

                    <div className="flex-grow flex gap-4 md:gap-6">
                        <div className="flex-grow space-y-6">
                            {/* Page Header */}
                            <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                                <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                    CHAPTER EIGHT: GLOBAL CAMPAIGN
                                </span>
                                <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                    94B
                                </span>
                            </div>

                            {/* Magick Cabal Examples */}
                            <div className="space-y-3">
                                <h3 className="font-mono text-xs font-bold text-black uppercase tracking-wider">
                                    MAGICK CABAL EXAMPLES
                                </h3>
                                <div className="space-y-3">
                                    {magickCabal.examples.map((ex, idx) => (
                                        <div
                                            key={idx}
                                            className="pl-3 border-l-2 border-stone-700 bg-stone-100/20 p-2 text-xs">
                                            <strong className="font-serif font-bold text-black uppercase">
                                                {ex.name}:{' '}
                                            </strong>
                                            <span className="font-serif text-stone-850 leading-relaxed">
                                                {ex.description}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Clued-In Mundanes Profile */}
                            <div className="space-y-4 pt-4 border-t border-stone-300">
                                <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b-2 border-black pb-1 text-black">
                                    {mundanes.name}
                                </h2>
                                <p className="font-serif text-xs md:text-sm leading-relaxed text-stone-900">
                                    {mundanes.description}
                                </p>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border border-stone-300 p-3 bg-stone-100/30 text-xs">
                                    <div>
                                        <strong className="text-black uppercase font-mono block mb-1">
                                            Goals:
                                        </strong>
                                        {mundanes.goals}
                                    </div>
                                    <div>
                                        <strong className="text-black uppercase font-mono block mb-1">
                                            Assets:
                                        </strong>
                                        {mundanes.assets}
                                    </div>
                                    <div>
                                        <strong className="text-red-800 uppercase font-mono block mb-1">
                                            Liabilities:
                                        </strong>
                                        {mundanes.liabilities}
                                    </div>
                                </div>

                                <div className="space-y-3 mt-4">
                                    <h3 className="font-mono text-[10px] font-bold text-black uppercase tracking-wider">
                                        MUNDANE GROUP EXAMPLES
                                    </h3>
                                    <div className="space-y-3">
                                        {mundanes.examples.map((ex, idx) => (
                                            <div
                                                key={idx}
                                                className="pl-3 border-l-2 border-stone-700 bg-stone-100/20 p-2 text-xs">
                                                <strong className="font-serif font-bold text-black uppercase">
                                                    {ex.name}:{' '}
                                                </strong>
                                                <span className="font-serif text-stone-850 leading-relaxed">
                                                    {ex.description}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <MarginSigilsEight />
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 94B</span>
                    </div>
                </div>
            </div>
        </div>
    )
}
