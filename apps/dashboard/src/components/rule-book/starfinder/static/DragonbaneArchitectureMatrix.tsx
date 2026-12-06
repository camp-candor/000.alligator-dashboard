import React from 'react'
import {
    Network,
    Cloud,
    Wind,
    Boxes,
    Terminal,
    ArrowRight,
    BookOpen,
    Activity,
    Compass,
    Layers,
} from 'lucide-react'

interface MatrixRow {
    roll: number
    cloud: string
    flow: string
    grit: string
    byte: string
}

const ARCHITECTURE_MATRIX_DATA: MatrixRow[] = [
    {
        roll: 4,
        cloud: 'Windmill entrance flanked by tilting wooden planks',
        flow: 'Towering vertical mill shafts and high dizzying scaffolding',
        grit: 'Tin soldiers marching in circular erratic defense lines',
        byte: 'A delusionary mirror trick making corridors look infinite',
    },
    {
        roll: 5,
        cloud: 'Fully hidden by dense, choking odious sulfur fog',
        flow: 'Flooded sewers with thick rising sewer sludge',
        grit: 'Chittering mud crickets and breeding rot infestations',
        byte: 'Volatile gas pockets sensitive to open torches',
    },
    {
        roll: 6,
        cloud: 'Submerged under a murky, highly toxic caustic pool',
        flow: 'Eroded drainage chambers with dripping yellow acid',
        grit: 'Stinger-tailed hornets and corrosive slimes',
        byte: 'Corrosive acid spray triggered by a rusted wall latch',
    },
    {
        roll: 7,
        cloud: 'Sacked vault entrance littered with broken chests',
        flow: 'Maze of looted rooms and ransacked library halls',
        grit: 'Rogue scavengers stripping valuable wall copper',
        byte: 'Poisoned needle trap concealed within a dummy trinket box',
    },
    {
        roll: 8,
        cloud: 'Sealed by a shimmering, illogical paradox barrier',
        flow: 'Non-Euclidean maze where left turns lead back to start',
        grit: 'Unstable phase-wandering dream beasts and logical paradoxes',
        byte: 'A puzzling, binary logic lock that defies normal keys',
    },
    {
        roll: 9,
        cloud: 'Gargoyle-carved cathedral facade shrouded in dark ash',
        flow: 'Circular chambers decorated with contorted stone pillars',
        grit: 'Awakened stone gargoyles and crawling hideosities',
        byte: 'Deceptive, hideous stone face trap that snaps shut on limbs',
    },
    {
        roll: 10,
        cloud: 'Profaned temple doors sealed under black tar wreathes',
        flow: 'Chapel with overturned altars and smashed relics',
        grit: 'Blasphemous cultist zealots chanting execrable curses',
        byte: 'Sacrilegious soul-draining ward that inflicts dark nightmares',
    },
    {
        roll: 11,
        cloud: 'Concealed cellar hatch hidden within a shady crawlspace',
        flow: 'Labyrinthine damp tunnels serving as outlaw escape routes',
        grit: 'Deserter scouts and black-market smugglers guarding chests',
        byte: 'Spring-shot dart wire trap rigged inside a smuggle stash',
    },
    {
        roll: 12,
        cloud: 'Skewed gatehouse leaning over a sharp, unaligned ridge',
        flow: 'Asymmetric Halls where ceiling and floors slope unevenly',
        grit: 'Warped mirror reflections acting as hostile phantoms',
        byte: 'A lopsided mirror puzzle requiring alignment of crooked angles',
    },
    {
        roll: 13,
        cloud: 'Perfumed drainage pipe glowing with warm peach mist',
        flow: 'Tile-lined hot-spring vaults flowing with luscious fluids',
        grit: 'Peach slimes and luxury cultists enjoying hot springs',
        byte: 'Warm steam geyser trap bursting in sweet, blinding sprays',
    },
    {
        roll: 14,
        cloud: 'Majestic archway flanked by heavy stone knight statues',
        flow: 'Vast throne halls and high vaulted noble armories',
        grit: 'Elite warrior spectral knights holding an absolute chokepoint',
        byte: 'Riddle of the Noble Crest, a ward that shocks dishonorable acts',
    },
    {
        roll: 15,
        cloud: 'Straw-covered barn doors concealed in dry golden hay fields',
        flow: 'Eerily woven dry-bark tunnels under a golden straw roof',
        grit: 'Territorial dry-grass scarecrows and ravenous farm pests',
        byte: 'Collapsing light straw ceiling trap triggered by heavy steps',
    },
    {
        roll: 16,
        cloud: 'Trench line camouflaged by flourishing, thick green ferns',
        flow: 'Underground garden of glowing bioluminescent virid moss',
        grit: 'Forest guardians and wild beasts nesting in verdant roots',
        byte: 'Noxious moss spores exploding on touch to inflict poison',
    },
    {
        roll: 17,
        cloud: 'Archway of dark stone flanked by twin ink-stained columns',
        flow: 'Pristine scriptorium with thousands of black scroll racks',
        grit: 'Stained spectral scribes and parchment book-constructs',
        byte: 'Riddle-locked spell ward page that zaps minds with black ink',
    },
    {
        roll: 18,
        cloud: 'Sealed with a heavy red stone door smeared with fresh blood',
        flow: 'Defiled blood-chapel decorated with sanguine stone pillars',
        grit: 'Fierce, blood-drunk red drakes and sacrifice guardians',
        byte: 'Cursed blood altar that siphons life force from close heroes',
    },
    {
        roll: 19,
        cloud: 'Rusted boiler hatch opening into a deep water sinkhole',
        flow: 'Flooded coral pipes with heavy marine currents and algae',
        grit: 'Deep water elemental spheres and wild tide sharks on patrol',
        byte: 'Pressure lock doors requiring underwater gear operation',
    },
    {
        roll: 20,
        cloud: 'Radiant archway on highest peak, shining like a beacon',
        flow: 'High, open-air ivory temples illuminated by sun beams',
        grit: 'Ethereal angelic protectors radiating golden shield fields',
        byte: 'Blinding flash solar trap burning resolve and willpower',
    },
    {
        roll: 21,
        cloud: 'Vein of glittering, fossilized golden resin on canyon edge',
        flow: 'Crystalline amber mines with glowing resin insect veins',
        grit: 'Reanimated fossil monsters encased in ancient yellow amber',
        byte: 'Sticky amber traps dragging explorers to absolute standstill',
    },
    {
        roll: 22,
        cloud: 'Rusted kiln fireplace venting dark roasted herbal smoke',
        flow: 'Obsidian furnace halls filled with black brewing vats',
        grit: 'Hot magma-goblins carrying boiling coffee elixir jars',
        byte: 'Searing steam exhaust lines threatening fingers and skin',
    },
    {
        roll: 23,
        cloud: 'Hidden iron door behind fake rock panels on canyon wall',
        flow: 'Labyrinth of double-sided false walls and dark hideouts',
        grit: 'Smugglers and counterfeit guards protecting bootleg boxes',
        byte: 'Rigged coin chest trap releasing gas on inspection',
    },
    {
        roll: 24,
        cloud: 'Obsolete rusted lift shaft with snapping frayed wire lines',
        flow: 'Silent mechanical workshop with obsolete copper machinery',
        grit: 'Rusted inert iron droids standing in dusty, defunct halls',
        byte: 'Snapping wire gears and loose metal plates that collapse',
    },
    {
        roll: 25,
        cloud: 'Mirage-shimmering fountain entrance flanking oasis rocks',
        flow: 'Holographic labyrinth chambers reflecting false pristine corridors',
        grit: 'Illusory sand phantoms that disappear upon taking damage',
        byte: 'A shifting wall maze trap altering room layouts mid-combat',
    },
    {
        roll: 26,
        cloud: 'Defiled skeletal crypt entrance sinking into rot stench',
        flow: 'Claustrophobic bone-lined catacombs overflowing with rot mud',
        grit: 'Festering plague-ghouls and swarms of flesh-eating mites',
        byte: 'Noxious rot cloud traps causing severe physical fatigue',
    },
    {
        roll: 27,
        cloud: 'Unglazed brick window of a monotonous high academy',
        flow: 'Infinite repetitive hallways of lifeless grey brick and stone',
        grit: 'Tedious paper-golems reading dry ancient text lines',
        byte: 'Arid dust winds draining speed and causing total confusion',
    },
    {
        roll: 28,
        cloud: 'Stinking sewer discharge vault dripping thick green slop',
        flow: 'Damp tunnels coated in giant glistening loathsome molds',
        grit: 'Repulsive mud-worms and mutated sewer beetles on patrol',
        byte: 'Thick gluey sludge pools that bond to legs on contact',
    },
    {
        roll: 29,
        cloud: 'Vicious thorny ravine path covered in sticky spider silk',
        flow: 'Web-bound chamber layouts constructed of dense cocoon walls',
        grit: 'Chittering shell-spiders hatchlings crawling in dark shadows',
        byte: 'Weight-sensitive tripwires dropping giant web nets on heroes',
    },
    {
        roll: 30,
        cloud: 'Cracked stone dome roof opening wreathed in dark runes',
        flow: 'Hollow desecrated cathedral rooms with inverted pillars',
        grit: 'Profane cultist chanters summon shadow-claws from the void',
        byte: 'Desecrated runic ward siphoning player cognitive reserve',
    },
    {
        roll: 31,
        cloud: 'Sealed heavy double brass flood-gates showing dragon seals',
        flow: 'Hoard chambers buried deep inside towering copper coin hillocks',
        grit: 'Insatiable gold beetles eating precious weapons and armor',
        byte: 'Triggered coin landslide traps burying heroes under gold weight',
    },
    {
        roll: 32,
        cloud: 'Whispering garden pathway covered in dense shadow ivy',
        flow: 'Slanderous whispering galleries where echoes carry words',
        grit: 'Stealthy court conspirators and hidden phantom spies',
        byte: 'Concealed wall slots firing poison-tipped frame darts',
    },
    {
        roll: 33,
        cloud: 'Spiked metal iron gatehouse displaying dark imperial crests',
        flow: 'Oppressive cell chambers with thick iron-grate cage structures',
        grit: 'Cruel legionnaire dungeon inquisitors and armor hounds',
        byte: 'Heavy falling portcullis grids that trap and divide party members',
    },
    {
        roll: 34,
        cloud: 'Pulsating warm moss-slit smelling of extreme biological heat',
        flow: 'Fetal-chamber halls lined with delicate glowing membranes',
        grit: 'Vicious membrane beetles defending egg clutches fiercely',
        byte: 'Fragile cosmic egg bursts spilling scorching burning vapor',
    },
    {
        roll: 35,
        cloud: 'Thick reinforced wood gatehouse displaying bloody bloodstains',
        flow: 'Massive open-air stadium rows under violent windy skies',
        grit: 'Hostile combatant squads and fierce armored battle drakes',
        byte: 'Heavy swinging steel-shod blades slicing through pathways',
    },
    {
        roll: 36,
        cloud: 'Rotting wood garbage chute leading inside a damp alley',
        flow: 'Smoldering scrap mounds of crumbling junk and old metal',
        grit: 'Scrap scavengers pulling apart metal gear with claw traps',
        byte: 'Unstable junk piles tumbling down to bury and entangle foes',
    },
    {
        roll: 37,
        cloud: 'Barricaded timber wall gates lined with sharp spiked stakes',
        flow: 'Insular timber rooms fortified behind double locked doors',
        grit: 'Ominous hamlet militia men carrying heavy iron hammers',
        byte: 'Hidden snare chains pulling heroes up into hanging positions',
    },
    {
        roll: 38,
        cloud: 'Slippery wood mud ramp dripping with smelly pig manure',
        flow: 'Sloppy pens with knee-deep composting sewage and filth',
        grit: 'Bloated muck-moths and wet slop-worms breeding in rot',
        byte: 'Sticky manure mud pits that completely halt character movement',
    },
    {
        roll: 39,
        cloud: 'Shimmering void rift floating silently in a dark canyon',
        flow: 'Non-Euclidean star path bridges crossing infinite dark chasms',
        grit: 'Ethereal void shadows that target user spell points',
        byte: 'Vacuum pockets that silence all voice and casting abilities',
    },
]

