import React from 'react'
import {
    BookOpen,
    MapPin,
    Scroll,
    Shield,
    Eye,
    Flame,
    Award,
    ChevronRight,
    Coins,
    Warehouse,
    Compass,
    CircleDot,
    AlertTriangle,
} from 'lucide-react'
import { useGmMode } from '../lib/gmStore'

export default function MerchantQuarter() {
    const [gmMode] = useGmMode()
    return (
        <div className="space-y-24">
            {/* EXCLUSIVE BOOK SEPARATOR */}
            <div className="border-y-4 border-stone-900 py-6 text-center my-8 bg-stone-100 shadow-sm">
                <h2 className="font-serif text-3xl md:text-4xl font-black tracking-widest uppercase text-stone-950">
                    BOOK II * CHAPTER THREE & THE MERCHANT QUARTER
                </h2>
                <p className="font-mono text-xs text-stone-500 uppercase tracking-widest mt-2">
                    Verbatim Reference Archive * Comprehensive Pages 24 - 33 &
                    Trade Sectors
                </p>
            </div>

            {/* CHAPTER THREE TITLE COVER PAGE */}
            <div
                id="col-chapter-three-divider"
                className="bg-[#1e293b] text-[#f8fafc] border-8 border-[#0f172a] p-12 md:p-24 relative shadow-2xl max-w-4xl mx-auto flex flex-col justify-between items-center text-center min-h-[600px] font-serif">
                <div className="border border-slate-700/40 w-full h-full absolute inset-0 m-2 pointer-events-none"></div>
                <div className="font-mono text-xs tracking-widest text-slate-400 uppercase">
                    CITY OF GREEN WALLS * THE SOUTHERN TRADE ENGINE
                </div>

                <div className="space-y-6 my-auto">
                    <div className="w-16 h-16 border-2 border-slate-300 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Coins className="w-8 h-8 text-slate-200" />
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black tracking-widest uppercase">
                        Chapter Three
                    </h1>
                    <div className="h-1 w-24 bg-slate-400 mx-auto"></div>
                    <p className="text-xl md:text-2xl font-bold italic tracking-wide text-slate-300">
                        The Merchant Quarter
                    </p>
                    <p className="font-mono text-xs text-slate-400 max-w-md mx-auto leading-relaxed uppercase tracking-wider">
                        The beating, mercenary heart of Ryoko Owari, where
                        fortunes are forged, ledgers are balanced, and
                        everything has a price.
                    </p>
                </div>

                <div className="font-mono text-xs text-slate-400 tracking-wider">
                    RYOKO OWARI * BOOK TWO
                </div>
            </div>

            {/* PAGE 24-25: OVERVIEW & MERCHANT SCHEMES */}
            <div
                id="col-chapter-three-page-24"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between min-h-[1050px]">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF GREEN WALLS * CHAPTER III
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-3">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            The Merchant Quarter Overview
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase tracking-wider">
                            Page 24 * The Smell of Rice, Cedar, and Ink
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-justify text-stone-850 font-serif">
                        <div className="space-y-4">
                            <p className="first-letter:text-4xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-2 first-letter:text-stone-950">
                                If the Noble Quarter is the brain of Ryoko Owari
                                and Teardrop Island is its dark daydream, the
                                Merchant Quarter is its physical stamina. Here,
                                the serene hum of contemplation is utterly
                                drowned by the roaring, sensory-overloaded din
                                of trade. Hundreds of carts, drawn by heavy oxen
                                or sweating peasant laborers, rattle across
                                unpaved and cobblestone roads, carrying massive
                                sacks of rice, bundles of northern timber, raw
                                minerals, and, of course, the prized local poppy
                                crops.
                            </p>
                            <p>
                                The air of the Merchant Quarter smells heavily
                                of cedar shavings, damp river mud, raw hemp
                                rope, and black writing ink. It is a place of
                                endless transactions, where the sound of
                                abacuses clicking is as ubiquitous as the
                                buzzing of flies. Every street corner is packed
                                with stalls selling local and imported wares,
                                from common clay pottery and cheap straw sandals
                                to the finest silk kimonos and rare gaijin
                                mechanisms imported by the newly settled Unicorn
                                merchants.
                            </p>
                            <div className="p-4 bg-[#ECE8DC]/50 border-l-4 border-stone-700 rounded-sm space-y-1">
                                <h5 className="font-serif font-bold text-stone-950 flex items-center gap-1.5 uppercase font-mono tracking-wider">
                                    <Coins className="w-3.5 h-3.5 text-stone-800" />{' '}
                                    The Flow of Koku
                                </h5>
                                <p className="text-[11px] text-stone-750">
                                    While samurai pretend to look down upon the
                                    merchants (heimin) who deal in dirty coin,
                                    the reality is that the entire city's power
                                    structure rests on their shoulders. The tax
                                    revenues gathered at the gates fund the
                                    Governor's grand palace, support the bloated
                                    ranks of the Thunder Guard, and draw greedy
                                    eyes from every clan in Rokugan.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <p>
                                Politically, the Merchant Quarter is a
                                battlefield. The Scorpion Clan has long
                                controlled the major merchant cartels through
                                front companies, blackmail, and direct
                                intimidation. They ensure that any independent
                                trader who does not pay their dues find their
                                warehouses mysteriously burned or their cargo
                                impounded by corrupt city magistrates.
                            </p>
                            <p>
                                However, this long-standing monopoly has been
                                severely threatened since the return of the
                                Unicorn Clan. Armed with imperial decrees,
                                massive caravans of exotic western goods, and
                                their own formidable private security forces,
                                the Unicorn have carved out major holdings in
                                the southern sectors of the Quarter. They refuse
                                to bow to Scorpion pressure, leading to a cold
                                war of economic sabotage, street-level turf wars
                                between rival firemen gangs, and constant
                                bureaucratic maneuvering in the civil courts.
                            </p>
                            <p>
                                As an Emerald Magistrate, the Merchant Quarter
                                will be your primary source of head-spinning
                                complexity. Behind every simple trade dispute
                                lies a labyrinth of double-entry bookkeeping,
                                dummy corporations, smuggling tunnels, and
                                political alliances. To enforce the Emperor's
                                law here is to pull on a single loose thread
                                that could unravel a tapestry of corruption
                                extending all the way to the Governor's personal
                                chambers.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Page Footer */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>Ryoko Owari &mdash; City of Green Walls</span>
                    <span>24</span>
                </div>
            </div>

            {/* PAGE 25: THE FOUR WARDS & SYSTEMIC PLOTS */}
            <div
                id="col-chapter-three-page-25"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between min-h-[1050px]">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF GREEN WALLS * CHAPTER III
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-3">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            The Four Wards of the Quarter
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase tracking-wider">
                            Page 25 * Sector Divisions and local plots
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-justify text-stone-850 font-serif">
                        <div className="space-y-4">
                            <h4 className="font-serif font-bold text-sm uppercase text-stone-950 border-b border-stone-300 pb-0.5">
                                The Four Pillars of Commerce
                            </h4>
                            <p>
                                To understand the Merchant Quarter is to
                                recognize that it is not a monolithic district,
                                but rather four distinct neighborhoods, each
                                with its own customs, social hierarchies, and
                                criminal enterprises:
                            </p>
                            <ul className="space-y-3 pl-3">
                                <li>
                                    <strong className="text-stone-950">
                                        1. Two Gates:
                                    </strong>
                                    The land-based customs gates (the Unicorn
                                    Gate and the Gate of Increasing Fortune)
                                    that control all incoming caravan traffic
                                    from the provinces. It is a highly
                                    militarized zone where the Thunder Guard and
                                    tax collectors extract heavy tolls.
                                </li>
                                <li>
                                    <strong className="text-stone-950">
                                        2. The Wharves:
                                    </strong>
                                    The bustling, chaotic riverfront where heavy
                                    barges and small river craft dock to
                                    exchange raw timber and agricultural goods
                                    for manufactured items and refined sake.
                                </li>
                                <li>
                                    <strong className="text-stone-950">
                                        3. Downhill:
                                    </strong>
                                    The steep, labyrinthine slopes climbing
                                    toward the Noble Quarter. It is a densely
                                    packed neighborhood of tea houses,
                                    scroll-makers, small shops, and the city's
                                    private docks leading to Teardrop Island.
                                </li>
                                <li>
                                    <strong className="text-stone-950">
                                        4. Fields of Gold:
                                    </strong>
                                    The vast southern flats dedicated to rice
                                    granaries, massive storage warehouses, horse
                                    breeding, and the legendary martial academy
                                    of Shiba Jotomon.
                                </li>
                            </ul>
                        </div>

                        <div className="space-y-4">
                            <div className="border border-stone-400 p-4 bg-stone-100/50 rounded-sm space-y-3">
                                <div className="border-b border-stone-400 pb-1 flex items-center justify-between">
                                    <h5 className="font-serif font-black text-xs uppercase text-stone-900 tracking-wider">
                                        CHALLENGE * FOCUS * STRIKE
                                    </h5>
                                    <span className="font-mono text-[9px] text-stone-500 font-bold uppercase">
                                        PLOT SEED
                                    </span>
                                </div>

                                <div className="space-y-2 text-[11px] leading-relaxed">
                                    <p>
                                        <strong className="text-stone-950 uppercase tracking-tight block">
                                            Challenge:
                                        </strong>
                                        A wealthy merchant of the Merchant
                                        Quarter, Soshi Jinzaburo, is found
                                        murdered inside a locked warehouse in
                                        the Fields of Gold. His throat was
                                        cleanly slit, and his personal ledger,
                                        listing illegal bribes paid to several
                                        city tax officials, has been stolen.
                                    </p>
                                    <p>
                                        <strong className="text-stone-950 uppercase tracking-tight block">
                                            Focus:
                                        </strong>
                                        The Magistrates discover that Jinzaburo
                                        was secretly blackmailing a high-ranking
                                        Scorpion samurai using information he
                                        gathered from his riverfront shipping
                                        manifests. At the same time, the local
                                        "Strong Arm" firemen guild is
                                        aggressively trying to seize the
                                        warehouse, claiming that it represents
                                        "unclaimed property" under local
                                        municipal codes.
                                    </p>
                                    <p>
                                        <strong className="text-stone-950 uppercase tracking-tight block">
                                            Strike:
                                        </strong>
                                        The trail leads the Magistrates to an
                                        underground gambling parlor in the
                                        Downhill neighborhood, where the stolen
                                        ledger is about to be auctioned off to a
                                        representative of the Crane Clan. The
                                        Magistrates must secure the ledger
                                        before it exposes the city's corrupt tax
                                        system and ignites an all-out war
                                        between the Scorpion and Crane families.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Page Footer */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>Ryoko Owari &mdash; City of Green Walls</span>
                    <span>25</span>
                </div>
            </div>

            {/* PAGE 26-27: TWO GATES (L19, L18 & SOUTHERN TREASURES) */}
            <div
                id="col-chapter-three-page-26"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between min-h-[1050px]">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF GREEN WALLS * CHAPTER III
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-3">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950 flex items-center gap-2">
                            <MapPin className="w-6 h-6 text-stone-850" /> Two
                            Gates Neighborhood
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase tracking-wider">
                            Pages 26-27 * L19: The Unicorn Gate, L18: The Gate
                            of Increasing Fortune, Southern Treasures
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-justify text-stone-850 font-serif">
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wide text-stone-950 flex items-center gap-1.5 border-b border-stone-300 pb-1">
                                    <CircleDot className="w-3.5 h-3.5 text-stone-850" />{' '}
                                    L19: THE UNICORN GATE
                                </h4>
                                <p>
                                    As described in the traveler's memoirs, the
                                    Unicorn Gate is an exotic, striking
                                    structure that stands as a symbol of the
                                    Unicorn Clan's return and their commercial
                                    ambition. Flanked by massive, gold-flecked
                                    purple stone pillars carried from distant
                                    lands across the Burning Sands, the gate
                                    stands in sharp contrast to the grey granite
                                    walls of the rest of the city.
                                </p>
                                <p>
                                    The gate's most bizarre ornament is a
                                    massive, twenty-foot polearm suspended
                                    across the top of the archway. The Unicorn
                                    claim it was captured from a giant desert
                                    monster during their foreign migrations. The
                                    heavy, double doors are carved from rare
                                    white wood, depicting stylized, dynamic
                                    scenes of mounted samurai charging across
                                    wild plains.
                                </p>
                                <p>
                                    From a magistrate's point of view, the gate
                                    is a hotbed of subtle tariff evasion. Most
                                    of the Thunder Guards posted here are of
                                    Unicorn descent, and they are known to turn
                                    a blind eye to valuable goods hidden deep
                                    within Unicorn caravans, while subjecting
                                    Scorpion and Crab merchants to grueling,
                                    multi-day inspections and exorbitant,
                                    fabricated tariffs.
                                </p>
                            </div>

                            <div className="space-y-2 pt-4 border-t border-stone-300">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wide text-stone-950 flex items-center gap-1.5 border-b border-stone-300 pb-1">
                                    <CircleDot className="w-3.5 h-3.5 text-stone-850" />{' '}
                                    SOUTHERN TREASURES
                                </h4>
                                <p>
                                    Southern Treasures is a grand, three-story
                                    curio shop located just inside the plaza of
                                    the Unicorn Gate. Run by an eccentric,
                                    wealthy Unicorn merchant named{' '}
                                    <strong className="text-stone-950">
                                        Shinjo Kietaro
                                    </strong>
                                    , the shop is a dizzying, crowded museum of
                                    foreign oddities, exotic animal skins,
                                    gaijin mechanisms, and rare spices.
                                </p>
                                <p>
                                    Kietaro is a smooth-talking, sharp-eyed
                                    businessman who enjoys significant
                                    protection from the Ide family. While his
                                    front shop sells legitimate curiosities to
                                    curious nobles, his private back rooms host
                                    wealthy clients looking to purchase highly
                                    illegal gaijin clocks, smuggled ivory, and
                                    raw, untaxed silk. Kietaro keeps an
                                    extensive network of smugglers and scouts,
                                    making him an excellent, if dangerous,
                                    source of information for Magistrates who
                                    can overlook his illicit imports.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="space-y-2">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wide text-stone-950 flex items-center gap-1.5 border-b border-stone-300 pb-1">
                                    <CircleDot className="w-3.5 h-3.5 text-stone-850" />{' '}
                                    L18: THE GATE OF INCREASING FORTUNE
                                </h4>
                                <p>
                                    The Gate of Increasing Fortune stands as the
                                    traditional land-based entrance to the city,
                                    serving as the eastern counterpart to the
                                    Unicorn Gate. Built from local grey
                                    limestone and topped with carved images of
                                    Daikoku, the Fortune of Wealth, the gate is
                                    a constant bottleneck of incoming peasant
                                    carts, silk-weavers, and agricultural
                                    laborers from the eastern provinces.
                                </p>
                                <p>
                                    Unlike the Unicorn Gate, the guards here are
                                    loyal Scorpion Clan retainers who work
                                    hand-in-hand with the local tax collectors.
                                    They run a highly efficient, thoroughly
                                    corrupt system, demanding "inspection fees"
                                    from any merchant who does not bear the seal
                                    of the Shosuro family or the Governor's
                                    personal approval.
                                </p>
                                <p>
                                    The gate's plaza is always crowded with
                                    money-changers, scribes for hire, and food
                                    stalls selling cheap rice cakes and hot tea
                                    to weary travelers. It is a chaotic, noisy
                                    bottleneck where rumors are traded as freely
                                    as copper coins.
                                </p>
                            </div>

                            <div className="border border-stone-400 p-4 bg-stone-100/50 rounded-sm space-y-2 mt-4 shadow-sm">
                                <h5 className="font-serif font-bold text-xs uppercase text-stone-950 border-b border-stone-300 pb-0.5">
                                    LOCAL CONCERN * THE TARIFF WAR
                                </h5>
                                <p className="text-[10px] leading-relaxed">
                                    The primary concern of the Two Gates
                                    neighborhood is the ongoing tariff war
                                    between the Scorpion and Unicorn clans. Each
                                    gate acts as an economic weapon: the
                                    Scorpion-controlled Gate of Increasing
                                    Fortune heavily taxes Unicorn caravans,
                                    while the Unicorn-controlled Unicorn Gate
                                    retaliates by harassing Scorpion merchants.
                                    This has led to a major increase in
                                    smuggling, with black-market operators using
                                    hidden paths through the surrounding
                                    mountains to avoid both gates entirely.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Page Footer */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>Ryoko Owari &mdash; City of Green Walls</span>
                    <span>26</span>
                </div>
            </div>

            {/* PAGE 27-28: THIRD & THE PLOT OF THE GATES */}
            <div
                id="col-chapter-three-page-27"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between min-h-[1050px]">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF GREEN WALLS * CHAPTER III
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-3">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            The Two Gates (Continued)
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase tracking-wider">
                            Page 27 * Local characters, plots, and the beggar
                            "Third"
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-justify text-stone-850 font-serif">
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wide text-stone-950 flex items-center gap-1.5 border-b border-stone-300 pb-1">
                                    <CircleDot className="w-3.5 h-3.5 text-stone-850" />{' '}
                                    LOCAL PROFILE: "THIRD"
                                </h4>
                                <p>
                                    Sitting in the dust on the side of the road
                                    between the two gates is a fixture of the
                                    district known simply as{' '}
                                    <strong className="text-stone-950">
                                        "Third"
                                    </strong>
                                    . A filthy, raspy-voiced beggar who claims
                                    to have lost both of his legs to a Crab clan
                                    war-wagon in his youth, Third has lived in
                                    the dirt of the Merchant Quarter for over
                                    twenty years.
                                </p>
                                <p>
                                    Despite his miserable appearance, Third is
                                    one of the most dangerous and well-informed
                                    individuals in the lower city. He acts as
                                    the central hub of an extensive network of
                                    beggars, street urchins, and stable boys who
                                    watch every caravan that enters or leaves
                                    the city. Third memorizes the faces of every
                                    traveler, the seals on every cargo crate,
                                    and the dynamic markings on every horse.
                                </p>
                                <p>
                                    Third sells his information to anyone who
                                    can afford his steep prices &mdash; usually
                                    paid in silver coins, fine sake, or rare
                                    herbs that ease his chronic pain. He is
                                    highly protective of his position, and any
                                    street beggar who tries to gather
                                    information without his permission is found
                                    floating in the river within a week.
                                    Magistrates who treat him with respect and
                                    ignore his insolence will find him to be a
                                    peerless intelligence asset.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="border border-stone-400 p-4 bg-[#ECE8DC]/60 rounded-sm space-y-3">
                                <div className="border-b-2 border-stone-800 pb-1">
                                    <h5 className="font-serif font-black text-xs uppercase text-stone-950 tracking-wider">
                                        YEMON'S LEGACY * INTERSECTION
                                    </h5>
                                </div>
                                <p className="text-[10px] leading-relaxed">
                                    While the primary threads of Yemon's Legacy
                                    (as detailed on pages 4 and 5) take place at
                                    the Gate of Oni's Teeth and the Island
                                    Garden, a vital clue can be uncovered here.
                                    The sallow Crab youth,{' '}
                                    <strong className="text-stone-950">
                                        Kaiu Joji
                                    </strong>
                                    , was spotted entering the city through the
                                    Unicorn Gate, carrying a heavy,
                                    linen-wrapped package and looking extremely
                                    paranoid.
                                </p>
                                <p className="text-[10px] leading-relaxed">
                                    Third watched Joji enter and noted that he
                                    was met at the gate by a shady Ronin wearing
                                    the colors of the Scorpion Clan. The Ronin
                                    escorted Joji toward the Wharves, but Joji
                                    was seen arguing heatedly, clutching his
                                    package as if his life depended on it. If
                                    the Magistrates question Third about Joji's
                                    arrival, he can provide the exact location
                                    of the safehouse where the Crab youth was
                                    taken.
                                </p>
                            </div>

                            <div className="border border-stone-400 p-4 bg-stone-100/50 rounded-sm space-y-3">
                                <div className="border-b border-stone-400 pb-1 flex items-center justify-between">
                                    <h5 className="font-serif font-black text-xs uppercase text-stone-900 tracking-wider">
                                        CHALLENGE * FOCUS * STRIKE
                                    </h5>
                                    <span className="font-mono text-[9px] text-stone-500 font-bold uppercase">
                                        PLOT SEED
                                    </span>
                                </div>
                                <div className="space-y-2 text-[10px] leading-relaxed">
                                    <p>
                                        <strong className="text-stone-950 uppercase tracking-tight block">
                                            Challenge:
                                        </strong>
                                        A caravan from the Unicorn lands arrives
                                        at the Unicorn Gate, but the guards
                                        discover that several horses are dead
                                        and the handlers are suffering from a
                                        highly contagious, mysterious black
                                        pustule fever.
                                    </p>
                                    <p>
                                        <strong className="text-stone-950 uppercase tracking-tight block">
                                            Focus:
                                        </strong>
                                        The city Governor orders the gate
                                        immediately sealed, locking several
                                        hundred merchants inside the plaza. The
                                        Unicorn merchants accuse the Scorpion of
                                        poisoning their horses to sabotage their
                                        winter trade.
                                    </p>
                                    <p>
                                        <strong className="text-stone-950 uppercase tracking-tight block">
                                            Strike:
                                        </strong>
                                        The Magistrates must slip inside the
                                        quarantined plaza, identify the source
                                        of the poison, and find a cure before a
                                        full-scale riot breaks out and the
                                        quarantine is violently breached by
                                        desperate, fever-crazed traders.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Page Footer */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>Ryoko Owari &mdash; City of Green Walls</span>
                    <span>28</span>
                </div>
            </div>

            {/* PAGE 28-29: THE WHARVES (NORTHEAST, IRON & GRAND WHARVES) */}
            <div
                id="col-chapter-three-page-28"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between min-h-[1050px]">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF GREEN WALLS * CHAPTER III
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-3">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950 flex items-center gap-2">
                            <Warehouse className="w-6 h-6 text-stone-850" /> The
                            Wharves Neighborhood
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase tracking-wider">
                            Pages 28-29 * The Northeast Wharf, The Iron Wharf,
                            The Grand Wharf
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-justify text-stone-850 font-serif">
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wide text-stone-950 flex items-center gap-1.5 border-b border-stone-300 pb-1">
                                    <CircleDot className="w-3.5 h-3.5 text-stone-850" />{' '}
                                    THE NORTHEAST WHARF
                                </h4>
                                <p>
                                    The Northeast Wharf is the dirtiest and most
                                    chaotic sector of the riverfront, serving as
                                    the primary receiving point for raw, bulky
                                    goods transported down from the northern
                                    mountains. Thousands of massive, hand-cut
                                    cedar logs float in the river, bound
                                    together in massive rafts that are steered
                                    by tough, scarred river-men using long
                                    poles.
                                </p>
                                <p>
                                    The shoreline is a muddy, treacherous slope
                                    packed with primitive cranes, timber mills,
                                    and charcoal-burning pits. It is also the
                                    undisputed territory of the{' '}
                                    <strong className="text-stone-950">
                                        "Fire Eaters"
                                    </strong>{' '}
                                    fireman guild. They operate a highly
                                    aggressive protection racket, demanding
                                    "insurance payments" from every timber-barge
                                    owner and raw material merchant who docks in
                                    the area.
                                </p>
                            </div>

                            <div className="space-y-2 pt-4 border-t border-stone-300">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wide text-stone-950 flex items-center gap-1.5 border-b border-stone-300 pb-1">
                                    <CircleDot className="w-3.5 h-3.5 text-stone-850" />{' '}
                                    THE IRON WHARF
                                </h4>
                                <p>
                                    Located downstream of the Northeast Wharf,
                                    the Iron Wharf is named for the heavy ore
                                    shipments received here from the Crab clan
                                    lands. Massive barges, constructed of stout
                                    oak and reinforced with iron bands, line the
                                    stone piers, unloading high-quality iron
                                    ore, raw coal, and heavy stone blocks.
                                </p>
                                <p>
                                    The workers of the Iron Wharf are tough,
                                    surly, and heavily organized. They belong to
                                    several independent labor guilds that are
                                    fiercely protective of their rights,
                                    clashing frequently with Scorpion-backed
                                    overseers who try to cut their wages or
                                    increase their hours. The Thunder Guard
                                    rarely patrolled the area, knowing that a
                                    single heavy-handed arrest can spark a
                                    full-scale strike that would paralyze the
                                    city's metalworks for weeks.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="space-y-2">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wide text-stone-950 flex items-center gap-1.5 border-b border-stone-300 pb-1">
                                    <CircleDot className="w-3.5 h-3.5 text-stone-850" />{' '}
                                    THE GRAND WHARF
                                </h4>
                                <p>
                                    The Grand Wharf is the jewel of the
                                    riverfront, serving as the primary terminal
                                    for luxury trade goods. Fronted by a massive
                                    stone sea-wall and beautifully paved with
                                    square granite blocks, the Grand Wharf is
                                    where deep-draft barges from the Imperial
                                    Capital and Crane Clan ports dock.
                                </p>
                                <p>
                                    Here, the air smells of expensive tea
                                    leaves, refined sake, silk-dye, and exotic
                                    perfumes. Richly dressed merchant factors,
                                    accompanied by private guards and scribes,
                                    negotiate the purchase of premium textiles,
                                    fine porcelain, and high-grade metalwork.
                                </p>
                                <p>
                                    The security at the Grand Wharf is
                                    incredibly tight, maintained by a dedicated
                                    detachment of the Thunder Guard who are paid
                                    directly by the local merchant cartel. They
                                    keep the area free of beggars, cutpurses,
                                    and independent laborers, ensuring a safe
                                    and pristine environment for wealthy buyers.
                                </p>
                            </div>

                            <div className="border border-stone-400 p-4 bg-stone-100/50 rounded-sm space-y-2 mt-4 shadow-sm">
                                <h5 className="font-serif font-bold text-xs uppercase text-stone-950 border-b border-stone-300 pb-0.5">
                                    WHARF CONCERN * THE FIREMEN FEUDS
                                </h5>
                                <p className="text-[10px] leading-relaxed">
                                    The primary concern of the Wharves
                                    neighborhood is the ongoing, violent feud
                                    between the Fire Eaters (controlling the
                                    Northeast Wharf) and the Strong Arm Firemen
                                    (controlling the Iron and Grand Wharves).
                                    While they pretend to be public safety
                                    organizations, they are actually criminal
                                    cartels that use arson, street-brawls, and
                                    shipping sabotage to control the lucrative
                                    riverfront protection rackets.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Page Footer */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>Ryoko Owari &mdash; City of Green Walls</span>
                    <span>29</span>
                </div>
            </div>

            {/* PAGE 30-31: DOWNHILL (L15, SEVEN CORNERS & JOTOMON'S DOJO) */}
            <div
                id="col-chapter-three-page-30"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between min-h-[1050px]">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF GREEN WALLS * CHAPTER III
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-3">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950 flex items-center gap-2">
                            <Compass className="w-6 h-6 text-stone-850" />{' '}
                            Downhill Neighborhood
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase tracking-wider">
                            Pages 30-31 * L15: The Little Gate, Seven Corners,
                            Jotomon's Dojo
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-justify text-stone-850 font-serif">
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wide text-stone-950 flex items-center gap-1.5 border-b border-stone-300 pb-1">
                                    <CircleDot className="w-3.5 h-3.5 text-stone-850" />{' '}
                                    L15: THE LITTLE GATE & THE DOCK
                                </h4>
                                <p>
                                    As described by Shigeko, the Little Gate is
                                    a perpetual thorn in the side of any
                                    magistrate. It is a narrow, heavily
                                    reinforced iron-and-oak gate built into the
                                    wall of the Noble Quarter, leading directly
                                    down to a private, secluded river pier.
                                </p>
                                <p>
                                    The pier is used exclusively for small,
                                    elegant pleasure craft that ferry wealthy
                                    nobles across to Teardrop Island. It is
                                    where young, brash samurai go when they are
                                    drunk, rowdy, and eager to "polish their
                                    swords." The surrounding streets are narrow,
                                    winding, and poorly lit, making them prime
                                    territory for cutpurses and bandits who
                                    target wealthy samurai returning from the
                                    Licensed Quarter in an inebriated stupor.
                                </p>
                            </div>

                            <div className="space-y-2 pt-4 border-t border-stone-300">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wide text-stone-950 flex items-center gap-1.5 border-b border-stone-300 pb-1">
                                    <CircleDot className="w-3.5 h-3.5 text-stone-850" />{' '}
                                    SEVEN CORNERS
                                </h4>
                                <p>
                                    Seven Corners is a chaotic, dizzying
                                    seven-way intersection located in the heart
                                    of the Downhill ward. It is the most densely
                                    packed and confusing commercial intersection
                                    in the city, where narrow tenement houses
                                    lean precariously over the cobblestones.
                                </p>
                                <p>
                                    The intersection is a perpetual carnival of
                                    street performers, fortune tellers,
                                    cutpurses, and illegal dice games. It is
                                    also home to several major tea houses,
                                    paper-makers, and independent
                                    scroll-merchants. The local children are
                                    notorious pickpockets, trained by a
                                    subterranean guild of thieves who use the
                                    city's ancient sewer tunnels to slip away
                                    from the Thunder Guard.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="space-y-2">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wide text-stone-950 flex items-center gap-1.5 border-b border-stone-300 pb-1">
                                    <CircleDot className="w-3.5 h-3.5 text-stone-850" />{' '}
                                    JOTOMON'S DOJO
                                </h4>
                                <p>
                                    Located on a high, stone-walled terrace
                                    overlooking the Fields of Gold, Jotomon's
                                    Dojo is a legendary martial academy run by
                                    the formidable swordswoman{' '}
                                    <strong className="text-stone-950">
                                        Shiba Jotomon
                                    </strong>
                                    . Jotomon is a master of the Mirumoto
                                    two-sword style, having studied under
                                    several prominent Dragon Clan duelists in
                                    her youth.
                                </p>
                                <p>
                                    Her dojo is unique in Ryoko Owari, as she
                                    welcomes students of all backgrounds &mdash;
                                    including low-ranking samurai, ronin, and
                                    even wealthy merchant youths who wish to
                                    learn practical self-defense. Jotomon
                                    teaches unorthodox, defensive sword
                                    techniques designed to neutralize opponents
                                    in the city's cramped alleys and chaotic
                                    street environments.
                                </p>
                                <p>
                                    This progressive approach has drawn fierce
                                    criticism from traditionalist Scorpion
                                    duelists, who accuse her of diluting the
                                    sacred arts of the sword. However, her
                                    reputation is flawless, and her students are
                                    highly loyal, often acting as a stabilizing,
                                    protective presence in the Downhill
                                    neighborhood.
                                </p>
                            </div>

                            <div className="border border-stone-400 p-4 bg-stone-100/50 rounded-sm space-y-2 mt-4 shadow-sm">
                                <h5 className="font-serif font-bold text-xs uppercase text-stone-950 border-b border-stone-300 pb-0.5">
                                    DOWNHILL PROFILE * HIROSHI
                                </h5>
                                <p className="text-[10px] leading-relaxed">
                                    The gatekeeper of the Little Gate is{' '}
                                    <strong className="text-stone-950">
                                        Hiroshi
                                    </strong>
                                    , a cynical, veteran heimin who has held his
                                    post for over fifteen years. Hiroshi knows
                                    the face and secrets of every noble who
                                    slips through his gate to visit Teardrop
                                    Island. He keeps a detailed mental record of
                                    who accompanied whom, how much sake they
                                    drank, and what illegal transactions they
                                    conducted. Hiroshi is willing to share his
                                    secrets, but his prices are steep, and his
                                    loyalty remains strictly with his own
                                    survival.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Page Footer */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>Ryoko Owari &mdash; City of Green Walls</span>
                    <span>30</span>
                </div>
            </div>

            {/* PAGE 32-33: FIELDS OF GOLD (L17: DAIKOKU'S GARDEN, TAKAI-SAN, HENJO) */}
            <div
                id="col-chapter-three-page-32"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between min-h-[1050px]">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF GREEN WALLS * CHAPTER III
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-3">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950 flex items-center gap-2">
                            <Coins className="w-6 h-6 text-stone-850" /> Fields
                            of Gold Neighborhood
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase tracking-wider">
                            Pages 32-33 * L17: Daikoku's Garden, Takai-san,
                            Henjo
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-justify text-stone-850 font-serif">
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wide text-stone-950 flex items-center gap-1.5 border-b border-stone-300 pb-1">
                                    <CircleDot className="w-3.5 h-3.5 text-stone-850" />{' '}
                                    L17: DAIKOKU'S GARDEN
                                </h4>
                                <p>
                                    As described in the traveler's chronicles,
                                    Daikoku's Garden is an oasis of curated
                                    beauty located at the intersection of major
                                    trade routes. Paid for and maintained by the
                                    city's wealthy merchant guilds, the garden
                                    features manicured lawns, clean gravel
                                    pathways, and standard cherry blossom groves
                                    designed to project an image of prosperity
                                    and civic pride.
                                </p>
                                <p>
                                    However, Shigeko's notes reveal the dark
                                    reality: this is the undisputed headquarters
                                    of the{' '}
                                    <strong className="text-stone-950">
                                        Garden of Daikoku Firemen
                                    </strong>
                                    . They lounge around the garden plazas,
                                    openly drinking sake, smoking opium, and
                                    gambling with loaded dice. They work
                                    hand-in-hand with corrupt Thunder Guards,
                                    using their position to extort massive
                                    bribes from neighboring merchants and
                                    warehouse owners.
                                </p>
                            </div>

                            <div className="space-y-2 pt-4 border-t border-stone-300">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wide text-stone-950 flex items-center gap-1.5 border-b border-stone-300 pb-1">
                                    <CircleDot className="w-3.5 h-3.5 text-stone-850" />{' '}
                                    LOCAL PROFILE: TAKAI-SAN
                                </h4>
                                <p>
                                    <strong className="text-stone-950">
                                        Takai-san
                                    </strong>{' '}
                                    is one of the wealthiest rice merchants in
                                    Ryoko Owari, owning over a dozen massive,
                                    brick-lined granaries in the Fields of Gold.
                                    He is a highly paranoid, secretive man who
                                    has survived multiple Scorpion extortion
                                    attempts by hiring foreign mercenaries and
                                    secretly funding a rogue faction of the
                                    Thunder Guard.
                                </p>
                                <p>
                                    Takai-san is rumored to keep a secret vault
                                    beneath his primary granary, containing a
                                    massive cache of forbidden silver bars and
                                    letters detailing the illicit transactions
                                    of several high-ranking Scorpion officials.
                                    He represents a major threat to the Shosuro
                                    family's monopoly, making him a primary
                                    target for assassination and political ruin.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="space-y-2">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wide text-stone-950 flex items-center gap-1.5 border-b border-stone-300 pb-1">
                                    <CircleDot className="w-3.5 h-3.5 text-stone-850" />{' '}
                                    LOCAL PROFILE: MONK HENJO
                                </h4>
                                <p>
                                    Wandering the crowded plazas of the Fields
                                    of Gold is{' '}
                                    <strong className="text-stone-950">
                                        Henjo
                                    </strong>
                                    , a rebellious, charismatic monk from the
                                    nearby Temple of Daikoku. Henjo has
                                    abandoned his silent studies, choosing
                                    instead to preach fiery sermons against the
                                    greed and corruption of the city's merchant
                                    cartels.
                                </p>
                                <p>
                                    He preaches that Daikoku's blessing has been
                                    perverted by the wealthy, and that a day of
                                    divine cleansing is fast approaching. His
                                    sermons have found a massive, highly
                                    receptive audience among the overworked,
                                    impoverished dockworkers and agricultural
                                    laborers. The local merchants are terrified
                                    of his influence, clashing frequently with
                                    his followers and begging the Governor to
                                    have him arrested for inciting public
                                    unrest.
                                </p>
                            </div>

                            {/* GM SECRETS FOR THE IMMORTAL HENJO */}
                            {gmMode && (
                                <div className="border-2 border-dashed border-red-700 bg-red-50/70 p-4 rounded-sm space-y-3 font-serif text-xs my-4 shadow-md transition-all duration-300">
                                    <div className="flex items-center gap-1.5 border-b border-red-300 pb-1 font-sans text-xs font-black text-red-900 uppercase">
                                        <AlertTriangle className="w-4 h-4 text-red-700 animate-pulse" />
                                        GM SECRET LEDGER * THE IMMORTAL HENJO
                                    </div>
                                    <div className="space-y-2 text-justify text-red-950 leading-relaxed">
                                        <p>
                                            <strong>
                                                I. The Poetic Identity:
                                            </strong>{' '}
                                            In the outer layers of historical
                                            lore, Monk Henjo is named after{' '}
                                            <strong className="text-red-900">
                                                Bishop Sojo Henjo
                                            </strong>
                                            , one of the legendary{' '}
                                            <strong>
                                                Six Immortals of Poetry
                                                (Rokkasen)
                                            </strong>
                                            . This serves as a brilliant
                                            structural parallel to the writer{' '}
                                            <strong>Soshi Komachi</strong>{' '}
                                            (named after Ono no Komachi, another
                                            Immortal of Poetry).
                                        </p>
                                        <p>
                                            <strong>
                                                II. The Myth of Immortality:
                                            </strong>{' '}
                                            The street-level rumor of Henjo
                                            being "immortal" stems from a series
                                            of miraculous escapes. The Thunder
                                            Guard has arrested him three times;
                                            each time, he was found missing from
                                            his high-security stone cell in the
                                            morning, leaving only a fresh white
                                            plum blossom on the floor.
                                            Dockworkers claim he is immune to
                                            poison and cannot be killed by
                                            mortal blades.
                                        </p>
                                        <p>
                                            <strong>
                                                III. The Unveiled Truth:
                                            </strong>{' '}
                                            The "miracles" are entirely
                                            political. Henjo is secretly
                                            protected and aided by{' '}
                                            <strong className="text-red-900">
                                                Bayushi Saigo (P8)
                                            </strong>
                                            , who provides him with escape tools
                                            and cell keys to undermine the
                                            corrupt leadership of Bayushi
                                            Korechika. Furthermore, Henjo's
                                            fiery street sermons contain
                                            sophisticated, double-meaning poetic
                                            structures--originally designed by
                                            Sojo Henjo--to communicate smuggling
                                            schedules, shipment drops, and
                                            coordinate codes to the underground
                                            anti-cartel resistance without
                                            alerting Shosuro Jocho's spies.
                                        </p>
                                    </div>
                                </div>
                            )}

                            <div className="border border-stone-400 p-4 bg-stone-100/50 rounded-sm space-y-2 mt-4 shadow-sm font-mono text-[10px] leading-relaxed text-stone-750">
                                <h5 className="font-serif font-bold text-xs uppercase text-stone-950 border-b border-stone-300 pb-0.5 font-sans">
                                    DISTRICT GLOSSARY * FIELDS OF GOLD
                                </h5>
                                <p>
                                    <strong className="text-stone-950">
                                        Star of Silver:
                                    </strong>{' '}
                                    A massive sake brewery and tavern located on
                                    the edge of the southern flats. It is highly
                                    popular among merchants and off-duty Thunder
                                    Guards, known for its potent "Silver Mist"
                                    sake and its high-stakes, illicit gambling
                                    parlors.
                                </p>
                                <p className="mt-1">
                                    <strong className="text-stone-950">
                                        Speed of the Northlands:
                                    </strong>{' '}
                                    A prestigious stable and courier service run
                                    by Unicorn breeders, providing the fastest
                                    and most expensive messenger horses in the
                                    province.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Page Footer */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>Ryoko Owari &mdash; City of Green Walls</span>
                    <span>33</span>
                </div>
            </div>
        </div>
    )
}
