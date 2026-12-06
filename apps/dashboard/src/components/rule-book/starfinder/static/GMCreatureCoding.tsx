import React from 'react'
import {
    Terminal,
    Eye,
    Shield,
    Swords,
    BookOpen,
    Skull,
    Zap,
    Activity,
    ChevronRight,
    Minimize2,
    Package,
} from 'lucide-react'

interface BlockExplainer {
    element: string
    desc: string
}

export default function GMCreatureCoding() {
    const glossary: BlockExplainer[] = [
        {
            element: 'Name & CR',
            desc: "The creature's designation and Challenge Rating, denoting relative threat level and target tier.",
        },
        {
            element: 'XP Reward',
            desc: 'The experience points awarded to the party upon defeating or bypassing the threat.',
        },
        {
            element: 'Race/Grafts',
            desc: 'Base race and specific grafts applied, such as combatant or spellcaster grafts (e.g., Technomancer).',
        },
        {
            element: 'Alignment & Size',
            desc: 'Moral baseline and physical space grid size (e.g., Medium 5-ft., Large 10-ft.).',
        },
        {
            element: 'Init & Senses',
            desc: 'Initiative modifier and optical sensory types (e.g., Darkvision, Blindsense, Tremorsense).',
        },
        {
            element: 'Perception',
            desc: "The creature's passive and active sensory skill modifier, replacing traditional PC checks.",
        },
        {
            element: 'Aura',
            desc: 'Magical or biological fields extending outward, detailing radius, triggering conditions, and save DCs.',
        },
        {
            element: 'HP & RP',
            desc: 'Durability. Hit Points represent total damage tolerance. Resolve Points are spent for combat feats.',
        },
        {
            element: 'EAC & KAC',
            desc: 'Energy Armor Class (lasers, plasma) and Kinetic Armor Class (bullets, blades, shrapnel).',
        },
        {
            element: 'Saves',
            desc: 'Modifiers for Fortitude, Reflex, and Will saving throws, plus conditional modifiers.',
        },
        {
            element: 'Defensive Passives',
            desc: 'Immunities (damage ignored), Resistances (subtracted flat damage), SR (Spell Resistance).',
        },
        {
            element: 'Weaknesses',
            desc: 'Vulnerabilities which increase damage taken, or light sensitivity penalties.',
        },
        {
            element: 'Speed',
            desc: 'Movement methods including Walk, Climb, Swim, Fly, Burrow, or Earth Glide.',
        },
        {
            element: 'Melee',
            desc: 'Standard melee attacks including attack bonus, weapon name, damage dice, and critical keywords.',
        },
        {
            element: 'Multiattack',
            desc: 'Full action attack routine modifiers, detailing multiple weapons or claws, teeth, and stingers.',
        },
        {
            element: 'Ranged',
            desc: 'Standard ranged weapon metrics, specifying ranges, ammunition capacities, and firing modes.',
        },
        {
            element: 'Space & Reach',
            desc: 'The spatial box the creature commands and their physical melee range (e.g. 10 ft. Reach).',
        },
        {
            element: 'Offensive Abilities',
            desc: 'Special active actions like breath weapons, trampling, or energy surges.',
        },
        {
            element: 'Spell-Like (CL)',
            desc: 'Spell-like abilities cast at-will or with daily limits, along with Caster Level.',
        },
        {
            element: 'Spells Known',
            desc: 'Technomancer or Mystic spell lists, detailing slots, known spells, and saving throw DCs.',
        },
        {
            element: 'Ability Modifiers',
            desc: 'Standard biological block scores shown as raw modifiers (e.g., Str +2, Int +12).',
        },
        {
            element: 'Skills',
            desc: 'Alphabetical list of trained skills with total modifiers representing expert training.',
        },
        {
            element: 'Feats',
            desc: 'Special combat or movement traits implemented (e.g., Mobility, Cleave, Great Fortitude).',
        },
        {
            element: 'Languages',
            desc: 'Spoken or digital communication systems the creature commands.',
        },
        {
            element: 'Other Passive Traits',
            desc: 'Environmental adaptations (e.g., Water Breathing, Immune to Vacuum).',
        },
        {
            element: 'Gear',
            desc: 'Inventory including weapons, armor, active matrices, ammunition, and currency credits.',
        },
        {
            element: 'Ecology',
            desc: 'Natural environment and standard organization groups (e.g. Solitary, Cult, Pack).',
        },
        {
            element: 'Special Abilities',
            desc: 'Detailed breakdown of extraordinary (Ex), spell-like (Sp), and supernatural (Su) abilities.',
        },
    ]

    return (
        <div className="bg-amber-50/40 p-6 rounded-lg border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-6">
            {/* Title Header */}
            <div className="border-b-4 border-slate-900 pb-4">
                <div className="flex items-center gap-2 text-slate-800">
                    <Terminal className="w-6 h-6" />
                    <span className="font-mono text-xs font-bold tracking-widest bg-slate-200 px-2 py-0.5 rounded border border-slate-900">
                        SECTION 06 / MONSTER CODING
                    </span>
                </div>
                <h2 className="font-sans text-3xl font-black text-slate-900 tracking-tight mt-1">
                    CREATURE STAT DECODING & HIGH-CR THREAT
                </h2>
                <p className="font-sans text-sm text-slate-700 mt-1">
                    How to read Starfinder stat blocks and a representative CR
                    20 campaign boss threat. Ref: Corebook Pag. 419-421.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                {/* Glossary: How to read - Left side (Spans 1 Column) */}
                <div className="bg-white p-5 rounded-md border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] space-y-3 col-span-1">
                    <h3 className="font-sans text-lg font-bold text-slate-900 flex items-center gap-2 border-b-2 border-slate-900 pb-2">
                        <BookOpen className="w-5 h-5 text-slate-700" />
                        Stat Block Anatomy Glossary
                    </h3>
                    <p className="font-sans text-xs text-slate-600 leading-relaxed">
                        Every creature sheet follows a serialized sequence from
                        Name down to Special core explanations:
                    </p>

                    <div className="space-y-3 font-sans text-xs max-h-[600px] overflow-y-auto custom-scrollbar pr-1">
                        {glossary.map((g, idx) => (
                            <div
                                key={idx}
                                className="pb-2 border-b border-slate-150 last:border-0 last:pb-0">
                                <span className="font-mono text-[11px] font-bold text-slate-900 uppercase tracking-tight flex items-center gap-1">
                                    <ChevronRight className="w-3 h-3 text-amber-600 inline" />
                                    {g.element}
                                </span>
                                <p className="text-slate-600 mt-0.5 text-[11px] leading-relaxed pl-4">
                                    {g.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Space Goblin Monark (CR 20) Sheet - Right side (Spans 2 Columns) */}
                <div className="bg-[#0f172a] text-slate-100 p-6 rounded-md border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] space-y-4 col-span-1 lg:col-span-2 relative">
                    {/* Accent yellow strip */}
                    <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 rounded-t-sm" />

                    <div className="flex flex-col sm:flex-row justify-between sm:items-end border-b border-slate-800 pb-3 pt-2">
                        <div>
                            <div className="flex items-center gap-2">
                                <h3 className="font-sans text-2xl font-black tracking-tight text-white uppercase">
                                    SPACE GOBLIN MONARK
                                </h3>
                                <span className="bg-amber-500 text-slate-950 font-sans text-xs font-bold px-1.5 py-px rounded-sm border border-black">
                                    CR 20
                                </span>
                            </div>
                            <p className="font-mono text-xs text-slate-400 mt-0.5">
                                NE Large humanoid (goblinoid) technomancer
                            </p>
                        </div>
                        <div className="font-mono text-right mt-2 sm:mt-0">
                            <span className="text-[10px] text-slate-500 block uppercase font-bold">
                                XP VALUE:
                            </span>
                            <span className="text-amber-400 font-extrabold text-sm sm:text-base">
                                XP 307,200
                            </span>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
                        {/* Left Column: Senses, HP, Defensive stats */}
                        <div className="space-y-3 bg-slate-900/50 p-4 rounded border border-slate-800">
                            <div className="border-b border-slate-800 pb-1 text-[11px] font-bold text-amber-500 uppercase flex items-center gap-1">
                                <Eye className="w-4 h-4" />
                                Vigilance and Sensors
                            </div>
                            <div className="space-y-1 text-slate-300">
                                <p>
                                    <span className="text-slate-500 font-bold">
                                        Initiative Modifier:
                                    </span>{' '}
                                    +9
                                </p>
                                <p>
                                    <span className="text-slate-500 font-bold">
                                        Optical Senses:
                                    </span>{' '}
                                    Darkvision 60 ft.
                                </p>
                                <p>
                                    <span className="text-slate-500 font-bold">
                                        Perception:
                                    </span>{' '}
                                    +34
                                </p>
                                <p>
                                    <span className="text-slate-500 font-bold">
                                        Graft Aura:
                                    </span>{' '}
                                    Unnatural Aura (30 ft.)
                                </p>
                            </div>

                            <div className="border-t border-slate-800 pt-2 space-y-1 text-slate-300">
                                <div className="border-b border-slate-800 pb-1 text-[11px] font-bold text-amber-500 uppercase flex items-center gap-1 mt-1">
                                    <Shield className="w-4 h-4" />
                                    Armor & Defensive Ratings
                                </div>
                                <div className="grid grid-cols-2 gap-2 py-1.5">
                                    <div className="bg-slate-800/40 p-1.5 rounded border border-slate-700 text-center">
                                        <span className="text-[10px] text-slate-400 block">
                                            EAC
                                        </span>
                                        <span className="text-sm font-extrabold text-white">
                                            34
                                        </span>
                                    </div>
                                    <div className="bg-slate-800/40 p-1.5 rounded border border-slate-700 text-center">
                                        <span className="text-[10px] text-slate-400 block">
                                            KAC
                                        </span>
                                        <span className="text-sm font-extrabold text-white">
                                            35
                                        </span>
                                    </div>
                                </div>
                                <p>
                                    <span className="text-slate-500 font-bold">
                                        Hit Points (HP):
                                    </span>{' '}
                                    <span className="text-emerald-400 font-bold">
                                        395
                                    </span>
                                </p>
                                <p>
                                    <span className="text-slate-500 font-bold">
                                        Resolve Points (RP):
                                    </span>{' '}
                                    <span className="text-emerald-300 font-bold">
                                        7
                                    </span>
                                </p>
                            </div>

                            <div className="border-t border-slate-800 pt-2 space-y-1 text-slate-300">
                                <p>
                                    <span className="text-slate-500 font-bold">
                                        Saving Throws:
                                    </span>{' '}
                                    Fort +17, Ref +17, Will +22 (+4 vs.
                                    enchantments)
                                </p>
                                <p>
                                    <span className="text-slate-500 font-bold">
                                        Defensive Traits:
                                    </span>{' '}
                                    Natural invisibility
                                </p>
                                <p>
                                    <span className="text-slate-500 font-bold">
                                        Damage Reduction (DR):
                                    </span>{' '}
                                    10 / Magic
                                </p>
                                <p>
                                    <span className="text-slate-500 font-bold">
                                        Immunities:
                                    </span>{' '}
                                    Fire
                                </p>
                                <p>
                                    <span className="text-slate-500 font-bold">
                                        Resistances:
                                    </span>{' '}
                                    Sonic 20
                                </p>
                                <p>
                                    <span className="text-slate-500 font-bold">
                                        Spell Resistance (SR):
                                    </span>{' '}
                                    31
                                </p>
                                <p>
                                    <span className="text-slate-500 font-bold">
                                        Weaknesses:
                                    </span>{' '}
                                    Light Sensitivity
                                </p>
                            </div>
                        </div>

                        {/* Right Column: Speed, Melee, Spells list */}
                        <div className="space-y-3 bg-slate-900/50 p-4 rounded border border-slate-800">
                            <div className="border-b border-slate-800 pb-1 text-[11px] font-bold text-amber-500 uppercase flex items-center gap-1">
                                <Swords className="w-4 h-4" />
                                Mobility & offensive assets
                            </div>
                            <div className="space-y-1 text-slate-400 leading-relaxed">
                                <p>
                                    <span className="text-slate-100 font-bold">
                                        Locomotion:
                                    </span>{' '}
                                    Speed 35 ft, climb 20 ft, swim 30 ft, earth
                                    glide
                                </p>
                                <p>
                                    <span className="text-slate-100 font-bold">
                                        Melee Standard:
                                    </span>{' '}
                                    <br />
                                    <span className="text-rose-400 font-semibold">
                                        Quantum Dogslicer +28
                                    </span>{' '}
                                    (13d6+22 Slashing damage)
                                </p>
                                <p>
                                    <span className="text-slate-100 font-bold">
                                        Melee Multiattack:
                                    </span>{' '}
                                    <br />
                                    <span className="text-rose-400">
                                        Quantum Dogslicer +24
                                    </span>{' '}
                                    (13d6+22 Slashing),{' '}
                                    <span className="text-rose-400">
                                        Bite +24
                                    </span>{' '}
                                    (9d6+22 Piercing)
                                </p>
                                <p>
                                    <span className="text-slate-100 font-bold">
                                        Ranged:
                                    </span>{' '}
                                    <br />
                                    <span className="text-rose-400 font-semibold">
                                        Junklaser Bazooka +3
                                    </span>{' '}
                                    (4d12+20 Fire; critical burn 1d8)
                                </p>
                                <p>
                                    <span className="text-slate-100 font-bold">
                                        Combat Grid:
                                    </span>{' '}
                                    Space 10 ft., Reach 10 ft. (15 ft. with
                                    bite)
                                </p>
                                <p>
                                    <span className="text-slate-100 font-bold">
                                        Offensive Abilities:
                                    </span>{' '}
                                    Breath weapon (80-ft. line, 5d8 Acid damage,
                                    Reflex DC 27 half, usable every 1d4 rounds)
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Spell Matrix block */}
                    <div className="bg-slate-900/40 p-4 rounded border border-slate-800 font-mono text-xs space-y-2">
                        <div className="text-[11px] font-bold text-amber-400 uppercase flex items-center gap-1 border-b border-slate-800 pb-1">
                            <Zap className="w-4 h-4" />
                            Technomancy & Spell-Like Grafts (CL 20th)
                        </div>
                        <div className="space-y-2.5 text-slate-300">
                            <p>
                                <span className="text-amber-500 font-bold">
                                    Spell-Like Abilities:
                                </span>{' '}
                                At Will--
                                <span className="italic underline">
                                    charm person
                                </span>{' '}
                                (DC 24)
                            </p>

                            <div className="space-y-1.5 border-t border-slate-800/80 pt-2 text-[11px]">
                                <p>
                                    <span className="text-indigo-400 font-extrabold uppercase">
                                        Level 6 Spells (7 Slots/Day / DC 29):
                                    </span>{' '}
                                    <br />
                                    <span className="italic text-slate-200">
                                        chain surge, disintegrate, flight,
                                        interplanetary teleport, true seeing
                                    </span>
                                </p>
                                <p className="mt-1">
                                    <span className="text-indigo-400 font-extrabold uppercase">
                                        Level 5 Spells (7 Slots/Day / DC 28):
                                    </span>{' '}
                                    <br />
                                    <span className="italic text-slate-200">
                                        control machines, heat leech, synapse
                                        overload, telekinesis, wall of force
                                    </span>
                                </p>
                                <p className="mt-1">
                                    <span className="text-indigo-400 font-extrabold uppercase">
                                        Level 4 Spells (7 Slots/Day / DC 27):
                                    </span>{' '}
                                    <br />
                                    <span className="italic text-slate-200">
                                        corrosive haze, dimension door, overload
                                        systems, rewire flesh, soothing
                                        protocol, wall of fire
                                    </span>
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Ability Scores & Feats footer */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs border-t border-slate-800 pt-3">
                        <div className="space-y-1 text-slate-300">
                            <p className="text-amber-500 font-bold uppercase text-[10px]">
                                Biological Attributes:
                            </p>
                            <p>Str +2, Dex +9, Con +2</p>
                            <p>Int +12, Wis +2, Cha +6</p>
                        </div>
                        <div className="space-y-1 text-slate-300">
                            <p className="text-amber-500 font-bold uppercase text-[10px]">
                                Trained Skills & Feats:
                            </p>
                            <p>Computers +39, Engineering +34, Stealth +39</p>
                            <p>Combat Feats: Cleave, Mobility</p>
                        </div>
                        <div className="space-y-1 text-slate-300">
                            <p className="text-amber-500 font-bold uppercase text-[10px]">
                                Inventory Gear & Credits:
                            </p>
                            <p>
                                Nanotube Carbon Skin, Junklaser Bazooka, Quantum
                                Dogslicer, Spell Cache, 1,000 Credits
                            </p>
                        </div>
                    </div>

                    <div className="border-t border-slate-800 pt-3 font-mono text-[11px] text-slate-400 space-y-1.5">
                        <p>
                            <span className="text-amber-400 font-bold uppercase">
                                Ecology Profile:
                            </span>{' '}
                            <br />
                            <span className="text-slate-300">
                                <span className="font-bold">Environment:</span>{' '}
                                Any sector/terrain.{' '}
                                <span className="font-bold pl-2">
                                    Organization:
                                </span>{' '}
                                Solitary or specialized cyber-cult (1 Monark
                                plus 20-30 space goblins of CR 3-4).
                            </span>
                        </p>
                        <p className="border-t border-slate-800 pt-2">
                            <span className="text-amber-400 font-bold uppercase">
                                Special Abilities - Breath Weapon (Su):
                            </span>{' '}
                            <br />
                            <span className="text-slate-350 leading-relaxed">
                                A space goblin monark can exhale an 80-foot line
                                of highly caustic acid as a standard action,
                                dissolving metal armor sheets instantly. Usable
                                once every 1d4 rounds.
                            </span>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