const ROLL_TO_FLAVOR: Record<number, string> = {
    4: 'quixotic-achromatic',
    5: 'odious-achromatic',
    6: 'mordant-achromatic',
    7: 'kleptomaniacal-achromatic',
    8: 'irrational-achromatic',
    9: 'grotesque-achromatic',
    10: 'execrable-achromatic',
    11: 'criminal-achromatic',
    12: 'asymmetrical-achromatic',
    13: 'chromatic-peach',
    14: 'chromatic-nobel',
    15: 'chromatic-straw',
    16: 'chromatic-virid',
    17: 'chromatic-ink',
    18: 'achromatic-blood',
    19: 'chromatic-marine',
    20: 'achromatic-light',
    21: 'chromatic-amber',
    22: 'chromatic-coffee',
    23: 'bootlegged-achromatic',
    24: 'defunct-achromatic',
    25: 'fallacious-achromatic',
    26: 'horrible-achromatic',
    27: 'jejune-achromatic',
    28: 'loathsome-achromatic',
    29: 'nasty-achromatic',
    30: 'profane-achromatic',
    31: 'rapacious-achromatic',
    32: 'slanderous-achromatic',
    33: 'tyrannical-achromatic',
    34: 'unborn-achromatic',
    35: 'vehement-achromatic',
    36: 'worthless-achromatic',
    37: 'xenophobic-achromatic',
    38: 'yucky-achromatic',
    39: 'zeronic-achromatic',
}

