import React from 'react'

export default function Header() {
    return (
        <div
            id="ua-header-container"
            className="border-b-4 border-black pb-8 mb-12 relative">
            {/* Decorative Stamp */}
            <div
                id="ua-stamp-classified"
                className="absolute top-0 right-0 border-4 border-red-700 text-red-700 font-mono font-bold text-xs px-3 py-1 uppercase tracking-widest rotate-6 select-none opacity-80">
                RESTRICTED REFERENCE // DO NOT REPRODUCE
            </div>

            <div
                id="ua-header-meta"
                className="font-mono text-xs text-stone-600 mb-4 tracking-tight flex flex-wrap gap-4">
                <span>INCIDENT LOGS: #UA-993-STREETS</span>
                <span>*</span>
                <span>CLASSIFIED BY: THE INVISIBLE CLERGY</span>
                <span>*</span>
                <span>DATE: JUNE 29, 2026</span>
            </div>

            <h1
                id="ua-header-title"
                className="font-serif text-6xl md:text-8xl font-black tracking-tighter text-black leading-none uppercase mb-2 select-text">
                UNKNOWN ARMIES
            </h1>

            <p
                id="ua-header-subtitle"
                className="font-mono text-lg md:text-xl text-black border-l-4 border-black pl-4 py-1 font-semibold uppercase tracking-wider">
                A Roleplaying Game of Power and Consequences
            </p>

            {/* Aesthetic horizontal bar representing a photocopy machine line */}
            <div
                id="ua-header-xerox-line"
                className="w-full h-1 bg-black mt-6 opacity-85"></div>
            <div
                id="ua-header-submeta"
                className="text-xs font-mono text-stone-500 mt-2 flex justify-between">
                <span>VOL. II: THE SECRET NAMES OF STREETS</span>
                <span>PAGES 20-55 COMPREHENSIVE</span>
            </div>
        </div>
    )
}
