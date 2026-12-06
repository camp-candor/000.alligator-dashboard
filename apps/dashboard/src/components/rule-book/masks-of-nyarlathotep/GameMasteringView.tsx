import React from 'react'
import artworkThomasManning from '../../../assets/images/masks-of-nyarlathotep/artwork_thomas_manning_1782773653299.jpg'

export default function GameMasteringView() {
    return (
        <div
            id="masks-gamemastering-container"
            className="space-y-24 select-text">
            {/* ==================== PAGE 20 ==================== */}
            <div
                id="masks-page-20"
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
                        Game Mastering
                    </span>
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        20
                    </span>
                </div>

                {/* Content */}
                <div className="space-y-8 flex-grow">
                    {/* Section Title block */}
                    <div className="text-center max-w-2xl mx-auto space-y-2">
                        <span className="font-mono text-[10px] uppercase tracking-widest text-stone-500 font-bold">
                            KEEPER RULES SECTION
                        </span>
                        <h2 className="font-serif text-3xl md:text-4xl font-black text-stone-900 tracking-tight uppercase leading-none">
                            RUNNING A GLOBAL CONSPIRACY
                        </h2>
                        <div className="h-1 w-24 bg-red-700 mx-auto"></div>
                    </div>

                    {/* Two-Column Advice Layout */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-serif text-xs text-stone-900 leading-relaxed text-justify">
                        <div className="space-y-4">
                            <h3 className="font-sans font-black text-[11px] text-black uppercase tracking-wider border-b border-black pb-1">
                                1. THE KEEPER'S ROLE & PREPARATION
                            </h3>
                            <p>
                                To run <em>Masks of Nyarlathotep</em>{' '}
                                successfully, the Keeper must coordinate an
                                enormous amount of background information. The
                                players will have their hands full deciphering
                                Jackson Elias' research, but the Keeper must
                                bring to life six distinct, highly exotic
                                locales, each with its own customs, laws, and
                                underlying dangers.
                            </p>
                            <p>
                                <strong>Exotic Localizations:</strong> When the
                                investigators move from the brownstones of New
                                York to the fogs of London, the crowded bazaars
                                of Cairo, the high savannahs of Kenya, the red
                                deserts of Australia, or the neon-lit docks of
                                Shanghai, the Keeper should stress the sensory
                                shift. Contrast the smells of spices and coal
                                fogs, the sounds of street hawkers, and the
                                distinct political climates of 1925.
                            </p>
                            <p>
                                <strong>NPC Fleshing:</strong> NPCs in this
                                campaign must feel active and distinct.
                                Recurrent villains like Edward Gavigan, Omar
                                Shakti, Carl Stanford, and M'Weru should not sit
                                passively waiting for the investigators to find
                                them. If investigators make too much noise in
                                New York or London, they will be shadowed,
                                harassed, or attacked by agents of the local
                                cult, warning them that their quest is noticed
                                by the Crawling Chaos.
                            </p>

                            <h3 className="font-sans font-black text-[11px] text-black uppercase tracking-wider border-b border-black pb-1 mt-6">
                                2. MANAGING CLUES & PACING
                            </h3>
                            <p>
                                The campaign is designed as a spiderweb. Jackson
                                Elias' notes and matchbooks are the anchor, but
                                once the investigators decipher them, they can
                                travel in any direction. The numerical order of
                                the chapters is only a suggestion based on
                                travel economics.
                            </p>
                            <p>
                                <strong>Adapting Clues:</strong> If players
                                bypass London or fail to locate a key paper, do
                                not force them back. Instead, let them discover
                                parallel clues in Egypt or Kenya. Let secondary
                                cultists reveal details under interrogation, or
                                let letters found in Cairo mention the Penhew
                                Foundation. The play's the thing; avoid stalling
                                the game because of a single failed Library Use
                                or Spot Hidden roll.
                            </p>
                            <p>
                                <strong>Clue Progression:</strong> Keep a master
                                log of what clues the investigators have
                                unraveled. Every clue should have a clear
                                logical destination. If the players are
                                overwhelmed with handouts, help them organize
                                their files at Jonah Kensington's office or
                                inside their travel trunk.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <h3 className="font-sans font-black text-[11px] text-black uppercase tracking-wider border-b border-black pb-1">
                                3. INVESTIGATOR LETHALITY & REPLACEMENT
                            </h3>
                            <p>
                                <em>Masks of Nyarlathotep</em> is notoriously
                                lethal. It is an investigator meat grinder.
                                Sanity points will dwindle, traps will spring,
                                and cult daggers will strike. A complete party
                                wipe is a real possibility, and individual
                                deaths are almost guaranteed.
                            </p>
                            <p>
                                <strong>Developing Backups:</strong> Instruct
                                players to create one or two backup characters
                                before play begins. These backup characters
                                should have logical hooks to the campaign: they
                                could be friends of Jackson Elias, junior
                                professors working under Dr. Ali Kafour,
                                researchers at the Penhew Foundation, or
                                colleagues of Erica Carlyle.
                            </p>
                            <p>
                                <strong>The Smooth Hand-off:</strong> When an
                                investigator dies or goes permanently insane,
                                the transition should be seamless. The
                                deceased's journal, research papers, and keys
                                can be delivered to their next of kin or
                                colleague (the new player character) via
                                Prospero House or a lawyers' letter, ensuring
                                that valuable clues are never lost.
                            </p>

                            <div className="border border-stone-400 bg-white p-4 space-y-2 shadow-sm text-[11px] leading-relaxed text-stone-800">
                                <span className="font-sans font-black text-[10px] text-black uppercase tracking-widest block text-center border-b border-stone-300 pb-1">
                                    KEEPER'S HAND-OFF SCRIPT REFERENCE
                                </span>
                                <p className="italic font-serif text-[10.5px]">
                                    "Should an investigator fall, let the
                                    survivor flee with the research bag. A
                                    letter written by the deceased, sent via
                                    express courier to Prospero House, will
                                    introduce the new investigator as Jackson
                                    Elias' old contact in the region, ready to
                                    pick up the torch."
                                </p>
                            </div>

                            <h3 className="font-sans font-black text-[11px] text-black uppercase tracking-wider border-b border-black pb-1 mt-6">
                                4. THE PULP CTHULHU OPTION
                            </h3>
                            <p>
                                Keepers who prefer high-action, heroic horror
                                should consider running under{' '}
                                <em>Pulp Cthulhu</em> rules. This significantly
                                increases investigator survivability and shifts
                                the tone toward pulp adventure.
                            </p>
                            <p>
                                <strong>Luck Spending:</strong> Pulp heroes can
                                spend Luck points to avoid certain death, shrug
                                off major wounds, or gain extra actions. This
                                lets them survive ambushes by Ju-Ju House
                                cultists or confrontations with the
                                Shoggoth-Twsha on Gray Dragon Island.
                            </p>
                            <p>
                                <strong>Weird Science & Talents:</strong> Pulp
                                rules allow investigators to build or utilize
                                strange, alien machinery, such as the Rods,
                                Wheels, and Mirrors device found in Australia,
                                or the lightning guns. It also grants unique
                                talents like "Hard Headed" or "Fleet of Foot,"
                                making the battle against the Outer Gods a more
                                balanced affair.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4">
                    INTRODUCTION * BOOK TWO: THE KEEPER'S COMPANION AND CAMPAIGN
                    DESIGN
                </div>
            </div>

            {/* ==================== PAGE 21 ==================== */}
            <div
                id="masks-page-21"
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
                        21
                    </span>
                    <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-black">
                        Game Mastering
                    </span>
                </div>

                {/* Content */}
                <div className="space-y-8 flex-grow">
                    {/* Section Title block */}
                    <div className="text-center max-w-2xl mx-auto space-y-2">
                        <span className="font-mono text-[10px] uppercase tracking-widest text-stone-500 font-bold">
                            SCHEMATIC DOCUMENTATION
                        </span>
                        <h3 className="font-serif text-2xl md:text-3xl font-black text-stone-900 tracking-tight uppercase leading-none">
                            THE GLOBAL SPIDERWEB OF LEADS
                        </h3>
                        <div className="h-1 w-24 bg-red-700 mx-auto"></div>
                    </div>

                    <p className="font-serif text-xs text-stone-800 leading-relaxed text-justify max-w-4xl mx-auto">
                        The flowchart below illustrates how the six chapters of{' '}
                        <em>Masks of Nyarlathotep</em> are linked. A single clue
                        found in New York can trigger a voyage to any other
                        chapter, while clues in subsequent ports point back and
                        forth, weaving a massive, global network of occult
                        conspiracy. Keepers should use this map to understand
                        how player choices can redirect the campaign.
                    </p>

                    {/* Thomas Manning Campaign Art Plate */}
                    <div className="border border-stone-400 bg-[#FAF8F5] p-4 rounded shadow-md max-w-4xl mx-auto space-y-3">
                        <span className="font-mono text-[9px] font-bold text-stone-600 uppercase block text-center border-b border-stone-200 pb-1">
                            CAMPAIGN SCHEMATIC * CARTOGRAPHIC HANDOUT
                        </span>
                        <div className="relative group overflow-hidden bg-stone-900 border border-stone-300 rounded shadow-md w-full h-[360px] flex items-center justify-center">
                            <img
                                src={artworkThomasManning.src}
                                alt="Campaign Schematic Map by Thomas Manning"
                                className="object-contain w-full h-full p-2 transition-transform duration-300 group-hover:scale-[1.02]"
                                referrerPolicy="no-referrer"
                            />
                        </div>
                        <span className="font-serif italic text-[10px] text-stone-600 text-center block leading-tight">
                            "The global alignment web of the Crawling Chaos,
                            charting the lines of force and shipping channels
                            connecting New York, London, Cairo, Kenya,
                            Australia, and Shanghai."
                            <br />
                            <span className="font-mono text-[7px] text-stone-400 block uppercase mt-0.5">
                                Official Cartography by Thomas Manning
                            </span>
                        </span>
                    </div>

                    {/* Flowchart Diagram representing the global spiderweb of clues */}
                    <div className="border border-stone-400 bg-white p-6 rounded shadow-inner space-y-6">
                        <div className="text-center font-mono text-[9px] font-bold text-black uppercase tracking-wider border-b border-stone-200 pb-2">
                            LOGICAL PATHWAY OF CAMPAIGN LEADS & CONNECTIONS
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-[9px] text-stone-800">
                            {/* Column 1: Core Initiator */}
                            <div className="border border-stone-300 bg-stone-50 p-4 rounded space-y-3">
                                <span className="font-bold text-red-800 block text-center uppercase border-b border-stone-200 pb-1">
                                    1. CORE INITIATION (NYC)
                                </span>
                                <div className="space-y-1">
                                    <div className="font-bold text-black">
                                        NEW YORK CHAPTER
                                    </div>
                                    <p className="text-[8.5px] leading-relaxed text-stone-600">
                                        Jackson Elias is murdered at the Chelsea
                                        Hotel. Investigators discover:
                                    </p>
                                    <ul className="list-disc list-inside text-[8.5px] text-stone-600 space-y-0.5">
                                        <li>Prospero House Files (London)</li>
                                        <li>Nuri's Letter (Egypt)</li>
                                        <li>Ju-Ju House Crates (Kenya)</li>
                                        <li>
                                            Silas N'Kwane's Ledgers (Australia)
                                        </li>
                                    </ul>
                                </div>
                            </div>

                            {/* Column 2: Intermediate hubs */}
                            <div className="border border-stone-300 bg-stone-50 p-4 rounded space-y-3">
                                <span className="font-bold text-red-800 block text-center uppercase border-b border-stone-200 pb-1">
                                    2. INTERMEDIATE PORTS
                                </span>
                                <div className="space-y-2">
                                    <div>
                                        <div className="font-bold text-black">
                                            LONDON PORT
                                        </div>
                                        <p className="text-[8px] leading-relaxed text-stone-600">
                                            Penhew Foundation points to Cairo.
                                            Holbein Mews points to Shanghai.
                                        </p>
                                    </div>
                                    <div className="border-t border-stone-200 pt-2">
                                        <div className="font-bold text-black">
                                            CAIRO PORT
                                        </div>
                                        <p className="text-[8px] leading-relaxed text-stone-600">
                                            Clive Expedition points to Kenya.
                                            Omar Shakti points to London.
                                        </p>
                                    </div>
                                    <div className="border-t border-stone-200 pt-2">
                                        <div className="font-bold text-black">
                                            KENYA SAFARI
                                        </div>
                                        <p className="text-[8px] leading-relaxed text-stone-600">
                                            Mountain of Black Wind points to
                                            Australia and Cairo.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Column 3: Grand Terminus */}
                            <div className="border border-stone-300 bg-stone-50 p-4 rounded space-y-3">
                                <span className="font-bold text-red-800 block text-center uppercase border-b border-stone-200 pb-1">
                                    3. THE TERMINUS PORTS
                                </span>
                                <div className="space-y-2">
                                    <div>
                                        <div className="font-bold text-black">
                                            AUSTRALIA OUTBACK
                                        </div>
                                        <p className="text-[8.5px] leading-relaxed text-stone-600">
                                            City of Great Race reveals the
                                            cosmic mechanism of the Great Gate,
                                            pointing to Shanghai.
                                        </p>
                                    </div>
                                    <div className="border-t border-stone-200 pt-2">
                                        <div className="font-bold text-black">
                                            SHANGHAI CONSPIRACY
                                        </div>
                                        <p className="text-[8.5px] leading-relaxed text-stone-600">
                                            Gray Dragon Island. The rocket
                                            build, the Gate of Silver Key, Carl
                                            Stanford, Ho Fung.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Logical schematic connections vector map using CSS Grid */}
                        <div className="bg-stone-900 text-stone-300 p-4 rounded font-mono text-[8px] leading-normal space-y-2">
                            <span className="text-red-400 font-bold uppercase block text-center tracking-widest border-b border-stone-700 pb-1">
                                COORDINATION OF THE FOUR CULTS & NYARLATHOTEP'S
                                PLANS
                            </span>
                            <p className="text-[7.5px] leading-relaxed text-stone-400 text-justify">
                                <strong>THE MECHANISM OF THE GATE:</strong>{' '}
                                Roger Carlyle is seducted by M'Weru (Bloody
                                Tongue, Kenya) to fund the excavation. Dr.
                                Huston (Sand Bat, Australia) prepares the cosmic
                                mechanism. Edward Gavigan (Black Pharaoh,
                                London) handles European logistics. Omar Shakti
                                (Black Pharaoh, Cairo) coordinates the
                                sacrificial bloodlines to fuel the rituals. Ho
                                Fung (Bloated Woman, Shanghai) builds the
                                celestial focusing engine on Gray Dragon Island.
                            </p>
                            <p className="text-[7.5px] leading-relaxed text-stone-400 text-justify">
                                <strong>THE TOTAL ECLIPSE COUNTDOWN:</strong>{' '}
                                The grand ritual is timed precisely to the solar
                                eclipse of January 1926. If the investigators
                                fail to disrupt at least three of the cult's
                                nodes, the Gate opens wide, the Crawling Chaos
                                descends, and the stars align to turn the wheel
                                toward the re-ascension of the Great Old Ones.
                            </p>
                        </div>
                    </div>

                    {/* Box explaining the timing of the eclipse */}
                    <div className="border-2 border-stone-800 bg-[#FAF7EF] p-4 space-y-2 shadow-sm relative">
                        <span className="font-mono text-[8px] font-black text-stone-500 absolute top-2 right-2">
                            KEEPER TIME-TRACKER NOTE
                        </span>
                        <div className="text-center font-serif font-black text-xs uppercase tracking-wider text-stone-900 border-b border-stone-400 pb-1">
                            THE CELESTIAL TIMELINE OF APOCALYPSE
                        </div>
                        <p className="font-serif text-[10px] text-stone-800 leading-relaxed text-justify">
                            Do not let the players feel they have infinite time.
                            Track travel weeks diligently. If they spend three
                            months in library research and passenger cabins, let
                            them hear rumors of massive, bizarre solar activity
                            or meteor strikes in Australia. When the eclipse
                            date approaches, the cultists become manic,
                            sacrificial ceremonies double, and the shadow of
                            Nyarlathotep begins to distort local gravity and
                            sanity across all nodes.
                        </p>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4">
                    INTRODUCTION * BOOK TWO: THE KEEPER'S COMPANION AND CAMPAIGN
                    DESIGN
                </div>
            </div>
        </div>
    )
}
