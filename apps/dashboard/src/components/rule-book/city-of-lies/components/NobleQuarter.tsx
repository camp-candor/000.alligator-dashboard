import React from 'react'
import {
    BookOpen,
    MapPin,
    Scroll,
    Skull,
    Shield,
    Eye,
    Flame,
    Award,
    ChevronRight,
    Compass,
    ShieldCheck,
} from 'lucide-react'

export default function NobleQuarter() {
    return (
        <div className="space-y-24">
            {/* EXCLUSIVE BOOK SEPARATOR */}
            <div className="border-y-4 border-stone-900 py-6 text-center my-8 bg-stone-100 shadow-sm">
                <h2 className="font-serif text-3xl md:text-4xl font-black tracking-widest uppercase text-stone-950">
                    BOOK II * CHAPTER SIX & THE NOBLE QUARTER & APPENDIX
                </h2>
                <p className="font-mono text-xs text-stone-500 uppercase tracking-widest mt-2">
                    Verbatim Reference Archive * Comprehensive Pages 48 - 56 &
                    Outer Horizons
                </p>
            </div>

            {/* CHAPTER SIX TITLE COVER PAGE */}
            <div
                id="col-chapter-six-divider"
                className="bg-[#292524] text-[#F5F2E9] border-8 border-[#1c1917] p-12 md:p-24 relative shadow-2xl max-w-4xl mx-auto flex flex-col justify-between items-center text-center min-h-[600px] font-serif">
                <div className="border border-stone-600/30 w-full h-full absolute inset-0 m-2 pointer-events-none"></div>
                <div className="font-mono text-xs tracking-widest text-stone-400 uppercase">
                    CITY OF GREEN WALLS * THE GOVERNING SECTOR
                </div>

                <div className="space-y-6 my-auto">
                    <div className="w-16 h-16 border-2 border-[#F5F2E9] rounded-full flex items-center justify-center mx-auto mb-4">
                        <ShieldCheck className="w-8 h-8 text-[#ECE8DC]" />
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black tracking-widest uppercase">
                        Chapter Six
                    </h1>
                    <div className="h-1 w-24 bg-stone-400 mx-auto"></div>
                    <p className="text-xl md:text-2xl font-bold italic tracking-wide text-stone-300">
                        The Noble Quarter & Outside the Walls
                    </p>
                    <p className="font-mono text-xs text-stone-400 max-w-md mx-auto leading-relaxed uppercase tracking-wider">
                        A comprehensive record of the grand estates, palaces of
                        the ruling class, and the rugged, dangerous frontiers
                        situated outside the city's green walls.
                    </p>
                </div>

                <div className="font-mono text-xs text-stone-400 tracking-wider">
                    RYOKO OWARI * BOOK TWO
                </div>
            </div>

            {/* PAGE 48-49: NOBLE QUARTER OVERVIEW */}
            <div
                id="col-chapter-six-page-48"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF GREEN WALLS * CHAPTER VI
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-3">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            The Noble Quarter Overview
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase tracking-wider">
                            Page 48 * High walls, stone streets, and absolute
                            silence
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-justify text-stone-850">
                        <div className="space-y-4">
                            <p>
                                The Noble Quarter is the exclusive domain of the
                                ruling class, situated on the highest ground of
                                Ryoko Owari and protected by its own secondary
                                stone wall of rich green color. Here, the dusty
                                paths of the lower quarters are replaced by
                                wide, meticulously paved stone avenues that are
                                washed daily. The air is clean, free of the
                                commercial clamor of the docks, and a heavy,
                                quiet stillness hangs over the entire district,
                                broken only by the occasional clatter of an
                                armored patrol.
                            </p>
                            <p>
                                Every estate in this quarter is a fortress in
                                its own right, surrounded by thick stone walls
                                and heavily guarded by elite Scorpion Clan
                                soldiers. The gates of these manors are
                                decorated with family mon, and their private
                                gardens are curated with painstaking care to
                                display the wealth, sophistication, and taste of
                                their owners. To live in the Noble Quarter is to
                                be part of the city's true power structure.
                            </p>
                            <div className="p-4 bg-[#ECE8DC]/50 border-l-4 border-stone-700 rounded-sm space-y-1">
                                <h5 className="font-serif font-bold text-stone-950 flex items-center gap-1.5">
                                    <Shield className="w-3.5 h-3.5" /> SECURE
                                    CONTROL
                                </h5>
                                <p className="text-[11px] text-stone-750">
                                    Access to the Noble Quarter is strictly
                                    restricted. Only noble samurai, accredited
                                    merchants, and authorized servants are
                                    permitted past the gatehouses. Armed patrols
                                    are authorized to use lethal force against
                                    any trespassers or those suspected of acting
                                    against the interests of the Governor.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <p>
                                Politically, the Noble Quarter is divided into
                                two major sectors: the Old Section and the New
                                Section. The Old Section contains the ancient
                                palaces of the Shosuro family and their oldest
                                vassals, dating back to the city's founding. The
                                New Section contains the villas of visiting clan
                                ambassadors, wealthy trade families, and the
                                official residence of the Emerald Magistrates.
                            </p>
                            <p>
                                While the lower quarters are consumed by turf
                                wars between firemen and merchant syndicates,
                                the conflicts in the Noble Quarter are fought
                                with polite smiles, courtly poetry, and poisoned
                                tea. It is a world where a misplaced word in a
                                social garden can end a lineage as surely as a
                                katana, and where everyone is constantly
                                watching their neighbors for any sign of
                                weakness or treason.
                            </p>
                            <p>
                                As the Emerald Magistrates, this quarter is both
                                your headquarters and your greatest testing
                                ground. Your actions here will be scrutinized by
                                the highest authorities in the province, and any
                                mistake will be eagerly exploited by your
                                political enemies.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Page Footer */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>Ryoko Owari &mdash; City of Green Walls</span>
                    <span>48</span>
                </div>
            </div>

            {/* PAGE 50-51: THE OLD SECTION */}
            <div
                id="col-chapter-six-page-50"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF GREEN WALLS * CHAPTER VI
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-3">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950 flex items-center gap-2">
                            <MapPin className="w-6 h-6 text-stone-850" /> The
                            Old Section
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase tracking-wider">
                            Pages 50-51 * L3: Shosuro Palace, L5: Scorpion
                            Garden, L7: Civil Hall, Estate of Asako Kinto
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-justify text-stone-850">
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wide text-stone-950 border-b border-stone-300 pb-1">
                                    L3: THE SHOSURO GOVERNOR'S PALACE
                                </h4>
                                <p>
                                    Standing as the absolute physical and
                                    political center of Ryoko Owari, the Shosuro
                                    Palace is a massive, multi-tiered wooden
                                    pagoda with black-lacquered roofs, gold
                                    leafing, and sliding screens of translucent
                                    white paper. The palace is constructed on a
                                    high stone platform overlooking the entire
                                    city, offering a breathtaking view of the
                                    river loops and green walls. This is the
                                    official home of{' '}
                                    <strong className="text-stone-950">
                                        Governor Shosuro Hyobu
                                    </strong>
                                    , who rules the city with a firm,
                                    iron-gloved hand.
                                </p>
                                <p>
                                    The interior of the palace is an opulent,
                                    confusing maze of reception halls, private
                                    chambers, and highly secured offices where
                                    the city's taxes, licenses, and legal
                                    archives are administered. The security is
                                    absolute, with several hundred elite Shosuro
                                    enforcers guarding the premises around the
                                    clock. Underneath the palace lie secure
                                    vaults believed to contain vast reserves of
                                    silver, jade, and forbidden historical
                                    files.
                                </p>
                            </div>

                            <div className="space-y-2 pt-4 border-t border-stone-300">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wide text-stone-950 border-b border-stone-300 pb-1">
                                    L5: THE SCORPION GARDEN
                                </h4>
                                <p>
                                    A beautifully landscaped private park
                                    located directly behind the Governor's
                                    Palace. It features manicured lawns of moss
                                    and gravel, rare ornamental trees, and
                                    several small ponds filled with white koi.
                                    However, the garden is famously known for
                                    its collection of exotic, toxic plants and
                                    flowers from across the Empire and beyond.
                                    These beautiful but lethal botanicals are
                                    cultivated with care by Hyobu's private
                                    horticulturists, who use them to brew
                                    delicate teas and ceremonial poisons. The
                                    garden is a frequent setting for private
                                    meetings and negotiations among high-ranking
                                    nobles.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="space-y-2">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wide text-stone-950 border-b border-stone-300 pb-1">
                                    L7: THE CIVIL HALL
                                </h4>
                                <p>
                                    Located near the main plaza of the Old
                                    Section, the Civil Hall serves as the
                                    administrative capital of the province.
                                    Here, minor magistrates, tax collectors, and
                                    judicial clerks manage the daily bureaucracy
                                    of Ryoko Owari, including property titles,
                                    commercial licenses, and criminal records.
                                    The hall is a sprawling, bustling complex
                                    filled with scroll-racks and busy clerks.
                                    Canny investigators who can secure the help
                                    of local clerks might find invaluable clues
                                    about illegal transactions or secret land
                                    ownership here.
                                </p>
                            </div>

                            <div className="space-y-2 pt-4 border-t border-stone-300">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wide text-stone-950 border-b border-stone-300 pb-1">
                                    THE ESTATE OF ASAKO KINTO (P31)
                                </h4>
                                <p>
                                    Located in a quiet corner of the Old
                                    Section, this is the private estate of{' '}
                                    <strong className="text-stone-950">
                                        Asako Kinto
                                    </strong>
                                    , a senior Phoenix Clan scholar and
                                    historian who has spent the last thirty
                                    years living in Ryoko Owari. Kinto's estate
                                    is peaceful, with a massive library of
                                    ancient texts, scrolls, and maps that he has
                                    collected over his decades of study.
                                </p>
                                <p>
                                    Kinto is widely considered to be the most
                                    knowledgeable person in the city regarding
                                    the ancient history of Ryoko Owari and the
                                    origins of its green walls. However, he is a
                                    private, scholarly man who has grown deeply
                                    suspicious of the local Scorpion
                                    administration. He is willing to assist the
                                    Emerald Magistrates in their research, but
                                    only if they can prove their scholarly
                                    dedication and show that they are not merely
                                    agents of Shosuro Hyobu.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Page Footer */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>Ryoko Owari &mdash; City of Green Walls</span>
                    <span>51</span>
                </div>
            </div>

            {/* PAGE 52-53: THE NEW SECTION & LANDMARKS */}
            <div
                id="col-chapter-six-page-52"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF GREEN WALLS * CHAPTER VI
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-3">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950 flex items-center gap-2">
                            <MapPin className="w-6 h-6 text-stone-850" /> The
                            New Section & Landmarks
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase tracking-wider">
                            Pages 52-53 * L10: Dragon's Gate, L4: Ide Residence,
                            L6: Magistrate Residence, The Bettaku
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-justify text-stone-850">
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wide text-stone-950 border-b border-stone-300 pb-1">
                                    L10: THE DRAGON'S GATE
                                </h4>
                                <p>
                                    A massive, stone-built gatehouse that serves
                                    as the primary entrance to the Noble Quarter
                                    from the northern highway. The gate features
                                    two towering pillars of dark green granite,
                                    topped by a grand wooden archway decorated
                                    with carvings of dragons. Heavily armed
                                    Scorpion Clan guards are stationed here at
                                    all hours, inspecting the papers of all who
                                    seek to enter the district. It is widely
                                    considered to be the most secure checkpoint
                                    in the city.
                                </p>
                            </div>

                            <div className="space-y-2 pt-4 border-t border-stone-300">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wide text-stone-950 border-b border-stone-300 pb-1">
                                    L4: THE IDE RESIDENCE
                                </h4>
                                <p>
                                    The official estate of the Unicorn Clan
                                    ambassadors in Ryoko Owari, located in the
                                    New Section of the quarter. The residence is
                                    built in a unique style, combining classical
                                    Rokugani wooden architecture with foreign
                                    rugs, leather hangings, and horse gears
                                    imported from the Unicorn lands. The estate
                                    features large stables that house some of
                                    the finest horses in the province. The
                                    resident Unicorn diplomats are highly
                                    suspicious of the local Scorpion
                                    administration and frequently host visiting
                                    merchants and bushi from other clans in an
                                    effort to forge commercial alliances outside
                                    of Scorpion control.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="space-y-2">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wide text-stone-950 border-b border-stone-300 pb-1">
                                    L6: THE MAGISTRATE RESIDENCE
                                </h4>
                                <p>
                                    The official headquarters and home of the
                                    Emerald Magistrates in Ryoko Owari. Located
                                    in the New Section, this sprawling wooden
                                    estate features comfortable private
                                    quarters, a grand meeting hall, and highly
                                    secured offices for the storage of official
                                    scrolls and evidence. The residence is
                                    protected by its own garrison of neutral,
                                    Imperial guards who answer directly to the
                                    Emerald Magistrates, providing a safe haven
                                    from local Scorpion political pressure and
                                    sabotage.
                                </p>
                            </div>

                            <div className="space-y-2 pt-4 border-t border-stone-300">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wide text-stone-950 border-b border-stone-300 pb-1">
                                    THE BETTAKU
                                </h4>
                                <p>
                                    A collection of smaller, highly luxurious
                                    guest villas located near the Magistrate
                                    Residence. These villas are maintained by
                                    the city's administration to house visiting
                                    dignitaries, Imperial tax collectors, and
                                    high-ranking ambassadors from the Great
                                    Clans during their stay in Ryoko Owari. The
                                    villas are equipped with private baths,
                                    beautiful gardens, and dedicated servant
                                    staffs, though the servants are widely known
                                    to be Shosuro spies who report everything
                                    they see and hear back to Governor Hyobu.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Page Footer */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>Ryoko Owari &mdash; City of Green Walls</span>
                    <span>53</span>
                </div>
            </div>

            {/* PAGE 54: NOBLE QUARTER RUMORS */}
            <div
                id="col-chapter-six-page-54"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF GREEN WALLS * CHAPTER VI
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-3">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950 flex items-center gap-2">
                            <Scroll className="w-6 h-6 text-stone-850" /> Noble
                            Quarter Rumors
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase tracking-wider">
                            Page 54 * Complete Rumor Archive (Nos. 14 - 15)
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-justify text-stone-850">
                        <div className="space-y-4">
                            <div className="p-4 border-2 border-stone-400 bg-[#ECE8DC]/40 rounded-sm space-y-3">
                                <div className="flex justify-between items-baseline border-b border-stone-400 pb-1">
                                    <h4 className="font-bold text-stone-950 uppercase text-xs tracking-wide flex items-center gap-1.5">
                                        <Skull className="w-3.5 h-3.5 text-stone-800" />{' '}
                                        RUMOR MILL NO. 14
                                    </h4>
                                    <span className="font-mono text-[9px] text-stone-500 font-bold">
                                        RUMOR
                                    </span>
                                </div>
                                <p className="italic text-stone-900">
                                    "They say that Governor Hyobu has a secret
                                    library hidden deep beneath her private
                                    chambers in the Shosuro Palace. It's not
                                    filled with tax records or land titles, but
                                    rather with original, handwritten
                                    manuscripts by the founding Kami Shosuro,
                                    containing the true story of how the city's
                                    green walls were built. A young maid who was
                                    cleaning the chambers last week claimed she
                                    saw a heavy stone door in the floor sliding
                                    open of its own accord, revealing a steep
                                    stone staircase that smelled of damp earth
                                    and old bones."
                                </p>
                                <div className="text-[10.5px] border-t border-stone-300 pt-2 space-y-1">
                                    <strong className="text-stone-950 block">
                                        Investigation Lead:
                                    </strong>
                                    <p>
                                        A TN 15 Theology or Investigation roll
                                        reveals that the stone door matches the
                                        design of the ancient crypts found in
                                        the Temple Quarter, suggesting that the
                                        Governor's Palace was built directly
                                        over a pre-existing sacred site.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="p-4 border-2 border-stone-400 bg-[#ECE8DC]/40 rounded-sm space-y-3">
                                <div className="flex justify-between items-baseline border-b border-stone-400 pb-1">
                                    <h4 className="font-bold text-stone-950 uppercase text-xs tracking-wide flex items-center gap-1.5">
                                        <Skull className="w-3.5 h-3.5 text-stone-800" />{' '}
                                        RUMOR MILL NO. 15
                                    </h4>
                                    <span className="font-mono text-[9px] text-stone-500 font-bold">
                                        RUMOR
                                    </span>
                                </div>
                                <p className="italic text-stone-900">
                                    "Don't trust the Phoenix scholar Asako
                                    Kinto. They say his private estate was
                                    raided by Scorpion guards last night, and
                                    they found a detailed map of the Governor's
                                    private garden in his study. Kinto claimed
                                    he was merely researching the local flora
                                    for his books, but some clerks at the Civil
                                    Hall whisper that he was actually looking
                                    for a secret tunnel that connects the
                                    Scorpion Garden to the magistrate's
                                    residence."
                                </p>
                                <div className="text-[10.5px] border-t border-stone-300 pt-2 space-y-1">
                                    <strong className="text-stone-950 block">
                                        Investigation Lead:
                                    </strong>
                                    <p>
                                        A successful TN 20 Investigation or
                                        History roll reveals that there is
                                        indeed an old irrigation channel running
                                        beneath both estates, dating back to the
                                        city's founding, which has been dry for
                                        centuries and could serve as a secret
                                        passage.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Page Footer */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>Ryoko Owari &mdash; City of Green Walls</span>
                    <span>54</span>
                </div>
            </div>

            {/* PAGE 55: APPENDIX - OUTSIDE THE WALLS OVERVIEW & TOWERS */}
            <div
                id="col-chapter-six-page-55"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF GREEN WALLS * APPENDIX
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-3">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950 flex items-center gap-2">
                            <Compass className="w-6 h-6 text-stone-850" />{' '}
                            Appendix: Outside the Walls
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase tracking-wider">
                            Page 55 * L28: The Towers of the Eyes & Rumor Mill
                            Nos. 16 - 18
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-justify text-stone-850">
                        <div className="space-y-4">
                            <p>
                                Beyond the towering green walls and quiet
                                districts of Ryoko Owari lies a rugged,
                                dangerous frontier that is frequently overlooked
                                by the city's nobility. The immediate outskirts
                                are composed of small farming villages, dense
                                bamboo forests, and steep rocky cliffs
                                overlooking the river loops. These lands are
                                technically part of the province, but they are
                                difficult to govern and are filled with bandits,
                                smugglers, and rogue ronin who prey on caravans.
                            </p>
                            <div className="space-y-2 border-t border-stone-300 pt-3">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wide text-stone-950">
                                    L28: THE TOWERS OF THE EYES
                                </h4>
                                <p>
                                    Perched on the steep stone cliffs
                                    overlooking the northern bend of the river,
                                    the Towers of the Eyes are three ancient
                                    stone watchtowers built during the early
                                    days of the city's founding. These
                                    watchtowers are garrisoned by a dedicated
                                    contingent of Scorpion Clan archers,
                                    equipped with powerful longbows and signal
                                    fires designed to alert the city garrison in
                                    case of an attack.
                                </p>
                                <p>
                                    The towers command a perfect view of the
                                    entire river valley and the northern
                                    highway, allowing the guards to spot
                                    smugglers, bandit camps, and approaching
                                    armies from miles away. However, rumor has
                                    it that some of the tower captains are
                                    corrupt, accepting bribes from local
                                    syndicates to ignore specific flatboats
                                    slipping down the river in the dead of
                                    night.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="p-4 border-2 border-stone-400 bg-[#ECE8DC]/40 rounded-sm space-y-3">
                                <div className="flex justify-between items-baseline border-b border-stone-400 pb-1">
                                    <h4 className="font-bold text-stone-950 uppercase text-xs tracking-wide flex items-center gap-1.5">
                                        <Skull className="w-3.5 h-3.5 text-stone-800" />{' '}
                                        RUMORS 16 - 18
                                    </h4>
                                    <span className="font-mono text-[9px] text-stone-500 font-bold">
                                        RUMOR MILL
                                    </span>
                                </div>
                                <div className="space-y-2 text-[10.5px]">
                                    <p>
                                        <strong className="text-stone-950 block border-b border-stone-200 pb-0.5">
                                            RUMOR 16 * THE CORRUPTED WATCHTOWER
                                        </strong>
                                        "They say that one of the Towers of the
                                        Eyes is completely haunted. The guards
                                        stationed there are found dead on their
                                        posts with no visible wounds, their
                                        faces frozen in expressions of absolute
                                        terror. Some whisper that an ancient
                                        spirit of the river has taken over the
                                        tower's lower cellar."
                                    </p>
                                    <p>
                                        <strong className="text-stone-950 block border-b border-stone-200 pb-0.5">
                                            RUMOR 17 * THE SMB BANDITS
                                        </strong>
                                        "A group of highly organized bandits
                                        have set up a hidden camp in the rocky
                                        hills behind the watchtowers. They are
                                        led by a rogue ronin who wears a rusted
                                        red helmet, and they have been
                                        targetting specifically those caravans
                                        carrying silver and silk from the
                                        Unicorn lands."
                                    </p>
                                    <p>
                                        <strong className="text-stone-950 block border-b border-stone-200 pb-0.5">
                                            RUMOR 18 * THE SECRET LIGHTS
                                        </strong>
                                        "Late at night, strange flashing lights
                                        can be seen reflecting off the river
                                        cliffs near the watchtowers. Some
                                        believe these are signal fires used by
                                        smugglers to coordinate their movements
                                        with corrupt tower guards."
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Page Footer */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>Ryoko Owari &mdash; City of Green Walls</span>
                    <span>55</span>
                </div>
            </div>

            {/* PAGE 56: L30: GREAT LUNAR CAVE & THE ROADS */}
            <div
                id="col-chapter-six-page-56"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF GREEN WALLS * APPENDIX
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-3">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950 flex items-center gap-2">
                            <Compass className="w-6 h-6 text-stone-850" />{' '}
                            Appendix: Outer Horizons
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase tracking-wider">
                            Page 56 * L30: The Great Lunar Cave, Roads & Rumor
                            Mill Nos. 19 - 20
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-justify text-stone-850">
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wide text-stone-950 border-b border-stone-300 pb-1">
                                    L30: THE GREAT LUNAR CAVE
                                </h4>
                                <p>
                                    Located in the steep, rocky hills several
                                    miles east of Ryoko Owari, the Great Lunar
                                    Cave is a vast, natural cavern system that
                                    has been used since ancient times as a holy
                                    sanctuary and hideout. The cavern's main
                                    chamber is incredibly spacious, featuring a
                                    small, natural pool of crystal-clear
                                    mountain water that reflects the moonlight
                                    through a small opening in the ceiling.
                                </p>
                                <p>
                                    The cave is home to several ancient, carved
                                    stone statues of the Fortunes that predated
                                    the arrival of the Great Clans. Scholars
                                    believe that the cave was used as a shelter
                                    by the city's founders during the chaotic
                                    wars that followed the fall of the first
                                    Hantei Emperor. Today, it is a dangerous
                                    place, rumored to be a meeting spot for
                                    heretical cults, outlawed ronin, and
                                    smugglers.
                                </p>
                            </div>

                            <div className="space-y-2 border-t border-stone-300 pt-3">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wide text-stone-950">
                                    THE DISTRICT ROADS & FRONTIERS
                                </h4>
                                <p>
                                    <strong className="text-stone-900 block">
                                        The Northern Goblin's Rest Road:
                                    </strong>
                                    The primary highway heading north, leading
                                    to the capital and the northern provinces.
                                    It is a wide, well-maintained dirt road,
                                    heavily traveled by merchant caravans,
                                    Imperial tax collectors, and noble
                                    dignitaries.
                                </p>
                                <p>
                                    <strong className="text-stone-900 block">
                                        The Southern Goblin's Rest Road:
                                    </strong>
                                    The highway heading south, leading to the
                                    southern provinces and the coast. This road
                                    is rugged and less secure, winding through
                                    dense forests and swampy lowlands, making it
                                    a favorite target for bandits.
                                </p>
                                <p>
                                    <strong className="text-stone-900 block">
                                        The Road Once Hidden:
                                    </strong>
                                    An ancient, secret mountain path used by
                                    smugglers and refugees to bypass the
                                    northern and southern watchtowers and enter
                                    the city undetected. Only a few local guides
                                    know its true path.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="p-4 border-2 border-stone-400 bg-[#ECE8DC]/40 rounded-sm space-y-3">
                                <div className="flex justify-between items-baseline border-b border-stone-400 pb-1">
                                    <h4 className="font-bold text-stone-950 uppercase text-xs tracking-wide flex items-center gap-1.5">
                                        <Skull className="w-3.5 h-3.5 text-stone-800" />{' '}
                                        RUMORS 19 - 20
                                    </h4>
                                    <span className="font-mono text-[9px] text-stone-500 font-bold">
                                        RUMOR MILL
                                    </span>
                                </div>
                                <div className="space-y-2 text-[10.5px]">
                                    <p>
                                        <strong className="text-stone-950 block border-b border-stone-200 pb-0.5">
                                            RUMOR 19 * THE CULT IN THE CAVE
                                        </strong>
                                        "They say that a secret heretical cult
                                        has set up an altar inside the Great
                                        Lunar Cave. They wear dark green robes
                                        and worship a strange entity that they
                                        believe dwells within the green stone of
                                        the city walls. They gather on the night
                                        of the solar eclipse to perform blood
                                        sacrifices."
                                    </p>
                                    <p>
                                        <strong className="text-stone-950 block border-b border-stone-200 pb-0.5">
                                            RUMOR 20 * THE SMUGGLER'S PATHWAY
                                        </strong>
                                        "A secret tunnel inside the Great Lunar
                                        Cave connects directly to the basement
                                        of the governor's palace, allowing
                                        smugglers to bring in forbidden goods
                                        and contraband without passing through
                                        the city walls or watchtowers."
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Page Footer */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>Ryoko Owari &mdash; City of Green Walls</span>
                    <span>56</span>
                </div>
            </div>
        </div>
    )
}
