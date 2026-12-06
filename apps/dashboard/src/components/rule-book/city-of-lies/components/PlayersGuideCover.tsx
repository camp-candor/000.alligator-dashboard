import React from 'react'

export default function PlayersGuideCover() {
    return (
        <div
            id="col-players-guide-cover"
            className="border-8 border-stone-900 bg-[#EFECE1] text-stone-950 p-12 md:p-16 flex flex-col justify-between min-h-[600px] shadow-lg relative overflow-hidden font-serif max-w-4xl mx-auto">
            {/* Outer borders and corners */}
            <div className="absolute inset-2 border-2 border-stone-800 pointer-events-none"></div>
            <div className="absolute inset-3 border border-stone-400 pointer-events-none"></div>

            {/* Top Elements Header */}
            <div className="flex flex-col items-center justify-center space-y-2 mt-8 z-10">
                {/* Crest of the Five Rings */}
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full border-2 border-stone-900 flex items-center justify-center font-bold text-xs"></div>
                    <div className="w-8 h-8 rounded-full border-2 border-stone-900 flex items-center justify-center font-bold text-xs"></div>
                    <div className="w-8 h-8 rounded-full border-2 border-stone-900 flex items-center justify-center font-bold text-xs"></div>
                    <div className="w-8 h-8 rounded-full border-2 border-stone-900 flex items-center justify-center font-bold text-xs"></div>
                    <div className="w-8 h-8 rounded-full border-2 border-stone-900 flex items-center justify-center font-bold text-xs"></div>
                </div>
                <span className="font-mono text-xs uppercase tracking-[0.25em] font-semibold text-stone-800">
                    LEGEND OF THE FIVE RINGS
                </span>
            </div>

            {/* Center Title */}
            <div className="my-16 space-y-6 text-center z-10">
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-stone-950 uppercase select-text font-serif">
                    CITY OF STORIES
                </h1>

                {/* Double running scroll lines */}
                <div className="flex items-center justify-center gap-4">
                    <div className="w-12 h-0.5 bg-stone-900"></div>
                    <span className="font-mono text-xs uppercase tracking-widest font-bold">
                        Player Edition
                    </span>
                    <div className="w-12 h-0.5 bg-stone-900"></div>
                </div>

                <h2 className="text-xl md:text-2xl font-medium tracking-wide uppercase text-stone-800">
                    The Player's Guide To Ryoko Owari
                </h2>
            </div>

            {/* Quote at the bottom */}
            <div className="max-w-md mx-auto text-center space-y-3 z-10 border-t border-stone-400 pt-8 mb-8">
                <p className="italic text-base leading-relaxed text-stone-900">
                    &ldquo;Simple intelligence often appears malicious, to the
                    naive.&rdquo;
                </p>
                <p className="font-mono text-xs uppercase tracking-wider text-stone-700 font-bold">
                    &mdash; Ashidaka Naritoki, Former Magistrate
                </p>
            </div>

            {/* Page Footer */}
            <div className="flex justify-between items-center text-xs font-mono text-stone-600 border-t border-stone-400 pt-4 z-10">
                <span>RYOKO OWARI</span>
                <span>IMPERIAL ARCHIVE VOL. II</span>
            </div>
        </div>
    )
}
