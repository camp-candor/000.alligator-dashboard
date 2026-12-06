import React from 'react'
import {
    STREET_OVERVIEW_HEADER,
    STREET_OVERVIEW_PARAGRAPHS,
} from './streetOverviewData'

// High-fidelity SVGs of the 8 occult sigils from the Unknown Armies Chapter Header
const SIGILS = [
    {
        id: 'sigil-1',
        name: 'The Constellation of Vertices',
        svg: (
            <svg
                className="w-16 h-16 stroke-black fill-none stroke-2"
                viewBox="0 0 100 100">
                <polygon points="50,15 15,75 85,75" />
                <circle
                    cx="50"
                    cy="15"
                    r="6"
                    className="fill-[#F5F2E9] stroke-black stroke-2"
                />
                <circle
                    cx="15"
                    cy="75"
                    r="6"
                    className="fill-[#F5F2E9] stroke-black stroke-2"
                />
                <circle
                    cx="85"
                    cy="75"
                    r="6"
                    className="fill-[#F5F2E9] stroke-black stroke-2"
                />
                <line x1="50" y1="15" x2="50" y2="75" strokeDasharray="3,3" />
            </svg>
        ),
        description:
            'Symbolizes connected back-alleys and nodes of power within the underground.',
    },
    {
        id: 'sigil-2',
        name: 'The Solar Compass',
        svg: (
            <svg
                className="w-16 h-16 stroke-black fill-none stroke-2"
                viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="22" />
                <path d="M50,10 C45,30 30,45 10,50 C30,55 45,70 50,90 C55,70 70,55 90,50 C70,45 55,30 50,10 Z" />
            </svg>
        ),
        description:
            "Representative of the Invisible Clergy's cosmic watch over the physical plane.",
    },
    {
        id: 'sigil-3',
        name: 'The Three Crescents',
        svg: (
            <svg
                className="w-16 h-16 stroke-black fill-none stroke-2"
                viewBox="0 0 100 100">
                <path d="M30,30 A20,20 0 0,0 70,30 A15,15 0 0,1 30,30 Z" />
                <path d="M30,50 A20,20 0 0,0 70,50 A15,15 0 0,1 30,50 Z" />
                <path d="M30,70 A20,20 0 0,0 70,70 A15,15 0 0,1 30,70 Z" />
                <line x1="50" y1="15" x2="50" y2="85" />
            </svg>
        ),
        description:
            'The ascending levels of perception: mundane, hyper-aware, and shattered.',
    },
    {
        id: 'sigil-4',
        name: 'The Triple 101 Node',
        svg: (
            <svg
                className="w-16 h-16 stroke-black fill-none stroke-2"
                viewBox="0 0 100 100">
                <path d="M20,30 L50,75 L80,30" />
                <circle cx="50" cy="75" r="7" className="fill-black" />
                <circle
                    cx="20"
                    cy="30"
                    r="5"
                    className="fill-none stroke-black"
                />
                <circle
                    cx="80"
                    cy="30"
                    r="5"
                    className="fill-none stroke-black"
                />
                <line x1="20" y1="30" x2="80" y2="30" />
            </svg>
        ),
        description:
            'The binary pathways of street-level obsessed and the secrets they guard.',
    },
    {
        id: 'sigil-5',
        name: 'The Gilded Anchor',
        svg: (
            <svg
                className="w-16 h-16 stroke-black fill-none stroke-2"
                viewBox="0 0 100 100">
                <line x1="50" y1="20" x2="50" y2="80" />
                <line x1="30" y1="40" x2="70" y2="40" />
                <path d="M25,60 A25,25 0 0,0 75,60" />
                <circle cx="50" cy="15" r="5" className="fill-black" />
                <circle cx="20" cy="60" r="3" className="fill-black" />
                <circle cx="80" cy="60" r="3" className="fill-black" />
            </svg>
        ),
        description:
            'The heavy anchoring of consciousness onto dangerous, obsessed ideas.',
    },
    {
        id: 'sigil-6',
        name: 'The Molecular Hub',
        svg: (
            <svg
                className="w-16 h-16 stroke-black fill-none stroke-2"
                viewBox="0 0 100 100">
                <circle
                    cx="50"
                    cy="50"
                    r="10"
                    className="fill-none stroke-black stroke-2"
                />
                <line x1="50" y1="50" x2="50" y2="20" />
                <line x1="50" y1="50" x2="50" y2="80" />
                <line x1="50" y1="50" x2="20" y2="50" />
                <line x1="50" y1="50" x2="80" y2="50" />
                <circle cx="50" cy="20" r="5" className="fill-black" />
                <circle cx="50" cy="80" r="5" className="fill-black" />
                <circle cx="20" cy="50" r="5" className="fill-black" />
                <circle cx="80" cy="50" r="5" className="fill-black" />
            </svg>
        ),
        description:
            'Representing Cabals forming from disparate, isolated souls in cities.',
    },
    {
        id: 'sigil-7',
        name: 'The Venusian Cross',
        svg: (
            <svg
                className="w-16 h-16 stroke-black fill-none stroke-2"
                viewBox="0 0 100 100">
                <circle cx="50" cy="40" r="18" />
                <line x1="50" y1="58" x2="50" y2="85" />
                <line x1="35" y1="70" x2="65" y2="70" />
                <path d="M32,40 L68,40" strokeDasharray="3,3" />
            </svg>
        ),
        description:
            'A mutated sign of ritual magic, modified to represent unnatural logic.',
    },
    {
        id: 'sigil-8',
        name: 'The Sovereign Key',
        svg: (
            <svg
                className="w-16 h-16 stroke-black fill-none stroke-2"
                viewBox="0 0 100 100">
                <rect
                    x="35"
                    y="25"
                    width="30"
                    height="30"
                    className="fill-none stroke-black stroke-2"
                />
                <line x1="50" y1="55" x2="50" y2="85" />
                <line x1="50" y1="70" x2="65" y2="70" />
                <line x1="50" y1="80" x2="65" y2="80" />
            </svg>
        ),
        description:
            'The final lockbox of self, hard-won after countless stress exposures.',
    },
]

