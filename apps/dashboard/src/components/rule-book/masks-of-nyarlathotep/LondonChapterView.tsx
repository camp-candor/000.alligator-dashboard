import React from 'react'

export default function LondonChapterView() {
    return (
        <div id="masks-london-container" className="space-y-24 select-text">
            {/* ==================== PAGE 42 ==================== */}
            <div
                id="masks-page-42"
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
                        London
                    </span>
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        42
                    </span>
                </div>

                {/* Content */}
                <div className="space-y-12 flex-grow">
                    {/* Chapter Title block */}
                    <div className="text-center max-w-2xl mx-auto space-y-4">
                        <span className="font-mono text-xs uppercase tracking-widest text-stone-500 font-bold">
                            CHAPTER TWO
                        </span>
                        <h2 className="font-serif text-5xl md:text-7xl font-black text-stone-900 tracking-tighter uppercase leading-none">
                            LONDON
                        </h2>
                        <div className="h-1.5 w-32 bg-red-700 mx-auto"></div>
                    </div>

                    <p className="font-serif italic text-sm text-center text-stone-700 max-w-3xl mx-auto">
                        wherein a side-trip into London's fog and gloom reaps
                        harrowing returns as investigators cross paths with
                        magicians and entities of great power.
                    </p>

                    {/* London Chapter Map Layout */}
                    <div className="border border-stone-400 bg-[#FAF8F5] p-6 space-y-4 rounded shadow-inner">
                        <h3 className="font-serif text-lg font-black text-stone-900 border-b border-stone-300 pb-1 text-center uppercase tracking-wide">
                            GREATER LONDON AREA -- LOCATIONS & INVESTIGATIVE
                            RAILS
                        </h3>

                        <div className="relative w-full border border-stone-300 bg-[#EFECE3] p-4 text-center overflow-hidden h-[360px] flex flex-col justify-between">
                            <div className="text-stone-800 font-serif font-bold text-xs tracking-widest uppercase py-2">
                                LONDON METROPOLITAN SCHEMATIC * 1925
                            </div>

                            <div className="relative flex-grow flex items-center justify-center font-mono text-[9px] text-stone-700 select-none">
                                {/* SVG representing London & Thames */}
                                <svg
                                    className="absolute inset-0 w-full h-full text-stone-400 opacity-80"
                                    viewBox="0 0 800 240"
                                    preserveAspectRatio="none">
                                    {/* Thames River winding through London */}
                                    <path
                                        d="M50,150 Q200,120 300,160 T600,140 T800,170"
                                        fill="none"
                                        stroke="#D3CFC3"
                                        strokeWidth="24"
                                    />
                                    {/* Districts outlines */}
                                    <circle
                                        cx="380"
                                        cy="110"
                                        r="70"
                                        fill="none"
                                        stroke="#908B7A"
                                        strokeWidth="1"
                                        strokeDasharray="3,3"
                                    />
                                    <circle
                                        cx="480"
                                        cy="140"
                                        r="50"
                                        fill="none"
                                        stroke="#908B7A"
                                        strokeWidth="1"
                                        strokeDasharray="3,3"
                                    />
                                </svg>

                                {/* Plot Targets */}
                                <div className="absolute top-[80px] left-[15%] bg-stone-950 text-white px-2 py-0.5 rounded border border-stone-600 shadow text-[8px] z-10">
                                    Camden / Islington
                                </div>
                                <div className="absolute top-[135px] left-[30%] bg-stone-950 text-white px-2 py-0.5 rounded border border-stone-600 shadow text-[8px] z-10">
                                    Soho (Blue Pyramid & Tewfik al-Sayed)
                                </div>
                                <div className="absolute top-[105px] left-[45%] bg-stone-950 text-white px-2 py-0.5 rounded border border-stone-600 shadow text-[8px] z-10">
                                    Tottenham Court Road (Penhew Foundation)
                                </div>
                                <div className="absolute top-[150px] left-[65%] bg-stone-950 text-white px-2 py-0.5 rounded border border-stone-600 shadow text-[8px] z-10">
                                    Limehouse Docks (Ivory Wind)
                                </div>
                                <div className="absolute top-[50px] left-[80%] bg-stone-950 text-white px-2 py-0.5 rounded border border-stone-600 shadow text-[8px] z-10">
                                    Misr House (Essex Marshes)
                                </div>
                            </div>

                            <div className="flex justify-between items-end border-t border-stone-300 pt-2 font-serif italic text-[10px] text-stone-500">
                                <span>
                                    [Connecting Westminster, Chelsea, Holbein
                                    Mews, Limehouse, and the bleak salt marshes
                                    of Essex]
                                </span>
                                <span className="font-mono not-italic text-[8px] border border-stone-400 px-2 uppercase font-semibold">
                                    FIG 3.1 * LONDON SCHEMATIC
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Chapter Quote */}
                    <div className="border-l-4 border-red-700 pl-6 py-4 italic font-serif text-xs text-stone-800 bg-[#FAF8F0] max-w-3xl mx-auto">
                        "He wondered at the vast conceit of those who had
                        babbled of the malignant Ancient Ones... as if those
                        colossal entities of the void were bound by human
                        concepts of malevolence."
                        <span className="block not-italic font-mono text-[10px] font-bold text-stone-900 uppercase mt-2">
                            -- H. P. LOVECRAFT, "THROUGH THE GATES OF THE SILVER
                            KEY"
                        </span>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4">
                    CHAPTER TWO: LONDON * BOOK ONE: THE FOGS OF THE EMPIRE
                </div>
            </div>

            {/* ==================== PAGE 43 ==================== */}
            <div
                id="masks-page-43"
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
                        43
                    </span>
                    <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-black">
                        London
                    </span>
                </div>

                {/* Content */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 flex-grow font-serif text-xs text-stone-900 leading-relaxed text-justify">
                    <div className="space-y-4">
                        <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                            ABOUT LONDON
                        </h3>
                        <p className="first-letter:float-left first-letter:text-5xl first-letter:font-black first-letter:mr-2">
                            London is the nearest and perhaps the most logical
                            place to follow up the Carlyle Expedition leads. For
                            generations, London and its suburbs have harbored
                            ancient cults, from the Roman rites in the sewers to
                            the modern Hermetic Order of the Golden Dawn. In the
                            1920s, the city is a mix of post-war depression and
                            roaring jazz, with secrets hidden behind the doors
                            of respectable institutions.
                        </p>
                        <p>
                            Investigators arriving in London have several
                            potential leads to pursue, but the most pressing are
                            the Penhew Foundation, an eminent Egyptian research
                            organization, and Miles Shipley, an eccentric artist
                            whose surreal canvases caught Jackson Elias'
                            attention. Beneath the surface of these respectable
                            and creative endeavors, however, lies the ancient
                            Brotherhood of the Black Pharaoh.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                            SELECTED CONNECTIONS FOR THIS CHAPTER
                        </h3>
                        <p>
                            The table below charts the investigative pathways
                            and logical nodes available within the London
                            Chapter:
                        </p>

                        <div className="border border-stone-400 bg-white p-2 shadow-sm">
                            <table className="w-full text-left font-mono text-[8px] text-stone-800">
                                <thead>
                                    <tr className="border-b border-black bg-stone-50 font-bold uppercase text-[7.5px]">
                                        <th className="py-1 px-1">NPC Name</th>
                                        <th className="py-1 px-1">
                                            Clue or Lead
                                        </th>
                                        <th className="py-1 px-1">
                                            Obtained From
                                        </th>
                                        <th className="py-1 px-1">Leads To</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-stone-200">
                                    <tr>
                                        <td className="py-1 px-1 font-bold text-black">
                                            Mickey Mahoney
                                        </td>
                                        <td>
                                            Weird events scoop, local painters
                                        </td>
                                        <td>The Scoop offices</td>
                                        <td>Miles Shipley / Blue Pyramid</td>
                                    </tr>
                                    <tr>
                                        <td className="py-1 px-1 font-bold text-black">
                                            Edward Gavigan
                                        </td>
                                        <td>Carlyle crates, Egyptian relics</td>
                                        <td>Penhew Foundation</td>
                                        <td>Misr House / Cairo leads</td>
                                    </tr>
                                    <tr>
                                        <td className="py-1 px-1 font-bold text-black">
                                            Miles Shipley
                                        </td>
                                        <td>
                                            Monstrous paintings, Bertha's room
                                        </td>
                                        <td>Holbein Mews</td>
                                        <td>Ssathasaa (basement)</td>
                                    </tr>
                                    <tr>
                                        <td className="py-1 px-1 font-bold text-black">
                                            Sir Arthur Vane
                                        </td>
                                        <td>Derbyshire curse, Lawrence Vane</td>
                                        <td>Lesser-Edale</td>
                                        <td>Castle Plum / Werewolf Eloise</td>
                                    </tr>
                                    <tr>
                                        <td className="py-1 px-1 font-bold text-black">
                                            Yalesha
                                        </td>
                                        <td>Tewfik's shop, cult ceremonies</td>
                                        <td>The Blue Pyramid club</td>
                                        <td>Tewfik al-Sayed</td>
                                    </tr>
                                    <tr>
                                        <td className="py-1 px-1 font-bold text-black">
                                            Tewfik al-Sayed
                                        </td>
                                        <td>Spice shipments, Mirror of Gal</td>
                                        <td>Soho Spice Shop</td>
                                        <td>Brotherhood Rites</td>
                                    </tr>
                                    <tr>
                                        <td className="py-1 px-1 font-bold text-black">
                                            Punji Chabout
                                        </td>
                                        <td>Limehouse warehouse shipments</td>
                                        <td>Limehouse Docks</td>
                                        <td>Ivory Wind / Lars Torvak</td>
                                    </tr>
                                    <tr>
                                        <td className="py-1 px-1 font-bold text-black">
                                            Lars Torvak
                                        </td>
                                        <td>Shipping logs of the Ivory Wind</td>
                                        <td>The Ivory Wind ship</td>
                                        <td>Shanghai Chapter leads</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4">
                    CHAPTER TWO: LONDON * BOOK ONE: THE FOGS OF THE EMPIRE
                </div>
            </div>

            {/* ==================== PAGE 44 ==================== */}
            <div
                id="masks-page-44"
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
                        London
                    </span>
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        44
                    </span>
                </div>

                {/* Content */}
                <div className="space-y-6 flex-grow">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 font-serif text-xs text-stone-900 leading-relaxed text-justify">
                        <div className="space-y-4">
                            <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                                MICKEY MAHONEY
                            </h3>
                            <p>
                                If Jonah Kensington did not give the
                                investigators Mickey's contact info, they can
                                easily find him at the offices of The Scoop, a
                                sensationalist London newspaper. Mickey is a
                                cynical, cigar-chomping editor who is always
                                looking for a good story. He knew Jackson Elias
                                and is willing to exchange information about
                                local weird occurrences for actual proof of the
                                supernatural. He acts as an invaluable contact
                                in Soho.
                            </p>

                            {/* Brotherhood Box */}
                            <div className="border-2 border-stone-800 bg-[#FAF7EF] p-4 space-y-2 shadow-sm relative">
                                <span className="font-mono text-[7px] text-stone-500 absolute top-2 right-2">
                                    CULT DOSSIER
                                </span>
                                <div className="flex items-center gap-3 border-b border-stone-400 pb-1">
                                    <span className="text-xl"></span>
                                    <div className="font-serif font-black text-[10px] uppercase tracking-wider text-stone-900">
                                        BROTHERHOOD OF THE BLACK PHARAOH
                                        (LONDON)
                                    </div>
                                </div>
                                <p className="font-serif text-[10px] text-stone-800 leading-relaxed">
                                    This ancient cult has a secret chapter in
                                    London, led by Edward Gavigan. They worship
                                    Nyarlathotep in his aspect as the Black
                                    Pharaoh and conduct secret rites in the
                                    North Sea salt marshes at Misr House. They
                                    use the Soho spice shop and the Blue Pyramid
                                    club as intelligence nodes.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                                STATISTICS
                            </h3>

                            <div className="border border-stone-300 bg-white p-3 space-y-2 font-mono text-[9px] text-stone-800 shadow-sm">
                                <span className="font-sans font-bold text-[9px] text-black uppercase block border-b border-stone-200 pb-0.5">
                                    AVERAGE BROTHER (London Cultist)
                                </span>
                                <div className="grid grid-cols-4 gap-1 text-[8.5px]">
                                    <div>STR 12</div>
                                    <div>CON 12</div>
                                    <div>SIZ 13</div>
                                    <div>INT 11</div>
                                    <div>POW 11</div>
                                    <div>DEX 11</div>
                                    <div>HP 12</div>
                                    <div>DB +0</div>
                                </div>
                                <p className="text-[8.5px] leading-normal pt-1 text-stone-600">
                                    <strong>Weapons:</strong> Scimitar 40%
                                    (damage 1D8), Dagger 45% (damage 1D4)
                                    <br />
                                    <strong>Skills:</strong> Cthulhu Mythos 10%,
                                    Hide 40%, Spot Hidden 45%, Listen 40%
                                </p>
                            </div>

                            <div className="border border-stone-300 bg-white p-3 space-y-2 font-mono text-[9px] text-stone-800 shadow-sm">
                                <span className="font-sans font-bold text-[9px] text-black uppercase block border-b border-stone-200 pb-0.5">
                                    MICKEY MAHONEY, age 40, Cynical Journalist
                                </span>
                                <div className="grid grid-cols-3 gap-1 text-[8.5px]">
                                    <div>STR 11</div>
                                    <div>CON 13</div>
                                    <div>SIZ 12</div>
                                    <div>APP 11</div>
                                    <div>INT 15</div>
                                    <div>POW 10</div>
                                    <div>DEX 12</div>
                                    <div>EDU 14</div>
                                    <div>HP 13</div>
                                </div>
                                <p className="text-[8.5px] leading-normal pt-1 text-stone-600">
                                    <strong>Damage Bonus:</strong> +0
                                    <br />
                                    <strong>Weapons:</strong> Fist 55% (1D3),
                                    .38 Revolver 45% (1D10)
                                    <br />
                                    <strong>Skills:</strong> Accounting 40%,
                                    Fast Talk 65%, Law 35%, Library Use 50%,
                                    Spot Hidden 55%
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4">
                    CHAPTER TWO: LONDON * BOOK ONE: THE FOGS OF THE EMPIRE
                </div>
            </div>

            {/* ==================== PAGE 45 ==================== */}
            <div
                id="masks-page-45"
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
                        45
                    </span>
                    <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-black">
                        London
                    </span>
                </div>

                {/* Content */}
                <div className="space-y-8 flex-grow">
                    {/* Title block */}
                    <div className="text-center max-w-2xl mx-auto space-y-2">
                        <span className="font-mono text-xs uppercase tracking-widest text-stone-500 font-bold">
                            MUSEUM OF COLD SECRETS
                        </span>
                        <h2 className="font-serif text-3xl md:text-5xl font-black text-stone-900 tracking-tight uppercase leading-none">
                            THE PENHEW FOUNDATION
                        </h2>
                        <div className="h-1 w-24 bg-red-700 mx-auto"></div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 font-serif text-xs text-stone-900 leading-relaxed text-justify">
                        <div className="space-y-4">
                            <p className="first-letter:float-left first-letter:text-5xl first-letter:font-black first-letter:mr-2">
                                Wherein the investigators visit an important
                                clearing-house and museum of Egyptian
                                antiquities, situated in a grand building at 14
                                Tottenham Court Road. The Foundation is funded
                                by Sir Aubrey Penhew's estate and managed by
                                Edward Gavigan. It serves as a major front for
                                the collection, evaluation, and transport of
                                Mythos-aligned relics from around the globe.
                            </p>

                            <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                                AN INTERVIEW WITH MR. GAVIGAN
                            </h3>
                            <p>
                                Edward Gavigan is a smooth-talking, aristocratic
                                gentleman who is extremely helpful but
                                completely deceptive. He denies any knowledge of
                                the Carlyle Expedition's occult activities,
                                claiming they were tragically massacred. He
                                allows investigators to tour the public exhibit
                                hall but hides his secret underground vault
                                operations where the regional cult's valuables
                                are packed for transport.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <div className="border border-stone-400 bg-white p-4 space-y-2 rounded shadow-sm text-center">
                                <span className="font-mono text-[9px] uppercase tracking-wider text-stone-500 block font-bold">
                                    STAFF RECORDS
                                </span>
                                <div className="h-40 bg-stone-100 border border-stone-300 flex flex-col items-center justify-center p-4">
                                    <span className="text-stone-400 text-5xl mb-2"></span>
                                    <span className="font-serif font-black text-xs text-stone-800 uppercase tracking-wide">
                                        EDWARD GAVIGAN
                                    </span>
                                    <p className="font-serif italic text-[10px] text-stone-500 max-w-xs mt-1">
                                        "Director of the Penhew Foundation and
                                        High Priest of the Brotherhood."
                                    </p>
                                </div>
                                <span className="font-mono text-[8px] text-stone-400 block uppercase">
                                    sketch file: edward_gavigan_portrait.jpg
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4">
                    CHAPTER TWO: LONDON * BOOK TWO: THE PENHEW FOUNDATION
                </div>
            </div>

            {/* ==================== PAGE 46 ==================== */}
            <div
                id="masks-page-46"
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
                        London
                    </span>
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        46
                    </span>
                </div>

                {/* Content */}
                <div className="space-y-8 flex-grow">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 font-serif text-xs text-stone-900 leading-relaxed text-justify">
                        <div className="space-y-4">
                            <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                                SURVEILLANCE
                            </h3>
                            <p>
                                The building is watched by private guards at
                                night. Breaking in requires stealth and
                                lockpicking, but rewards the investigators with
                                valuable clues. If investigators tail the
                                guards, they find they are fanatical cultists
                                dressed in rough warehouse garb.
                            </p>

                            <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                                THE PENHEW FOUNDATION BUILDING
                            </h3>
                            <p>
                                Constructed in 1890, the building is made of
                                heavy grey stone, with iron-barred windows on
                                the ground floor and stout oak doors. Inside,
                                the floors are dark mahogany and the walls are
                                paneled in walnut.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <div className="border border-stone-400 bg-stone-50 p-4 space-y-2 rounded shadow-inner">
                                <span className="font-mono text-[9px] uppercase tracking-wider text-stone-600 block font-bold text-center">
                                    BLUEPRINT: FOUNDATION BUILDINGS
                                </span>
                                <div className="h-48 bg-[#EFECE3] border border-stone-300 relative p-2 font-mono text-[7.5px] text-stone-700 select-none uppercase">
                                    <div className="grid grid-cols-2 gap-4 h-full">
                                        {/* First floor schematic */}
                                        <div className="border border-stone-400 p-1 flex flex-col justify-between bg-white/70">
                                            <span className="font-bold border-b border-stone-300 text-center pb-0.5 block">
                                                FIRST FLOOR
                                            </span>
                                            <div className="space-y-1 text-center py-2">
                                                <div>[FOYER]</div>
                                                <div className="border border-dashed border-stone-400 py-1 font-bold text-red-700 bg-white">
                                                    EXHIBIT HALL
                                                </div>
                                                <div>[OFFICES]</div>
                                            </div>
                                            <span className="text-[6px] text-center">
                                                MAIN ENTRANCE
                                            </span>
                                        </div>

                                        {/* Second floor schematic */}
                                        <div className="border border-stone-400 p-1 flex flex-col justify-between bg-white/70">
                                            <span className="font-bold border-b border-stone-300 text-center pb-0.5 block">
                                                SECOND FLOOR
                                            </span>
                                            <div className="space-y-1 text-center py-2">
                                                <div>[LIBRARY]</div>
                                                <div className="border border-dashed border-stone-400 py-1 font-bold bg-white">
                                                    RESEARCH LAB
                                                </div>
                                                <div className="text-red-700 font-bold">
                                                    GAVIGAN'S OFFICE
                                                </div>
                                            </div>
                                            <span className="text-[6px] text-center">
                                                STAIRWELL ACCESS
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <span className="font-mono text-[8px] text-stone-400 block text-center uppercase">
                                    figure 3.2 * multi-floor architectural
                                    layout
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4">
                    CHAPTER TWO: LONDON * BOOK TWO: THE PENHEW FOUNDATION
                </div>
            </div>

            {/* ==================== PAGE 47 ==================== */}
            <div
                id="masks-page-47"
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
                        47
                    </span>
                    <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-black">
                        London
                    </span>
                </div>

                {/* Content */}
                <div className="space-y-6 flex-grow">
                    <p className="font-serif text-xs text-stone-900 text-justify leading-relaxed">
                        they can tail the lorry that regularly delivers heavy
                        wooden crates to the basement. These crates are shipped
                        from New York and Cairo and contain occult artifacts,
                        cult robes, and alchemical ingredients.
                    </p>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 font-serif text-xs text-stone-900 leading-relaxed text-justify">
                        <div className="space-y-4">
                            <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                                FOUNDATION STAFF
                            </h3>
                            <p>
                                Consists of several young, naive researchers,
                                two secretaries, and three surly warehouse
                                workers who are secret cult members and assist
                                in moving the crates under the cover of night.
                            </p>

                            <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                                THE EXHIBIT HALL
                            </h3>
                            <p>
                                Filled with glass display cases containing mummy
                                cases, canopic jars, ancient papyri, and a
                                life-sized bronze statue of a Black Pharaoh that
                                exerts a strange, hypnotic influence over
                                visitors who stare at it for too long.
                            </p>

                            <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                                THE MAIN FLOOR
                            </h3>
                            <p>
                                The public area of the foundation, open from 9
                                AM to 5 PM, where researchers can consult
                                standard Egyptian historical records.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <div className="border border-stone-400 bg-stone-50 p-4 space-y-2 rounded shadow-inner">
                                <span className="font-mono text-[9px] uppercase tracking-wider text-stone-600 block font-bold text-center">
                                    SCHEMATIC: THE BASEMENT VAULTS
                                </span>
                                <div className="h-44 bg-[#EFECE3] border border-stone-300 relative flex items-center justify-center font-mono text-[7.5px] text-stone-700 select-none uppercase">
                                    {/* CSS vector basement map */}
                                    <div className="absolute inset-2 border border-dashed border-stone-400 p-2 grid grid-cols-3 gap-2">
                                        <div className="border border-stone-400 p-1 bg-white/80 space-y-1">
                                            <div className="font-bold border-b border-stone-300">
                                                UTILITY
                                            </div>
                                            <div>COAL BIN</div>
                                            <div className="text-red-700 font-bold">
                                                COAL SHUTE
                                            </div>
                                            <div>FURNACE</div>
                                        </div>
                                        <div className="border border-stone-400 p-1 bg-white/80 space-y-1 text-center flex flex-col justify-center">
                                            <div className="font-bold border-b border-stone-300">
                                                STORAGE
                                            </div>
                                            <div>USELESS CRATES</div>
                                            <div>CRAWL SPACE</div>
                                            <div className="border border-stone-400 py-0.5 bg-stone-200">
                                                LOW WALL
                                            </div>
                                        </div>
                                        <div className="border border-stone-400 p-1 bg-red-50 space-y-1">
                                            <div className="font-bold border-b border-stone-300 text-red-800">
                                                SECRET
                                            </div>
                                            <div className="border-2 border-red-700 bg-white p-1 font-bold text-center text-red-700 text-[6.5px]">
                                                GAVIGAN'S SECRET ROOM
                                            </div>
                                            <div className="text-[6px]">
                                                TRAPDOOR TO ABOVE
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <span className="font-mono text-[8px] text-stone-400 block text-center uppercase">
                                    figure 3.3 * basement floor plan layout
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4">
                    CHAPTER TWO: LONDON * BOOK TWO: THE PENHEW FOUNDATION
                </div>
            </div>

            {/* ==================== PAGE 48 ==================== */}
            <div
                id="masks-page-48"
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
                        London
                    </span>
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        48
                    </span>
                </div>

                {/* Content */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 flex-grow font-serif text-xs text-stone-900 leading-relaxed text-justify">
                    <div className="space-y-4">
                        <p>
                            The false brick wall can be forced manually (STR 50)
                            or by locating the secret lever hidden inside the
                            coal bin. Inside is a small, cold chamber lined with
                            stone tiles and decorated with alchemical equipment.
                        </p>

                        <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                            THE SECRET ROOM
                        </h3>
                        <p>
                            This is Gavigan's private sanctuary. It contains a
                            stone altar, several locked chests, and a massive
                            mahogany bookcase.
                        </p>

                        <ul className="space-y-3 font-serif text-xs">
                            <li className="border-l-2 border-red-700 pl-3">
                                <strong className="font-sans text-[10px] uppercase font-bold text-black block">
                                    ARTWORK
                                </strong>
                                The walls are decorated with grotesque,
                                disturbing paintings of cosmic horrors,
                                depicting a giant, faceless entity with a single
                                red tentacle for a face.
                            </li>
                            <li className="border-l-2 border-red-700 pl-3">
                                <strong className="font-sans text-[10px] uppercase font-bold text-black block">
                                    THE BLOATED WOMAN
                                </strong>
                                A carved ivory statue of a massive, multi-limbed
                                female figure with tentacles. This is
                                Nyarlathotep's Shanghai aspect.
                            </li>
                            <li className="border-l-2 border-red-700 pl-3">
                                <strong className="font-sans text-[10px] uppercase font-bold text-black block">
                                    THE BLUESTONE CTHULHU
                                </strong>
                                A six-inch statue of Cthulhu made of an unknown,
                                oily blue stone. Touching it causes a cold,
                                tingling sensation and a mild headache (0/1
                                SAN).
                            </li>
                            <li className="border-l-2 border-red-700 pl-3">
                                <strong className="font-sans text-[10px] uppercase font-bold text-black block">
                                    THE BOOKCASE
                                </strong>
                                Contains hundreds of rare occult volumes,
                                including books of hieroglyphs and letters from
                                other regional cult leaders.
                            </li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                            THE SCROLLS
                        </h3>
                        <p>
                            Investigators who examine the bookcase find five
                            scrolls written on brittle papyrus:
                        </p>

                        <div className="border border-stone-400 bg-white p-3 space-y-2 shadow-sm font-mono text-[9px]">
                            <span className="font-sans font-black text-[10px] text-black uppercase block border-b border-stone-200 pb-0.5 text-center">
                                OCCULT MANUSCRIPT LOG
                            </span>
                            <ol className="list-decimal list-inside space-y-1 text-[8.5px] text-stone-800">
                                <li>
                                    <strong>Summon Byakhee</strong> (written in
                                    Egyptian hieroglyphs)
                                </li>
                                <li>
                                    <strong>
                                        Summon Hunting Horror of Nyarlathotep
                                    </strong>{' '}
                                    (Egyptian hieroglyphs)
                                </li>
                                <li>
                                    <strong>Bind Dimensional Shambler</strong>{' '}
                                    (written in Arabic)
                                </li>
                                <li>
                                    <strong>Dread Curse of Azathoth</strong>{' '}
                                    (written in Arabic)
                                </li>
                                <li>
                                    <strong>Send Dreams</strong> (written in
                                    Arabic)
                                </li>
                            </ol>
                        </div>

                        <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1 mt-6">
                            STORAGE CONTAINERS
                        </h3>
                        <ul className="space-y-3 font-serif text-xs">
                            <li className="border-l-2 border-red-700 pl-3">
                                <strong className="font-sans text-[10px] uppercase font-bold text-black block">
                                    SMALL ORNATE CHEST
                                </strong>
                                A locked iron chest containing GBP 500 in
                                British banknotes and several letters from Omar
                                Shakti in Cairo detailing the Carlyle
                                sacrifices.
                            </li>
                            <li className="border-l-2 border-red-700 pl-3">
                                <strong className="font-sans text-[10px] uppercase font-bold text-black block">
                                    SMALL STONE JAR
                                </strong>
                                Contains a strange, grey powder. If thrown into
                                a fire, it creates a thick, greenish smoke that
                                summons a Dimensional Shambler.
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4">
                    CHAPTER TWO: LONDON * BOOK TWO: THE PENHEW FOUNDATION
                </div>
            </div>

            {/* ==================== PAGE 49 ==================== */}
            <div
                id="masks-page-49"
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
                        49
                    </span>
                    <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-black">
                        London
                    </span>
                </div>

                {/* Content */}
                <div className="space-y-8 flex-grow">
                    {/* Title block */}
                    <div className="text-center max-w-2xl mx-auto space-y-2">
                        <span className="font-mono text-xs uppercase tracking-widest text-stone-500 font-bold">
                            THE SOHO CANVAS
                        </span>
                        <h2 className="font-serif text-3xl md:text-5xl font-black text-stone-900 tracking-tight uppercase leading-none">
                            A SERPENT IN SOHO
                        </h2>
                        <div className="h-1 w-24 bg-red-700 mx-auto"></div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 font-serif text-xs text-stone-900 leading-relaxed text-justify">
                        <div className="space-y-4">
                            <p className="first-letter:float-left first-letter:text-5xl first-letter:font-black first-letter:mr-2">
                                Jackson Elias noticed the lead - he was lucky
                                not to have followed up on it! In retracing his
                                steps, the investigators expose themselves to a
                                cold intelligence of dangerous strength. Miles
                                Shipley, a painter of terrifying canvases, has
                                fallen completely under the sway of a Serpent
                                Person masquerading as his mother.
                            </p>

                            <div className="border border-stone-400 bg-white p-4 space-y-3 shadow-sm">
                                <span className="font-sans font-black text-[10px] text-black uppercase tracking-widest block text-center border-b border-stone-300 pb-1">
                                    ITEM. A news story from The (London) Scoop
                                </span>
                                <p className="font-serif italic text-[11px] leading-relaxed text-stone-800">
                                    "Another body has been found in the alleys
                                    of Soho, completely drained of blood.
                                    Scotland Yard is baffled. Residents report
                                    hearing strange slithering sounds and a low,
                                    musical whistling during the dead of
                                    night..."
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                                THE HOUSE IN HOLBEIN MEWS
                            </h3>
                            <p>
                                This is the home and studio of Miles Shipley, an
                                eccentric, reclusive painter whose canvases are
                                filled with horrific, surreal scenes. It is a
                                quiet, narrow mews tucked away in Soho, behind a
                                row of respectable shops.
                            </p>

                            <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                                BREAKING AND ENTERING
                            </h3>
                            <p>
                                The house is a two-story brick building in a
                                quiet residential alley. It has a small front
                                yard and a locked back door. Breaking in
                                requires stealth and lockpicking, but rewards
                                the investigators with Miles' terrible studio
                                and his mother's basement lair.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4">
                    CHAPTER TWO: LONDON * BOOK THREE: THE HOUSE IN HOLBEIN MEWS
                </div>
            </div>

            {/* ==================== PAGE 50 ==================== */}
            <div
                id="masks-page-50"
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
                        London
                    </span>
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        50
                    </span>
                </div>

                {/* Content */}
                <div className="space-y-6 flex-grow">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 font-serif text-xs text-stone-900 leading-relaxed text-justify">
                        <div className="space-y-4">
                            <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                                KNOCKING AT THE DOOR
                            </h3>
                            <p>
                                Miles Shipley answers the door. He is a nervous,
                                twitchy man in his late 30s, with
                                paint-splattered clothes and wild eyes. He is
                                hostile to intruders but can be persuaded to
                                show his art if praised. He is highly defensive
                                about his elderly mother who lives upstairs.
                            </p>

                            {/* News Clipping Box */}
                            <div className="border border-stone-400 bg-white p-4 space-y-2 shadow-md font-serif text-[10.5px]">
                                <span className="font-sans font-bold text-[8.5px] text-stone-500 uppercase tracking-widest block text-center border-b border-stone-300 pb-1">
                                    NYARLATHOTEP PAPERS #25
                                </span>
                                <h4 className="font-sans font-black text-xs text-center uppercase tracking-wide">
                                    SHOCKING CANVASES BRING RECOGNITION
                                </h4>
                                <p className="italic text-stone-700 leading-relaxed">
                                    "Local Artist's Monstrous Scenes Mock
                                    'Surrealists'. Miles Shipley's latest
                                    exhibition has shocked London's art world.
                                    His canvases depict alien landscapes,
                                    massive cities built on strange angles, and
                                    writhing, tentacled nightmares that
                                    witnesses describe as physically sickening
                                    to look upon..."
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                                WATCHING THE SHIPLEY HOUSE
                            </h3>
                            <p>
                                Investigators who watch the house at night will
                                see a strange, slithering shadow pass behind the
                                second-floor windows. At 2 AM, the music of a
                                strange wooden flute begins to drift from the
                                garret, carrying an unsettling, alien melody.
                            </p>

                            <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                                THE GARRET
                            </h3>
                            <p>
                                Miles' painting studio on the top floor, crowded
                                with canvas, oils, and easel. The air smells
                                strongly of turpentine and something rotten.
                                Several unfinished paintings depict the fogs of
                                London peeling back to reveal gargantuan
                                reptilian creatures.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4">
                    CHAPTER TWO: LONDON * BOOK THREE: THE HOUSE IN HOLBEIN MEWS
                </div>
            </div>

            {/* ==================== PAGE 52 ==================== */}
            <div
                id="masks-page-52"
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
                        52
                    </span>
                    <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-black">
                        London
                    </span>
                </div>

                {/* Content */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 flex-grow font-serif text-xs text-stone-900 leading-relaxed text-justify">
                    <div className="space-y-4">
                        <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                            THE PAINTING IN THE CLOSET
                        </h3>
                        <p>
                            Concealed behind a heavy canvas in a closet is a
                            painting of a beautiful, scaled serpent woman with
                            Bertha Shipley's face. Touching the painting
                            triggers a severe chill and a loss of 0/1 SAN.
                        </p>

                        <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                            UPSTAIRS
                        </h3>
                        <p>
                            Contains Miles' bedroom and a locked spare room. The
                            spare room is empty except for a large, circular rug
                            covering a trapdoor.
                        </p>

                        <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                            THE GROUND FLOOR
                        </h3>
                        <p>
                            Consists of a parlor, kitchen, and dining room. The
                            rooms are dusty, messy, and neglected, filled with
                            dried paint tins and half-eaten meals.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                            THE BASEMENT
                        </h3>
                        <p>
                            Accessible via the kitchen trapdoor. This is where
                            Bertha Shipley (Ssathasaa) resides. It is damp,
                            dark, and smells of reptile musk and decay.
                        </p>

                        <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                            ABOUT SSATHASAA
                        </h3>
                        <p>
                            Bertha Shipley is actually a semi-immortal Serpent
                            Person who has lived in London for centuries, using
                            her magical powers of illusion to appear as Miles'
                            elderly mother. She feeds on the blood of the
                            victims Miles traps in Soho and uses her poison to
                            keep Miles in a state of permanent sanity-warped
                            submissiveness.
                        </p>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4">
                    CHAPTER TWO: LONDON * BOOK THREE: THE HOUSE IN HOLBEIN MEWS
                </div>
            </div>

            {/* ==================== PAGE 53 ==================== */}
            <div
                id="masks-page-53"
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
                        London
                    </span>
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        53
                    </span>
                </div>

                {/* Content */}
                <div className="space-y-6 flex-grow">
                    <p className="font-serif text-xs text-stone-900 text-justify leading-relaxed">
                        create a gate through which she can escape back to the
                        prehistoric depths or contact her subterranean masters.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-mono text-[9px] text-stone-800">
                        <div className="border border-stone-300 bg-white p-3 space-y-2 shadow-sm">
                            <span className="font-sans font-black text-[9.5px] text-black uppercase tracking-wider block border-b border-stone-200 pb-1">
                                SSATHASAA, semi-immortal Serpent Priestess
                            </span>
                            <div className="grid grid-cols-3 gap-1">
                                <div>STR 18</div>
                                <div>CON 19</div>
                                <div>SIZ 15</div>
                                <div>INT 18</div>
                                <div>POW 22</div>
                                <div>DEX 13</div>
                                <div className="col-span-3">
                                    HP 17 | Armor: 2-point scales
                                </div>
                            </div>
                            <p className="text-[8.5px] leading-normal pt-1 text-stone-600">
                                <strong>Weapons:</strong> Bite 55% (1D8 + POT 18
                                poison), Dagger 45% (1D4+DB)
                                <br />
                                <strong>Spells:</strong> Create Gate, Illusion
                                of Human Face, Summon/Bind Shambler, Mental
                                Suggestion, Send Dreams
                                <br />
                                <strong>Skills:</strong> Cthulhu Mythos 60%,
                                Occult 55%, Chemistry 40%, Spot Hidden 50%
                            </p>
                        </div>

                        <div className="border border-stone-300 bg-white p-3 space-y-2 shadow-sm">
                            <span className="font-sans font-black text-[9.5px] text-black uppercase tracking-wider block border-b border-stone-200 pb-1">
                                MILES SHIPLEY, age 37, Insane Painter
                            </span>
                            <div className="grid grid-cols-3 gap-1">
                                <div>STR 12</div>
                                <div>CON 11</div>
                                <div>SIZ 13</div>
                                <div>APP 11</div>
                                <div>INT 13</div>
                                <div>POW 9</div>
                                <div>DEX 12</div>
                                <div>EDU 10</div>
                                <div>HP 12</div>
                            </div>
                            <p className="text-[8.5px] leading-normal pt-1 text-stone-600">
                                <strong>Damage Bonus:</strong> +1D4
                                <br />
                                <strong>Weapons:</strong> Palette Knife 40%
                                (1D4+DB), Fist 50% (1D3)
                                <br />
                                <strong>Skills:</strong> Art (Painting) 85%,
                                Cthulhu Mythos 12%, Hide 35%, Listen 40%
                            </p>
                        </div>
                    </div>

                    {/* Derbyshire Monster Title Block */}
                    <div className="border-t-2 border-black pt-6 text-center max-w-2xl mx-auto space-y-2">
                        <span className="font-mono text-xs uppercase tracking-widest text-stone-500 font-bold">
                            THE PEAK DISTRICT HORROR
                        </span>
                        <h3 className="font-serif text-2xl md:text-3xl font-black text-stone-900 tracking-tight uppercase leading-none">
                            THE DERBYSHIRE MONSTER
                        </h3>
                        <div className="h-0.5 w-16 bg-red-700 mx-auto"></div>
                    </div>

                    <p className="font-serif italic text-[11px] text-center text-stone-700 max-w-3xl mx-auto leading-relaxed">
                        Gruesome monsters and horrible screams haunt a
                        once-cheerful English country village. The authorities
                        are baffled. Should the investigators take a hand, make
                        new allies, and put matters right, or run from the
                        terrors of the night?
                    </p>

                    <div className="space-y-2 font-serif text-xs text-stone-900 leading-relaxed text-justify">
                        <h4 className="font-sans font-black text-[10px] uppercase text-black tracking-wide">
                            REACHING LESSER-EDALE
                        </h4>
                        <p>
                            The investigators can take a train from London's St.
                            Pancras station to the remote Derbyshire village of
                            Lesser-Edale, a journey of three hours. This
                            provides a temporary escape from the claustrophobic
                            alleys of Soho, only to plunge them into the dark
                            folklore of the English moors.
                        </p>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4">
                    CHAPTER TWO: LONDON * BOOK FOUR: THE DERBYSHIRE MONSTER
                </div>
            </div>

            {/* ==================== PAGE 54 ==================== */}
            <div
                id="masks-page-54"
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
                        54
                    </span>
                    <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-black">
                        London
                    </span>
                </div>

                {/* Content */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 flex-grow font-serif text-xs text-stone-900 leading-relaxed text-justify">
                    <div className="space-y-4">
                        <p>
                            hours to arrive in Lesser-Edale, a picturesque but
                            gloomy village nestled in a deep valley, surrounded
                            by barren, fog-covered moors.
                        </p>

                        <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                            LESSER-EDALE
                        </h3>
                        <p>
                            Consists of a dozen stone cottages, a small church,
                            a public house (The Black Bull), and a police
                            station. The villagers are suspicious of outsiders
                            and refuse to speak of "the monster" that kills
                            their livestock at night.
                        </p>

                        <div className="border border-stone-400 bg-white p-4 space-y-2 rounded shadow-sm text-center">
                            <span className="font-mono text-[9px] uppercase tracking-wider text-stone-500 block font-bold">
                                LOCAL CONSTABULARY
                            </span>
                            <div className="h-40 bg-stone-100 border border-stone-300 flex flex-col items-center justify-center p-4">
                                <span className="text-stone-400 text-5xl mb-2"></span>
                                <span className="font-serif font-black text-xs text-stone-800 uppercase tracking-wide">
                                    CONSTABLE TUMWELL
                                </span>
                                <p className="font-serif italic text-[10px] text-stone-500 max-w-xs mt-1">
                                    "Hubert Tumwell is deeply out of his depth
                                    with the monstrous events."
                                </p>
                            </div>
                            <span className="font-mono text-[8px] text-stone-400 block uppercase">
                                sketch file: constable_tumwell.jpg
                            </span>
                        </div>
                    </div>

                    <div className="space-y-4">
                        {/* News Clipping Box */}
                        <div className="border border-stone-400 bg-white p-4 space-y-2 shadow-md font-serif text-[10.5px]">
                            <span className="font-sans font-bold text-[8.5px] text-stone-500 uppercase tracking-widest block text-center border-b border-stone-300 pb-1">
                                NYARLATHOTEP PAPERS #26
                            </span>
                            <h4 className="font-sans font-black text-xs text-center uppercase tracking-wide text-red-800">
                                POLICE BAFFLED BY MONSTROUS MURDERS!
                            </h4>
                            <p className="italic text-stone-700 leading-relaxed">
                                "Inhuman Killer Shot But Still Alive? The
                                village of Lesser-Edale remains paralyzed by
                                fear. Three sheep were found mutilated on the
                                moors, and farmhand James Gowan was found torn
                                to shreds. A local hunter claims he shot the
                                beast twice with his rifle, but it simply shook
                                off the wounds and vanished into the fog..."
                            </p>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4">
                    CHAPTER TWO: LONDON * BOOK FOUR: THE DERBYSHIRE MONSTER
                </div>
            </div>

            {/* ==================== PAGE 55 ==================== */}
            <div
                id="masks-page-55"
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
                        London
                    </span>
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        55
                    </span>
                </div>

                {/* Content */}
                <div className="space-y-6 flex-grow font-serif text-xs text-stone-900 text-justify leading-relaxed">
                    <p>
                        declares that the Labour party and modern atheism are to
                        blame for the tragedy, while the police believe a wild
                        animal escaped from a traveling circus.
                    </p>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div className="space-y-4">
                            <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                                THE CURSE OF THE VANES
                            </h3>
                            <p>
                                The Vane family of Castle Plum has been cursed
                                for generations. Every first-born child is born
                                with a terrible deformity that eventually
                                transforms them into a bloodthirsty, wolf-like
                                beast when they approach adulthood. The family
                                hides this curse within their castle walls.
                            </p>

                            {/* What's in a Vane Box */}
                            <div className="border-2 border-stone-800 bg-[#FAF7EF] p-4 space-y-2 shadow-sm relative">
                                <span className="font-mono text-[7px] text-stone-500 absolute top-2 right-2">
                                    FAMILY FOLKLORE
                                </span>
                                <div className="font-serif font-black text-[10px] uppercase tracking-wider text-stone-900 border-b border-stone-400 pb-0.5">
                                    WHAT'S IN A VANE?
                                </div>
                                <p className="font-serif text-[10px] text-stone-800 leading-relaxed">
                                    The family curse is hereditary and magical,
                                    dating back to Sir Hugo Vane who made a pact
                                    with Nyarlathotep in the 17th century. To
                                    keep the curse secret, the family pays heavy
                                    hush-money to local constables.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                                A VISIT TO CASTLE PLUM
                            </h3>
                            <p>
                                Castle Plum is a crumbling medieval fortress
                                situated on a high hill overlooking the village.
                                It is home to Sir Arthur Vane and his two
                                children, Lawrence and Eloise. Sir Arthur is a
                                proud, defensive aristocrat who treats all
                                investigators with extreme hostility.
                            </p>

                            <div className="grid grid-cols-2 gap-4 text-center">
                                <div className="border border-stone-300 bg-white p-2 text-[9.5px]">
                                    <span className="text-xl"></span>
                                    <div className="font-serif font-black mt-1">
                                        SIR ARTHUR VANE
                                    </div>
                                    <span className="font-mono text-[7px] text-stone-500">
                                        KNIGHT OF THE REALM
                                    </span>
                                </div>
                                <div className="border border-stone-300 bg-white p-2 text-[9.5px]">
                                    <span className="text-xl"></span>
                                    <div className="font-serif font-black mt-1">
                                        LAWRENCE VANE
                                    </div>
                                    <span className="font-mono text-[7px] text-stone-500">
                                        HEIR TO THE CURSE
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4">
                    CHAPTER TWO: LONDON * BOOK FOUR: THE DERBYSHIRE MONSTER
                </div>
            </div>
        </div>
    )
}
