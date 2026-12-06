import React from 'react'

export default function KenyaChapterView() {
    return (
        <div id="masks-kenya-container" className="space-y-24 select-text">
            {/* ==================== PAGE 108 ==================== */}
            <div
                id="masks-page-108"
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
                        Kenya
                    </span>
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        108
                    </span>
                </div>

                {/* Content */}
                <div className="space-y-12 flex-grow">
                    {/* Chapter Title block */}
                    <div className="text-center max-w-2xl mx-auto space-y-4">
                        <span className="font-mono text-xs uppercase tracking-widest text-stone-500 font-bold">
                            CHAPTER FOUR
                        </span>
                        <h2 className="font-serif text-5xl md:text-7xl font-black text-stone-900 tracking-tighter uppercase leading-none">
                            KENYA
                        </h2>
                        <div className="h-1.5 w-32 bg-red-700 mx-auto"></div>
                    </div>

                    <p className="font-serif italic text-sm text-center text-stone-700 max-w-3xl mx-auto">
                        wherein investigators cross the East African highlands,
                        search the crowded streets of Nairobi, and brave the
                        shadow of the Rift Valley to confront the Cult of the
                        Bloody Tongue.
                    </p>

                    {/* Kenya Map Layout */}
                    <div className="border border-stone-400 bg-[#FAF8F5] p-6 space-y-4 rounded shadow-inner">
                        <h3 className="font-serif text-lg font-black text-stone-900 border-b border-stone-300 pb-1 text-center uppercase tracking-wide">
                            KENYA COLONY & RIFT VALLEY -- PLOT POINTS
                        </h3>

                        <div className="relative w-full border border-stone-300 bg-[#EFECE3] p-4 text-center overflow-hidden h-[360px] flex flex-col justify-between">
                            <div className="text-stone-800 font-serif font-bold text-xs tracking-widest uppercase py-2">
                                EAST AFRICA INVESTIGATION GRID * 1925
                            </div>

                            <div className="relative flex-grow flex items-center justify-center font-mono text-[9px] text-stone-700 select-none">
                                <svg
                                    className="absolute inset-0 w-full h-full text-stone-400 opacity-80"
                                    viewBox="0 0 800 240"
                                    preserveAspectRatio="none">
                                    <path
                                        d="M0,120 Q400,100 800,140"
                                        fill="none"
                                        stroke="#D3CFC3"
                                        strokeWidth="12"
                                    />
                                    <path
                                        d="M300,0 L350,120 L400,240"
                                        fill="none"
                                        stroke="#C0B0A0"
                                        strokeWidth="2"
                                        strokeDasharray="6,6"
                                    />
                                    <circle
                                        cx="350"
                                        cy="120"
                                        r="40"
                                        fill="none"
                                        stroke="#908B7A"
                                        strokeWidth="1"
                                        strokeDasharray="3,3"
                                    />
                                </svg>

                                {/* Plot Targets */}
                                <div className="absolute top-[20px] left-[15%] bg-stone-950 text-white px-2 py-0.5 rounded border border-stone-600 shadow text-[8px] z-10">
                                    Mombasa (Port of Arrival)
                                </div>
                                <div className="absolute top-[80px] left-[35%] bg-stone-950 text-white px-2 py-0.5 rounded border border-stone-600 shadow text-[8px] z-10">
                                    Nairobi (Nairobi Star & Colony Contacts)
                                </div>
                                <div className="absolute top-[130px] left-[45%] bg-stone-950 text-white px-2 py-0.5 rounded border border-stone-600 shadow text-[8px] z-10">
                                    The Game Lodge (Carlyle Basecamp)
                                </div>
                                <div className="absolute top-[175px] left-[55%] bg-stone-950 text-white px-2 py-0.5 rounded border border-stone-600 shadow text-[8px] z-10">
                                    Ndovu Village & Old Bundari
                                </div>
                                <div className="absolute top-[200px] left-[70%] bg-stone-950 text-white px-2 py-0.5 rounded border border-stone-600 shadow text-[8px] z-10">
                                    Mountain of the Black Wind
                                </div>
                            </div>

                            <div className="flex justify-between items-end border-t border-stone-300 pt-2 font-serif italic text-[10px] text-stone-500">
                                <span>
                                    [Tracing the ill-fated safari from the port
                                    of Mombasa deep into the highlands of the
                                    Kikuyu territory]
                                </span>
                                <span className="font-mono not-italic text-[8px] border border-stone-400 px-2 uppercase font-semibold">
                                    FIG 5.1 * KENYA COLONY
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Chapter Quote */}
                    <div className="border-l-4 border-red-700 pl-6 py-4 italic font-serif text-xs text-stone-800 bg-[#FAF8F0] max-w-3xl mx-auto">
                        "The wind on the mountain has a voice. It does not
                        whisper of clouds or rain, but of the giant black god
                        that steps between the peaks, leaving nothing but dust
                        and screams in its wake."
                        <span className="block not-italic font-mono text-[10px] font-bold text-stone-900 uppercase mt-2">
                            -- KIKUYU ELDER WITNESS ACCOUNT
                        </span>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4">
                    CHAPTER FOUR: KENYA * BOOK ONE: THE HIGHLAND TRAGEDY
                </div>
            </div>

            {/* ==================== PAGE 110 ==================== */}
            <div
                id="masks-page-110"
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
                        110
                    </span>
                    <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-black">
                        Kenya
                    </span>
                </div>

                {/* Content */}
                <div className="space-y-6 flex-grow">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 font-serif text-xs text-stone-900 leading-relaxed text-justify">
                        <div className="space-y-4">
                            <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                                THE CULT OF THE BLOODY TONGUE
                            </h3>
                            <p className="first-letter:float-left first-letter:text-5xl first-letter:font-black first-letter:mr-2">
                                The cult represents one of the oldest and most
                                violent branches of Nyarlathotep's global
                                network. Originating in East Africa, its
                                practitioners worship the god as the "Bloody
                                Tongue," a towering giant whose head is replaced
                                by a single, writhing crimson tentacle. They
                                conduct nocturnal sacrifices beneath the stars,
                                tearing out the hearts of victims to feed their
                                dark god.
                            </p>
                            <p>
                                In Kenya, the cult is led by M'Weru, a
                                mysterious Kikuyu priestess who has seduced key
                                imperial officials and orchestrated the
                                slaughter of the Carlyle Expedition safari.
                                Under her influence, the cult controls several
                                high-altitude villages and holds absolute
                                dominion over the Mountain of the Black Wind.
                            </p>

                            {/* Cult Box */}
                            <div className="border-2 border-stone-800 bg-[#FAF7EF] p-4 space-y-2 shadow-sm relative">
                                <span className="font-mono text-[7px] text-stone-500 absolute top-2 right-2">
                                    KENYA SECTOR Dossier
                                </span>
                                <div className="flex items-center gap-3 border-b border-stone-400 pb-1">
                                    <span className="text-xl"></span>
                                    <div className="font-serif font-black text-[10px] uppercase tracking-wider text-stone-900">
                                        CULT OF THE BLOODY TONGUE (KENYA)
                                    </div>
                                </div>
                                <p className="font-serif text-[10px] text-stone-800 leading-relaxed">
                                    The primary operations base of the Bloody
                                    Tongue lies within the Rift Valley. Here,
                                    hundreds of cultists gather to conduct blood
                                    rites on the nights of the new moon. They
                                    use sacred daggers with jagged handles and
                                    communicate across the plains using
                                    rhythmically encoded drums. They seek the
                                    blood of the righteous to open the portal
                                    for the Spawn of Nyarlathotep.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                                ORGANIZATIONAL STRUCTURE
                            </h3>
                            <p>
                                The cult is structured into rigid cells to
                                prevent total exposure. In Nairobi, they run a
                                smuggling operation that exports sacred relics
                                and imports weapons for Kikuyu insurgents. Their
                                local networks are protected by corrupt police
                                officers who deflect official inquiries.
                            </p>
                            <table className="w-full border-collapse border border-stone-400 font-mono text-[9px] mt-2">
                                <thead>
                                    <tr className="bg-stone-200">
                                        <th className="border border-stone-400 p-1.5 text-left">
                                            RANK
                                        </th>
                                        <th className="border border-stone-400 p-1.5 text-left">
                                            IDENTIFIER
                                        </th>
                                        <th className="border border-stone-400 p-1.5 text-left">
                                            FUNCTION
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td className="border border-stone-400 p-1.5 font-bold">
                                            The Tongue
                                        </td>
                                        <td className="border border-stone-400 p-1.5">
                                            M'Weru
                                        </td>
                                        <td className="border border-stone-400 p-1.5">
                                            Direct link to the Crawling Chaos
                                        </td>
                                    </tr>
                                    <tr className="bg-stone-50">
                                        <td className="border border-stone-400 p-1.5 font-bold">
                                            The Teeth
                                        </td>
                                        <td className="border border-stone-400 p-1.5">
                                            Cult Assassins
                                        </td>
                                        <td className="border border-stone-400 p-1.5">
                                            Infiltrate and silence investigators
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="border border-stone-400 p-1.5 font-bold">
                                            The Throat
                                        </td>
                                        <td className="border border-stone-400 p-1.5">
                                            Highland Shamans
                                        </td>
                                        <td className="border border-stone-400 p-1.5">
                                            Orchestrate sacrifices and drums
                                        </td>
                                    </tr>
                                    <tr className="bg-stone-50">
                                        <td className="border border-stone-400 p-1.5 font-bold">
                                            The Breath
                                        </td>
                                        <td className="border border-stone-400 p-1.5">
                                            Initiate Cultists
                                        </td>
                                        <td className="border border-stone-400 p-1.5">
                                            Logistical security and labor
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                            <p className="text-[10px] text-stone-500 italic mt-1 text-center">
                                Table 5.1 * Cult cell hierarchy in the East
                                African sector
                            </p>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4">
                    CHAPTER FOUR: KENYA * BOOK ONE: THE HIGHLAND TRAGEDY
                </div>
            </div>

            {/* ==================== PAGE 113 ==================== */}
            <div
                id="masks-page-113"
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
                        Kenya
                    </span>
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        113
                    </span>
                </div>

                {/* Content */}
                <div className="space-y-6 flex-grow">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 font-serif text-xs text-stone-900 leading-relaxed text-justify">
                        <div className="space-y-4">
                            <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                                NAIROBI INVESTIGATIONS
                            </h3>
                            <p className="first-letter:float-left first-letter:text-5xl first-letter:font-black first-letter:mr-2">
                                Nairobi in 1925 is a bustling city of brick and
                                corrugated iron, serving as the commercial and
                                administrative center of the British colony. As
                                investigators search for leads, they must visit
                                the offices of the <strong>Nairobi Star</strong>
                                , the local daily newspaper. The editor,
                                Johnstone Kenyatta, can provide valuable
                                insights into the political tension and the
                                tragic fate of the Carlyle Expedition.
                            </p>
                            <p>
                                Kenyatta is a thoughtful, educated man who is
                                secretly coordinating Kikuyu political
                                resistance. If investigators gain his trust, he
                                reveals that the Carlyle Expedition did not die
                                in a simple tribal massacre as reported by the
                                authorities, but was escorted into the Rift
                                Valley by cult forces under the priestess
                                M'Weru.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <div className="border border-stone-400 bg-stone-50 p-4 space-y-3 rounded shadow-inner">
                                <span className="font-mono text-[9px] uppercase tracking-wider text-stone-600 block font-bold text-center">
                                    CLIPPING: THE NAIROBI STAR * MAY 12, 1920
                                </span>
                                <div className="bg-[#FAF9F5] p-4 border border-stone-300 font-serif text-[10px] space-y-2 shadow-sm text-stone-900 leading-tight">
                                    <h4 className="font-sans font-black text-[11px] text-center border-b border-stone-400 pb-1 uppercase tracking-wide">
                                        CARLYLE Expedition ANNIHILATED!
                                    </h4>
                                    <p className="font-mono text-[8px] text-stone-500 text-center">
                                        NAIROBI SPECIAL CORRESPONDENCE
                                    </p>
                                    <p className="italic">
                                        "The government has officially confirmed
                                        the absolute slaughter of Roger
                                        Carlyle's wealthy safari in the high
                                        country. Reports indicate a brutal
                                        ambush by Kikuyu renegades. No bodies
                                        have been recovered, save for a few
                                        fragments of leather and bone near the
                                        Rift border."
                                    </p>
                                    <p className="italic">
                                        "Colonel Endicott has launched a
                                        punitive military raid into the
                                        neighboring hills. Nairobi residents are
                                        warned to stay within city limits after
                                        dark until security is restored."
                                    </p>
                                </div>
                                <span className="font-mono text-[8px] text-stone-400 block text-center uppercase">
                                    figure 5.2 * the nairobi star clipping
                                    archive
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4">
                    CHAPTER FOUR: KENYA * BOOK TWO: THE URBAN MAZE OF NAIROBI
                </div>
            </div>

            {/* ==================== PAGE 115 ==================== */}
            <div
                id="masks-page-115"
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
                        115
                    </span>
                    <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-black">
                        Kenya
                    </span>
                </div>

                {/* Content */}
                <div className="space-y-6 flex-grow">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 font-serif text-xs text-stone-900 leading-relaxed text-justify">
                        <div className="space-y-4">
                            <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                                OTHER COLONIAL CONTACTS
                            </h3>
                            <p className="first-letter:float-left first-letter:text-5xl first-letter:font-black first-letter:mr-2">
                                Investigators can consult several other notable
                                figures in Nairobi. Colonel Endicott, who led
                                the punitive expedition following the Carlyle
                                massacre, resides in a high-walled manor in the
                                suburbs. He is a bitter, aging soldier who is
                                haunted by the campaign. If investigators probe
                                his memories, they find that his military
                                patrols found no signs of weapon fire or
                                traditional battle at the massacre site.
                            </p>
                            <p>
                                Additionally, Inspector Henderson of the Nairobi
                                Police can share files from the official
                                inquiry. However, his records are curiously
                                incomplete; several critical files regarding the
                                autopsy of local Kikuyu guides are missing,
                                suggesting a deliberate cover-up from within the
                                colonial administration.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                                COLONIAL INQUIRY REGISTER
                            </h3>
                            <div className="border border-stone-300 p-4 bg-stone-50 space-y-3 font-mono text-[9px]">
                                <div className="border-b border-stone-200 pb-1">
                                    <strong>ITEM ID:</strong> CO-SEC-1920-A
                                    <br />
                                    <strong>CLASSIFICATION:</strong> RESTRICTED
                                    OFFICIAL USE
                                </div>
                                <div className="space-y-2">
                                    <div>
                                        <strong>1. THE SEARCH:</strong> Punitive
                                        patrols combed Hex [4, 5] for 12 days.
                                        Found standard campsite trunks smashed,
                                        contents ransacked, but no blood stains
                                        on the tents themselves.
                                    </div>
                                    <div>
                                        <strong>2. THE WITNESSES:</strong>{' '}
                                        Nearby Kikuyu villagers claimed they
                                        heard "the mountain wind crying" on the
                                        night of the event, followed by strange
                                        drums. No direct witnesses to the attack
                                        survived.
                                    </div>
                                    <div>
                                        <strong>3. THE CONCLUSION:</strong>{' '}
                                        Officially closed as a rebel guerrilla
                                        raid. Unofficial reports suspect local
                                        black magic and tribal sacrificial
                                        networks.
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4">
                    CHAPTER FOUR: KENYA * BOOK TWO: THE URBAN MAZE OF NAIROBI
                </div>
            </div>

            {/* ==================== PAGE 118 ==================== */}
            <div
                id="masks-page-118"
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
                        Kenya
                    </span>
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        118
                    </span>
                </div>

                {/* Content */}
                <div className="space-y-6 flex-grow">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 font-serif text-xs text-stone-900 leading-relaxed text-justify">
                        <div className="space-y-4">
                            <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                                TANDOOR SINGH & HIS SHOP
                            </h3>
                            <p className="first-letter:float-left first-letter:text-5xl first-letter:font-black first-letter:mr-2">
                                In the heart of Nairobi's Indian bazaar lies the
                                cluttered shop of Tandoor Singh. He is a wealthy
                                merchant who trades in ivory, spices, and exotic
                                antiquities. He also serves as a key fence for
                                the Cult of the Bloody Tongue, exporting stolen
                                Kikuyu relics to overseas buyers.
                            </p>
                            <p>
                                Singh's backroom contains a hidden ledger
                                detailing transactions with Edward Gavigan in
                                London and Ho Fung in Shanghai. Investigators
                                who search the shop can also find several cursed
                                metal daggers and a heavy iron trunk containing
                                the original field journals of Roger Carlyle.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                                LEDGER TRANSACTIONS
                            </h3>
                            <table className="w-full border-collapse border border-stone-400 font-mono text-[9px]">
                                <thead>
                                    <tr className="bg-stone-200">
                                        <th className="border border-stone-400 p-1.5 text-left">
                                            DATE
                                        </th>
                                        <th className="border border-stone-400 p-1.5 text-left">
                                            RECIPIENT
                                        </th>
                                        <th className="border border-stone-400 p-1.5 text-left">
                                            CARGO
                                        </th>
                                        <th className="border border-stone-400 p-1.5 text-right">
                                            VALUE
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td className="border border-stone-400 p-1.5">
                                            Oct 1920
                                        </td>
                                        <td className="border border-stone-400 p-1.5">
                                            Penhew Fdn (London)
                                        </td>
                                        <td className="border border-stone-400 p-1.5">
                                            3x Iron Wood Totems
                                        </td>
                                        <td className="border border-stone-400 p-1.5 text-right">
                                            GBP 450
                                        </td>
                                    </tr>
                                    <tr className="bg-stone-50">
                                        <td className="border border-stone-400 p-1.5">
                                            Feb 1922
                                        </td>
                                        <td className="border border-stone-400 p-1.5">
                                            Ho Fung (Shanghai)
                                        </td>
                                        <td className="border border-stone-400 p-1.5">
                                            Cursed Obsidian Shards
                                        </td>
                                        <td className="border border-stone-400 p-1.5 text-right">
                                            GBP 900
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="border border-stone-400 p-1.5">
                                            Jun 1924
                                        </td>
                                        <td className="border border-stone-400 p-1.5">
                                            Omar Shakti (Cairo)
                                        </td>
                                        <td className="border border-stone-400 p-1.5">
                                            12x Ritual Sarcophagi
                                        </td>
                                        <td className="border border-stone-400 p-1.5 text-right">
                                            GBP 1,200
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                            <p className="text-[10px] text-stone-500 italic mt-1 text-center">
                                Table 5.2 * Secret shipping records extracted
                                from Tandoor Singh's private files
                            </p>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4">
                    CHAPTER FOUR: KENYA * BOOK TWO: THE URBAN MAZE OF NAIROBI
                </div>
            </div>

            {/* ==================== PAGE 120 ==================== */}
            <div
                id="masks-page-120"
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
                        120
                    </span>
                    <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-black">
                        Kenya
                    </span>
                </div>

                {/* Content */}
                <div className="space-y-6 flex-grow">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 font-serif text-xs text-stone-900 leading-relaxed text-justify">
                        <div className="space-y-4">
                            <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                                THE STRIKE BLIND SPELL
                            </h3>
                            <p className="first-letter:float-left first-letter:text-5xl first-letter:font-black first-letter:mr-2">
                                This powerful, ancient tribal curse is practiced
                                exclusively by the shamans of the Bloody Tongue.
                                By chanting a series of guttural incantations
                                and crushing a dried scorpion in their bare
                                hands, they can direct a blast of invisible
                                cosmic static at an opponent within their line
                                of sight.
                            </p>
                            <p>
                                The target must succeed on a hard Pow check or
                                be struck instantly blind. The blindness is
                                accompanied by a agonizing, burning sensation
                                behind the eyes, and can only be cured by an
                                ancient antidote formulated by Old Bundari or
                                using the divine blessing of Father Kaelen in
                                Oakhaven.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <div className="border-2 border-dashed border-red-700 bg-red-50 p-6 space-y-3 shadow-inner rounded">
                                <span className="font-mono text-[9px] font-black text-red-700 uppercase tracking-widest block text-center">
                                    [!] SPELL INDEX: STRIKE BLIND (CULT VERSION)
                                </span>
                                <p className="font-serif text-[11px] text-stone-950 leading-relaxed">
                                    <strong>Cost:</strong> 12 Magic Points, 1d6
                                    Sanity Points
                                    <br />
                                    <strong>Casting Time:</strong> 1 Round
                                    <br />
                                    <strong>Range:</strong> 50 Yards
                                    <br />
                                    <strong>Effect:</strong> The caster speaks a
                                    dark phonetic word of power, forcing the
                                    targets' eyes to fill with black soot. The
                                    targets suffer absolute blindness for 24
                                    hours, and must succeed on an immediate
                                    Sanity check (1d3/1d10 loss) as they
                                    experience brief telepathic contact with the
                                    Crawling Chaos.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4">
                    CHAPTER FOUR: KENYA * BOOK THREE: THE HIGHLAND TRAGEDY
                </div>
            </div>
        </div>
    )
}