export default function OccultUndergroundView() {
    return (
        <div id="ua-street-overview-section" className="space-y-12">
            {/* Chapter Title Block */}
            <div
                id="ua-chapter-header"
                className="border-l-8 border-black pl-6 py-4">
                <h2
                    id="ua-chapter-num"
                    className="font-mono text-sm tracking-widest text-stone-600 font-bold uppercase">
                    CHAPTER ONE // THE STREET OVERVIEW (PAGES 20-22)
                </h2>
                <h3
                    id="ua-chapter-title"
                    className="font-serif text-4xl md:text-5xl font-black text-black tracking-tight uppercase">
                    Street Overview
                </h3>
            </div>

            {/* Grid Layout containing the symbols on the left (or top), and text on the right */}
            <div
                id="ua-overview-grid"
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                {/* Left Column: Sigil Catalog Grid */}
                <div id="ua-sigil-catalog" className="lg:col-span-5 space-y-6">
                    <div className="border-2 border-black bg-stone-100 p-4">
                        <h4 className="font-mono font-bold text-xs uppercase tracking-widest mb-1 text-black">
                            STREET GLYPHS / OCCULT GEOMETRY
                        </h4>
                        <p className="font-sans text-xs text-stone-600 leading-tight">
                            Photocopied from marginalia collected on the walls
                            of Chicago and New York subway service chambers.
                        </p>
                    </div>

                    <div id="ua-sigil-grid" className="grid grid-cols-2 gap-4">
                        {SIGILS.map((sigil) => (
                            <div
                                id={sigil.id}
                                key={sigil.id}
                                className="border border-stone-300 p-4 bg-white flex flex-col items-center text-center space-y-3 shadow-sm">
                                <div className="p-2 border border-dotted border-stone-400 bg-[#F5F2E9]">
                                    {sigil.svg}
                                </div>
                                <div>
                                    <h5 className="font-mono text-xs font-bold text-black uppercase leading-tight">
                                        {sigil.name}
                                    </h5>
                                    <p className="text-[10px] text-stone-500 font-sans mt-1 leading-snug">
                                        {sigil.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Column: Beautifully Typographed Prose */}
                <div
                    id="ua-prose-container"
                    className="lg:col-span-7 space-y-8">
                    <h4
                        id="ua-overview-banner"
                        className="font-serif text-2xl md:text-3xl font-black text-black leading-none uppercase tracking-tight italic border-b-2 border-black pb-3">
                        {STREET_OVERVIEW_HEADER}
                    </h4>

                    <div
                        id="ua-prose-body"
                        className="font-serif text-base md:text-lg leading-relaxed text-stone-900 space-y-6 antialiased text-justify">
                        {/* Section: The Underground Telephone (Page 20) */}
                        <div className="space-y-4">
                            <div className="flex justify-between items-center border-b border-stone-300 pb-1">
                                <span className="font-mono text-[11px] font-bold uppercase text-stone-500">
                                    I. THE UNDERGROUND TELEPHONE
                                </span>
                                <span className="font-mono text-[11px] text-stone-400">
                                    p. 20
                                </span>
                            </div>

                            {STREET_OVERVIEW_PARAGRAPHS.slice(0, 4).map(
                                (para, idx) => (
                                    <p
                                        id={`ua-prose-p-${idx}`}
                                        key={idx}
                                        className="indent-6">
                                        {para}
                                    </p>
                                ),
                            )}
                        </div>

                        {/* Section: The Look in Their Eyes (Page 22) */}
                        <div className="space-y-4 pt-4">
                            <div className="flex justify-between items-center border-b border-stone-300 pb-1">
                                <span className="font-mono text-[11px] font-bold uppercase text-stone-500">
                                    II. THE LOOK IN THEIR EYES
                                </span>
                                <span className="font-mono text-[11px] text-stone-400">
                                    p. 22
                                </span>
                            </div>

                            {STREET_OVERVIEW_PARAGRAPHS.slice(4).map(
                                (para, idx) => {
                                    const globalIdx = idx + 4
                                    return (
                                        <p
                                            id={`ua-prose-p-${globalIdx}`}
                                            key={globalIdx}
                                            className="indent-6">
                                            {para}
                                        </p>
                                    )
                                },
                            )}
                        </div>
                    </div>

                    {/* Typewriter Warning Box */}
                    <div
                        id="ua-warning-box"
                        className="border-2 border-dashed border-black bg-[#faf9f5] p-6 font-mono text-xs text-stone-800 space-y-2 mt-8">
                        <div className="font-bold flex items-center gap-2 text-black uppercase">
                            <span>[!] SPECIAL INTELLIGENCE ADVISORY</span>
                        </div>
                        <p className="leading-normal text-justify">
                            WARNING: DO NOT ATTEMPT TO VISIT THE LOCATIONS
                            REVEALED IN THE TESTIMONIALS OF RUTH PECHVOGEL,
                            AGNES VEUVE, OR REMY DOLE WITHOUT AUTHORIZED
                            CLEARANCE. THE STREETS ARE REAL. THEY ARE HUNGRY.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
