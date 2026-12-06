import React from 'react'
import robNemethStreetCampaign from '../../../assets/images/masks-of-nyarlathotep/rob_nemeth_street_campaign_1782772893740.jpg'

export default function NewYorkChapterView() {
    return (
        <div id="masks-newyork-container" className="space-y-24 select-text">
            {/* ==================== PAGE 18 ==================== */}
            <div
                id="masks-page-18"
                className="border-4 border-black bg-[#FBF9F3] p-6 md:p-12 relative shadow-lg min-h-[900px] flex flex-col justify-between"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(0,0,0,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.015) 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                }}>
                <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black/5 to-transparent"></div>

                {/* Header */}
                <div className="border-b-2 border-black pb-3 mb-6 flex justify-between items-end">
                    <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-black">
                        New York
                    </span>
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        18
                    </span>
                </div>

                {/* Content */}
                <div className="space-y-12 flex-grow">
                    {/* Chapter Title block */}
                    <div className="text-center max-w-2xl mx-auto space-y-4">
                        <span className="font-mono text-xs uppercase tracking-widest text-stone-500 font-bold">
                            CHAPTER ONE
                        </span>
                        <h2 className="font-serif text-5xl md:text-7xl font-black text-stone-900 tracking-tighter uppercase leading-none">
                            NEW YORK
                        </h2>
                        <div className="h-1.5 w-32 bg-red-700 mx-auto"></div>
                    </div>

                    {/* Map Layout */}
                    <div className="border border-stone-400 bg-[#FAF8F5] p-6 space-y-4 rounded shadow-inner">
                        <h3 className="font-serif text-lg font-black text-stone-900 border-b border-stone-300 pb-1 text-center uppercase tracking-wide">
                            MANHATTAN ISLAND -- CULT LOCALES & LEADS
                        </h3>

                        {/* Pure CSS/SVG Manhattan Map */}
                        <div className="relative w-full border border-stone-300 bg-[#EFECE3] p-4 text-center overflow-hidden h-[360px] flex flex-col justify-between">
                            <div className="text-stone-800 font-serif font-bold text-xs tracking-widest uppercase py-2">
                                METROPOLITAN INVESTIGATION CHART * 1925
                            </div>

                            <div className="relative flex-grow flex items-center justify-center font-mono text-[9px] text-stone-700 select-none">
                                {/* Visual outline of Manhattan using SVG */}
                                <svg
                                    className="absolute inset-0 w-full h-full text-stone-400 opacity-80"
                                    viewBox="0 0 800 240"
                                    preserveAspectRatio="none">
                                    {/* Manhattan shape contour */}
                                    <path
                                        d="M100,180 L350,110 L680,60 L750,40 L780,20 L720,80 L400,150 L150,210 Z"
                                        fill="#E8E4D9"
                                        stroke="#9A9588"
                                        strokeWidth="2"
                                    />
                                    {/* Hudson River & East River */}
                                    <path
                                        d="M100,140 L780,10"
                                        fill="none"
                                        stroke="#D3CFC3"
                                        strokeWidth="15"
                                    />
                                    <path
                                        d="M150,230 L750,90"
                                        fill="none"
                                        stroke="#D3CFC3"
                                        strokeWidth="15"
                                    />
                                    {/* Central Park Block */}
                                    <rect
                                        x="420"
                                        y="80"
                                        width="120"
                                        height="30"
                                        fill="#D2CDBE"
                                        stroke="#908B7A"
                                        strokeWidth="1"
                                    />
                                </svg>

                                {/* Plot Targets */}
                                <div className="absolute top-[160px] left-[15%] bg-stone-950 text-white px-2 py-0.5 rounded border border-stone-600 shadow text-[8px] z-10">
                                    Chelsea Docks (shipping)
                                </div>
                                <div className="absolute top-[120px] left-[32%] bg-stone-950 text-white px-2 py-0.5 rounded border border-stone-600 shadow text-[8px] z-10">
                                    Chelsea Hotel (Elias' Murder)
                                </div>
                                <div className="absolute top-[135px] left-[44%] bg-stone-950 text-white px-2 py-0.5 rounded border border-stone-600 shadow text-[8px] z-10">
                                    Prospero House (Publisher)
                                </div>
                                <div className="absolute top-[75px] left-[55%] bg-stone-950 text-white px-2 py-0.5 rounded border border-stone-600 shadow text-[8px] z-10">
                                    Harvard Club (Research)
                                </div>
                                <div className="absolute top-[50px] left-[70%] bg-stone-950 text-white px-2 py-0.5 rounded border border-stone-600 shadow text-[8px] z-10">
                                    Ju-Ju House (Harlem)
                                </div>
                            </div>

                            <div className="flex justify-between items-end border-t border-stone-300 pt-2 font-serif italic text-[10px] text-stone-500">
                                <span>
                                    [Districts from Lower East Side to Harlem
                                    are thoroughly connected by elevated railway
                                    and subway lines]
                                </span>
                                <span className="font-mono not-italic text-[8px] border border-stone-400 px-2 uppercase font-semibold">
                                    FIG 2.1 * NYC SCHEMATIC
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Chapter Quote */}
                    <div className="border-l-4 border-red-700 pl-6 py-4 italic font-serif text-sm text-stone-800 bg-[#FAF8M3] max-w-3xl mx-auto">
                        "And where Nyarlathotep went, rest vanished, for the
                        small hours were rent with the screams of nightmare...
                        The Crawling Chaos... I am the last... I will tell the
                        audient void..."
                        <span className="block not-italic font-mono text-xs font-bold text-stone-900 uppercase mt-2">
                            --H. P. Lovecraft, "Nyarlathotep"
                        </span>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4">
                    CHAPTER ONE: NEW YORK * BOOK ONE: THE SECRET NAMES OF THE
                    CRAWLING CHAOS
                </div>
            </div>

            {/* ==================== PAGE 19 ==================== */}
            <div
                id="masks-page-19"
                className="border-4 border-black bg-[#FBF9F3] p-6 md:p-12 relative shadow-lg min-h-[900px] flex flex-col justify-between"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(0,0,0,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.015) 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                }}>
                <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-l from-black/5 to-transparent"></div>

                {/* Header */}
                <div className="border-b-2 border-black pb-3 mb-6 flex justify-between items-end">
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        19
                    </span>
                    <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-black">
                        New York
                    </span>
                </div>

                {/* Content */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 flex-grow font-serif text-xs text-stone-900 leading-relaxed text-justify">
                    <div className="space-y-4">
                        <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                            STARTING PLAY
                        </h3>
                        <p className="first-letter:float-left first-letter:text-5xl first-letter:font-black first-letter:mr-2">
                            The campaign begins on Thursday, January 15, 1925,
                            in New York City. The investigators are at Chelsea
                            Hotel, having received an urgent telegram or phone
                            call from their mutual friend, Jackson Elias. Elias
                            has just returned from a long journey through Kenya,
                            China, and London, and claims to have uncovered a
                            terrifying global conspiracy surrounding the lost
                            Carlyle Expedition. He asks the investigators to
                            meet him in room 410 to go over the evidence.
                        </p>
                        <p>
                            When the investigators arrive at room 410, they find
                            the door unlocked and the lights off. Entering the
                            room, they discover a scene of absolute horror:
                            Jackson Elias lies bound to the bed, his throat slit
                            and a bizarre symbol carved into his forehead. Three
                            cultists are rifling through his notes. A fourth
                            cultist, hidden in the bathroom, prepares to ambush
                            the investigators.
                        </p>
                        <p>
                            This frantic combat is the opening scene of the
                            campaign. Once the cultists are dealt with, the
                            investigators discover a handful of clues left
                            behind in room 410, including matchbooks, business
                            cards, and a letter from London that set them on the
                            path of the global conspiracy.
                        </p>

                        <div className="border border-stone-400 bg-white p-4 space-y-3 shadow-sm">
                            <span className="font-sans font-black text-[10px] text-black uppercase tracking-widest block text-center border-b border-stone-300 pb-1">
                                PROFILE: JACKSON ELIAS (1887-1925)
                            </span>
                            <div className="flex gap-4 items-start select-text">
                                <div className="w-20 h-24 bg-stone-300 border border-stone-400 flex-shrink-0 flex items-end justify-center p-1">
                                    <span className="font-mono text-[7px] text-stone-700">
                                        PORTRAIT
                                    </span>
                                </div>
                                <div className="font-serif text-[10px] leading-relaxed text-stone-800 space-y-1">
                                    <p>
                                        <strong>Age:</strong> 38 *{' '}
                                        <strong>Profession:</strong> Author &
                                        Occult Investigative Journalist.
                                    </p>
                                    <p>
                                        Jackson Elias is a medium-sized,
                                        pleasant-faced black man with keen eyes.
                                        Highly educated and widely traveled, he
                                        is a friendly, brave, and loyal
                                        companion. He has published several
                                        successful exposes on modern death
                                        cults, including{' '}
                                        <em>The Black Power</em> (1921).
                                    </p>
                                    <p className="italic">
                                        "He is dead, but his final legacy is the
                                        spark that ignites the investigators'
                                        global crusade."
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Rob Nemeth Street Campaign Handout */}
                        <div className="border border-stone-400 bg-[#FAF8F5] p-3 space-y-2 shadow-inner rounded">
                            <span className="font-mono text-[9px] font-bold text-stone-600 uppercase block text-center border-b border-stone-200 pb-1">
                                CAMPAIGN HANDOUT * CULT PAMPHLET
                            </span>
                            <div className="relative group overflow-hidden bg-stone-900 border border-stone-300 rounded shadow-md w-full h-64 flex items-center justify-center">
                                <img
                                    src={robNemethStreetCampaign.src}
                                    alt="Street Campaign Flyer by Rob Nemeth"
                                    className="object-contain w-full h-full p-2 transition-transform duration-300 group-hover:scale-[1.03]"
                                    referrerPolicy="no-referrer"
                                />
                            </div>
                            <span className="font-serif italic text-[10px] text-stone-600 text-center block leading-tight mt-1">
                                "The street campaign pamphlet distributed by the
                                Cult of the Bloody Tongue in Harlem, warning the
                                local populace of the shadow of the Black
                                Pharaoh."
                                <br />
                                <span className="font-mono text-[7px] text-stone-400 block uppercase mt-0.5">
                                    Illustrative Prop by Rob Nemeth
                                </span>
                            </span>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                            SELECTED CONNECTIONS FOR THIS CHAPTER
                        </h3>
                        <p>
                            The table below lists the primary NPCs,
                            organizations, and locations that the investigators
                            can discover during their preliminary investigations
                            in New York.
                        </p>

                        <div className="border border-stone-400 bg-white p-3 space-y-2 shadow-sm">
                            <span className="font-mono text-[9px] font-bold text-black uppercase block text-center border-b border-stone-200 pb-1">
                                NEW YORK PLOT CROSS-REFERENCE MAP
                            </span>
                            <table className="w-full text-left font-mono text-[8px] text-stone-800">
                                <thead>
                                    <tr className="border-b border-black font-bold">
                                        <th className="py-1">
                                            Lead/Entity Name
                                        </th>
                                        <th className="py-1">Locality</th>
                                        <th className="py-1">
                                            Primary Clue / Plot Significance
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-stone-200">
                                    <tr>
                                        <td className="py-1 font-bold text-black">
                                            Chelsea Hotel Room 410
                                        </td>
                                        <td>Chelsea</td>
                                        <td>
                                            Elias' papers, matchbooks, initial
                                            cultists, business cards.
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-1 font-bold text-black">
                                            Prospero House
                                        </td>
                                        <td>Manhattan</td>
                                        <td>
                                            Jonah Kensington, publisher of
                                            Jackson Elias. Holds files.
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-1 font-bold text-black">
                                            Erica Carlyle
                                        </td>
                                        <td>Westchester</td>
                                        <td>
                                            Sister of Roger Carlyle. Knows about
                                            expedition books.
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-1 font-bold text-black">
                                            Ju-Ju House
                                        </td>
                                        <td>Harlem</td>
                                        <td>
                                            African curiosity shop. Headquarters
                                            of Cult of Bloody Tongue.
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-1 font-bold text-black">
                                            Silas N'Kwane
                                        </td>
                                        <td>Harlem</td>
                                        <td>
                                            Shopkeeper of Ju-Ju House. Secondary
                                            cult priest.
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-1 font-bold text-black">
                                            Lt. Martin Poole
                                        </td>
                                        <td>Chelsea Precinct</td>
                                        <td>
                                            Investigating officer. Reveals
                                            earlier occult murders.
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-1 font-bold text-black">
                                            Chelsea Docks
                                        </td>
                                        <td>Midtown West</td>
                                        <td>
                                            Linked to shipping crates bound for
                                            the Penhew Foundation.
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <p>
                            By cross-referencing these leads, the investigators
                            can piece together that Jackson Elias was murdered
                            because he had discovered the truth: the Carlyle
                            Expedition was not massacred by Nandi tribesmen, but
                            was instead manipulated, shattered, and distributed
                            across five continents by a colossal,
                            highly-coordinated cult conspiracy dedicated to the
                            Crawling Chaos.
                        </p>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4">
                    CHAPTER ONE: NEW YORK * BOOK ONE: THE SECRET NAMES OF THE
                    CRAWLING CHAOS
                </div>
            </div>
        </div>
    )
}
