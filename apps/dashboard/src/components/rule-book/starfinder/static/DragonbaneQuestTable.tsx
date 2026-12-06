import React from 'react'
import {
    Dice5,
    BookOpen,
    Sparkles,
    Compass,
    MapPin,
    Workflow,
    FileText,
} from 'lucide-react'

interface OptionRow {
    roll: number
    environment: string
    vector: string
    flavor: string
    archetype: string
    directive: string
    target: string
}

const QUEST_TABLE_SAMPLE_OPTIONS: OptionRow[] = [
    {
        roll: 4,
        environment: 'Whimsical tavern tower',
        vector: 'Hear a merry lute melody',
        flavor: 'quixotic-achromatic',
        archetype: 'Innocent: Logan',
        directive: 'Challenge imaginary foes',
        target: 'The Brass Giant',
    },
    {
        roll: 5,
        environment: 'Stinking sulfur pit',
        vector: 'Smell a rancid vapor',
        flavor: 'odious-achromatic',
        archetype: 'Idiot: Coot',
        directive: 'Cleanse foul oozing pits',
        target: 'Miasmic Golem',
    },
    {
        roll: 6,
        environment: 'Dripping limestone cavern',
        vector: 'Find a corroded brass ring',
        flavor: 'mordant-achromatic',
        archetype: 'Hermit: Felix',
        directive: 'Dissolve ancient chains',
        target: 'The Bitter Crown',
    },
    {
        roll: 7,
        environment: "Cluttered thieves' cellar",
        vector: 'Notice a missing gold tooth',
        flavor: 'kleptomaniacal-achromatic',
        archetype: 'Outlaw: Shorty',
        directive: 'Purloin a heavy lockbox',
        target: 'Lucky Emerald',
    },
    {
        roll: 8,
        environment: 'Gravity-defying library',
        vector: 'Read a backward letter',
        flavor: 'irrational-achromatic',
        archetype: 'Clown: Little',
        directive: 'Solve an impossible riddle',
        target: 'Infinite Hourglass',
    },
    {
        roll: 9,
        environment: 'Crypt of distorted gargoyles',
        vector: 'Touch an asymmetrical skull',
        flavor: 'grotesque-achromatic',
        archetype: 'Hag: Wildcat',
        directive: 'Exhume a bizarre idol',
        target: 'The Twisted Scepter',
    },
    {
        roll: 10,
        environment: 'Desecrated marble temple',
        vector: 'Witness a ritual blood-letting',
        flavor: 'execrable-achromatic',
        archetype: 'Victim: Apex',
        directive: 'Defile a sacrificial font',
        target: 'The Broken Reliquary',
    },
    {
        roll: 11,
        environment: 'Shady black-market alley',
        vector: 'Receive a secret hand-shake',
        flavor: 'criminal-achromatic',
        archetype: 'Merchant: Mercer',
        directive: 'Bribe a corrupt watchman',
        target: 'Stolen Jade Seal',
    },
    {
        roll: 12,
        environment: 'Skewed funhouse of mirrors',
        vector: 'Spot an uneven shadow',
        flavor: 'asymmetrical-achromatic',
        archetype: 'Artist: Pandora',
        directive: 'Rebalance a tilted tower',
        target: 'The Crooked Prism',
    },
    {
        roll: 13,
        environment: 'Fragrant orchard in bloom',
        vector: 'Taste a sweet golden nectar',
        flavor: 'chromatic-peach',
        archetype: 'Caregiver: Clara',
        directive: 'Harvest sun-kissed fruits',
        target: 'Peach Blossom Stone',
    },
    {
        roll: 14,
        environment: 'Stately grand reception hall',
        vector: 'Be summoned by a brass horn',
        flavor: 'chromatic-nobel',
        archetype: 'Ruler: Ryan',
        directive: 'Protect a pristine crest',
        target: 'Silver Shield of Honor',
    },
    {
        roll: 15,
        environment: 'Sun-drenched harvest field',
        vector: 'Untangle a woven scarecrow',
        flavor: 'chromatic-straw',
        archetype: 'Citizen: Oren',
        directive: 'Reconstruct a thatched roof',
        target: "Straw-Witch's Broom",
    },
    {
        roll: 16,
        environment: 'Overgrown emerald jungle',
        vector: 'Discover a blooming jungle vine',
        flavor: 'chromatic-virid',
        archetype: 'Scout: Scott',
        directive: 'Heal a dying tree-spirit',
        target: 'The Ever-Green Seed',
    },
    {
        roll: 17,
        environment: 'Dusty scriptorium catacomb',
        vector: 'Translate a spill-stained page',
        flavor: 'chromatic-ink',
        archetype: 'Scholar: Sam',
        directive: 'Retrieve the forbidden ledger',
        target: 'Ever-Flowing Inkwell',
    },
    {
        roll: 18,
        environment: 'Sacrificial blood-soaked pit',
        vector: 'Follow a fresh trail of gore',
        flavor: 'achromatic-blood',
        archetype: 'Warrior: Pierce',
        directive: 'Purge a cursed lineage',
        target: 'Blood-Dripping Dagger',
    },
    {
        roll: 19,
        environment: 'Sunken coral palace ruins',
        vector: 'Notice rising air bubbles',
        flavor: 'chromatic-marine',
        archetype: 'Captain: Capri',
        directive: 'Raise a sunken warship',
        target: 'Trident of the Deeps',
    },
    {
        roll: 20,
        environment: 'Blinding crystalline spire',
        vector: 'Gaze into a beam of pure light',
        flavor: 'achromatic-light',
        archetype: 'Monk: Monty',
        directive: 'Exorcise a shadow entity',
        target: 'Sun-Burst Amulet',
    },
    {
        roll: 21,
        environment: 'Sappy pine forest campsite',
        vector: 'Chisel a warm resin block',
        flavor: 'chromatic-amber',
        archetype: 'Explorer: Logan',
        directive: 'Extract a prehistoric insect',
        target: 'Amber Heart Stone',
    },
    {
        roll: 22,
        environment: 'Steam-filled coffeehouse',
        vector: 'Inhale a strong dark brew',
        flavor: 'chromatic-coffee',
        archetype: 'Sage: Carly',
        directive: 'Concoct a mind-awakening cup',
        target: 'Roasted Bean Grail',
    },
    {
        roll: 23,
        environment: 'Hidden cave behind water',
        vector: 'Detect a fake coin trap',
        flavor: 'bootlegged-achromatic',
        archetype: 'Trickster: Travis',
        directive: 'Falsify a royal land deed',
        target: "The Bootlegger's Chest",
    },
    {
        roll: 24,
        environment: 'Rusty cog-wheel scrap yard',
        vector: 'Hear a mechanical breakdown',
        flavor: 'defunct-achromatic',
        archetype: 'Blacksmith: Blake',
        directive: 'Repair a broken steam engine',
        target: 'Deactivated Brass Core',
    },
    {
        roll: 25,
        environment: 'Shifting illusion desert oasis',
        vector: 'Walk through a illusion wall',
        flavor: 'fallacious-achromatic',
        archetype: 'Shaman: Shane',
        directive: 'Dispel a deceptive phantasm',
        target: 'The Mirage Mirror',
    },
    {
        roll: 26,
        environment: 'Stagnant plague-grave swamp',
        vector: 'Hear a wet guttural groan',
        flavor: 'horrible-achromatic',
        archetype: 'Martyr: Jan',
        directive: 'Incinerate a rotting horde',
        target: 'The Ghastly Bone-Pile',
    },
    {
        roll: 27,
        environment: 'Monotonous dusty lecture hall',
        vector: 'Yawn at a repetitive drone',
        flavor: 'jejune-achromatic',
        archetype: 'Ambassador: Abigail',
        directive: 'Translate a dry encyclopedia',
        target: 'Ledger of Tedious Facts',
    },
    {
        roll: 28,
        environment: 'Festering sewer junction',
        vector: 'Step on a slimy mold parasite',
        flavor: 'loathsome-achromatic',
        archetype: 'Pervert: Frank',
        directive: 'Exterminate a rat nest',
        target: 'Loathsome Slime-Mold',
    },
    {
        roll: 29,
        environment: 'Overgrown spider-nest cave',
        vector: 'Feel a sticky purple thread',
        flavor: 'nasty-achromatic',
        archetype: 'Hunter: Hunter',
        directive: 'Harvest potent spider toxin',
        target: 'Vial of Black Poison',
    },
    {
        roll: 30,
        environment: 'Desecrated dark chapel ruins',
        vector: 'Witness an inverted monolith',
        flavor: 'profane-achromatic',
        archetype: 'Prophet: Arthur',
        directive: 'Topple a blasphemous statue',
        target: 'Profane Obsidian Idol',
    },
    {
        roll: 31,
        environment: 'Draconic treasure vault',
        vector: 'Trigger a golden coin cascade',
        flavor: 'rapacious-achromatic',
        archetype: 'Tyrant: Ward',
        directive: "Plunder the dragon's hoard",
        target: 'Crown of Endless Wealth',
    },
    {
        roll: 32,
        environment: 'Whispering secret gazebo',
        vector: 'Listen to backstabbing gossip',
        flavor: 'slanderous-achromatic',
        archetype: 'Lover: Yancy',
        directive: 'Spread a devastating lie',
        target: 'Slanderous Love Letter',
    },
    {
        roll: 33,
        environment: 'Iron-walled dungeons',
        vector: 'Hear iron heavy shackles rattle',
        flavor: 'tyrannical-achromatic',
        archetype: 'Rebel: Rebecca',
        directive: 'Slay the iron-fisted ruler',
        target: 'Key of the Iron Gate',
    },
    {
        roll: 34,
        environment: 'Glowing pulsating egg chamber',
        vector: 'Feel a fetal heartbeat throb',
        flavor: 'unborn-achromatic',
        archetype: 'Detective: Devon',
        directive: 'Protect a fragile giant egg',
        target: 'Unhatched Cosmic Phoenix',
    },
    {
        roll: 35,
        environment: 'Roaring blood-stained arena',
        vector: 'Watch weapons spark and collide',
        flavor: 'vehement-achromatic',
        archetype: 'Destroyer: Drake',
        directive: 'Win a deadly trial of strength',
        target: 'Great Hammer of Fury',
    },
    {
        roll: 36,
        environment: 'Smoldering town rubbish heap',
        vector: 'Trip on a rusted bent nail',
        flavor: 'worthless-achromatic',
        archetype: 'Slave: Rend',
        directive: 'Retrieve a broken bronze gear',
        target: 'Pile of Shiny Clutter',
    },
    {
        roll: 37,
        environment: 'Barricaded insular hamlet',
        vector: 'Get spat on by suspicious locals',
        flavor: 'xenophobic-achromatic',
        archetype: 'Judge: Judy',
        directive: 'Exile a lingering stranger',
        target: 'Boundary Rune Stone',
    },
    {
        roll: 38,
        environment: 'Sloppy pig mud pen',
        vector: 'Slide into wet sticky gunk',
        flavor: 'yucky-achromatic',
        archetype: 'Addict: Zero',
        directive: 'Scrub a dirty tavern floor',
        target: 'Sludge-Glazed Goblet',
    },
    {
        roll: 39,
        environment: 'Silent starlit void rift',
        vector: 'Lose all sound in a vacuum',
        flavor: 'zeronic-achromatic',
        archetype: 'Tyrant: Phrah',
        directive: 'Seal a pocket universe rift',
        target: 'Empty Star Core',
    },
]

