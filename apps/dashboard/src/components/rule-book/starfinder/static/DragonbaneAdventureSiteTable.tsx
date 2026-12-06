import React from 'react'
import {
    ShieldAlert,
    Map,
    Home,
    Users,
    AlertTriangle,
    Skull,
    BookOpen,
    Layers,
    Sparkles,
    Workflow,
} from 'lucide-react'

interface SiteOption {
    roll: number
    ingress: string
    architecture: string
    inhabitants: string
    hazard: string
    boss: string
}

const SITE_MATRIX_ROWS: SiteOption[] = [
    {
        roll: 4,
        ingress: 'Hidden trapdoor under the floorboards of a windmill',
        architecture:
            'High wooden mill tower with spinning sails and dizzying heights',
        inhabitants: 'Clockwork tin soldiers pretending to be grand knights',
        hazard: 'Dizzying, rapidly spinning wooden mill sails and fragile gears',
        boss: 'The Brass Giant, a delusionary colossus of old boiler parts',
    },
    {
        roll: 5,
        ingress: 'Submerged tunnel beneath a bubbling, black bog',
        architecture:
            'Damp, moss-covered obsidian sewer vaults thick with mold',
        inhabitants: 'Scurrying plague rats and blind mud crickets',
        hazard: 'Pockets of repulsive, combustible carbon miasma gas',
        boss: 'The Lurker in the Mire, a tentacled horror sleeping in rot',
    },
    {
        roll: 6,
        ingress: 'Corroded drainage pipe dripping with warm green sludge',
        architecture: 'Etched stone chambers eaten away by caustic vapors',
        inhabitants:
            'Acidic slimes and chittering, stinger-tailed copper hornets',
        hazard: 'Hissing acid spray nozzle jets triggered by weight plates',
        boss: 'Enormous Termite Queen spitting concentrated corrosive acid',
    },
    {
        roll: 7,
        ingress: 'Pillaged museum vault door pried open with iron crowbars',
        architecture:
            'Sacked counting-house with overturned desks and empty chests',
        inhabitants: 'Greedy bandit lookouts and sneaky lockpickers',
        hazard: 'Deceptive chest traps rigged with spring-loaded gold snatchers',
        boss: 'The Grand Purloiner, a master thief hoarding stolen crowns',
    },
    {
        roll: 8,
        ingress: 'Gravity-defying floating cellar door hanging in mid-air',
        architecture:
            'Escher-like stone staircases folding onto themselves upside down',
        inhabitants:
            'Whispering optical apparitions and illogical non-Euclidean wisps',
        hazard: 'Paradoxical riddle tiles that shift room coordinates on stepping',
        boss: 'The Paradox Golem, a hovering entity of contradictory runes',
    },
    {
        roll: 9,
        ingress: 'Heavy iron archway framed by screaming gargoyle faces',
        architecture:
            'Gothic cathedral catacombs decorated with distorted stone statues',
        inhabitants:
            'Deformed flesh larvae and swooping stone-winged gargoyles',
        hazard: 'Screaming stony mouth traps releasing deafening psychic wails',
        boss: 'Gargoyle Patriarch, a monolith of hideous, living crag-stone',
    },
    {
        roll: 10,
        ingress: 'Defiled cathedral iron gates smeared with profane black tar',
        architecture:
            'Ransacked temple halls with blasphemous runes carved in blood',
        inhabitants:
            'Execrable cultist fanatics carrying serrated ritual flails',
        hazard: 'Cursed unholy obelisks that drain psychic resolve on sight',
        boss: 'The Heinous Defiler, a shadow demon born of desecrated vows',
    },
    {
        roll: 11,
        ingress:
            'Secret cellar hatch hidden under dummy ale barrels in a tavern',
        architecture:
            'Subterranean smuggler tunnels lined with lawless cargo crates',
        inhabitants:
            'Armed contraband smugglers and fierce, silent outlaw enforcers',
        hazard: 'Tripwire alarms that trigger heavy stone barrels to drop down',
        boss: 'Smuggler King Carly, an outlaw chief wielding twin toxic dirks',
    },
    {
        roll: 12,
        ingress: 'Lopsided stone archway leaning dangerously to one side',
        architecture:
            'Asymmetrical mirrors chamber reflecting warped, disjointed angles',
        inhabitants:
            'Distorted, lopsided reflections and skewed clockwork hounds',
        hazard: 'Mirror glare traps that reverse player control schemes and senses',
        boss: 'The Skewed Mirror-Fiend, a crooked doppelganger with glass claws',
    },
    {
        roll: 13,
        ingress:
            'Sweet-smelling drain pipe pouring warm peach-scented bathwater',
        architecture:
            'Opulent marble thermae ruins with pools of golden bath salts',
        inhabitants:
            'Savoring bath nymphs and crystalline peach-colored slimes',
        hazard: 'Overwhelmingly sweet, intoxicating peach steam cloud traps',
        boss: 'Nymph of the Peach Spring, a beautiful but deadly spirit',
    },
    {
        roll: 14,
        ingress: 'Grand golden iron gates adorned with a majestic lion crest',
        architecture:
            'Pristine white-marble throne hall lined with pristine armor',
        inhabitants:
            'Spell-bound spectral heralds and animated noble vanguard suits',
        hazard: 'Wall spear traps triggered by walking on royal crest tiles',
        boss: 'The Knight Commander, an imposing ghost in platinum plate',
    },
    {
        roll: 15,
        ingress: 'Hollowed-out golden hayrick of an old, abandoned farm field',
        architecture:
            'Labyrinthine barns built of tightly woven dry-golden thatch',
        inhabitants:
            'Territorial field badgers and golden straw scarecrow dolls',
        hazard: 'Flammable golden straw floors that ignite if fire is brought',
        boss: 'The Straw Loom-Vermin, a woven parasite with wooden scythe-arms',
    },
    {
        roll: 16,
        ingress: 'Tunnel of woven jade ivy vines beneath a massive giant tree',
        architecture:
            'Lush underground garden rooms under a thick jungle canopy',
        inhabitants:
            'Sprightly virid dryads and crawling carnivorous ivy vines',
        hazard: 'Strangle-vine webs that lock limbs tight on missed acrobatics',
        boss: 'The Verdant Arch-Druid, a wood-spirit wielding nature spells',
    },
    {
        roll: 17,
        ingress: 'Hidden study door lined with ink-stained parchment scrolls',
        architecture:
            'Dusty grand archives filled with scrolls and dark ink jars',
        inhabitants:
            'Animate ink-blot elementals and floating scripture sheets',
        hazard: 'Blinding ink spray trap triggering on touching unread scrolls',
        boss: 'The Spectral Archivist, a skeletal scribe with parchment wings',
    },
    {
        roll: 18,
        ingress: 'Stone slab path leading into a gory, blood-soaked crater',
        architecture:
            'Sanguine chambers built around a colossal red stone altar',
        inhabitants: 'Blood-drunk cultist acolytes and crimson flesh-golems',
        hazard: 'A bloody siphon trap on the altar draining health of intruders',
        boss: 'Wight-King of the Red Sands, a crimson blood-drinker',
    },
    {
        roll: 19,
        ingress: 'Rusted metal submarine hatch looking into a watery abyss',
        architecture:
            'Submerged obsidian tunnels with walls of marine coral reef',
        inhabitants: 'Glow-eyed deepwater anglers and blue tide-water sprites',
        hazard: 'Drowning water currents that pull explorers into spikes',
        boss: 'The Oceanic Kraken-Lord, a multi-limbed deep-water beast',
    },
    {
        roll: 20,
        ingress: 'Glowing marble gateway framed by a blinding solar halo',
        architecture:
            'Radiant crystalline halls shimmering under permanent stasis',
        inhabitants: 'Enchanted light wisps and levitating halo constructs',
        hazard: 'Blinding mirror prism traps that cause permanent sunburst burn',
        boss: 'Spectral Echo of the High Warden, forged of radiant light',
    },
    {
        roll: 21,
        ingress: 'Glow of resinous amber veins inside a warm limestone fissure',
        architecture:
            'Golden amber caverns with insects preserved inside the walls',
        inhabitants: 'Reanimated fossil skulls and chittering amber beetles',
        hazard: 'Sticky resinous pool traps that slow movement down to crawl',
        boss: 'The Amber Fossil Monarch, a preserved primeval fossil-lich',
    },
    {
        roll: 22,
        ingress: 'Brick steam pipe smelling of dark roasted coffee beans',
        architecture:
            'Subterranean roastery and steam boiler chambers with hot pipes',
        inhabitants:
            'Coffee steam elementals and manic clockwork grinder drones',
        hazard: 'Piping-hot roasted espresso steam geysers bursting in circles',
        boss: 'The Vengeful Ghost of the forgotten Coffee Brewmaster',
    },
    {
        roll: 23,
        ingress:
            'Secret partition door hidden behind counterfeit wall tapestries',
        architecture:
            'Counterfeit vaults designed to hide illicit bootlegged goods',
        inhabitants: 'Bootleg smugglers and protective phantom coin-golems',
        hazard: 'Hidden poison gas stash traps built inside dummy chest boxes',
        boss: 'The Counterfeit Baron, a bootleg lord hoarding fake gold',
    },
    {
        roll: 24,
        ingress: 'Rusted shaft of a defunct, obsolete ore lift cage',
        architecture:
            'Obsolete steampunk factory floor with silent defunct machines',
        inhabitants:
            'Rusted mechanical sentinel scraps and scrap beetle swarms',
        hazard: 'Broken structural scaffolding and dangling high lead heavy cables',
        boss: 'The Broken Automaton Colossus, a massive rusted machine',
    },
    {
        roll: 25,
        ingress: 'Concealed passage beneath a mirage-shirking oasis spring',
        architecture:
            'Eerie limestone rooms projecting false illusions of pristine beauty',
        inhabitants: 'Deceptive sand-sprites and hallucinatory desert beetles',
        hazard: 'Illusion pitfalls that mimic solid rock tile flooring',
        boss: 'The Shifting Arch-Lich, master of mirrors and dunes',
    },
    {
        roll: 26,
        ingress: 'Sinking sinkhole inside a rotting plague burial site',
        architecture:
            'Claustrophobic skeletal crypt vaults clogged with ancient moss and bones',
        inhabitants: 'Shambling ghouls and festering plague-worms',
        hazard: 'Noxious rot clouds causing violent coughing fits or decay',
        boss: 'The Ghastly Bone-Monarch, an amalgam of skulls and plague',
    },
    {
        roll: 27,
        ingress: 'Unglazed narrow service window in a dusty brick academy',
        architecture:
            'Unending geometric hallways of dull brick and grey plaster',
        inhabitants: 'Soporific book-guards and tedious clay constructs',
        hazard: 'Extremely dry dust pockets causing heavy exhaustion and fatigue',
        boss: 'The Scribe of Tedium, an undead arch-clerk binding visitors in chains',
    },
    {
        roll: 28,
        ingress: 'Sewer sludge outflow drain dripping slimy green water',
        architecture:
            'Moist stone canal channels encrusted with giant slime-molds',
        inhabitants: 'Loathsome sewer slimes and mutated blood-sucking flies',
        hazard: 'Repulsive mud pools that latch onto boots and slow movement',
        boss: 'The Slime-Mold Behemoth, a gelatinous mass of acidic rot',
    },
    {
        roll: 29,
        ingress: 'Vicious thorny ravine path covered in thick web silk',
        architecture:
            'Sticky cavern system formed by web-bound insect cocoons and bone heaps',
        inhabitants: 'Venomous hatchling spiders and skittering shell-crabs',
        hazard: 'Thick web nets rigged to drop down on heavy footsteps',
        boss: 'The Shadow Brood-Matriarch, a colossal spider dripping black venom',
    },
    {
        roll: 30,
        ingress: 'Cracked stone roof opening of a hollowed, dark cathedral',
        architecture:
            'Profane altar halls decorated with shattered stone icons',
        inhabitants: 'Sacrilegious cultists and dark floating shadow phantoms',
        hazard: 'Blasphemous runes on statues that drain cognitive focus on sight',
        boss: 'Obsidian Idol of Phrah, a dark statue animated by unholy runes',
    },
    {
        roll: 31,
        ingress: 'Sealed heavy brass blast-door displaying greedy dragon icons',
        architecture:
            'Gilded marble chambers filled with mountains of fake copper and gold coins',
        inhabitants: 'Wealth-stealing gold insects and tiny flying drakes',
        hazard: 'Sudden golden coin avalanches triggered by weight sensitivity',
        boss: 'The hoard-sentinel Dragon-Goliath, forged of gold-fused stone',
    },
    {
        roll: 32,
        ingress: 'Veneered garden trellis leading to a hidden stone alcove',
        architecture: 'Echoing stone gardens with whispering wind tunnels',
        inhabitants: 'Stealthy court-spies and phantom gossip-shades',
        hazard: 'Concealed wall darts coated with poison designed to frame intruders',
        boss: 'The Whisper Baron, a lord of lies wielding poison twin-blades',
    },
    {
        roll: 33,
        ingress: 'Heavily spiked iron drop-hatch inside a stone fortress tower',
        architecture:
            'Oppressive dungeons constructed of iron-reinforced stone vaults',
        inhabitants:
            'Fierce legionnaire inquisitors and mechanical armor hounds',
        hazard: 'Heavy iron portcullises that slam shut automatically to block routes',
        boss: 'Iron-Fisted Castellan Rebecca, an ironclad executioner',
    },
    {
        roll: 34,
        ingress: 'Warm moist cavern crack smelling of biological heat',
        architecture:
            'Pulsating chambers lined with glowing membranes and giant eggs',
        inhabitants: 'Protective membrane-beetles and flying cosmic larvae',
        hazard: 'Highly unstable fragile egg bursts releasing burning cosmic vapor',
        boss: 'The Hatchery Guardian, a multi-legged cosmic carapace-beast',
    },
    {
        roll: 35,
        ingress: 'Heavy iron-banded gates opening directly into a dusty pit',
        architecture:
            'Circular stepped arena rings constructed of massive stone blocks',
        inhabitants: 'Rabid iron-clad war beasts and hostile combatant squads',
        hazard: 'Swinging iron-spiked pendulums that slice the battlefield area',
        boss: 'Drake the Destroyer, an unstoppable gladiator champion',
    },
    {
        roll: 36,
        ingress: 'Collapsing wooden garbage chute in an old alley wall',
        architecture:
            'Smoldering tunnels made of unstable rubbish piles and scrap metal',
        inhabitants: 'Feathery trash-scavengers and scraping metallic beetles',
        hazard: 'Unstable garbage shifts that landslide and entangle feet',
        boss: 'The Rubbish Golem, a mound of moving steel junk and scrap',
    },
    {
        roll: 37,
        ingress: 'Barricaded wooden gatehouse flanked by heavy wooden stakes',
        architecture:
            'Highly insular timber rooms sealed with heavy padlocks and bolts',
        inhabitants: 'Suspicious town-militia and loyal attack ward dogs',
        hazard: 'Triggered spike snare nets that latch ankles with bone spines',
        boss: 'The Iron Judge, a fanatical hammer-wielding peacekeeper',
    },
    {
        roll: 38,
        ingress: 'Slippery wooden mud-chute running from livestock pens',
        architecture:
            'Muddy wooden pens filled with smelly slop and wet compost',
        inhabitants: 'Sloppy mud-sprites and bloated muck-borers',
        hazard: 'Super sticky mud pools that require heavy strength checks to bypass',
        boss: 'The Muck Warden, an bloated entity of compost and slime',
    },
    {
        roll: 39,
        ingress:
            'Hovering rift portal floating silently in a dark mountain hollow',
        architecture:
            'Ethereal obsidian walkways suspended in an absolute vacuum',
        inhabitants: 'Silent void wisps and phase-wandering cosmic phantoms',
        hazard: 'Soundless void pockets that cause suffocating silence and panic',
        boss: 'Avatar of Phrah, a massive star-less void entity',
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

export function DragonbaneAdventureSiteTable() {
    return (
        <section
            id="section-adventure-site-static"
            className="border-4 border-double border-black p-6 rounded bg-stone-50/15 flex flex-col gap-6 selection:bg-neutral-800 selection:text-white">
            {/* HEADER SECTION */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-black pb-4">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-black text-amber-50 rounded">
                        <Map className="w-5 h-5 text-amber-400" />
                    </div>
                    <div>
                        <h2 className="font-serif text-2xl font-black uppercase tracking-tight text-neutral-900">
                            Ambit Table
                        </h2>
                    </div>
                </div>
            </div>

            {/* SYNTHESIZED ALGORITHMIC DELVE BANNER */}
            <div className="border border-black bg-[#F5F2E9] rounded p-5 flex flex-col gap-4 relative overflow-hidden shadow-xs">
                <div className="absolute right-0 top-0 translate-x-3 -translate-y-3 opacity-5">
                    <Skull className="w-24 h-24 text-black" />
                </div>

                <span className="font-mono text-[9px] font-bold text-rose-700 uppercase tracking-wider block">
                    Synthesized
                </span>

                <blockquote className="border-l-4 border-black pl-4 py-1.5 my-1">
                    <p className="font-serif text-base font-black italic leading-relaxed text-neutral-900">
                        &ldquo;The adventurers must discover a hidden trapdoor
                        under the floorboards of a windmill (4) to breach the
                        high wooden mill tower (4); within, they must navigate a
                        tactical ecosystem of clockwork tin soldiers (4), bypass
                        dizzying rapidly spinning mill sails (4), and ultimately
                        defeat The Brass Giant (4) to secure the site.&rdquo;
                    </p>
                </blockquote>

                {/* PILLARS QUICK OVERVIEW */}
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4 pt-4 border-t border-black/10">
                    <div className="flex flex-col gap-1">
                        <span className="font-mono text-[9px] font-bold text-amber-700 uppercase flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-amber-600 block shrink-0" />
                            1. Ingress Vector
                        </span>
                        <p className="font-serif text-xs text-neutral-800 font-bold">
                            Trapdoor in windmill
                        </p>
                    </div>
                    <div className="flex flex-col gap-1">
                        <span className="font-mono text-[9px] font-bold text-sky-700 uppercase flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-sky-600 block shrink-0" />
                            2. Core Architecture
                        </span>
                        <p className="font-serif text-xs text-neutral-800 font-bold">
                            Wooden mill tower
                        </p>
                    </div>
                    <div className="flex flex-col gap-1">
                        <span className="font-mono text-[9px] font-bold text-red-700 uppercase flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-rose-600 block shrink-0" />
                            3. Inhabitants
                        </span>
                        <p className="font-serif text-xs text-neutral-800 font-bold">
                            Clockwork tin soldiers
                        </p>
                    </div>
                    <div className="flex flex-col gap-1">
                        <span className="font-mono text-[9px] font-bold text-purple-700 uppercase flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-purple-600 block shrink-0" />
                            4. Friction Point
                        </span>
                        <p className="font-serif text-xs text-neutral-800 font-bold">
                            Spinning mill sails
                        </p>
                    </div>
                    <div className="flex flex-col gap-1">
                        <span className="font-mono text-[9px] font-bold text-emerald-700 uppercase flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-emerald-600 block shrink-0" />
                            5. Apex Adversary
                        </span>
                        <p className="font-serif text-xs text-neutral-800 font-bold">
                            The Brass Giant
                        </p>
                    </div>
                </div>
            </div>

            {/* THE FIVE PILLARS OF SITE ARCHITECTURE (FULL WIDTH) */}
            <div className="border border-black bg-white rounded p-4 flex flex-col gap-4 shadow-2xs">
                <div className="flex items-center gap-1.5 border-b border-neutral-200 pb-2">
                    <BookOpen className="w-4 h-4 text-amber-700" />
                    <h4 className="font-serif font-black text-sm text-neutral-900 uppercase">
                        The Five Pillars of Site Architecture
                    </h4>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 font-serif text-[12.5px] leading-relaxed text-neutral-800">
                    <div className="bg-neutral-50/40 p-3.5 rounded border border-neutral-100 flex flex-col gap-1">
                        <b className="text-neutral-950 font-extrabold block">
                            Approach
                        </b>
                        <span className="text-xs text-neutral-600 leading-normal">
                            Establishes the initial logistical hurdle of simply
                            accessing the site, imposing immediate survival or
                            scouting resource taxes prior to entering.
                        </span>
                    </div>

                    <div className="bg-neutral-50/40 p-3.5 rounded border border-neutral-100 flex flex-col gap-1">
                        <b className="text-neutral-950 font-extrabold block">
                            Environment
                        </b>
                        <span className="text-xs text-neutral-600 leading-normal">
                            Defines the physical layout, block corridors, water
                            levels, or tight vertical grids that directly govern
                            tactical positioning and exploration patterns.
                        </span>
                    </div>

                    <div className="bg-neutral-50/40 p-3.5 rounded border border-neutral-100 flex flex-col gap-1">
                        <b className="text-[#a51c30] font-extrabold block">
                            Inhabitants
                        </b>
                        <span className="text-xs text-neutral-600 leading-normal">
                            Generates the ambient hostile faction or patrolling
                            threat ecosystem that chips away player Hit Points
                            and spell slots.
                        </span>
                    </div>

                    <div className="bg-neutral-50/40 p-3.5 rounded border border-neutral-100 flex flex-col gap-1">
                        <b className="text-[#4f46e5] font-extrabold block">
                            Hazard
                        </b>
                        <span className="text-xs text-neutral-600 leading-normal">
                            Introduces cognitive or mechanical obstacles like
                            traps, poison clouds, or arcane puzzles challenging
                            lateral thinking over raw statistics.
                        </span>
                    </div>

                    <div className="bg-neutral-50/40 p-3.5 rounded border border-neutral-100 flex flex-col gap-1">
                        <b className="text-[#059669] font-extrabold block">
                            Boss Encounter
                        </b>
                        <span className="text-xs text-neutral-600 leading-normal">
                            Sets the ultimate combat or tactical challenge
                            around which players must structure resource
                            preservation and spell management to successfully
                            secure the site.
                        </span>
                    </div>
                </div>
            </div>

            {/* PROCEDURAL MATRIX REFERENCE VALUES LEDGER */}
            <div className="flex flex-col gap-3">
                <span className="font-mono text-[9px] font-bold text-neutral-400 uppercase tracking-wider block">
                    Procedural Dungeon Site Matrix Ledger (4 x D6 Roll)
                </span>

                <div className="border border-black rounded overflow-hidden shadow bg-white">
                    <div className="grid grid-cols-12 bg-neutral-900 text-white font-mono text-[9px] uppercase font-bold py-2.5 px-3 text-center border-b border-black">
                        <div className="col-span-2 text-left text-amber-400">
                            Flavor
                        </div>
                        <div className="col-span-2 text-left">
                            1. Ingress (Approach)
                        </div>
                        <div className="col-span-3 text-left">
                            2. Core Architecture
                        </div>
                        <div className="col-span-2 text-left">
                            3. Inhabitants
                        </div>
                        <div className="col-span-2 text-left">
                            4. Friction / Hazard
                        </div>
                        <div className="col-span-1 text-left">5. Boss</div>
                    </div>

                    <div className="flex flex-col divide-y divide-neutral-100">
                        {SITE_MATRIX_ROWS.map((row) => (
                            <div
                                key={row.roll}
                                className="grid grid-cols-12 text-[10.5px] font-mono py-3.5 px-3 items-center hover:bg-neutral-50/50">
                                {/* Flavor with Index Match */}
                                <div className="col-span-2 text-left flex items-center gap-1.5 font-mono font-bold text-[#a51c30] text-[9.5px]">
                                    <span className="px-1 py-0.5 rounded text-[8.5px] font-mono font-extrabold text-neutral-600 bg-neutral-100 border border-neutral-250 shrink-0">
                                        {row.roll}
                                    </span>
                                    <span className="truncate pr-1">
                                        {ROLL_TO_FLAVOR[row.roll]}
                                    </span>
                                </div>

                                {/* Ingress */}
                                <div className="col-span-2 text-left font-serif leading-tight text-neutral-950 font-bold">
                                    {row.ingress}
                                </div>

                                {/* Architecture */}
                                <div className="col-span-3 text-left font-sans text-neutral-800 leading-tight pr-2">
                                    {row.architecture}
                                </div>

                                {/* Inhabitants */}
                                <div className="col-span-2 text-left font-serif text-neutral-700 leading-tight pr-1">
                                    {row.inhabitants}
                                </div>

                                {/* Hazard */}
                                <div className="col-span-2 text-left font-mono font-medium text-amber-800 leading-tight">
                                    [!] {row.hazard}
                                </div>

                                {/* Boss Encounter */}
                                <div className="col-span-1 text-left font-serif font-black text-[#a51c30] leading-tight text-[11px]">
                                    {row.boss}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
