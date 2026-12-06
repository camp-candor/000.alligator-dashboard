import React from 'react'

export default function BackCoverView() {
    return (
        <div
            id="ua-back-cover"
            className="space-y-16 border-t-8 border-stone-800 pt-20 bg-[#FAF8F5] p-6 md:p-12 relative select-text">
            {/* ================= BACK COVER PANEL ================= */}
            <div className="border-[12px] border-double border-stone-900 bg-white p-8 md:p-12 shadow-md relative overflow-hidden max-w-4xl mx-auto">
                {/* Shadow overlays mimicking a physical book's back crease */}
                <div className="absolute top-0 bottom-0 left-0 w-3 bg-gradient-to-r from-stone-200 to-transparent pointer-events-none" />
                <div className="absolute top-0 bottom-0 right-0 w-3 bg-gradient-to-l from-stone-200 to-transparent pointer-events-none" />

                {/* Occult Frame Decoration corners */}
                <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-stone-900" />
                <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-stone-900" />
                <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-stone-900" />
                <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-stone-900" />

                {/* Taglines block */}
                <div className="text-center space-y-4 my-6">
                    <h1 className="font-sans text-3xl md:text-4xl font-black uppercase tracking-widest text-stone-950 leading-tight">
                        OCCULT GRIT.
                    </h1>
                    <h2 className="font-sans text-xl md:text-2xl font-black uppercase tracking-widest text-stone-800 leading-tight">
                        YOU ARE AN EXPERT.
                    </h2>
                    <div className="w-24 h-1 bg-stone-900 mx-auto" />
                    <h3 className="font-serif text-sm md:text-md italic font-semibold text-stone-700 tracking-wide max-w-xl mx-auto">
                        &ldquo;WHAT ARE YOU WILLING TO RISK
                        <br />
                        FOR WHAT YOU BELIEVE?&rdquo;
                    </h3>
                </div>

                {/* Horizontal separator line */}
                <div className="flex justify-center items-center my-8 opacity-75">
                    <div className="h-[2px] bg-stone-950 w-24" />
                    <svg
                        className="w-6 h-6 stroke-black fill-none stroke-2 mx-3"
                        viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="8" />
                        <polygon points="12,6 14,12 12,18 10,12" />
                    </svg>
                    <div className="h-[2px] bg-stone-950 w-24" />
                </div>

                {/* Main description columns */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-serif text-xs leading-relaxed text-stone-850 text-justify">
                    <div className="space-y-4">
                        <p className="first-letter:text-3xl first-letter:font-black first-letter:font-sans first-letter:float-left first-letter:mr-1.5 first-letter:text-black">
                            <span className="font-sans font-black text-[11px] uppercase">
                                Unknown Armies
                            </span>{' '}
                            is an occult roleplaying game about power and
                            consequences. It is a world of broken people making
                            desperate bargains with a reality that doesn&rsquo;t
                            care about them, where belief is a literal weapon
                            and obsessions reshape the cosmos. You don&rsquo;t
                            fight monsters to save the world; you fight your own
                            limits, and when you win, you have to live with the
                            fallout.
                        </p>
                        <p>
                            In this modern occult setting, magick isn&rsquo;t
                            about chanting in dead languages or waving fancy
                            wands. It is about paradoxes and extreme behaviors.
                            If you want power, you have to break yourself. You
                            can become a Dipsomancer, fueling your spells
                            through alcohol and blacking out, or an
                            Epideromancer, carving sigils into your own skin to
                            manipulate flesh. The choice is yours, but every
                            charge has its price.
                        </p>
                    </div>

                    <div className="space-y-4 md:border-l md:border-stone-200 md:pl-8">
                        <h4 className="font-sans text-[11px] font-black text-black uppercase tracking-wider border-b border-stone-300 pb-1">
                            INSIDE THIS CODEX:
                        </h4>
                        <ul className="space-y-2.5 list-disc pl-4 text-stone-800 text-[11px]">
                            <li>
                                <strong>
                                    Postmodern Magick &amp; Avatars:
                                </strong>{' '}
                                Explore the mechanics of Adept schools and
                                Archetypal avatars (such as the Flying Woman,
                                the Freak, and the True King).
                            </li>
                            <li>
                                <strong>The Shock Gauge:</strong> Experience a
                                groundbreaking psychological trauma tracker that
                                measures your character&rsquo;s hardening and
                                cracking across five meters.
                            </li>
                            <li>
                                <strong>The Occult Underground:</strong>{' '}
                                Interact with major power players like the New
                                Inquisition, the Sleepers, and the Global
                                Liberation Society.
                            </li>
                            <li>
                                <strong>Scenarios of Ruin:</strong> Drop
                                directly into highly detailed, ready-to-run
                                adventures including{' '}
                                <span className="italic">
                                    Bill in Three Persons
                                </span>{' '}
                                and <span className="italic">Pinfeathers</span>.
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom retail panel: Logo, barcodes, stock details */}
                <div className="border-t-2 border-stone-900 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
                    {/* Atlas Games Logo Block */}
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-black text-white rounded-sm flex items-center justify-center font-sans font-black text-xl tracking-tight shrink-0">
                            AG
                        </div>
                        <div className="text-left font-sans text-[10px] leading-tight uppercase text-stone-600">
                            <strong className="text-stone-900">
                                ATLAS GAMES
                            </strong>
                            <br />
                            Saint Paul, Minnesota
                            <br />
                            Product Number AG4001
                        </div>
                    </div>

                    {/* Barcode and Retail box */}
                    <div className="flex gap-4 items-center bg-stone-50 p-3 rounded border border-stone-200 shrink-0">
                        {/* Mock UPC Barcode */}
                        <div className="bg-white p-2 border border-stone-300 rounded flex flex-col items-center">
                            <div className="flex items-end h-10 space-x-[1px] px-1 bg-white">
                                <div className="w-1.5 h-full bg-black" />
                                <div className="w-[1px] h-full bg-black" />
                                <div className="w-1 h-full bg-black" />
                                <div className="w-[2px] h-full bg-black" />
                                <div className="w-[1px] h-full bg-black" />
                                <div className="w-1.5 h-full bg-black" />
                                <div className="w-[1px] h-full bg-black" />
                                <div className="w-[3px] h-full bg-black" />
                                <div className="w-1 h-full bg-black" />
                                <div className="w-[1px] h-full bg-black" />
                                <div className="w-1.5 h-full bg-black" />
                                <div className="w-[2px] h-full bg-black" />
                                <div className="w-[4px] h-full bg-black" />
                                <div className="w-[1px] h-full bg-black" />
                                <div className="w-2 h-full bg-black" />
                                <div className="w-[1px] h-full bg-black" />
                                <div className="w-1.5 h-full bg-black" />
                            </div>
                            <div className="font-mono text-[8px] text-stone-500 mt-1 font-bold">
                                ISBN 1-58978-012-3
                            </div>
                        </div>

                        <div className="font-sans text-[9px] text-stone-600 space-y-1">
                            <div className="font-bold text-stone-900 uppercase">
                                SUGGESTED RETAIL PRICE
                            </div>
                            <div className="font-mono text-xs font-black text-stone-900">
                                $39.95 (US)
                            </div>
                            <div className="text-[8px] leading-none text-stone-400 font-mono">
                                Printed in Canada
                            </div>
                        </div>
                    </div>
                </div>

                {/* Legal notice foot */}
                <div className="text-center mt-8 font-serif text-[8.5px] text-stone-400">
                    Unknown Armies and Atlas Games are trademarks of Trident,
                    Inc., d/b/a Atlas Games. &copy; 1999-2026. All rights
                    reserved.
                </div>
            </div>
        </div>
    )
}
