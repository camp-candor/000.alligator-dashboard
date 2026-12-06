import React from 'react'
import artworkPaulCarrick from '../../../assets/images/masks-of-nyarlathotep/artwork_paul_carrick_1782773663757.jpg'

export default function BookCover() {
    return (
        <div
            id="masks-book-cover"
            className="border-8 border-black bg-stone-900 text-white p-10 md:p-16 flex flex-col justify-between min-h-[850px] shadow-2xl relative overflow-hidden select-text"
            style={{
                backgroundImage:
                    'radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)',
                backgroundSize: '24px 24px',
            }}>
            {/* Heavy textured overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-black via-transparent to-black opacity-80 pointer-events-none"></div>

            {/* Decorative Border Frame */}
            <div className="absolute inset-4 border border-stone-700/60 pointer-events-none z-0"></div>

            {/* Cover Header */}
            <div className="border-b-2 border-stone-600 pb-4 z-10 relative">
                <div className="flex justify-between items-center">
                    <span className="font-mono text-xs uppercase tracking-widest text-stone-400">
                        CHAOSIUM ROLEPLAYING CAMPAIGN MODULE
                    </span>
                    <span className="font-mono text-[10px] text-red-500 font-bold border border-red-500/30 px-2 py-0.5 uppercase tracking-widest">
                        RESTRICTED ACCESS
                    </span>
                </div>
                <span className="font-mono text-xs uppercase tracking-widest text-red-500 font-black block mt-2">
                    CLASSIFIED * DO NOT DUPLICATE OUTSIDE ARCHIVE
                </span>
            </div>

            {/* Grid Layout for Title + Central Art Plate */}
            <div className="my-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center z-10 relative">
                {/* Left column: Cover Title */}
                <div className="lg:col-span-7 space-y-6">
                    <div className="flex items-center space-x-3">
                        <span className="font-serif text-2xl font-black text-stone-400">
                            PART I //
                        </span>
                        <div className="h-[2px] bg-red-700 flex-grow max-w-[100px]"></div>
                    </div>
                    <h1 className="font-serif text-5xl md:text-7xl font-black tracking-tight leading-none text-[#FBF9F3] uppercase">
                        MASKS OF
                        <br />
                        <span className="text-red-600 font-serif font-black tracking-tighter">
                            NYARLATHOTEP
                        </span>
                    </h1>
                    <div className="w-24 h-2 bg-red-700"></div>
                    <h2 className="font-serif text-2xl md:text-3xl font-bold tracking-tight uppercase leading-tight text-stone-300">
                        The Crawling Chaos Campaign
                    </h2>
                    <p className="font-mono text-xs text-stone-400 max-w-xl leading-relaxed uppercase">
                        A Lovecraftian exercise in horror and mystery spanning
                        six chapters across five continents. Includes background
                        events, global cult profiles, travel time grids, and the
                        complete compiled campaign schema.
                    </p>
                </div>

                {/* Right column: Carrick's Art Plate */}
                <div className="lg:col-span-5 flex justify-center">
                    <div className="border-4 border-stone-600 bg-black/40 p-3 shadow-2xl rounded-sm max-w-[340px] w-full transform rotate-1 hover:rotate-0 transition-transform duration-300">
                        <div className="border border-stone-800 relative group overflow-hidden bg-stone-950 aspect-[3/4] flex items-center justify-center">
                            <img
                                src={artworkPaulCarrick.src}
                                alt="Masks of Nyarlathotep Cover Art by Paul Carrick"
                                className="object-cover w-full h-full opacity-90 group-hover:opacity-100 transition-opacity duration-300"
                                referrerPolicy="no-referrer"
                            />
                            <div className="absolute bottom-0 left-0 right-0 bg-black/80 border-t border-stone-800 p-2 text-center">
                                <span className="font-mono text-[9px] uppercase tracking-wider text-stone-400 block">
                                    COVER PAINTING
                                </span>
                                <span className="font-serif italic text-[10px] text-[#FBF9F3] block">
                                    "The Call of the Crawling Chaos"
                                </span>
                                <span className="font-mono text-[7px] text-stone-500 block uppercase mt-0.5">
                                    by Paul Carrick
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Cover Footer */}
            <div className="border-t-2 border-stone-600 pt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center text-xs font-mono text-stone-400 z-10 relative gap-4">
                <div>
                    <span className="block font-bold text-stone-300 uppercase">
                        1925 Global Conspiracy Codex
                    </span>
                    <span className="block text-[10px] text-stone-500 uppercase">
                        Serial #NY-1925-CAMPAIGN * VOL. I
                    </span>
                </div>
                <div className="border border-red-700 px-3 py-1 font-bold text-red-500 text-[10px] tracking-widest uppercase">
                    FULL EXPEDITION DOSSIER
                </div>
            </div>
        </div>
    )
}
