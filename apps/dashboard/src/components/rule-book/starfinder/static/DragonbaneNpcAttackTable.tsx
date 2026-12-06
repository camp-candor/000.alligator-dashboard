import React from 'react'
import {
    Swords,
    Target,
    HelpCircle,
    Sparkles,
    Skull,
    BrainCircuit,
    Bookmark,
    Flame,
    ShieldAlert,
    Volume2,
} from 'lucide-react'

interface NpcAttackOption {
    roll: number
    name: string
    category: 'Melee' | 'Ranged' | 'Sneaky' | 'Magic'
    damage: string
    effect: string
    description: string
}

const NPC_ATTACK_MATRIX: NpcAttackOption[] = [
    {
        roll: 4,
        name: 'Desperate Parry & Counter',
        category: 'Melee',
        damage: '1D6 Damage',
        effect: 'Forces attacker Prone on failed reflex check',
        description:
            'A wild defensive response to gain precious breathing room under heavy assault.',
    },
    {
        roll: 5,
        name: 'Pocket Ash Throw',
        category: 'Sneaky',
        damage: 'No Damage',
        effect: 'Inflicts Blinded condition for 1 turn',
        description:
            "Kicks or throws soot in the character's eyes, buying immediate time to shift positions.",
    },
    {
        roll: 6,
        name: 'Quick Poison Needle',
        category: 'Sneaky',
        damage: '1D4 Damage',
        effect: 'Inflicts Poisoned condition (Bane to physical tests)',
        description:
            'Pricks a tender limb seam with a toxic tip, slowly draining stamina.',
    },
    {
        roll: 7,
        name: 'Precise Skirmish Shot',
        category: 'Ranged',
        damage: '2D6 Damage',
        effect: 'Target gets Pushed 2 meters backward',
        description:
            'An angled arrow shot designed to knock characters off balance on risky tiles.',
    },
    {
        roll: 8,
        name: 'Heavy Shield Bash',
        category: 'Melee',
        damage: '1D8 Damage',
        effect: "Disarms target's weapon on failed STR test",
        description:
            "Drives the wood and steel rim of a heavy buckler into the hero's arms.",
    },
    {
        roll: 9,
        name: 'Sweeping Low Kick',
        category: 'Melee',
        damage: '1D6 Damage',
        effect: 'Knocks target Prone instantly',
        description:
            'A sweep under the knees designed to disrupt defensive warrior stances.',
    },
    {
        roll: 10,
        name: 'Triple Dagger Feint',
        category: 'Sneaky',
        damage: '1D10 Damage',
        effect: 'First defence attempt next turn has a Bane',
        description:
            'A flurry of flashy slashes hiding a swift, unmitigated gut strike.',
    },
    {
        roll: 11,
        name: 'Shattering Hammer Blow',
        category: 'Melee',
        damage: '2D8 Damage',
        effect: 'Reduces target armor rating by 1 permanently',
        description:
            'Smashes ancient mail with brute force, leaving metal split and useless.',
    },
    {
        roll: 12,
        name: 'Double Arrow Volley',
        category: 'Ranged',
        damage: '2D10 Damage',
        effect: 'Forces cover-seeking defensive action',
        description:
            'Two barbed arrows loosed in rapid succession to pin the stealthy rogue down.',
    },
    {
        roll: 13,
        name: 'Corrosive Vapor Splash',
        category: 'Magic',
        damage: '1D12 Damage',
        effect: 'Liquefies held mundane wooden shield',
        description:
            'Unleashes an acidic mist that melts leather straps and metal buckles.',
    },
    {
        roll: 14,
        name: 'Fiery Combustion',
        category: 'Magic',
        damage: '3D6 Damage',
        effect: 'Searing fire AoE affecting adjacent blocks',
        description:
            'Ignites the air in a small flash, singing steel garments and hair alike.',
    },
    {
        roll: 15,
        name: 'Commanding Battle-Cry',
        category: 'Sneaky',
        damage: 'No Damage',
        effect: 'Inflicts Scared condition (Bane to skill checks)',
        description:
            "An authoritative, resonant roar that shatters the hero's mental resolve.",
    },
    {
        roll: 16,
        name: 'Piercing Spear Thrust',
        category: 'Melee',
        damage: '2D6 + 2 Damage',
        effect: 'Bypasses half of current armor rating',
        description:
            'Finds the seams in heavy plating with expert, agile spear precision.',
    },
    {
        roll: 17,
        name: 'Pinning Crossbow Bolt',
        category: 'Ranged',
        damage: '2D8 Damage',
        effect: 'Locks target in place (Stuck) on hit',
        description:
            "Nails the hero's heavy cloak or boot leather directly into dry floorboards.",
    },
    {
        roll: 18,
        name: 'Mind-Melt Spell',
        category: 'Magic',
        damage: '1D10 Damage',
        effect: 'Inflicts Wavering (cannot channel magic next turn)',
        description:
            'A psychic probe that disrupts spellcaster concentration vectors.',
    },
    {
        roll: 19,
        name: 'Crippling Flail Strike',
        category: 'Melee',
        damage: '2D10 Damage',
        effect: 'Reduces target movement speed by half next turn',
        description:
            'A heavy spiked steel ball wrapping painfully around the knee joints.',
    },
    {
        roll: 20,
        name: 'Shadow Step Strike',
        category: 'Sneaky',
        damage: '2D12 Damage',
        effect: 'Cannot be dodged, can only be parried',
        description:
            'Vanishes briefly in a grey puff of smoke, re-emerging from behind the guard.',
    },
    {
        roll: 21,
        name: 'Chain Lightning Burst',
        category: 'Magic',
        damage: '3D8 Damage',
        effect: 'Arcs to the nearest ally for half damage',
        description:
            'A crackling purple bolt that seeks secondary copper or steel weapon conductors.',
    },
    {
        roll: 22,
        name: 'Decapitating Sweep',
        category: 'Melee',
        damage: '3D10 Damage',
        effect: 'If unmitigated, triggers immediate injury test',
        description:
            'A reckless horizontal arc aimed directly at the throat plate.',
    },
    {
        roll: 23,
        name: 'Sniper Arrow to the Eye',
        category: 'Ranged',
        damage: '3D12 Damage',
        effect: 'Ignores Armor value entirely',
        description:
            'A legendary shot from extreme range that finds a tiny helmet visor slit.',
    },
    {
        roll: 24,
        name: 'Abyssal Void Rift',
        category: 'Magic',
        damage: '4D6 Damage',
        effect: 'Singularity pulls all targets 3 meters inward',
        description:
            'An unstable dimensional rift that warps local gravity and grid light.',
    },
]

