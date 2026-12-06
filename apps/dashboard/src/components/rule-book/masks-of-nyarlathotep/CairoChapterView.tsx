import React from 'react'

export default function CairoChapterView() {
    return (
        <div id="masks-cairo-container" className="space-y-24 select-text">
            {/* ==================== PAGE 72 ==================== */}
            <div
                id="masks-page-72"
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
                        Cairo
                    </span>
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        72
                    </span>
                </div>

                {/* Content */}
                <div className="space-y-12 flex-grow">
                    {/* Chapter Title block */}
                    <div className="text-center max-w-2xl mx-auto space-y-4">
                        <span className="font-mono text-xs uppercase tracking-widest text-stone-500 font-bold">
                            CHAPTER THREE
                        </span>
                        <h2 className="font-serif text-5xl md:text-7xl font-black text-stone-900 tracking-tighter uppercase leading-none">
                            CAIRO
                        </h2>
                        <div className="h-1.5 w-32 bg-red-700 mx-auto"></div>
                    </div>

                    <p className="font-serif italic text-sm text-center text-stone-700 max-w-3xl mx-auto">
                        wherein investigators navigate ancient streets, dusty
                        bazaars, and sun-scorched dunes to trace the footprints
                        of the Carlyle Expedition and face the Brotherhood of
                        the Black Pharaoh.
                    </p>

                    {/* Cairo Chapter Map Layout */}
                    <div className="border border-stone-400 bg-[#FAF8F5] p-6 space-y-4 rounded shadow-inner">
                        <h3 className="font-serif text-lg font-black text-stone-900 border-b border-stone-300 pb-1 text-center uppercase tracking-wide">
                            LOWER EGYPT & THE NILE DELTA -- INVESTIGATION SITES
                        </h3>

                        <div className="relative w-full border border-stone-300 bg-[#EFECE3] p-4 text-center overflow-hidden h-[360px] flex flex-col justify-between">
                            <div className="text-stone-800 font-serif font-bold text-xs tracking-widest uppercase py-2">
                                EGYPTIAN EXPEDITION PLOT GRID * 1925
                            </div>

                            <div className="relative flex-grow flex items-center justify-center font-mono text-[9px] text-stone-700 select-none">
                                {/* SVG representing Lower Egypt & Nile */}
                                <svg
                                    className="absolute inset-0 w-full h-full text-stone-400 opacity-80"
                                    viewBox="0 0 800 240"
                                    preserveAspectRatio="none">
                                    {/* Mediterranean Sea outline at top */}
                                    <path
                                        d="M0,40 Q400,20 800,40"
                                        fill="none"
                                        stroke="#D0CBD0"
                                        strokeWidth="2"
                                        strokeDasharray="5,5"
                                    />
                                    {/* Nile River winding through Egypt */}
                                    <path
                                        d="M420,240 L420,130 Q420,100 390,80 L350,40 M420,130 Q420,100 450,85 L500,40"
                                        fill="none"
                                        stroke="#D3CFC3"
                                        strokeWidth="16"
                                    />
                                    {/* Cairo & Delta Zone */}
                                    <circle
                                        cx="420"
                                        cy="130"
                                        r="45"
                                        fill="none"
                                        stroke="#908B7A"
                                        strokeWidth="1"
                                        strokeDasharray="3,3"
                                    />
                                    <circle
                                        cx="390"
                                        cy="140"
                                        r="30"
                                        fill="none"
                                        stroke="#908B7A"
                                        strokeWidth="1"
                                        strokeDasharray="3,3"
                                    />
                                </svg>

                                {/* Plot Targets */}
                                <div className="absolute top-[30px] left-[35%] bg-stone-950 text-white px-2 py-0.5 rounded border border-stone-600 shadow text-[8px] z-10">
                                    Alexandria (Port of Entry)
                                </div>
                                <div className="absolute top-[85px] left-[55%] bg-stone-950 text-white px-2 py-0.5 rounded border border-stone-600 shadow text-[8px] z-10">
                                    Cairo Center (Khan el-Khalili & Museum)
                                </div>
                                <div className="absolute top-[135px] left-[36%] bg-stone-950 text-white px-2 py-0.5 rounded border border-stone-600 shadow text-[8px] z-10">
                                    Giza Plateau (The Sphinx & Clive Dig)
                                </div>
                                <div className="absolute top-[155px] left-[52%] bg-stone-950 text-white px-2 py-0.5 rounded border border-stone-600 shadow text-[8px] z-10">
                                    Omar Shakti's Cotton Plantation
                                </div>
                                <div className="absolute top-[190px] left-[45%] bg-stone-950 text-white px-2 py-0.5 rounded border border-stone-600 shadow text-[8px] z-10">
                                    Dahshur (The Bent Pyramid Sanctum)
                                </div>
                            </div>

                            <div className="flex justify-between items-end border-t border-stone-300 pt-2 font-serif italic text-[10px] text-stone-500">
                                <span>
                                    [Connecting the historic streets of Cairo,
                                    the Sphinx excavation, and the dread
                                    pyramids of the Dahshur sands]
                                </span>
                                <span className="font-mono not-italic text-[8px] border border-stone-400 px-2 uppercase font-semibold">
                                    FIG 4.1 * EGYPTIAN SECTOR
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Chapter Quote */}
                    <div className="border-l-4 border-red-700 pl-6 py-4 italic font-serif text-xs text-stone-800 bg-[#FAF8F0] max-w-3xl mx-auto">
                        "The dunes hide what the sun cannot burn away. Beneath
                        the stone paws of the Sphinx, the black pharaohs of old
                        still whisper the words of the Crawling Chaos."
                        <span className="block not-italic font-mono text-[10px] font-bold text-stone-900 uppercase mt-2">
                            -- AL-HAZRED, "THE KITAB AL-AZIF"
                        </span>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4">
                    CHAPTER THREE: CAIRO * BOOK THREE: THE SUN-DRENCHED SECRETS
                    OF EGYPT
                </div>
            </div>

            {/* ==================== PAGE 74 ==================== */}
            <div
                id="masks-page-74"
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
                        74
                    </span>
                    <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-black">
                        Cairo
                    </span>
                </div>

                {/* Content */}
                <div className="space-y-6 flex-grow">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 font-serif text-xs text-stone-900 leading-relaxed text-justify">
                        <div className="space-y-4">
                            <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                                ARRIVAL IN CAIRO
                            </h3>
                            <p className="first-letter:float-left first-letter:text-5xl first-letter:font-black first-letter:mr-2">
                                Cairo in 1925 is a sprawling, dusty metropolis
                                under British administrative control. It is a
                                melting pot of European tourists, Egyptian
                                nationalists, and ancient secrets. Following up
                                on Jackson Elias' notes and leads from London,
                                investigators will find that the Carlyle
                                Expedition made a substantial stop here in late
                                1919.
                            </p>
                            <p>
                                During their stay, the Carlyle Expedition
                                principals conducted extensive research,
                                purchased antiquities from Faraz Najir, and were
                                ultimately led into the desert by a charismatic
                                cotton planter named Omar Shakti.
                            </p>

                            {/* Brotherhood Cult Box */}
                            <div className="border-2 border-stone-800 bg-[#FAF7EF] p-4 space-y-2 shadow-sm relative">
                                <span className="font-mono text-[7px] text-stone-500 absolute top-2 right-2">
                                    EGYPTIAN SECTOR Dossier
                                </span>
                                <div className="flex items-center gap-3 border-b border-stone-400 pb-1">
                                    <span className="text-xl"></span>
                                    <div className="font-serif font-black text-[10px] uppercase tracking-wider text-stone-900">
                                        BROTHERHOOD OF THE BLACK PHARAOH (EGYPT)
                                    </div>
                                </div>
                                <p className="font-serif text-[10px] text-stone-800 leading-relaxed">
                                    The primary seat of power for the global
                                    cult worshiping Nyarlathotep as the Black
                                    Pharaoh. Led in Egypt by the immortal high
                                    priest Omar Shakti, the Brotherhood operates
                                    out of the Giza Plateau excavations and a
                                    subterranean sanctuary beneath the Bent
                                    Pyramid of Dahshur. They orchestrate the
                                    recovery of Queen Nitocris' artifacts to
                                    complete her resurrection.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                                CULT STATISTICS
                            </h3>

                            <div className="border border-stone-300 bg-white p-3 space-y-2 font-mono text-[9px] text-stone-800 shadow-sm">
                                <span className="font-sans font-bold text-[9px] text-black uppercase block border-b border-stone-200 pb-0.5">
                                    TYPICAL EGYPTIAN CULTIST
                                </span>
                                <div className="grid grid-cols-4 gap-1 text-[8.5px]">
                                    <div>STR 13</div>
                                    <div>CON 12</div>
                                    <div>SIZ 12</div>
                                    <div>INT 10</div>
                                    <div>POW 10</div>
                                    <div>DEX 11</div>
                                    <div>HP 12</div>
                                    <div>DB +0</div>
                                </div>
                                <p className="text-[8.5px] leading-normal pt-1 text-stone-600">
                                    <strong>Weapons:</strong> Curved dagger 50%
                                    (damage 1D4+db), Club 45% (damage 1D6+db)
                                    <br />
                                    <strong>Skills:</strong> Cthulhu Mythos 12%,
                                    Stealth 45%, Spot Hidden 40%, Arabic 60%
                                </p>
                            </div>

                            <div className="border border-stone-300 bg-white p-3 space-y-2 font-mono text-[9px] text-stone-800 shadow-sm">
                                <span className="font-sans font-bold text-[9px] text-black uppercase block border-b border-stone-200 pb-0.5">
                                    BROTHERHOOD ASSASSIN
                                </span>
                                <div className="grid grid-cols-4 gap-1 text-[8.5px]">
                                    <div>STR 14</div>
                                    <div>CON 14</div>
                                    <div>SIZ 13</div>
                                    <div>INT 12</div>
                                    <div>POW 12</div>
                                    <div>DEX 14</div>
                                    <div>HP 14</div>
                                    <div>DB +1D4</div>
                                </div>
                                <p className="text-[8.5px] leading-normal pt-1 text-stone-600">
                                    <strong>Weapons:</strong> Garrote 60%
                                    (strangle), Scimitar 55% (1D8+db), poisoned
                                    dart 45% (1D2 + venom)
                                    <br />
                                    <strong>Skills:</strong> Climb 60%, Hide
                                    65%, Move Silently 70%, Spot Hidden 50%
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4">
                    CHAPTER THREE: CAIRO * BOOK THREE: THE SUN-DRENCHED SECRETS
                    OF EGYPT
                </div>
            </div>

            {/* ==================== PAGE 76 ==================== */}
            <div
                id="masks-page-76"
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
                        Cairo
                    </span>
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        76
                    </span>
                </div>

                {/* Content */}
                <div className="space-y-8 flex-grow">
                    {/* Title block */}
                    <div className="text-center max-w-2xl mx-auto space-y-2">
                        <span className="font-mono text-xs uppercase tracking-widest text-stone-500 font-bold">
                            PORTRAITS & INVESTIGATIVE RAILS
                        </span>
                        <h2 className="font-serif text-3xl md:text-5xl font-black text-stone-900 tracking-tight uppercase leading-none">
                            EGYPTIAN PERSONALITIES
                        </h2>
                        <div className="h-1 w-24 bg-red-700 mx-auto"></div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 font-serif text-xs text-stone-900 leading-relaxed text-justify">
                        <div className="space-y-4">
                            <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                                FARAZ NAJIR
                            </h3>
                            <p className="first-letter:float-left first-letter:text-5xl first-letter:font-black first-letter:mr-2">
                                An antiquities dealer operating out of a dark
                                shop in the Khan el-Khalili bazaar. He is a
                                nervous, sweating elderly man who remembers
                                selling several ancient artifacts, including a
                                wooden chest, to Roger Carlyle. He was also
                                visited by Jackson Elias shortly before Elias'
                                murder. Faraz Najir possesses crucial purchase
                                ledgers and notes that help trace Carlyle's
                                movements.
                            </p>
                            <p>
                                Investigators who interview Faraz Najir find him
                                reluctant to speak due to fear of the "Midnight
                                Men" (Brotherhood assassins). If bribed or
                                reassured (Fast Talk or Persuade check), he
                                reveals that Carlyle purchased an ancient
                                papyrus scroll and a red stone figurine of a
                                faceless beast. He can also guide investigators
                                to Warren Besart.
                            </p>

                            <div className="border border-stone-400 bg-white p-3 space-y-1 shadow-sm font-mono text-[9px]">
                                <span className="font-sans font-black text-[10px] text-black uppercase block border-b border-stone-200 pb-0.5 text-center">
                                    FARAZ NAJIR'S REPLICATED CHEST CLUES
                                </span>
                                <ul className="list-disc list-inside space-y-1 text-[8.5px] text-stone-800">
                                    <li>
                                        <strong>The Wooden Box:</strong> Made of
                                        heavy cedar, lined with black velvet,
                                        carved with Egyptian symbols.
                                    </li>
                                    <li>
                                        <strong>A Red Figurine:</strong> Depicts
                                        a faceless Sphinx-like creature with a
                                        single red arm (Nyarlathotep's bloody
                                        hand aspect).
                                    </li>
                                    <li>
                                        <strong>
                                            Ancient Scroll Fragment:
                                        </strong>{' '}
                                        Speaks of "the one who opens the stars
                                        from Dahshur."
                                    </li>
                                </ul>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                                WARREN BESART
                            </h3>
                            <p>
                                A tragic, shattered member of the Carlyle
                                Expedition. Once a highly capable guide, Warren
                                Besart was forced to accompany Roger Carlyle and
                                the cultists into the Giza vaults and the Bent
                                Pyramid. The cosmic horrors he witnessed
                                completely broke his mind. He now lives as a
                                drug-addled derelict in the slums of Cairo,
                                muttering of "the red arm that reaches from the
                                sand."
                            </p>

                            <div className="border border-stone-400 bg-white p-4 space-y-2 rounded shadow-sm text-center">
                                <span className="font-mono text-[9px] uppercase tracking-wider text-stone-500 block font-bold">
                                    EXPEDITION DOSSIER
                                </span>
                                <div className="h-40 bg-stone-100 border border-stone-300 flex flex-col items-center justify-center p-4">
                                    <span className="text-stone-400 text-5xl mb-2"></span>
                                    <span className="font-serif font-black text-xs text-stone-800 uppercase tracking-wide">
                                        WARREN BESART
                                    </span>
                                    <p className="font-serif italic text-[10px] text-stone-500 max-w-xs mt-1">
                                        "Broken guide of the Carlyle Expedition.
                                        He mutters of the dark rituals performed
                                        under the black stars of Dahshur."
                                    </p>
                                </div>
                                <span className="font-mono text-[8px] text-stone-400 block uppercase">
                                    sketch file: warren_besart_portrait.jpg
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4">
                    CHAPTER THREE: CAIRO * BOOK THREE: THE SUN-DRENCHED SECRETS
                    OF EGYPT
                </div>
            </div>

            {/* ==================== PAGE 79 ==================== */}
            <div
                id="masks-page-79"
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
                        79
                    </span>
                    <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-black">
                        Cairo
                    </span>
                </div>

                {/* Content */}
                <div className="space-y-6 flex-grow">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 font-serif text-xs text-stone-900 leading-relaxed text-justify">
                        <div className="space-y-4">
                            <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                                OMAR SHAKTI
                            </h3>
                            <p className="first-letter:float-left first-letter:text-5xl first-letter:font-black first-letter:mr-2">
                                A wealthy cotton planter of aristocratic
                                background. Cultured, polite, and extremely
                                wealthy, Shakti maintains a beautiful mansion
                                outside Cairo. He is secretly the high priest of
                                the Brotherhood of the Black Pharaoh in Egypt,
                                an immortal sorcerer who has served Nyarlathotep
                                for centuries. He guided Carlyle's descent into
                                madness and coordinates the resurrection of
                                Nitocris.
                            </p>
                            <p>
                                Shakti acts as a helpful local patron to
                                investigators, offering advice and invitations
                                to his estate. However, this is a trap to assess
                                their capabilities, locate their assets, and
                                coordinate their silent assassination by his
                                cultist guards.
                            </p>

                            <div className="border border-stone-300 bg-white p-3 space-y-2 font-mono text-[9px] text-stone-800 shadow-sm">
                                <span className="font-sans font-bold text-[9px] text-black uppercase block border-b border-stone-200 pb-0.5">
                                    OMAR SHAKTI, Immortal Sorcerer
                                </span>
                                <div className="grid grid-cols-3 gap-1 text-[8px]">
                                    <div>STR 15</div>
                                    <div>CON 18</div>
                                    <div>SIZ 14</div>
                                    <div>APP 16</div>
                                    <div>INT 18</div>
                                    <div>POW 24</div>
                                    <div>DEX 13</div>
                                    <div>EDU 17</div>
                                    <div>HP 16</div>
                                </div>
                                <p className="text-[8px] leading-normal pt-1 text-stone-600">
                                    <strong>Weapons:</strong> Enchanted cane 60%
                                    (1D6+db), Dagger of Alis 55% (1D4+db + life
                                    drain)
                                    <br />
                                    <strong>Spells:</strong> Summon Hunting
                                    Horror, Dread Curse of Azathoth,
                                    Resurrection, Call Nyarlathotep
                                    <br />
                                    <strong>Skills:</strong> Cthulhu Mythos 75%,
                                    Arabic 90%, English 85%, French 80%, History
                                    95%
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                                DR. ALI KAFOUR
                            </h3>
                            <p className="first-letter:float-left first-letter:text-5xl first-letter:font-black first-letter:mr-2">
                                Curator of the Arab Museum and a world-renowned
                                scholar of Middle Eastern antiquities. Ali
                                Kafour is an elderly, scholarly gentleman of
                                profound wisdom. He is deeply concerned by the
                                growing influence of dark cults and the recent
                                thefts of historical relics. He is a crucial
                                ally for investigators, capable of translating
                                ancient Arabic manuscripts and detailing the
                                resurrection rituals of Queen Nitocris.
                            </p>
                            <p>
                                Kafour can safely store any dangerous books
                                investigators recover and provides sanctuary. He
                                knows the true history of Queen Nitocris and
                                warn investigators about the Clive Expedition.
                            </p>

                            <div className="border border-stone-300 bg-white p-3 space-y-2 font-mono text-[9px] text-stone-800 shadow-sm">
                                <span className="font-sans font-bold text-[9px] text-black uppercase block border-b border-stone-200 pb-0.5">
                                    DR. ALI KAFOUR, Curious curator
                                </span>
                                <div className="grid grid-cols-3 gap-1 text-[8px]">
                                    <div>STR 09</div>
                                    <div>CON 11</div>
                                    <div>SIZ 11</div>
                                    <div>APP 11</div>
                                    <div>INT 17</div>
                                    <div>POW 15</div>
                                    <div>DEX 10</div>
                                    <div>EDU 18</div>
                                    <div>HP 11</div>
                                </div>
                                <p className="text-[8px] leading-normal pt-1 text-stone-600">
                                    <strong>Skills:</strong> Occult 65%, Cthulhu
                                    Mythos 22%, Library Use 80%, Archaeology
                                    85%, Translate Hieroglyphics 90%
                                    <br />
                                    <strong>Languages:</strong> Arabic 95%,
                                    English 80%, Coptic 75%, French 60%
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4">
                    CHAPTER THREE: CAIRO * BOOK THREE: THE SUN-DRENCHED SECRETS
                    OF EGYPT
                </div>
            </div>

            {/* ==================== PAGE 82 ==================== */}
            <div
                id="masks-page-82"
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
                        Cairo
                    </span>
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        82
                    </span>
                </div>

                {/* Content */}
                <div className="space-y-6 flex-grow">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 font-serif text-xs text-stone-900 leading-relaxed text-justify">
                        <div className="space-y-4">
                            <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                                NIGEL WASSIF
                            </h3>
                            <p className="first-letter:float-left first-letter:text-5xl first-letter:font-black first-letter:mr-2">
                                The sharp-tongued, cigar-smoking editor of the
                                Cairo Bulletin. Wassif is an invaluable contact
                                who knows everything about Cairo's gossip,
                                politics, and historical crimes. He knew Jackson
                                Elias and was horrified by his death. Wassif can
                                provide investigators with newspaper archives
                                regarding the Carlyle Expedition's stay and the
                                Clive Expedition's Giza excavation.
                            </p>
                            <p>
                                Wassif also warns investigators about the rising
                                body count of tourists found in Giza, completely
                                drained of blood and marked with ancient
                                hieroglyphs.
                            </p>

                            <div className="border border-stone-400 bg-white p-4 space-y-2 shadow-md font-serif text-[10.5px]">
                                <span className="font-sans font-bold text-[8.5px] text-stone-500 uppercase tracking-widest block text-center border-b border-stone-300 pb-1">
                                    EGYPT CAIRO BULLETIN REPORT * 1925
                                </span>
                                <h4 className="font-sans font-black text-xs text-center uppercase tracking-wide">
                                    CLIVE DIG MAKES NEW DISCOVERY IN GIZA
                                </h4>
                                <p className="italic text-stone-700 leading-relaxed">
                                    "Dr. Henry Clive reports that his excavation
                                    team beneath the Sphinx has uncovered a
                                    previously unrecorded tomb. Funding for the
                                    dig is heavily supported by London's Penhew
                                    Foundation, though independent scholars
                                    raise concern over the high guard
                                    presence..."
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                                THE BLACK CAT CLUB
                            </h3>
                            <p className="first-letter:float-left first-letter:text-5xl first-letter:font-black first-letter:mr-2">
                                A smoky, dimly lit nightclub run by a French
                                expat named Pierre. It is a major gathering
                                place for Cairo's international crowd,
                                expatriates, and suspicious characters. Here,
                                investigators can gather rumors, meet guides,
                                and observe the activities of Omar Shakti's
                                associates under a relaxed, musical cover.
                            </p>
                            <p>
                                Listening to gossip in the Black Cat (Listen or
                                Psychology check) can reveal secret shipments of
                                ancient relics sent from the Clive dig directly
                                to the Penhew Foundation, bypassing official
                                Egyptian antiquities inspections.
                            </p>

                            <div className="border border-stone-400 bg-[#FAF7EF] p-4 space-y-2 shadow-sm relative">
                                <span className="font-mono text-[7px] text-stone-500 absolute top-2 right-2">
                                    LOCAL RUMOR SECRETS
                                </span>
                                <div className="font-serif font-black text-[10px] uppercase tracking-wider text-stone-900 border-b border-stone-400 pb-0.5">
                                    THE BLUE SPICE PATHS
                                </div>
                                <p className="font-serif text-[10px] text-stone-800 leading-relaxed">
                                    "They say that trucks leave the Sphinx dig
                                    in the dead of night, laden with wooden
                                    crates, heading not to the Arab Museum, but
                                    straight to the docks. Pierre says they
                                    carry blue spices and stone pieces marked
                                    with the Eye of Queen Nitocris."
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4">
                    CHAPTER THREE: CAIRO * BOOK THREE: THE SUN-DRENCHED SECRETS
                    OF EGYPT
                </div>
            </div>

            {/* ==================== PAGE 88 ==================== */}
            <div
                id="masks-page-88"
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
                        88
                    </span>
                    <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-black">
                        Cairo
                    </span>
                </div>

                {/* Content */}
                <div className="space-y-8 flex-grow">
                    {/* Title block */}
                    <div className="text-center max-w-2xl mx-auto space-y-2">
                        <span className="font-mono text-xs uppercase tracking-widest text-stone-500 font-bold">
                            ARCANE RECORDS & ANCIENT TOMES
                        </span>
                        <h2 className="font-serif text-3xl md:text-5xl font-black text-stone-900 tracking-tight uppercase leading-none">
                            THE BLACK RITES OF LUVEH-KERAPH
                        </h2>
                        <div className="h-1 w-24 bg-red-700 mx-auto"></div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 font-serif text-xs text-stone-900 leading-relaxed text-justify">
                        <div className="space-y-4">
                            <p className="first-letter:float-left first-letter:text-5xl first-letter:font-black first-letter:mr-2">
                                A dark tome of ancient Egyptian sorcery written
                                by a mad priest of the Thirteenth Dynasty.
                                Luveh-Keraph was executed for conducting
                                necromantic rites and worshiping faceless
                                beasts. The scroll explains how to summon
                                dimensional shamblers, execute resurrection
                                rituals, and split spacetime to open gates of
                                cosmic horror.
                            </p>
                            <p>
                                Examing the book (Library Use or Cthulhu Mythos
                                check) reveals that the soul of an ancient
                                entity can be bound to a corpse if the Girdle
                                and Crown of Nitocris are placed on the body
                                during a planetary alignment.
                            </p>
                        </div>

                        <div className="space-y-4">
                            {/* Tome Box */}
                            <div className="border-2 border-red-700 bg-[#FFFDF9] p-4 space-y-2 shadow-md relative">
                                <span className="font-mono text-[7px] text-red-500 absolute top-2 right-2">
                                    MYTHOS TOME
                                </span>
                                <div className="font-sans font-black text-[10px] uppercase tracking-wider text-stone-900 border-b border-stone-300 pb-1">
                                    THE BLACK RITES (Scroll Transcription)
                                </div>
                                <div className="text-[10px] text-stone-800 space-y-1 leading-normal font-serif">
                                    <p>
                                        <strong>Sanity Loss:</strong> 1D6 / 2D6
                                        Sanity points.
                                    </p>
                                    <p>
                                        <strong>Mythos Rating:</strong> +10%
                                        Cthulhu Mythos.
                                    </p>
                                    <p>
                                        <strong>Study Time:</strong> 12 weeks to
                                        translate and fully comprehend.
                                    </p>
                                    <p>
                                        <strong>Contains Spells:</strong>{' '}
                                        Summon/Bind Dimensional Shambler, Call
                                        Nyarlathotep, Resurrection of Nitocris,
                                        Dread Curse of Azathoth.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4">
                    CHAPTER THREE: CAIRO * BOOK FOUR: THE BLACK RITES OF
                    LUVEH-KERAPH
                </div>
            </div>

            {/* ==================== PAGE 90 ==================== */}
            <div
                id="masks-page-90"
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
                        Cairo
                    </span>
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        90
                    </span>
                </div>

                {/* Content */}
                <div className="space-y-6 flex-grow">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 font-serif text-xs text-stone-900 leading-relaxed text-justify">
                        <div className="space-y-4">
                            <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                                THE CLIVE EXPEDITION DIG
                            </h3>
                            <p className="first-letter:float-left first-letter:text-5xl first-letter:font-black first-letter:mr-2">
                                Situated at the Giza Plateau, Dr. Henry Clive's
                                expedition appears to be a legitimate, highly
                                productive archaeological excavation. However,
                                the dig is funded and directed from London by
                                the Penhew Foundation, and serves as an active
                                front for the Brotherhood. The excavation has
                                opened subterranean passages leading beneath the
                                Great Sphinx.
                            </p>
                            <p>
                                The site is heavily guarded by armed Bedouins
                                who are secret cultists. Entering without
                                permission requires stealth or a forged pass
                                from Dr. Ali Kafour. Inside, the dig shafts go
                                deep into the limestone foundation, leading
                                directly to the Horrors Below.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                                DIGGING COORDINATES & SCHEDULES
                            </h3>
                            <p>
                                The following schedule charts the rotation of
                                guards and the shipping times of uncovered
                                antiquities from the Sphinx excavation site:
                            </p>

                            <div className="border border-stone-400 bg-white p-2 shadow-sm">
                                <table className="w-full text-left font-mono text-[8px] text-stone-800">
                                    <thead>
                                        <tr className="border-b border-black bg-stone-50 font-bold uppercase text-[7.5px]">
                                            <th className="py-1 px-1">
                                                Sector
                                            </th>
                                            <th className="py-1 px-1">
                                                Dig Focus
                                            </th>
                                            <th className="py-1 px-1">
                                                Guards Count
                                            </th>
                                            <th className="py-1 px-1">
                                                Relic Shipments
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-stone-200">
                                        <tr>
                                            <td className="py-1 px-1 font-bold text-black">
                                                Sector A (Sphinx Paw)
                                            </td>
                                            <td>Upper Temple Clearance</td>
                                            <td>4 Bedouins</td>
                                            <td>Canopic Jars to Museum</td>
                                        </tr>
                                        <tr>
                                            <td className="py-1 px-1 font-bold text-black">
                                                Sector B (Sub-Sphinx Shaft)
                                            </td>
                                            <td>Deep Pit Excavation</td>
                                            <td>6 Armed Zealots</td>
                                            <td>Relics packed for London</td>
                                        </tr>
                                        <tr>
                                            <td className="py-1 px-1 font-bold text-black">
                                                Sector C (Tomb of Nitocris)
                                            </td>
                                            <td>Sanctum Clearance</td>
                                            <td>10 Cultists + Dr. Clive</td>
                                            <td>
                                                Underground altar relocation
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4">
                    CHAPTER THREE: CAIRO * BOOK FIVE: THE CLIVE EXPEDITION AT
                    GIZA
                </div>
            </div>
        </div>
    )
}