export function DragonbaneQuestTable() {
    return (
        <section
            id="section-quest-table-static"
            className="border-4 border-double border-black p-6 rounded bg-stone-50/15 flex flex-col gap-6 selection:bg-neutral-800 selection:text-white">
            {/* HEADER SECTION */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-black pb-4">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-black text-amber-50 rounded">
                        <Sparkles className="w-5 h-5 text-amber-400" />
                    </div>
                    <div>
                        <h2 className="font-serif text-2xl font-black uppercase tracking-tight text-neutral-900 font-bold">
                            Quest Table
                        </h2>
                    </div>
                </div>
            </div>

            {/* SYNTHESIZED ALGORITHMIC OUTPUT SHOWCASE */}
            <div className="border border-black bg-[#F5F2E9] rounded p-5 flex flex-col gap-4 relative overflow-hidden shadow-xs">
                <div className="absolute right-0 top-0 translate-x-3 -translate-y-3 opacity-5">
                    <Dice5 className="w-24 h-24 text-black" />
                </div>

                <span className="font-mono text-[9px] font-bold text-rose-700 uppercase tracking-wider block">
                    Synthesized Algorithmic Output (Core Example)
                </span>

                <blockquote className="border-l-4 border-black pl-4 py-1.5 my-1">
                    <p className="font-serif text-base font-black italic leading-relaxed text-neutral-900">
                        &ldquo;One day in the Whimsical tavern tower (4), the
                        characters hear a merry lute melody (4) carrying a
                        quixotic-achromatic flavor, authorized by an Innocent:
                        Logan (4), who wants to Challenge imaginary foes (4)
                        called The Brass Giant (4).&rdquo;
                    </p>
                </blockquote>

                {/* COMPONENT BREAKDOWN BADGES */}
                <div className="grid grid-cols-2 md:grid-cols-6 gap-3 pt-3 border-t border-black/10">
                    <div className="space-y-1">
                        <span className="font-mono text-[8.5px] font-extrabold text-neutral-500 uppercase flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-rose-600" /> Locale
                        </span>
                        <p className="font-serif text-xs font-bold text-neutral-800">
                            Whimsical tavern tower
                        </p>
                    </div>
                    <div className="space-y-1">
                        <span className="font-mono text-[8.5px] font-extrabold text-neutral-500 uppercase flex items-center gap-1">
                            <Workflow className="w-3 h-3 text-amber-600" />{' '}
                            Catalyst
                        </span>
                        <p className="font-serif text-xs font-bold text-neutral-800">
                            Hear a merry lute melody
                        </p>
                    </div>
                    <div className="space-y-1">
                        <span className="font-mono text-[8.5px] font-extrabold text-neutral-500 uppercase flex items-center gap-1">
                            <Sparkles className="w-3 h-3 text-[#a51c30]" />{' '}
                            Flavor
                        </span>
                        <p className="font-serif text-xs font-bold text-neutral-850">
                            quixotic-achromatic
                        </p>
                    </div>
                    <div className="space-y-1">
                        <span className="font-mono text-[8.5px] font-extrabold text-neutral-500 uppercase flex items-center gap-1">
                            <Compass className="w-3 h-3 text-purple-600" />{' '}
                            Profession
                        </span>
                        <p className="font-serif text-xs font-bold text-neutral-800">
                            Innocent: Logan
                        </p>
                    </div>
                    <div className="space-y-1">
                        <span className="font-mono text-[8.5px] font-extrabold text-neutral-500 uppercase flex items-center gap-1">
                            <FileText className="w-3 h-3 text-emerald-600" />{' '}
                            Objective
                        </span>
                        <p className="font-serif text-xs font-bold text-neutral-800">
                            Challenge imaginary foes
                        </p>
                    </div>
                    <div className="space-y-1">
                        <span className="font-mono text-[8.5px] font-extrabold text-neutral-500 uppercase flex items-center gap-1">
                            <Sparkles className="w-3 h-3 text-indigo-600" />{' '}
                            Target
                        </span>
                        <p className="font-serif text-xs font-bold text-neutral-800">
                            The Brass Giant
                        </p>
                    </div>
                </div>
            </div>

            {/* THE MATRIX VARIABLES (FULL-WIDTH) */}
            <div className="border border-black bg-white rounded p-4 flex flex-col gap-4 shadow-2xs">
                <div className="flex items-center gap-1.5 border-b border-neutral-200 pb-2">
                    <BookOpen className="w-4 h-4 text-amber-700" />
                    <h4 className="font-serif font-black text-sm text-neutral-900 uppercase">
                        The Matrix Variables
                    </h4>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 font-serif text-[12.5px] leading-relaxed text-neutral-800">
                    <div className="bg-neutral-50/40 p-3 rounded border border-neutral-100">
                        <b className="text-neutral-950 font-extrabold block mb-1">
                            1. The Inciting Environment
                        </b>
                        <span className="text-xs text-neutral-600 leading-normal block">
                            Establishes the exact physical coordinates where
                            characters intersect the quest. Dictates immediate
                            sensory conditions.
                        </span>
                    </div>
                    <div className="bg-neutral-50/40 p-3 rounded border border-neutral-100">
                        <b className="text-neutral-950 font-extrabold block mb-1">
                            2. The Delivery Vector
                        </b>
                        <span className="text-xs text-neutral-600 leading-normal block">
                            Determines the mechanical method of quest
                            introduction. Propels characters into the
                            investigation loop.
                        </span>
                    </div>
                    <div className="bg-neutral-50/40 p-3 rounded border border-neutral-100">
                        <b className="text-[#a51c30] font-extrabold block mb-1">
                            3. The Flavor Style
                        </b>
                        <span className="text-xs text-neutral-600 leading-normal block">
                            Generates the thematic mechanical flavor styling the
                            quest parameters.
                        </span>
                    </div>
                    <div className="bg-neutral-50/40 p-3 rounded border border-neutral-100">
                        <b className="text-[#2563eb] font-extrabold block mb-1">
                            4. The Archetypal Schema
                        </b>
                        <span className="text-xs text-neutral-600 leading-normal block">
                            Defines standard capabilities and factions,
                            supplying the motivation, profession, and status.
                        </span>
                    </div>
                    <div className="bg-neutral-50/40 p-3 rounded border border-neutral-100">
                        <b className="text-[#059669] font-extrabold block mb-1">
                            5. The Primary Directive
                        </b>
                        <span className="text-xs text-neutral-600 leading-normal block">
                            The primary concrete target vector or action,
                            locking down the scenario win-state.
                        </span>
                    </div>
                    <div className="bg-neutral-50/40 p-3 rounded border border-neutral-100">
                        <b className="text-[#4f46e5] font-extrabold block mb-1">
                            6. The Target Variable
                        </b>
                        <span className="text-xs text-neutral-600 leading-normal block">
                            The specific individual, McGuffin, location, or
                            anomaly targeted by the directive.
                        </span>
                    </div>
                </div>
            </div>

            {/* RANGES MATRIX TABLE (FULL-WIDTH) */}
            <div className="flex flex-col gap-3">
                <span className="font-mono text-[9px] font-bold text-neutral-400 uppercase tracking-wider block">
                    Matrix Reference Values Ledger
                </span>

                <div className="border border-black rounded overflow-hidden shadow bg-white">
                    <div className="grid grid-cols-12 bg-neutral-900 text-white font-mono text-[9px] uppercase font-bold py-2.5 px-3 text-center border-b border-black">
                        <div className="col-span-2 text-left text-amber-400">
                            Flavor
                        </div>
                        <div className="col-span-2 text-left">Environment</div>
                        <div className="col-span-2 text-left">Vector</div>
                        <div className="col-span-2 text-left">Archetype</div>
                        <div className="col-span-2 text-left">Directive</div>
                        <div className="col-span-2 text-left">Target</div>
                    </div>

                    <div className="flex flex-col divide-y divide-neutral-100">
                        {QUEST_TABLE_SAMPLE_OPTIONS.map((row) => (
                            <div
                                key={row.roll}
                                className="grid grid-cols-12 text-[10.5px] font-mono py-2.5 px-3 items-center hover:bg-neutral-50/50">
                                {/* Flavor with Index Match */}
                                <div className="col-span-2 text-left flex items-center gap-1.5 font-mono font-bold text-[#a51c30] text-[9.5px]">
                                    <span className="px-1 py-0.5 rounded text-[8.5px] font-mono font-extrabold text-neutral-600 bg-neutral-100 border border-neutral-250 shrink-0">
                                        {row.roll}
                                    </span>
                                    <span className="truncate pr-1">
                                        {row.flavor}
                                    </span>
                                </div>

                                {/* Environment */}
                                <div className="col-span-2 text-left font-serif leading-tight text-neutral-900 font-bold">
                                    {row.environment}
                                </div>

                                {/* Vector */}
                                <div className="col-span-2 text-left font-sans leading-tight text-neutral-800">
                                    {row.vector}
                                </div>

                                {/* Archetype */}
                                <div className="col-span-2 text-left font-sans leading-tight text-neutral-700">
                                    {row.archetype}
                                </div>

                                {/* Directive */}
                                <div className="col-span-2 text-left font-serif font-medium leading-tight text-emerald-800">
                                    {row.directive}
                                </div>

                                {/* Target */}
                                <div className="col-span-2 text-left font-serif italic font-semibold text-[#4f46e5]">
                                    {row.target}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
