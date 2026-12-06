import React from 'react'

export default function ShanghaiChapterView() {
    return (
        <div id="masks-shanghai-container" className="space-y-24 select-text">
            {/* ==================== PAGE 171 ==================== */}
            <div
                id="masks-page-171"
                className="border-4 border-black bg-[#FBF9F3] p-6 md:p-12 relative shadow-lg min-h-[950px] flex flex-col justify-between"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(0,0,0,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.015) 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                }}>
                <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black/5 to-transparent"></div>

                {/* Header */}
                <div className="border-b-2 border-black pb-3 mb-6 flex justify-between items-end">
                    <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-black">
                        Shanghai
                    </span>
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        171
                    </span>
                </div>

                {/* Content */}
                <div className="space-y-12 flex-grow">
                    {/* Chapter Title block */}
                    <div className="text-center max-w-2xl mx-auto space-y-4">
                        <span className="font-mono text-xs uppercase tracking-widest text-stone-500 font-bold">
                            CHAPTER SIX
                        </span>
                        <h2 className="font-serif text-5xl md:text-7xl font-black text-stone-900 tracking-tighter uppercase leading-none">
                            SHANGHAI
                        </h2>
                        <div className="h-1.5 w-32 bg-red-700 mx-auto"></div>
                    </div>

                    <p className="font-serif italic text-sm text-center text-stone-700 max-w-3xl mx-auto">
                        wherein investigators navigate the crowded docks, face
                        the lethal triads of the French Concession, and launch
                        an oceanic raid on Gray Dragon Island to abort the
                        creation of Sir Aubrey's spatial weapon.
                    </p>

                    {/* Shanghai Map Layout */}
                    <div className="border border-stone-400 bg-[#FAF8F5] p-6 space-y-4 rounded shadow-inner">
                        <h3 className="font-serif text-lg font-black text-stone-900 border-b border-stone-300 pb-1 text-center uppercase tracking-wide">
                            SHANGHAI SECTOR & ESTUARIES -- INVESTMENT AREAS
                        </h3>

                        <div className="relative w-full border border-stone-300 bg-[#EFECE3] p-4 text-center overflow-hidden h-[360px] flex flex-col justify-between">
                            <div className="text-stone-800 font-serif font-bold text-xs tracking-widest uppercase py-2">
                                SHANGHAI HARBOR PLOT SITES * 1925
                            </div>

                            <div className="relative flex-grow flex items-center justify-center font-mono text-[9px] text-stone-700 select-none">
                                <svg
                                    className="absolute inset-0 w-full h-full text-stone-400 opacity-80"
                                    viewBox="0 0 800 240"
                                    preserveAspectRatio="none">
                                    <path
                                        d="M50,150 Q400,100 750,150"
                                        fill="none"
                                        stroke="#D3CFC3"
                                        strokeWidth="12"
                                    />
                                    <path
                                        d="M400,0 C420,100 380,180 400,240"
                                        fill="none"
                                        stroke="#908B7A"
                                        strokeWidth="1"
                                        strokeDasharray="4,4"
                                    />
                                </svg>

                                {/* Plot Targets */}
                                <div className="absolute top-[30px] left-[15%] bg-stone-950 text-white px-2 py-0.5 rounded border border-stone-600 shadow text-[8px] z-10">
                                    The Bund (International Concession)
                                </div>
                                <div className="absolute top-[85px] left-[55%] bg-stone-950 text-white px-2 py-0.5 rounded border border-stone-600 shadow text-[8px] z-10">
                                    Ho Fung's Shipping Wharves
                                </div>
                                <div className="absolute top-[135px] left-[32%] bg-stone-950 text-white px-2 py-0.5 rounded border border-stone-600 shadow text-[8px] z-10">
                                    Mister Lung's Antique Den
                                </div>
                                <div className="absolute top-[170px] left-[45%] bg-stone-950 text-white px-2 py-0.5 rounded border border-stone-600 shadow text-[8px] z-10">
                                    Ho Fung's Fortified Mansion
                                </div>
                                <div className="absolute top-[205px] left-[68%] bg-stone-950 text-white px-2 py-0.5 rounded border border-stone-600 shadow text-[8px] z-10">
                                    Gray Dragon Island (The Missile Launchpad)
                                </div>
                            </div>

                            <div className="flex justify-between items-end border-t border-stone-300 pt-2 font-serif italic text-[10px] text-stone-500">
                                <span>
                                    [Connecting the crowded tea houses of the
                                    Concession with the volcanic launch pad of
                                    Sir Aubrey's space-tearing rocket]
                                </span>
                                <span className="font-mono not-italic text-[8px] border border-stone-400 px-2 uppercase font-semibold">
                                    FIG 7.1 * SHANGHAI PORT
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Chapter Quote */}
                    <div className="border-l-4 border-red-700 pl-6 py-4 italic font-serif text-xs text-stone-800 bg-[#FAF8F0] max-w-3xl mx-auto">
                        "The river carries many dead. Some are killed by steel,
                        some by poison, but the ones who float down from the
                        East China Sea are different--their skins are bloated,
                        and their mouths are filled with salt and writhing black
                        worms."
                        <span className="block not-italic font-mono text-[10px] font-bold text-stone-900 uppercase mt-2">
                            -- FRENCH CONCESSION POLICE REPORT EXTRACT
                        </span>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4">
                    CHAPTER SIX: SHANGHAI * BOOK ONE: THE WATERFRONT INTRIGUES
                </div>
            </div>

            {/* ==================== PAGE 172 ==================== */}
            <div
                id="masks-page-172"
                className="border-4 border-black bg-[#FBF9F3] p-6 md:p-12 relative shadow-lg min-h-[950px] flex flex-col justify-between"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(0,0,0,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.015) 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                }}>
                <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-l from-black/5 to-transparent"></div>

                {/* Header */}
                <div className="border-b-2 border-black pb-3 mb-6 flex justify-between items-end">
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        172
                    </span>
                    <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-black">
                        Shanghai
                    </span>
                </div>

                {/* Content */}
                <div className="space-y-6 flex-grow">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 font-serif text-xs text-stone-900 leading-relaxed text-justify">
                        <div className="space-y-4">
                            <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                                ORDER OF THE BLOATED WOMAN
                            </h3>
                            <p className="first-letter:float-left first-letter:text-5xl first-letter:font-black first-letter:mr-2">
                                The Order represents the East Asian branch of
                                Nyarlathotep's network. They worship the god as
                                the "Bloated Woman," a monstrous, multi-armed
                                female figure whose face is obscured by a black
                                silk fan. When the fan is lowered, the victim
                                sees a swirling mass of writhing tentacles and
                                is instantly driven insane.
                            </p>
                            <p>
                                In Shanghai, the Order is led by Ho Fung, a
                                wealthy and influential shipping magnate who
                                controls several merchant fleets and warehouses
                                along the Huangpu River. Under his leadership,
                                the cult operates a clandestine smuggling
                                network that moves alchemical ingredients and
                                spatial coordinates between Egypt, London, and
                                Kenya.
                            </p>

                            {/* Cult Box */}
                            <div className="border-2 border-stone-800 bg-[#FAF7EF] p-4 space-y-2 shadow-sm relative">
                                <span className="font-mono text-[7px] text-stone-500 absolute top-2 right-2">
                                    SHANGHAI DOSSIER
                                </span>
                                <div className="flex items-center gap-3 border-b border-stone-400 pb-1">
                                    <span className="text-xl"></span>
                                    <div className="font-serif font-black text-[10px] uppercase tracking-wider text-stone-900">
                                        ORDER OF THE BLOATED WOMAN (SHANGHAI)
                                    </div>
                                </div>
                                <p className="font-serif text-[10px] text-stone-800 leading-relaxed">
                                    The primary operations base of the Order
                                    lies within Gray Dragon Island, a volcanic
                                    rock fifty miles off the coast of Shanghai.
                                    Here, hundreds of cultists and Deep One
                                    hybrids are constructing a massive,
                                    space-tearing rocket under the direction of
                                    Sir Aubrey Penhew. The rocket's warhead will
                                    carry a high-density spatial node that will
                                    ignite during the solar eclipse, tearing
                                    open the sky to summon the Crawling Chaos.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                                TRIAD SMUGGLING LOGISTICS
                            </h3>
                            <p>
                                The cult utilizes the "Green Gang" triad to
                                handle physical logistics, intimidation, and
                                security along the Shanghai docks. Their
                                operations are protected by corrupt imperial
                                inspectors who receive monthly payoffs.
                            </p>
                            <table className="w-full border-collapse border border-stone-400 font-mono text-[9px] mt-2">
                                <thead>
                                    <tr className="bg-stone-200">
                                        <th className="border border-stone-400 p-1.5 text-left">
                                            CELL RANK
                                        </th>
                                        <th className="border border-stone-400 p-1.5 text-left">
                                            OPERATOR
                                        </th>
                                        <th className="border border-stone-400 p-1.5 text-left">
                                            DUTY DESCRIPTION
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td className="border border-stone-400 p-1.5 font-bold">
                                            The Fan
                                        </td>
                                        <td className="border border-stone-400 p-1.5">
                                            Ho Fung
                                        </td>
                                        <td className="border border-stone-400 p-1.5">
                                            Strategic leadership & finances
                                        </td>
                                    </tr>
                                    <tr className="bg-stone-50">
                                        <td className="border border-stone-400 p-1.5 font-bold">
                                            The Iron Arm
                                        </td>
                                        <td className="border border-stone-400 p-1.5">
                                            Triad Captains
                                        </td>
                                        <td className="border border-stone-400 p-1.5">
                                            Dockyard security & cargo smuggling
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="border border-stone-400 p-1.5 font-bold">
                                            The Eye
                                        </td>
                                        <td className="border border-stone-400 p-1.5">
                                            Sir Aubrey Penhew
                                        </td>
                                        <td className="border border-stone-400 p-1.5">
                                            Scientific construction of the space
                                            weapon
                                        </td>
                                    </tr>
                                    <tr className="bg-stone-50">
                                        <td className="border border-stone-400 p-1.5 font-bold">
                                            The Claw
                                        </td>
                                        <td className="border border-stone-400 p-1.5">
                                            Deep One Hybrids
                                        </td>
                                        <td className="border border-stone-400 p-1.5">
                                            Oceanic defense & marine logistics
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                            <p className="text-[10px] text-stone-500 italic mt-1 text-center">
                                Table 7.1 * Organizational logistics of the
                                Shanghai Order
                            </p>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4">
                    CHAPTER SIX: SHANGHAI * BOOK ONE: THE WATERFRONT INTRIGUES
                </div>
            </div>

            {/* ==================== PAGE 175 ==================== */}
            <div
                id="masks-page-175"
                className="border-4 border-black bg-[#FBF9F3] p-6 md:p-12 relative shadow-lg min-h-[950px] flex flex-col justify-between"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(0,0,0,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.015) 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                }}>
                <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black/5 to-transparent"></div>

                {/* Header */}
                <div className="border-b-2 border-black pb-3 mb-6 flex justify-between items-end">
                    <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-black">
                        Shanghai
                    </span>
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        175
                    </span>
                </div>

                {/* Content */}
                <div className="space-y-6 flex-grow">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 font-serif text-xs text-stone-900 leading-relaxed text-justify">
                        <div className="space-y-4">
                            <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                                HO FUNG
                            </h3>
                            <p className="first-letter:float-left first-letter:text-5xl first-letter:font-black first-letter:mr-2">
                                Ho Fung is one of the most powerful and ruthless
                                figures in Shanghai. As the sole owner of "Ho
                                Fung Shipping Consortium," he controls multiple
                                deep-water freighters and private wharves along
                                the Huangpu river. He is also a respected member
                                of the municipal council and a major donor to
                                local charities, providing him with complete
                                legal immunity.
                            </p>
                            <p>
                                Behind his polite, refined mask lies a fanatical
                                cult leader who has sacrificed dozens of workers
                                to the Bloated Woman. His private office
                                contains a series of secret ledgers that
                                coordinate shipments with Omar Shakti in Cairo
                                and Edward Gavigan in London, as well as
                                blueprints for the volcanic launch pad on Gray
                                Dragon Island.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                                HO FUNG'S INVENTORY
                            </h3>
                            <div className="border border-stone-300 p-4 bg-stone-50 space-y-3 font-mono text-[9px]">
                                <div className="border-b border-stone-200 pb-1">
                                    <strong>MANIFEST ID:</strong> SH-EXP-1925-C
                                    <br />
                                    <strong>CLASSIFICATION:</strong> HIGHLY
                                    CONFIDENTIAL
                                </div>
                                <div className="space-y-2">
                                    <div>
                                        <strong>1. THE CARGO:</strong> 12x
                                        industrial steel fuel canisters, 3x
                                        copper electrical transformer coils, and
                                        120 tons of volcanic sulfur ore. Shipped
                                        to Gray Dragon Island on the freighter
                                        "The Black Dragon".
                                    </div>
                                    <div>
                                        <strong>2. THE SCIENTIST:</strong> Dr.
                                        Aubrey Penhew has taken residence at the
                                        volcanic crater laboratory on the
                                        island. He has requested 20 additional
                                        laborers and five tons of high-grade
                                        copper wire to complete the warhead.
                                    </div>
                                    <div>
                                        <strong>3. THE LEADERSHIP:</strong> Ho
                                        Fung has coordinated the transaction of
                                        GBP 12,000 to Tandoor Singh in Nairobi
                                        to secure the remaining journals of
                                        Jackson Elias.
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4">
                    CHAPTER SIX: SHANGHAI * BOOK TWO: THE URBAN ENQUIRIES
                </div>
            </div>
        </div>
    )
}
