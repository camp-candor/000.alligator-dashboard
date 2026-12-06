import React from 'react'

export default function BookCover() {
    return (
        <div
            id="col-main-box-cover"
            className="border-8 border-double border-stone-800 bg-stone-950 text-stone-200 p-12 md:p-16 flex flex-col justify-between min-h-[700px] shadow-2xl relative overflow-hidden font-serif">
            {/* Textured overlay */}
            <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:16px_16px] opacity-40 pointer-events-none"></div>
            <div className="absolute inset-0 bg-gradient-to-tr from-stone-950 via-transparent to-stone-950 opacity-70 pointer-events-none"></div>

            {/* Decorative Traditional Border Lines */}
            <div className="absolute inset-4 border border-stone-800 pointer-events-none"></div>
            <div className="absolute inset-5 border border-stone-900 pointer-events-none"></div>

            {/* Top Banner / Publisher Header */}
            <div className="border-b-2 border-stone-800 pb-6 z-10 flex justify-between items-center">
                <div>
                    <span className="font-mono text-xs uppercase tracking-widest text-amber-500 font-bold block">
                        LEGEND OF THE FIVE RINGS
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-stone-400 block mt-1">
                        OFFICIAL CAMPAIGN BOX SET
                    </span>
                </div>
                <div className="flex gap-1">
                    {/* Elements Emblem Mockup */}
                    <div className="w-6 h-6 rounded-full border border-amber-600/50 flex items-center justify-center text-[10px] font-mono text-amber-500"></div>
                    <div className="w-6 h-6 rounded-full border border-amber-600/50 flex items-center justify-center text-[10px] font-mono text-amber-500"></div>
                    <div className="w-6 h-6 rounded-full border border-amber-600/50 flex items-center justify-center text-[10px] font-mono text-amber-500"></div>
                    <div className="w-6 h-6 rounded-full border border-amber-600/50 flex items-center justify-center text-[10px] font-mono text-amber-500"></div>
                    <div className="w-6 h-6 rounded-full border border-amber-600/50 flex items-center justify-center text-[10px] font-mono text-amber-500"></div>
                </div>
            </div>

            {/* Main Box Set Title */}
            <div className="my-16 space-y-8 z-10 text-center md:text-left">
                <div className="inline-block border border-amber-600/30 bg-amber-950/20 px-4 py-1 text-xs font-mono tracking-widest text-amber-400 uppercase">
                    Ryoko Owari Box Set
                </div>
                <div className="space-y-4">
                    <h1 className="font-serif text-6xl md:text-8xl font-black tracking-tight leading-none text-stone-100">
                        CITY OF LIES
                    </h1>
                    <div className="w-32 h-1 bg-amber-600 mx-auto md:mx-0"></div>
                    <h2 className="font-serif text-2xl md:text-3xl font-semibold tracking-wide uppercase text-stone-400">
                        The Complete Guide to Ryoko Owari
                    </h2>
                </div>
                <p className="font-mono text-xs text-stone-500 max-w-xl leading-relaxed uppercase tracking-wide">
                    An immersive campaign system for the Emerald Empire of
                    Rokugan. This archive includes completely transcribed
                    manuscripts from the player's handbook, GM's reference
                    scrolls, and the legendary Charter of the Emerald
                    Magistrates.
                </p>
            </div>

            {/* Cover Footer */}
            <div className="border-t-2 border-stone-800 pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center text-xs font-mono text-stone-500 z-10 gap-4">
                <div>
                    <span className="block font-bold text-amber-500">
                        SCORPION CLAN DOMAIN
                    </span>
                    <span className="block text-[10px] text-stone-600">
                        RYOKO OWARI BOX SET REPLICA * VOL. I
                    </span>
                </div>
                <div className="border border-amber-600/40 px-4 py-1.5 font-bold text-amber-400 text-[10px] tracking-widest uppercase bg-amber-950/10">
                    IMPERIAL JUSTICE APPROVED
                </div>
            </div>
        </div>
    )
}
