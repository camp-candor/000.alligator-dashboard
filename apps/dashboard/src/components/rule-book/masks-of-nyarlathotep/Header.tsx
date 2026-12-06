import React from 'react'

export default function Header() {
    return (
        <div
            id="masks-header-container"
            className="border-b-4 border-black pb-8 mb-12 relative select-text">
            {/* Decorative Stamp */}
            <div
                id="masks-stamp-classified"
                className="absolute top-0 right-0 border-4 border-red-700 text-red-700 font-mono font-bold text-xs px-3 py-1 uppercase tracking-widest rotate-6 select-none opacity-80">
                RESTRICTED REFERENCE // DOSSIER FILE #NY-1925
            </div>

            <div
                id="masks-header-meta"
                className="font-mono text-xs text-stone-600 mb-4 tracking-tight flex flex-wrap gap-4">
                <span>CAMPAIGN CLASSIFICATION: #CHAOS-993-NYARLATHOTEP</span>
                <span>*</span>
                <span>ISSUED BY: JONAH KENSINGTON</span>
                <span>*</span>
                <span>DATE: JANUARY 15, 1925</span>
            </div>

            <h1
                id="masks-header-title"
                className="font-serif text-5xl md:text-7xl font-black tracking-tighter text-black leading-none uppercase mb-2">
                MASKS OF NYARLATHOTEP
            </h1>

            <p
                id="masks-header-subtitle"
                className="font-mono text-sm md:text-base text-black border-l-4 border-black pl-4 py-1 font-semibold uppercase tracking-wider">
                The Crawling Chaos Campaign Rulebook & Historical Compendium
            </p>

            {/* Aesthetic horizontal bar representing a photocopy machine line */}
            <div
                id="masks-header-xerox-line"
                className="w-full h-1 bg-black mt-6 opacity-85"></div>
            <div
                id="masks-header-submeta"
                className="text-xs font-mono text-stone-500 mt-2 flex justify-between">
                <span>VOL. I: THE CRAWLING CHAOS AND GLOBAL CONSPIRACIES</span>
                <span>PAGES 1-224 COMPLETE</span>
            </div>
        </div>
    )
}
