import React from 'react'

// Custom SVG Icons for the Grimorire Demon feel
const SigilPentagram = () => (
    <svg
        className="w-10 h-10 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <circle cx="20" cy="20" r="16" />
        <path d="M20,4 L31,34 L10,16 L30,16 L9,34 Z" />
    </svg>
)

const SigilKey = () => (
    <svg
        className="w-10 h-10 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <circle cx="20" cy="12" r="6" />
        <line x1="20" y1="18" x2="20" y2="34" />
        <line x1="20" y1="34" x2="26" y2="34" />
        <line x1="20" y1="28" x2="24" y2="28" />
    </svg>
)

const SigilEyeHex = () => (
    <svg
        className="w-10 h-10 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <polygon points="20,4 34,12 34,28 20,36 6,28 6,12" />
        <path d="M10,20 C10,14 30,14 30,20 C30,26 10,26 10,20 Z" />
        <circle cx="20" cy="20" r="3.5" fill="currentColor" />
    </svg>
)

export default function DemonsView() {
    const demonsList = [
        {
            house: '1st House',
            title: 'DEMON OF IDENTITY // THE SELF-SHATTERER',
            description:
                "Born of vanity and absolute self-absorption. This demon manifests in unclean reflections and shattered mirrors. It feeds on the victim's dread of aging and loss of beauty, whispering that they are already a corpse. Its host begins to hear voices in their own thoughts that mock their every choice.",
            taboo: 'Must never gaze into a mirror at exactly midnight.',
        },
        {
            house: '2nd House',
            title: 'DEMON OF ACCUMULATION // THE GRAVEN HOARDER',
            description:
                'Cluttered spaces, piles of useless gold, and hoarded relics draw this parasite. It demands that nothing ever be thrown away. It creates an insatiable appetite for physical possessions, turning homes into dark labyrinths where the owner eventually suffocates beneath their own wealth.',
            taboo: 'Cannot enter any space that has been swept and ritually cleaned within 24 hours.',
        },
        {
            house: '3rd House',
            title: 'DEMON OF COMMUNICATION // THE WHISPERER OF LIES',
            description:
                'Emanates from internet trolls, venomous gossip, and structural misinformation. This entity exists as a virus of the spoken and written word, spreading discord. Those possessed find themselves compelled to lie constantly, even when the truth would benefit them.',
            taboo: 'Rendered completely mute if a silver coin is placed beneath the tongue.',
        },
        {
            house: '4th House',
            title: 'DEMON OF FOUNDATION // THE CELLAR DWELLED GUILT',
            description:
                'Sits in the deep, damp cellars of historic houses, born of ancestral shame, domestic violence, and long-buried family secrets. It mimics the footsteps of dead relatives on the floorboards, slowly driving the inhabitants mad with phantom smells of decay.',
            taboo: 'Must flee if a candle made of human fat is lit in the attic.',
        },
        {
            house: '5th House',
            title: 'DEMON OF CREATION // THE BLOOD-PAINTED ARTIST',
            description:
                'The dark side of absolute artistic genius. It feeds on creative block, manic obsession, and the desperation of failure. Artists under its influence are driven to paint or write using their own blood, excrement, or bodily fluids, creating art that induces fits in spectators.',
            taboo: 'Destroyed utterly if the art it inspired is burned to ashes.',
        },
        {
            house: '6th House',
            title: 'DEMON OF LABOR // THE SOUL-GRINDING DRONE',
            description:
                'Thrives in grey cubicles, corporate factories, and underpaid sweatshops. It feeds on exhaustion, burn-out, and the steady death of human ambition. Victims feel a heaviness on their chest as they sleep, waking up more exhausted than when they lay down.',
            taboo: 'Instantly banished if the host quits their job with absolute intent.',
        },
        {
            house: '7th House',
            title: 'DEMON OF UNION // THE SHADOW SPOUSE',
            description:
                'The core demon of the Seventh House. It is born of toxic relationships, domestic codependency, and murderous jealousy. It binds itself to couples, amplifying arguments and planting seeds of paranoia. One partner will begin to see a dark shadow sleeping beside them in bed.',
            taboo: 'Cannot cross a line of pure salt poured between spouses.',
        },
        {
            house: '8th House',
            title: 'DEMON OF DISSOLUTION // THE ROT-EATER',
            description:
                'Infests graveyards, medical waste facilities, and abandoned morgues. This demon accelerates physical and mental decay. It loves the stench of biological putrefaction and whispers to the depressed that death is the only comforting dark room left.',
            taboo: 'Avoids any site where the scent of fresh pine needles is thick.',
        },
        {
            house: '9th House',
            title: 'DEMON OF PHILOSOPHY // THE BLIND PROPHET',
            description:
                "Born of extreme religious fanaticism, dogmatic cults, and absolute intellectual arrogance. It presents itself as a glowing angel or a voice from heaven, instructing the victim to perform heinous acts of violence in the name of a 'higher truth'.",
            taboo: 'Cannot speak if confronted with an honest, logical contradiction.',
        },
        {
            house: '10th House',
            title: 'DEMON OF STATUS // THE TYRANT OF HUBRIS',
            description:
                'Climbs the corporate ladder on a ladder of bones. This demon infests politicians, military dictators, and ruthless executives. It removes all human empathy, replacing it with an icy, calculating drive to dominate and humiliate all subordinates.',
            taboo: 'Stripped of power if forced to bow before an innocent child.',
        },
        {
            house: '11th House',
            title: 'DEMON OF SOCIETY // THE MOB-BEAST',
            description:
                'A collective intelligence that only exists when hundreds of people gather in panic or rage. It possesses riots, football hooligans, and lynch mobs, wiping out individual consciousness and replacing it with a burning desire to smash and burn.',
            taboo: 'Disperses immediately if the crowd is split into small groups.',
        },
        {
            house: '12th House',
            title: 'DEMON OF ISOLATION // THE SILENT HERMIT',
            description:
                'The demon of absolute silence and solitary confinement. It enters when a human is entirely cut off from contact. It makes noises seem deafening and slowly turns the silence itself into a heavy, crushing physical weight that suffocates.',
            taboo: "Flee if a genuine human voice calls out the victim's true name.",
        },
    ]

    return (
        <div
            id="ua-demons-chapter"
            className="space-y-16 mt-24 border-t-8 border-black pt-20 bg-[#FAF8F5] p-6 md:p-12 relative select-text">
            {/* ========================================================== */}
            {/* CHAPTER HEADER */}
            {/* ========================================================== */}
            <div
                id="ua-demons-cover"
                className="border-4 border-double border-black p-8 text-center bg-[#FCFBF8] space-y-6 select-text">
                <div className="flex justify-center space-x-6 opacity-75">
                    <SigilPentagram />
                    <SigilKey />
                    <SigilEyeHex />
                </div>

                <div className="space-y-3 py-4">
                    <span className="font-mono text-sm font-black tracking-[0.2em] text-stone-500 uppercase block">
                        CLERICAL DEMONOLOGY MANUAL
                    </span>
                    <h1 className="font-serif text-4xl md:text-5xl font-black text-black uppercase tracking-tight leading-none">
                        DEMONS OF THE SEVENTH HOUSE
                    </h1>
                    <p className="font-mono text-[10px] uppercase text-stone-500 tracking-widest mt-2">
                        PSYCHIC TUMORS // TRANSGRESION PARASITES // THE TWELVE
                        PLAGUES
                    </p>
                </div>
            </div>

            {/* ========================================================== */}
            {/* EXPLANATORY ESSAY */}
            {/* ========================================================== */}
            <div id="ua-demons-intro" className="space-y-6 max-w-4xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-serif text-sm text-stone-900 leading-relaxed text-justify">
                    <div className="space-y-4">
                        <p className="first-letter:float-left first-letter:text-5xl first-letter:font-black first-letter:mr-2 first-letter:font-serif first-letter:text-black">
                            A demonic manifestation is not a physical monster
                            from an underworld of pitchforks and sulfur. It is a
                            psychic tumor, a concentrated patterns of obsessive
                            negative energy that tears at the fabric of the
                            human mind. Demons have no physical form of their
                            own; they exist as viruses of meaning, parasitic
                            programs that infect the host's perception.
                        </p>
                        <p>
                            In the occult underground, they are classified
                            according to the Twelve Houses of the astrological
                            soul wheel. Each demon has a specific hot-button
                            issue it feeds on, and a corresponding taboo that
                            limits its power in our world.
                        </p>
                    </div>
                    <div className="space-y-4 md:border-l border-stone-300 md:pl-8">
                        <p>
                            Summoning a demon is a high-risk gamble. It requires
                            an act of supreme transgression--spilling innocent
                            blood, desecrating a tomb, or performing a major
                            taboo. Once summoned, the demon must be housed
                            inside a vessel or a living host. If the vessel
                            breaks, the demon turns on its summoner with
                            terrible fury.
                        </p>
                        <div className="border-l-4 border-black pl-4 py-2 bg-stone-100 font-sans text-xs uppercase tracking-wider text-stone-700">
                            <strong>BANISHMENT WARNING:</strong> NEUTRALIZE THE
                            DEMON ONLY BY FORCING IT TO BREAK ITS CORRESPONDING
                            ASTROLOGICAL TABOO.
                        </div>
                    </div>
                </div>
            </div>

            {/* ========================================================== */}
            {/* THE TWELVE DEMONS */}
            {/* ========================================================== */}
            <div className="space-y-12 max-w-5xl mx-auto border-t border-black pt-12">
                <h2 className="font-serif text-2xl font-black text-center text-black uppercase tracking-widest border-b border-black pb-2">
                    THE TWELVE ASTROLOGICAL PARASITES
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {demonsList.map((demon, dIdx) => (
                        <div
                            id={`demon-card-${dIdx}`}
                            key={demon.house}
                            className="border-2 border-black bg-white p-6 relative shadow-md select-text space-y-4">
                            <div className="border-b border-stone-400 pb-2">
                                <span className="font-mono text-[10px] tracking-widest text-stone-500 font-bold block">
                                    ASTROLOGICAL HOUSING: {demon.house}
                                </span>
                                <h3 className="font-serif text-lg font-black tracking-tight text-black">
                                    {demon.title}
                                </h3>
                            </div>

                            <p className="font-serif text-xs text-stone-800 leading-relaxed text-justify">
                                {demon.description}
                            </p>

                            <div className="border-l-4 border-red-900 pl-3 py-1 bg-red-50 text-[11px]">
                                <strong className="font-mono text-red-900 block uppercase">
                                    [!] DEMONIC TABOO:
                                </strong>
                                <p className="font-serif text-stone-800 leading-normal italic text-justify">
                                    {demon.taboo}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* ========================================================== */}
            {/* SUMMONING AND BANISHING */}
            {/* ========================================================== */}
            <div className="bg-stone-100 border-2 border-black p-6 md:p-8 max-w-4xl mx-auto space-y-4">
                <div className="border-b border-stone-400 pb-2 flex justify-between items-center font-mono text-xs font-black text-black">
                    <span>SUMMONING AND BANISHING MECHANISMS</span>
                    <span>[OCCULT SECURITY MANUAL]</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-serif text-xs text-stone-800">
                    <div className="space-y-2 text-justify">
                        <h4 className="font-sans text-[11px] font-bold text-stone-900 uppercase">
                            THE SUMMONING PROTOCOL
                        </h4>
                        <p>
                            Summoning a Demon of the Seventh House is never done
                            by accident. It is a slow, methodical ritual of
                            degradation. The summoner must create a sigil of the
                            target House using iron gall ink mixed with the
                            blood of a black bird.
                        </p>
                        <p>
                            The ritual must take place in a dead zone--a place
                            where no child has been born for fifty years, or a
                            room where a suicide occurred. The summoner must
                            offer a symbolic token that represents the target's
                            obsession: a hoarded coin, a forged document, or an
                            item of stolen clothing.
                        </p>
                    </div>

                    <div className="space-y-2 text-justify md:border-l border-stone-300 md:pl-6">
                        <h4 className="font-sans text-[11px] font-bold text-stone-900 uppercase">
                            THE BANISHMENT PROCEDURES
                        </h4>
                        <p>
                            If a demon is loosed upon you, physical weapons are
                            useless. Guns and knives will pass through its
                            psychic form, only agitating its rage. You must use
                            symbolic warfare.
                        </p>
                        <p>
                            Discover the demon's True Name--usually a sequence
                            of letters spelled out by the victim's erratic
                            heartbeat or the static on an old cathode-ray
                            television. Force the demon's host to violate its
                            corresponding House Taboo. Once the taboo is broken,
                            the parasite is forcefully extracted from the mortal
                            shell and sent screaming back into the non-Euclidean
                            voids of the outer darkness.
                        </p>
                    </div>
                </div>
            </div>

            {/* ========================================================== */}
            {/* PAGE FOOTER MARKER */}
            {/* ========================================================== */}
            <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-6">
                CLERICAL DEMONOLOGY ARCHIVE * SECTION SEVEN VERBATIM
                TRANSCRIPTION
            </div>
        </div>
    )
}