interface ManeuverExample {
    title: string
    sourceCategory: string
    damage: string
    effect: string
}

const MANEUVER_HIGHLIGHTS: ManeuverExample[] = [
    {
        title: 'Abyssal Void Rift',
        sourceCategory: 'Magic Stratagem (Roll 24)',
        damage: '4D6 Damage',
        effect: 'Singularity pulls all targets 3 meters inward toward the vortex center, disrupting strategic positioning.',
    },
    {
        title: 'Sniper Arrow to Eye',
        sourceCategory: 'Ranged Stratagem (Roll 23)',
        damage: '3D12 Damage',
        effect: 'A legendary ranged strike that bypasses armor values entirely, finding helmet slits with ease.',
    },
]

export function DragonbaneNpcAttackTable() {
    return (
        <section
            id="section-npc-attack-static"
            className="border-4 border-double border-black p-6 rounded bg-stone-50/15 flex flex-col gap-6 selection:bg-neutral-800 selection:text-white">
            {/* SECTION HEADER */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-black pb-4">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-black text-amber-50 rounded">
                        <Swords className="w-5 h-5 text-rose-500" />
                    </div>
                    <div>
                        <h2 className="font-serif text-2xl font-black uppercase tracking-tight text-neutral-900">
                            Npc Attack Table
                        </h2>
                    </div>
                </div>
            </div>

            {/* SINGLE-TIER OPERATION FLOW */}
            <div className="border border-black bg-white rounded p-4 flex flex-col gap-3.5 shadow-2xs">
                <div className="flex items-center gap-1.5 border-b border-neutral-200 pb-2">
                    <BrainCircuit className="w-4 h-4 text-rose-700" />
                    <h4 className="font-serif font-black text-xs text-neutral-900 uppercase">
                        Unified 4xD6 Operational Combat System
                    </h4>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-neutral-50/60 p-4 rounded border border-neutral-200 flex flex-col gap-2">
                        <span className="font-mono font-bold text-xs text-rose-700 uppercase block">
                            Singular Matrix Resolution (4 x D6 Roll)
                        </span>
                        <p className="font-serif text-xs text-neutral-600 leading-relaxed">
                            When an NPC acts, simply roll <b>4 x D6</b> and
                            cross-reference the outcome directly on the ledger
                            below. This completely resolves behavior, severity
                            level, and secondary consequences in a single roll
                            without human option bias.
                        </p>
                    </div>

                    <div className="bg-neutral-50/60 p-4 rounded border border-neutral-200 flex flex-col justify-between">
                        <div>
                            <span className="font-mono font-bold text-xs text-indigo-700 uppercase block">
                                Grid Consequence Mapping
                            </span>
                            <p className="font-serif text-xs text-neutral-600 leading-relaxed mt-1">
                                Every entry provides a distinct tactical
                                complication (Prone, Disarmed, Blinded, Stuck,
                                or Pushed), turning standard solo encounters
                                into dynamic movement puzzles.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* MATRIX AND HIGHLIGHTS GRID */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* LEFTHAND: 4D6 NPC ATTACK LEDGER (COL 8) */}
                <div className="lg:col-span-8 flex flex-col gap-3">
                    <span className="font-mono text-[9px] font-bold text-neutral-400 uppercase tracking-wider block">
                        Procedural NPC Tactical Attack Ledger
                    </span>

                    <div className="border border-black rounded overflow-hidden shadow-sm bg-white">
                        <div className="grid grid-cols-12 bg-neutral-900 text-white font-mono text-[9px] uppercase font-bold py-2.5 px-3 text-center border-b border-black">
                            <div className="col-span-1.5 col-span-2 text-left text-amber-400">
                                4D6 Roll
                            </div>
                            <div className="col-span-3 text-left">
                                Maneuver / Action
                            </div>
                            <div className="col-span-1.5 col-span-2 text-center">
                                Category
                            </div>
                            <div className="col-span-2 text-center">
                                Base Damage
                            </div>
                            <div className="col-span-3 text-left">
                                Grid consequence / effect
                            </div>
                        </div>

                        <div className="flex flex-col divide-y divide-neutral-150">
                            {NPC_ATTACK_MATRIX.map((strat) => (
                                <div
                                    key={strat.roll}
                                    className="grid grid-cols-12 text-xs font-mono py-3 px-3 items-center hover:bg-neutral-50/50">
                                    {/* Roll index */}
                                    <div className="col-span-2">
                                        <span className="px-2 py-0.5 rounded text-[10px] font-black text-neutral-750 bg-neutral-100 border border-neutral-250">
                                            {strat.roll}
                                        </span>
                                    </div>

                                    {/* Maneuver Name */}
                                    <div className="col-span-3 font-serif font-black text-neutral-900 text-[11.5px] leading-tight">
                                        {strat.name}
                                        <span className="text-[9.5px] font-sans font-normal text-neutral-400 block mt-0.5 italic">
                                            {strat.description}
                                        </span>
                                    </div>

                                    {/* Category Tag */}
                                    <div className="col-span-2 text-center">
                                        <span
                                            className={`inline-block px-1.5 py-0.5 rounded text-[8.5px] font-black uppercase border ${
                                                strat.category === 'Melee'
                                                    ? 'bg-red-50 text-red-700 border-red-200'
                                                    : strat.category ===
                                                        'Ranged'
                                                      ? 'bg-blue-50 text-blue-700 border-blue-200'
                                                      : strat.category ===
                                                          'Sneaky'
                                                        ? 'bg-amber-50 text-amber-700 border-amber-200'
                                                        : 'bg-purple-50 text-purple-700 border-purple-200'
                                            }`}>
                                            {strat.category}
                                        </span>
                                    </div>

                                    {/* Base Damage */}
                                    <div className="col-span-2 text-center font-bold text-stone-800 text-[11px]">
                                        {strat.damage}
                                    </div>

                                    {/* Grid Consequence */}
                                    <div className="col-span-3 font-serif text-neutral-600 text-[11px] leading-snug">
                                        {strat.effect}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* RIGHTHAND: MECHANICAL HIGHLIGHT EVENTS (COL 4) */}
                <div className="lg:col-span-4 flex flex-col gap-3">
                    <span className="font-mono text-[9px] font-bold text-neutral-400 uppercase tracking-wider block">
                        Apex Stratagem showcases
                    </span>

                    <div className="flex flex-col gap-3">
                        {MANEUVER_HIGHLIGHTS.map((item, idx) => (
                            <div
                                key={idx}
                                className="border border-black rounded p-4 bg-white/70 shadow-2xs relative overflow-hidden">
                                <div className="absolute right-0 top-0 translate-x-2 -translate-y-2 opacity-5">
                                    <Flame className="w-16 h-16 text-black" />
                                </div>

                                <div className="flex items-center gap-1.5 border-b border-neutral-200 pb-1.5 mb-2">
                                    <span className="px-1.5 py-0.5 rounded text-[8.5px] font-bold text-indigo-800 bg-indigo-50 font-mono uppercase">
                                        {item.sourceCategory}
                                    </span>
                                    <p className="font-serif font-black text-neutral-950 text-xs uppercase">
                                        {item.title}
                                    </p>
                                </div>

                                <div className="flex flex-col gap-1.5 font-serif text-xs">
                                    <div className="flex justify-between text-neutral-700 border-b border-neutral-150/50 pb-1">
                                        <span>Severity index:</span>
                                        <b className="text-rose-700 font-mono">
                                            {item.damage}
                                        </b>
                                    </div>
                                    <p className="leading-relaxed text-neutral-600 italic">
                                        {item.effect}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* SYSTEMIC NUANCE BANNER FOR SOLO DESIGN */}
            <div className="border border-black/10 bg-stone-100/60 rounded p-4 flex flex-col gap-2.5 font-sans text-xs shadow-3xs">
                <div className="flex items-center gap-1.5 font-bold font-serif text-neutral-900 uppercase">
                    <ShieldAlert className="w-4 h-4 text-rose-700" />
                    <span>Systemic Nuances Under Solitary Play</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-serif text-neutral-700 leading-relaxed">
                    <div>
                        <b className="text-neutral-950 block mb-0.5">
                            I. Elimination of Human Bias
                        </b>
                        <p className="text-[12px] text-neutral-600">
                            When playing solo, it is extremely easy to
                            subconsciously select suboptimal actions or soft
                            attacks to preserve characters. This matrix takes
                            decision power completely away from you,
                            guaranteeing humanoids execute fierce, strategic,
                            and often devastating maneuvers.
                        </p>
                    </div>
                    <div>
                        <b className="text-neutral-950 block mb-0.5">
                            II. Severe Condition & Action Influx
                        </b>
                        <p className="text-[12px] text-neutral-600">
                            Because table results regularly deal status
                            penalties (Prone, Disarmed, Stunned), the engine
                            compromises your precious action economy. Getting
                            knocked down wastes valuable resources or movement
                            phases just to stand, turning encounters into
                            grid-tactical puzzles.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}
