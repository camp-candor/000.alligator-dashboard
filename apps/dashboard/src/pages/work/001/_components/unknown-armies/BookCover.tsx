import React from 'react'

export default function BookCover() {
    return (
        <div
            id="ua-book-cover"
            className="border-8 border-black bg-stone-900 text-white p-10 md:p-16 flex flex-col justify-between min-h-[600px] shadow-2xl relative overflow-hidden"
            style={{
                backgroundImage:
                    'radial-gradient(rgba(255,255,255,0.15) 1px, transparent 1px)',
                backgroundSize: '24px 24px',
            }}>
            {/* Distressed texture overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-black via-transparent to-black opacity-60 pointer-events-none"></div>

            {/* Cover Header */}
            <div className="border-b-2 border-stone-500 pb-4 z-10">
                <span className="font-mono text-xs uppercase tracking-widest text-stone-400 block">
                    CORE ROLEPLAYING REFERENCE MODULE
                </span>
                <span className="font-mono text-sm uppercase tracking-widest text-red-500 font-bold block mt-1">
                    CLASSIFIED LEVEL-5 SECURITY ACCESS ONLY
                </span>
            </div>

            {/* Cover Title */}
            <div className="my-12 space-y-6 z-10">
                <h1 className="font-serif text-5xl md:text-7xl font-black tracking-tight leading-none text-[#FBF9F3]">
                    BOOK ONE
                </h1>
                <div className="w-24 h-2 bg-red-700"></div>
                <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight uppercase leading-tight text-stone-300">
                    The Secret Names Of Streets
                </h2>
                <p className="font-mono text-xs text-stone-400 max-w-xl leading-relaxed uppercase">
                    A psychological diagnostic manual of the occult underground.
                    Contains rules for street-level campaigns, mechanics of
                    stress and shock gauges, and verified witness reports.
                </p>
            </div>

            {/* Cover Footer */}
            <div className="border-t-2 border-stone-500 pt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center text-xs font-mono text-stone-400 z-10 gap-4">
                <div>
                    <span className="block font-bold text-stone-300">
                        UNKNOWN ARMIES REPLICA
                    </span>
                    <span className="block text-[10px] text-stone-500">
                        SERIAL #SEC-2026-X * VOL. II
                    </span>
                </div>
                <div className="border border-red-700 px-3 py-1 font-bold text-red-500 text-[10px] tracking-widest uppercase">
                    STREET COMPLIANT
                </div>
            </div>
        </div>
    )
}
