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
    Flower2,
    CircleDot,
} from 'lucide-react'

export default function TempleQuarter() {
    return (
        <div className="space-y-24">
            {/* EXCLUSIVE BOOK SEPARATOR */}
            <div className="border-y-4 border-stone-900 py-6 text-center my-8 bg-stone-100 shadow-sm">
                <h2 className="font-serif text-3xl md:text-4xl font-black tracking-widest uppercase text-stone-950">
                    BOOK II * CHAPTER FOUR & THE TEMPLE QUARTER
                </h2>
                <p className="font-mono text-xs text-stone-500 uppercase tracking-widest mt-2">
                    Verbatim Reference Archive * Comprehensive Pages 34 - 41 &
                    Sacred Sites
                </p>
            </div>

            {/* CHAPTER FOUR TITLE COVER PAGE */}
            <div
                id="col-chapter-four-divider"
                className="bg-[#292524] text-[#F5F2E9] border-8 border-[#1c1917] p-12 md:p-24 relative shadow-2xl max-w-4xl mx-auto flex flex-col justify-between items-center text-center min-h-[600px] font-serif">
                <div className="border border-stone-600/30 w-full h-full absolute inset-0 m-2 pointer-events-none"></div>
                <div className="font-mono text-xs tracking-widest text-stone-400 uppercase">
                    CITY OF GREEN WALLS * THE SACRED DISTRICT
                </div>

                <div className="space-y-6 my-auto">
                    <div className="w-16 h-16 border-2 border-[#F5F2E9] rounded-full flex items-center justify-center mx-auto mb-4">
                        <Flower2 className="w-8 h-8 text-[#ECE8DC]" />
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black tracking-widest uppercase">
                        Chapter Four
                    </h1>
                    <div className="h-1 w-24 bg-stone-400 mx-auto"></div>
                    <p className="text-xl md:text-2xl font-bold italic tracking-wide text-stone-300">
                        The Temple Quarter
                    </p>
                    <p className="font-mono text-xs text-stone-400 max-w-md mx-auto leading-relaxed uppercase tracking-wider">
                        A comprehensive guide to the sacred shrines, ascetic
                        brotherhoods, and ancient secrets hidden beneath the
                        fragrant clouds of incense.
                    </p>
                </div>

                <div className="font-mono text-xs text-stone-400 tracking-wider">
                    RYOKO OWARI * BOOK TWO
                </div>
            </div>

            {/* PAGE 34-35: CHAPTER IV OVERVIEW & PILGRIMS */}
            <div
                id="col-chapter-four-page-34"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF GREEN WALLS * CHAPTER IV
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-3">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            The Temple Quarter Overview
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase tracking-wider">
                            Page 34 * Peace, incense, and the chime of copper
                            bells
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-justify text-stone-850">
                        <div className="space-y-4">
                            <p>
                                The Temple Quarter is the most serene and
                                fragrant district of Ryoko Owari. Here, the air
                                is thick with the sweet aroma of pine and
                                sandalwood incense, and the silence is
                                punctuated only by the deep, resonant chime of
                                bronze temple bells and the soft, rhythmic
                                chanting of monks. For centuries, the district
                                has served as an oasis of spiritual devotion and
                                contemplation in a city otherwise consumed by
                                commerce, corruption, and the vices of the
                                flesh.
                            </p>
                            <p>
                                Unlike the dark, crowded streets of the
                                Fisherman's Quarter or the industrial stench of
                                the Leatherworkers' Quarter, the Temple Quarter
                                features spacious cobblestone plazas,
                                beautifully manicured gardens of gravel and
                                stone, and clean, whitewashed walls. The streets
                                are swept daily by ascetic disciples, and mature
                                cherry blossom trees line the primary
                                thoroughfares, dusting the cobblestones with
                                pink petals in the spring.
                            </p>
                            <div className="p-4 bg-[#ECE8DC]/50 border-l-4 border-stone-700 rounded-sm space-y-1">
                                <h5 className="font-serif font-bold text-stone-950 flex items-center gap-1.5">
                                    <Flame className="w-3.5 h-3.5" /> THE
                                    ASCETIC ATMOSPHERE
                                </h5>
                                <p className="text-[11px] text-stone-750">
                                    Magistrates who enter this quarter are
                                    expected to show the utmost respect. Weapons
                                    must remain sheathed, and voices must be
                                    kept at a reverent murmur. The Scorpion
                                    guards here are notoriously strict about
                                    public order, seeking to preserve the
                                    illusion of a pristine, holy sanctuary at
                                    all costs.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <p>
                                The population of the district is composed
                                almost entirely of pilgrims, shugenja, monks,
                                and those who serve them. Pilgrims arrive daily
                                from every corner of the Empire, seeking
                                blessings, purification, or penance. They wander
                                the streets in simple white robes, clutching
                                prayer beads and chanting quiet sutras. Many
                                travel for months to make a single offering at
                                the Temple of Amaterasu or the Temple of
                                Daikoku, hoping to secure divine favor for their
                                families or clans.
                            </p>
                            <p>
                                The temples themselves are architectural
                                wonders, ranging from majestic wooden pagodas
                                with sweeping, black-lacquered roofs to humble
                                stone shrines tucked away in dense bamboo
                                groves. The larger temples are staffed by
                                shugenja of the Phoenix and Scorpion clans, who
                                maintain the sacred fires and perform the grand
                                ceremonies, while the smaller shrines are tended
                                by members of the Brotherhood of Shinsei, who
                                spend their days in silent meditation and
                                scholarly study.
                            </p>
                            <p>
                                Yet, beneath this facade of holiness lies a
                                complex web of theological disputes, political
                                rivalries, and ancient mysteries. The Phoenix
                                shugenja clash frequently with local Scorpion
                                priests over the interpretation of sacred texts,
                                while the various monastic orders vie for the
                                patronage of wealthy merchant families from the
                                neighboring districts. Furthermore, rumor has it
                                that some of the deepest catacombs in the Temple
                                Quarter contain secrets that are far older than
                                the city itself.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Page Footer */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>Ryoko Owari &mdash; City of Green Walls</span>
                    <span>34</span>
                </div>
            </div>

            {/* PAGE 36-37: DAIKOKU'S SHADOW & THE SACRED TEMPLES */}
            <div
                id="col-chapter-four-page-36"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF GREEN WALLS * CHAPTER IV
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-3">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950 flex items-center gap-2">
                            <MapPin className="w-6 h-6 text-stone-850" />{' '}
                            Daikoku's Shadow
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase tracking-wider">
                            Pages 36-37 * L12: The Temple of Daikoku, L13: The
                            Temple of Amaterasu, L14: The Gate of Oni's Teeth
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-justify text-stone-850">
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wide text-stone-950 flex items-center gap-1.5 border-b border-stone-300 pb-1">
                                    <CircleDot className="w-3.5 h-3.5 text-stone-850" />{' '}
                                    L13: THE TEMPLE OF AMATERASU
                                </h4>
                                <p>
                                    Perched atop the highest natural hill in the
                                    Temple Quarter, the Temple of Amaterasu
                                    stands as a radiant tribute to the Sun
                                    Goddess. The approach to the temple is an
                                    imposing staircase of three hundred steps,
                                    lined with red wooden pillars and stone
                                    lanterns that are lit at dusk. The main hall
                                    is constructed of pristine white wood and
                                    red-lacquered pillars, with large bronze
                                    mirrors designed to catch and reflect the
                                    first rays of the morning sun.
                                </p>
                                <p>
                                    The head priestess of the temple is{' '}
                                    <strong className="text-stone-950">
                                        Shiba Shizue
                                    </strong>
                                    , an elderly Phoenix shugenja of immense
                                    spiritual power and calm composure. Shizue
                                    has dedicated her life to the study of the
                                    heavens and the purification of the city.
                                    She is highly respected by the local
                                    peasantry, and even the Shosuro family
                                    treats her with deferent caution. However,
                                    Shizue is deeply troubled by the growing
                                    darkness in the city and has secretly sought
                                    the assistance of the Emerald Magistrates to
                                    investigate suspicious spiritual
                                    disturbances near the outer walls.
                                </p>
                            </div>

                            <div className="space-y-2 pt-4 border-t border-stone-300">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wide text-stone-950 flex items-center gap-1.5 border-b border-stone-300 pb-1">
                                    <CircleDot className="w-3.5 h-3.5 text-stone-850" />{' '}
                                    L12: THE TEMPLE OF DAIKOKU
                                </h4>
                                <p>
                                    As the Fortune of Wealth and Agriculture,
                                    Daikoku is the patron deity of the city's
                                    merchant class. His temple is the largest
                                    and most heavily frequented in the quarter,
                                    filled at all hours with wealthy merchants,
                                    minor nobles, and desperate gamblers. The
                                    grand courtyard is dominated by a massive
                                    bronze statue of Daikoku, his face carved
                                    into a broad, comforting grin, holding a
                                    mallet and two large sacks of rice.
                                </p>
                                <p>
                                    Unlike the austere, quiet atmosphere of the
                                    other shrines, the Temple of Daikoku is a
                                    bustling hub of activity. Attendant monks
                                    sell talismans for financial prosperity,
                                    while merchants burn expensive incense and
                                    leave generous offerings of polished rice
                                    and copper coins in the great collection
                                    chests. The Scorpion Clan maintains a close
                                    watch on this temple, as the sheer volume of
                                    wealth flowing through its gates makes it a
                                    prime target for thieves, embezzlers, and
                                    rival syndicates.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="space-y-2">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wide text-stone-950 flex items-center gap-1.5 border-b border-stone-300 pb-1">
                                    <CircleDot className="w-3.5 h-3.5 text-stone-850" />{' '}
                                    L14: THE GATE OF ONI'S TEETH
                                </h4>
                                <p>
                                    Constructed at the southern edge of the
                                    district, the Gate of Oni's Teeth serves as
                                    the physical barrier separating the peaceful
                                    Temple Quarter from the chaotic, colorful
                                    Licensed Quarter. The gate itself is built
                                    from massive beams of blackened ironwood,
                                    reinforced with steel plates, and its
                                    support pillars are intricately carved with
                                    the snarling faces of oni and other mythical
                                    monsters, designed to ward off evil spirits
                                    and remind citizens of the dangers of
                                    uncontrolled desires.
                                </p>
                                <p>
                                    While its spiritual purpose is protection,
                                    the gate is practically used as a highly
                                    controlled security checkpoint. Heavily
                                    armed Scorpion guards are stationed here
                                    around the clock, inspecting the cargo of
                                    incoming merchants and checking the travel
                                    papers of anyone passing between the
                                    quarters. It is a common joke among the
                                    local citizenry that the gate's carvings are
                                    not meant to keep the monsters out of the
                                    Temple Quarter, but rather to prevent the
                                    holy men from escaping into the pleasures of
                                    the Licensed Quarter.
                                </p>
                            </div>

                            <div className="p-4 bg-[#ECE8DC]/50 border border-stone-300 rounded space-y-2 mt-4">
                                <h5 className="font-serif font-bold text-stone-900 flex items-center gap-1">
                                    <Award className="w-3.5 h-3.5" /> THE
                                    PRIESTESS'S PLEA
                                </h5>
                                <p className="text-[10.5px] text-stone-755 leading-relaxed">
                                    During her morning meditations, Shiba Shizue
                                    has witnessed a recurring omen: black crows
                                    landing on the bronze mirror of the Sun
                                    Goddess. She believes this portends a
                                    corruption of the city's spiritual
                                    foundations, stemming from the desecration
                                    of an ancient grave. She is willing to share
                                    her insights with magistrates who prove
                                    their purity and dedication to the Kami.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Page Footer */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>Ryoko Owari &mdash; City of Green Walls</span>
                    <span>37</span>
                </div>
            </div>

            {/* PAGE 38: YEMON'S LEGACY PART ONE & RUMORS */}
            <div
                id="col-chapter-four-page-38"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF GREEN WALLS * CHAPTER IV
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-3">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950 flex items-center gap-2">
                            <Scroll className="w-6 h-6 text-stone-850" />{' '}
                            Yemon's Legacy & Threats
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase tracking-wider">
                            Page 38 * The Trail of the Fallen Shugenja & Rumor
                            Mill No. 5
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-justify text-stone-850">
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wide text-stone-950 border-b border-stone-300 pb-1">
                                    YEMON'S LEGACY * PART ONE
                                </h4>
                                <p>
                                    The legacy of Isawa Yemon is a dark shadow
                                    that hangs over the spiritual community of
                                    Ryoko Owari. Decades ago, Yemon was a
                                    brilliant and promising shugenja of the
                                    Phoenix Clan, sent to Ryoko Owari to study
                                    the sacred history of the local shrines.
                                    However, his academic curiosity eventually
                                    degenerated into an obsession with forbidden
                                    magic and ancient, heretical cults that
                                    predated the arrival of the Great Clans.
                                </p>
                                <p>
                                    Yemon was eventually discovered, stripped of
                                    his name, and executed by the Scorpion Clan
                                    for blasphemy and treason. However, before
                                    his death, he managed to conceal several
                                    ancient scrolls and a series of cryptic,
                                    hand-drawn maps detailing the location of
                                    what he called the "First Vault" of the
                                    city. These documents were scattered across
                                    the city, hidden in plain sight inside the
                                    holy shrines and libraries of the Temple
                                    Quarter.
                                </p>
                                <p>
                                    According to the fragments found by later
                                    researchers, Yemon believed that the
                                    founding families of Ryoko Owari had built
                                    the city's green walls not only to protect
                                    themselves from mortal enemies, but to seal
                                    away a ancient spiritual entity of terrible
                                    power. Finding the pieces of Yemon's map is
                                    the first step to uncovering the location of
                                    this vault and stopping whoever seeks to
                                    open it.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="p-4 border-2 border-stone-400 bg-[#ECE8DC]/40 rounded-sm space-y-3">
                                <div className="flex justify-between items-baseline border-b border-stone-400 pb-1">
                                    <h4 className="font-bold text-stone-950 uppercase text-xs tracking-wide flex items-center gap-1.5">
                                        <Skull className="w-3.5 h-3.5 text-stone-800" />{' '}
                                        RUMOR MILL NO. 5
                                    </h4>
                                    <span className="font-mono text-[9px] text-stone-500 font-bold">
                                        RUMOR
                                    </span>
                                </div>
                                <p className="italic text-stone-900">
                                    "They say that during the night of the full
                                    moon, a strange, pale light can be seen
                                    flickering deep within the bamboo forest
                                    behind the Temple of Amaterasu. It doesn't
                                    look like torchlight or lanterns, but rather
                                    like the cold glow of a ghost's eye. Some of
                                    the younger monks went to investigate last
                                    month, but when they returned, they were
                                    completely mute and had strange, black
                                    markings carved into their skin. The abbots
                                    are trying to cover it up, claiming the boys
                                    were simply frightened by a wild boar, but
                                    everyone in the district knows better."
                                </p>
                                <div className="text-[10.5px] border-t border-stone-300 pt-2 space-y-1">
                                    <strong className="text-stone-950 block">
                                        Investigation Lead:
                                    </strong>
                                    <p>
                                        A TN 15 Theology or Investigation roll
                                        reveals that the cold glow is consistent
                                        with the manifestation of minor spirits
                                        of the dead (gaki) or ancient elemental
                                        kami that have been disturbed from their
                                        rest by recent construction or illicit
                                        digging near the temple grounds.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Page Footer */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>Ryoko Owari &mdash; City of Green Walls</span>
                    <span>38</span>
                </div>
            </div>

            {/* PAGE 39-40: THE SMALL HOLIES & SCHOLARS */}
            <div
                id="col-chapter-four-page-39"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF GREEN WALLS * CHAPTER IV
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-3">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            The Small Holies
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase tracking-wider">
                            Pages 39-40 * Minor Shrines, Ascetic Monks &
                            Mysterious Foreigners
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-justify text-stone-850">
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wide text-stone-950 flex items-center gap-1.5 border-b border-stone-300 pb-1">
                                    <CircleDot className="w-3.5 h-3.5 text-stone-850" />{' '}
                                    THE TEMPLE OF SADAHAKO
                                </h4>
                                <p>
                                    This small, quiet temple is dedicated to
                                    Sadahako, a legendary heroine of the
                                    Scorpion Clan who died during the early days
                                    of the city's founding. Unlike the grand,
                                    public shrines, the Temple of Sadahako is a
                                    place of private devotion and quiet
                                    mourning. It is located in a secluded corner
                                    of the quarter, surrounded by ancient
                                    cypress trees that block out the sun,
                                    keeping the temple courtyard in a state of
                                    eternal twilight.
                                </p>
                                <p>
                                    Local whisperers claim that the temple is
                                    built over a secret burial ground of the
                                    Shosuro family, and that the head monk
                                    maintains a hidden ledger in the basement
                                    containing the true names and histories of
                                    all the Scorpion spies who have died in the
                                    service of the Clan. Canny magistrates might
                                    find this ledger to be an invaluable
                                    resource, but attempting to access it would
                                    be a death sentence if discovered.
                                </p>
                            </div>

                            <div className="space-y-2 pt-4 border-t border-stone-300">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wide text-stone-950 flex items-center gap-1.5 border-b border-stone-300 pb-1">
                                    <CircleDot className="w-3.5 h-3.5 text-stone-850" />{' '}
                                    THE OLD TEMPLE OF SHOSURO
                                </h4>
                                <p>
                                    An ancient, partially ruined temple
                                    dedicated to the founding Kami Shosuro. The
                                    stone walls are covered in thick ivy, and
                                    many of the wooden supports have rotted
                                    away, but the inner sanctuary remains
                                    meticulously clean and heavily guarded. The
                                    monks who dwell here belong to a highly
                                    secretive order of the Scorpion Clan. They
                                    wear theatrical white masks at all times and
                                    speak only in sign language or whispered
                                    poetry.
                                </p>
                                <p>
                                    The temple is known for its extensive
                                    archives of dramatic plays, poetry, and
                                    historical chronicles, which are cared for
                                    by the silent monks. It is believed that the
                                    temple's library contains original,
                                    handwritten manuscripts by Shosuro herself,
                                    containing secrets about the true nature of
                                    her relationship with Shinsei and the early
                                    history of the Empire.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="space-y-2">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wide text-stone-950 border-b border-stone-300 pb-1">
                                    PEOPLE * THE TEMPLE SCHOLARS
                                </h4>
                                <p>
                                    <strong className="text-stone-950">
                                        Emori:
                                    </strong>{' '}
                                    An ancient, blind monk who has lived in the
                                    Temple of Sadahako for nearly eighty years.
                                    Emori is incredibly frail and speaks in a
                                    raspy, barely audible whisper, but his mind
                                    remains razor-sharp. He is a walking
                                    encyclopedia of local folklore, family
                                    lineages, and geographic history. He spends
                                    his days sitting on the temple porch,
                                    selling small hand-carved wooden charms to
                                    pilgrims. He knows the secret layouts of
                                    almost all the old estates in the Noble
                                    Quarter, but he will only share this
                                    information in exchange for rare tea or
                                    historical anecdotes.
                                </p>
                                <p>
                                    <strong className="text-stone-950">
                                        Yusrah:
                                    </strong>{' '}
                                    A foreign shugenja/scholar from the distant
                                    Burning Sands who has spent the last five
                                    years studying Rokugani theology under the
                                    silent monks of the Old Temple of Shosuro.
                                    Yusrah is a highly controversial figure in
                                    the district; she wears unusual foreign
                                    clothing, speaks with a heavy accent, and
                                    possesses strange astrological charts that
                                    local priests view with deep suspicion.
                                    However, her knowledge of the spiritual
                                    properties of sand, glass, and mineral
                                    compounds is unmatched. She believes that
                                    the green stone used to build the city's
                                    walls has unique spiritual properties that
                                    are being slowly corrupted by some external
                                    force.
                                </p>
                            </div>

                            <div className="p-4 border-2 border-stone-400 bg-[#ECE8DC]/40 rounded-sm space-y-3 mt-4">
                                <div className="flex justify-between items-baseline border-b border-stone-400 pb-1">
                                    <h4 className="font-bold text-stone-950 uppercase text-xs tracking-wide flex items-center gap-1.5">
                                        <Skull className="w-3.5 h-3.5 text-stone-800" />{' '}
                                        RUMOR MILL NO. 6
                                    </h4>
                                    <span className="font-mono text-[9px] text-stone-500 font-bold">
                                        RUMOR
                                    </span>
                                </div>
                                <p className="italic text-stone-900">
                                    "Don't trust the blind charm-carver Emori.
                                    They say his wooden charms are not meant for
                                    protection at all, but rather are carved
                                    from the wood of trees that grow on graves,
                                    designed to slowly drain the luck from
                                    anyone who carries them. Last month, a
                                    merchant bought ten of his charms for his
                                    caravans, and every single one of them was
                                    raided by bandits before they even crossed
                                    the river."
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Page Footer */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>Ryoko Owari &mdash; City of Green Walls</span>
                    <span>40</span>
                </div>
            </div>

            {/* PAGE 41: COMPREHENSIVE RUMOR MILL NOS. 7-12 */}
            <div
                id="col-chapter-four-page-41"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF GREEN WALLS * CHAPTER IV
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-3">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950 flex items-center gap-2">
                            <Scroll className="w-6 h-6 text-stone-850" /> The
                            Temple Quarter Rumor Mill
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase tracking-wider">
                            Page 41 * Complete Rumor Archive (Nos. 7 - 12)
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs leading-relaxed text-stone-850">
                        {/* Rumor 7 & 8 */}
                        <div className="space-y-4">
                            <div className="p-3 bg-[#ECE8DC]/40 border border-stone-300 rounded space-y-1">
                                <span className="font-mono font-black text-stone-950 uppercase text-[10px] tracking-wider block border-b border-stone-300 pb-0.5">
                                    RUMOR 7 * THE CORRUPTED OFFERING
                                </span>
                                <p className="italic text-stone-800">
                                    "The rice offered at the Temple of Daikoku
                                    last week was infested with tiny black
                                    worms. The priests buried it quickly, but
                                    some peasants saw them and say it's an omen
                                    that the Fortune of Wealth is turning his
                                    back on our city because of the governor's
                                    greed."
                                </p>
                            </div>

                            <div className="p-3 bg-[#ECE8DC]/40 border border-stone-300 rounded space-y-1">
                                <span className="font-mono font-black text-stone-950 uppercase text-[10px] tracking-wider block border-b border-stone-300 pb-0.5">
                                    RUMOR 8 * THE SILENT MONK'S SONG
                                </span>
                                <p className="italic text-stone-800">
                                    "One of the masked monks at the Old Temple
                                    of Shosuro was heard singing a beautiful,
                                    tragic love song late at night. The problem
                                    is, that monk has been mute since he took
                                    his vows ten years ago. Some say he is
                                    possessed by the spirit of a long-dead
                                    geisha."
                                </p>
                            </div>

                            <div className="p-3 bg-[#ECE8DC]/40 border border-stone-300 rounded space-y-1">
                                <span className="font-mono font-black text-stone-950 uppercase text-[10px] tracking-wider block border-b border-stone-300 pb-0.5">
                                    RUMOR 9 * THE MISSING HEIRLOOM
                                </span>
                                <p className="italic text-stone-800">
                                    "A sacred jade mirror, used for centuries to
                                    purify pilgrims at the Temple of Amaterasu,
                                    has vanished. Priestess Shizue is keeping it
                                    quiet to avoid panic, but she is secretly
                                    offering a small fortune to anyone who can
                                    retrieve it from the Licensed Quarter
                                    thieves."
                                </p>
                            </div>
                        </div>

                        {/* Rumor 10, 11, 12 */}
                        <div className="space-y-4">
                            <div className="p-3 bg-[#ECE8DC]/40 border border-stone-300 rounded space-y-1">
                                <span className="font-mono font-black text-stone-950 uppercase text-[10px] tracking-wider block border-b border-stone-300 pb-0.5">
                                    RUMOR 10 * THE FORBIDDEN GRAVE
                                </span>
                                <p className="italic text-stone-800">
                                    "A group of Scorpion guards were caught
                                    digging up an unmarked grave in the bamboo
                                    forest behind the Temple of Sadahako. When a
                                    priest questioned them, they claimed they
                                    were looking for a lost weapon, but they
                                    were carrying iron shackles and salt
                                    instead."
                                </p>
                            </div>

                            <div className="p-3 bg-[#ECE8DC]/40 border border-stone-300 rounded space-y-1">
                                <span className="font-mono font-black text-stone-950 uppercase text-[10px] tracking-wider block border-b border-stone-300 pb-0.5">
                                    RUMOR 11 * THE FOREIGN INSCRIPTION
                                </span>
                                <p className="italic text-stone-800">
                                    "The foreigner Yusrah has been spending
                                    hours copying the inscriptions on the
                                    ancient stone columns of the Gate of Oni's
                                    Teeth. She claims the carvings are not
                                    Rokugani in style, but rather match the
                                    glyphs of a fallen empire from across the
                                    sea."
                                </p>
                            </div>

                            <div className="p-3 bg-[#ECE8DC]/40 border border-stone-300 rounded space-y-1">
                                <span className="font-mono font-black text-stone-950 uppercase text-[10px] tracking-wider block border-b border-stone-300 pb-0.5">
                                    RUMOR 12 * THE BLOOD IN THE WELL
                                </span>
                                <p className="italic text-stone-800">
                                    "Water drawn from the well at the Temple of
                                    Sadahako has a metallic, bloody taste. The
                                    abbot claims it's just rust from the old
                                    iron bucket, but several pilgrims have
                                    fallen ill after drinking it, complaining of
                                    terrible nightmares about a giant scorpion."
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Page Footer */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>Ryoko Owari &mdash; City of Green Walls</span>
                    <span>41</span>
                </div>
            </div>
        </div>
    )
}