export function DragonbaneArchitectureMatrix() {
    return (
        <section
            id="section-architecture-matrix-static"
            className="border-4 border-double border-black p-6 rounded bg-stone-50/15 flex flex-col gap-6 selection:bg-neutral-800 selection:text-white">
            {/* SECTION HEADER */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-black pb-4">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-black text-amber-50 rounded">
                        <Network className="w-5 h-5 text-indigo-400" />
                    </div>
                    <div>
                        <h2 className="font-serif text-2xl font-black uppercase tracking-tight text-neutral-900">
                            Generation Table
                        </h2>
                    </div>
                </div>
            </div>

            {/* SAMPLE ALGORITHMIC OUTPUT SHOWCASE */}
            <div className="border border-black bg-stone-100 rounded p-5 flex flex-col gap-4 relative overflow-hidden shadow-xs">
                <div className="absolute right-0 top-0 translate-x-3 -translate-y-3 opacity-5">
                    <Terminal className="w-24 h-24 text-black" />
                </div>

                <span className="font-mono text-[9px] font-bold text-indigo-700 uppercase tracking-wider block">
                    Sample Algorithmic Parse Output [Roll: 7, 14, 16, 5]
                </span>

                <blockquote className="border-l-4 border-black pl-4 py-1.5 my-1">
                    <p className="font-serif text-base font-black italic leading-relaxed text-neutral-900">
                        &ldquo;The site is accessed through a sacked vault
                        entrance littered with broken chests (Cloud: 7), leading
                        into vast throne halls and high vaulted noble armories
                        (Flow: 14). The sector is currently held by forest
                        guardians and wild beasts nesting in verdant roots
                        (Grit: 16), and your path deeper into the complex is
                        threatened by volatile gas pockets sensitive to open
                        torches (Byte: 5).&rdquo;
                    </p>
                </blockquote>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-3 border-t border-black/10">
                    <div className="space-y-1">
                        <span className="font-mono text-[8.5px] font-extrabold text-neutral-500 uppercase flex items-center gap-1">
                            [7] Cloud (Ingress)
                        </span>
                        <p className="font-serif text-xs font-bold text-neutral-800">
                            Sacked vault entrance with broken chests
                        </p>
                    </div>
                    <div className="space-y-1">
                        <span className="font-mono text-[8.5px] font-extrabold text-neutral-500 uppercase flex items-center gap-1">
                            [14] Flow (Environment)
                        </span>
                        <p className="font-serif text-xs font-bold text-neutral-800">
                            Vast throne halls & noble armories
                        </p>
                    </div>
                    <div className="space-y-1">
                        <span className="font-mono text-[8.5px] font-extrabold text-neutral-500 uppercase flex items-center gap-1">
                            [16] Grit (Inhabitants)
                        </span>
                        <p className="font-serif text-xs font-bold text-neutral-800">
                            Forest guardians & wild beasts
                        </p>
                    </div>
                    <div className="space-y-1">
                        <span className="font-mono text-[8.5px] font-extrabold text-neutral-500 uppercase flex items-center gap-1">
                            [5] Byte (Friction Point)
                        </span>
                        <p className="font-serif text-xs font-bold text-neutral-800">
                            Volatile gas pockets
                        </p>
                    </div>
                </div>
            </div>

            {/* SYSTEMIC DECODING PROFILE (FULL WIDTH) */}
            <div className="border border-black bg-white rounded p-4 flex flex-col gap-4 shadow-2xs">
                <div className="flex items-center gap-1.5 border-b border-neutral-200 pb-2">
                    <BookOpen className="w-4 h-4 text-indigo-700" />
                    <h4 className="font-serif font-black text-sm text-neutral-900 uppercase">
                        The Systemic Decoding Profile
                    </h4>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 font-serif text-[12.5px] leading-relaxed text-neutral-800">
                    <div className="bg-neutral-50/40 p-3.5 rounded border border-neutral-100 flex flex-col gap-1">
                        <div className="flex items-center gap-2 mb-1">
                            <Cloud className="w-4 h-4 text-indigo-600 shrink-0" />
                            <b className="text-neutral-950 font-extrabold block">
                                Cloud (The Ingress Parameter)
                            </b>
                        </div>
                        <span className="text-xs text-neutral-600 leading-normal">
                            Defines the macro-layer. It details how the
                            character transitions from the campaign travel map
                            into the localized zone. Governs the initial breach
                            challenge or resource/skill taxation.
                        </span>
                    </div>

                    <div className="bg-neutral-50/40 p-3.5 rounded border border-neutral-100 flex flex-col gap-1">
                        <div className="flex items-center gap-2 mb-1">
                            <Wind className="w-4 h-4 text-sky-600 shrink-0" />
                            <b className="text-neutral-950 font-extrabold block">
                                Flow (The Environment Parameter)
                            </b>
                        </div>
                        <span className="text-xs text-neutral-600 leading-normal">
                            Defines the physical layout realities. Dictates room
                            geometry, corridors, vertical layouts, and theme
                            parameters that govern spatial positioning and
                            line-of-sight during checks.
                        </span>
                    </div>

                    <div className="bg-neutral-50/40 p-3.5 rounded border border-neutral-100 flex flex-col gap-1">
                        <div className="flex items-center gap-2 mb-1">
                            <Boxes className="w-4 h-4 text-[#a51c30] shrink-0" />
                            <b className="text-neutral-950 font-extrabold block">
                                Grit (The Inhabitant Parameter)
                            </b>
                        </div>
                        <span className="text-xs text-neutral-600 leading-normal">
                            Maps the localized threat ecosystem. Informs the
                            player exactly what tactical squads, beasts, or
                            guardians occupy the chamber coordinates, regulating
                            direct martial friction.
                        </span>
                    </div>

                    <div className="bg-neutral-50/40 p-3.5 rounded border border-neutral-100 flex flex-col gap-1">
                        <div className="flex items-center gap-2 mb-1">
                            <Terminal className="w-4 h-4 text-[#059669] shrink-0" />
                            <b className="text-neutral-950 font-extrabold block">
                                Byte (The Friction/Hazard Parameter)
                            </b>
                        </div>
                        <span className="text-xs text-neutral-600 leading-normal">
                            Represents the environmental threat, trap, or
                            non-combat puzzle blocking standard progression.
                            These hazards demand lateral thinking under penalty
                            of physical damage or mental debuffs.
                        </span>
                    </div>
                </div>
            </div>

            {/* MATRIX TABLE (FULL WIDTH) */}
            <div className="flex flex-col gap-3">
                <span className="font-mono text-[9px] font-bold text-neutral-400 uppercase tracking-wider block">
                    Unified 4 x D6 Architecture Matrix
                </span>

                <div className="border border-black rounded overflow-hidden shadow bg-white">
                    <div className="grid grid-cols-12 bg-neutral-900 text-white font-mono text-[9.5px] uppercase font-bold py-2.5 px-3 text-center border-b border-black">
                        <div className="col-span-2 text-left text-amber-400">
                            Flavor
                        </div>
                        <div className="col-span-2 text-left">
                            Cloud (Ingress / Approach)
                        </div>
                        <div className="col-span-3 text-left">
                            Flow (Core Environment)
                        </div>
                        <div className="col-span-3 text-left">
                            Grit (Inhabitants / Threats)
                        </div>
                        <div className="col-span-2 text-left">
                            Byte (Friction / Hazard)
                        </div>
                    </div>

                    <div className="flex flex-col divide-y divide-neutral-150">
                        {ARCHITECTURE_MATRIX_DATA.map((row) => (
                            <div
                                key={row.roll}
                                className="grid grid-cols-12 text-[11px] font-mono py-3.5 px-3 items-center hover:bg-neutral-50/50">
                                {/* Flavor with Index Match */}
                                <div className="col-span-2 text-left flex items-center gap-1.5 font-mono font-bold text-[#a51c30] text-[9.5px]">
                                    <span className="px-1 py-0.5 rounded text-[8.5px] font-mono font-extrabold text-neutral-600 bg-neutral-100 border border-neutral-250 shrink-0">
                                        {row.roll}
                                    </span>
                                    <span className="truncate pr-1">
                                        {ROLL_TO_FLAVOR[row.roll]}
                                    </span>
                                </div>

                                {/* Cloud Parameter */}
                                <div className="col-span-2 text-left font-serif font-semibold text-neutral-900 leading-tight pr-1">
                                    {row.cloud}
                                </div>

                                {/* Flow Parameter */}
                                <div className="col-span-3 text-left font-sans text-neutral-700 leading-tight pr-2">
                                    {row.flow}
                                </div>

                                {/* Grit Parameter */}
                                <div className="col-span-3 text-left font-serif text-rose-800 leading-tight pr-2">
                                    [X] {row.grit}
                                </div>

                                {/* Byte Parameter */}
                                <div className="col-span-2 text-left font-mono text-[#059669] leading-tight font-medium">
                                    {row.byte}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex items-center gap-2 p-3 bg-indigo-50/10 rounded border border-indigo-200 font-sans text-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
                    <p className="font-serif italic text-[#312e81]">
                        Note: All values in this matrix are arranged logically
                        across 21 tiers to facilitate simultaneous single-roll
                        generation during solo-play sessions.
                    </p>
                </div>
            </div>
        </section>
    )
}
