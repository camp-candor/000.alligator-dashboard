import React from 'react'

export default function BackCoverView() {
    return (
        <div
            id="masks-back-cover"
            className="border-8 border-black bg-stone-900 text-white p-10 md:p-16 flex flex-col justify-between min-h-[600px] shadow-2xl relative overflow-hidden select-text"
            style={{
                backgroundImage:
                    'radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)',
                backgroundSize: '24px 24px',
            }}>
            {/* Distressed texture overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-black via-transparent to-black opacity-85 pointer-events-none"></div>

            {/* Frame border */}
            <div className="absolute inset-4 border border-stone-700/60 pointer-events-none z-0"></div>

            {/* Cover Header */}
            <div className="border-b-2 border-stone-600 pb-4 z-10 relative">
                <span className="font-mono text-xs uppercase tracking-widest text-stone-400 block text-center">
                    CHAOSIUM INC. * COGNITIVE REPLICA SYSTEM
                </span>
            </div>

            {/* Blurb and description */}
            <div className="my-12 space-y-6 max-w-2xl mx-auto text-center z-10 relative">
                <span className="font-serif text-3xl font-black text-red-500 uppercase tracking-widest block">
                    THE END OF THE WORLD IS NEAR
                </span>
                <div className="h-1 w-16 bg-red-700 mx-auto"></div>

                <p className="font-serif text-sm md:text-base leading-relaxed text-stone-300">
                    From the damp alleys of London and the scorching Egyptian
                    dunes to the thick jungles of Kenya and the desolate
                    Australian outback, a global conspiracy is unfolding. The
                    Carlyle Expedition was only the beginning. Millions of lives
                    hang in the balance, as fanatical sects prepare to open the
                    Great Gate and summon the Crawling Chaos.
                </p>

                <p className="font-serif text-sm md:text-base leading-relaxed text-stone-300 italic">
                    Will your investigators survive the terrors of the Bloody
                    Tongue, the Brotherhood of the Black Pharaoh, the Cult of
                    the Sand Bat, and the Order of the Bloated Woman? Or will
                    they join the audient void?
                </p>
            </div>

            {/* Cover Footer & Barcode */}
            <div className="border-t-2 border-stone-600 pt-6 flex flex-col sm:flex-row justify-between items-center text-xs font-mono text-stone-400 z-10 relative gap-6">
                <div className="text-center sm:text-left">
                    <span className="block font-bold text-stone-300 uppercase">
                        MASKS OF NYARLATHOTEP
                    </span>
                    <span className="block text-[10px] text-stone-500 uppercase">
                        COGNITIVE COMPENDIUM EDITION * PRICE $18.50
                    </span>
                </div>

                {/* Vintage Styled Barcode */}
                <div className="bg-[#FAF9F5] p-3 text-black border-2 border-black flex flex-col items-center select-none shadow">
                    <div className="flex h-10 items-end space-x-[2px]">
                        <div className="w-[1px] h-full bg-black"></div>
                        <div className="w-[3px] h-full bg-black"></div>
                        <div className="w-[1px] h-full bg-black"></div>
                        <div className="w-[1px] h-full bg-black"></div>
                        <div className="w-[4px] h-full bg-black"></div>
                        <div className="w-[2px] h-full bg-black"></div>
                        <div className="w-[1px] h-full bg-black"></div>
                        <div className="w-[3px] h-full bg-black"></div>
                        <div className="w-[1px] h-full bg-black"></div>
                        <div className="w-[4px] h-full bg-black"></div>
                        <div className="w-[2px] h-full bg-black"></div>
                        <div className="w-[1px] h-full bg-black"></div>
                        <div className="w-[3px] h-full bg-black"></div>
                    </div>
                    <span className="text-[8px] font-mono tracking-widest mt-1 font-bold">
                        ISBN 0-933635-13-16
                    </span>
                </div>
            </div>
        </div>
    )
}
