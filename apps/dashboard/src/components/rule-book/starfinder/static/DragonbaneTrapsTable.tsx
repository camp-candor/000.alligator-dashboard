import React from 'react'
import {
    Skull,
    Flame,
    HelpCircle,
    TrendingDown,
    ShieldAlert,
    ShieldX,
    Activity,
    BookOpen,
    Zap,
    RotateCcw,
    AlertTriangle,
    Compass,
} from 'lucide-react'

interface TrapRow {
    rollRange: string
    category: string
    attribute: string
    examples: string
    consequence: string
}

const TRAP_ROWS_DATA: TrapRow[] = [
    {
        rollRange: '4-8',
        category: 'Mechanical Impact',
        attribute: 'AGILITY (Dodge / Reflex)',
        examples:
            'Tripwires to swinging swinging axes, pressure plate dart-sprayers, collapsing ceilings.',
        consequence:
            'Immediate AGI check required. Failure deals massive physical slashing/piercing damage (2D6 to 3D10 scaling).',
    },
    {
        rollRange: '9-13',
        category: 'Environmental Lock',
        attribute: 'STRENGTH (Force / Escape)',
        examples:
            'Falling iron portcullises severing paths, 3m false-floor pit traps.',
        consequence:
            'Blocks path and locks character inside coordinates. Escaping requires STR tests. Failure burns Torch Time.',
    },
    {
        rollRange: '14-18',
        category: 'Alchemical/Chemical',
        attribute: 'CONSTITUTION (Resist)',
        examples:
            'Needles coated in toxic viper venom, cracked stone blocks venting heavy sulfurous gas.',
        consequence:
            'Bypasses armor scores completely. Failing CON checks inflicts damage over time or persistent Sickened condition.',
    },
    {
        rollRange: '19-24',
        category: 'Cognitive / Arcane',
        attribute: 'WILLPOWER (Mental Wards)',
        examples:
            'Glyphs of warding painted on doors, cursed stone idols printing illusions, screaming skulls.',
        consequence:
            'Forces WIL/Aura check. Failing drains Willpower Points (Heroic Pools) or inflicts the Scared status debuff (Bane on all skills).',
    },
]

export function DragonbaneTrapsTable() {
    return (
        <section
            id="section-traps-static"
            className="border-4 border-double border-black p-6 rounded bg-stone-50/15 flex flex-col gap-6 selection:bg-neutral-800 selection:text-white">
            {/* SECTION HEADER */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-black pb-4">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-black text-amber-50 rounded">
                        <AlertTriangle className="w-5 h-5 text-red-500" />
                    </div>
                    <div>
                        <h2 className="font-serif text-2xl font-black uppercase tracking-tight text-neutral-900">
                            Trap Table
                        </h2>
                    </div>
                </div>
            </div>

            {/* FOUR PILLARS CHART OF TRAP CATS */}
            <div className="border border-black bg-white rounded p-4 flex flex-col gap-3.5 shadow-2xs">
                <div className="flex items-center gap-1.5 border-b border-neutral-200 pb-2">
                    <BookOpen className="w-4 h-4 text-red-800" />
                    <h4 className="font-serif font-black text-xs text-neutral-900 uppercase">
                        The Distribution Schema of Hazards
                    </h4>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 font-serif text-[12px] leading-relaxed text-neutral-700">
                    <div className="bg-neutral-50/40 p-3.5 rounded border border-neutral-150 flex flex-col gap-1.5">
                        <span className="font-mono font-bold text-[9px] text-[#4b5563] uppercase block mb-0.5 border-b border-neutral-250 pb-0.5">
                            1. Mechanical Impact (4-8)
                        </span>
                        <p className="text-xs leading-relaxed text-neutral-600">
                            Pendulum blades, dart triggers, falling stone
                            blocks. High speed physical actions demanding raw{' '}
                            <b>Agility Reflexes</b>.
                        </p>
                    </div>
                    <div className="bg-neutral-50/40 p-3.5 rounded border border-neutral-150 flex flex-col gap-1.5">
                        <span className="font-mono font-bold text-[9px] text-red-700 block mb-0.5 border-b border-neutral-250 pb-0.5">
                            2. Environmental Lock (9-13)
                        </span>
                        <p className="text-xs leading-relaxed text-neutral-600">
                            Iron portcullises, spiked pit coordinates.
                            Manipulates layout geometry to isolate characters,
                            demanding <b>Strength</b> to lift/override.
                        </p>
                    </div>
                    <div className="bg-neutral-50/40 p-3.5 rounded border border-neutral-150 flex flex-col gap-1.5">
                        <span className="font-mono font-bold text-[9px] text-amber-700 block mb-0.5 border-b border-neutral-250 pb-0.5">
                            3. Alchemical / Toxic (14-18)
                        </span>
                        <p className="text-xs leading-relaxed text-neutral-600">
                            Vapor pockets, poison gas vents, venomous needles.
                            Bypasses armor scales directly to attack character{' '}
                            <b>Constitution</b>.
                        </p>
                    </div>
                    <div className="bg-neutral-50/40 p-3.5 rounded border border-neutral-150 flex flex-col gap-1.5">
                        <span className="font-mono font-bold text-[9px] text-indigo-700 block mb-0.5 border-b border-neutral-250 pb-0.5">
                            4. Cognitive Arcane (19-24)
                        </span>
                        <p className="text-xs leading-relaxed text-neutral-600">
                            Necrotic glyph runes, screaming skulls, psychic
                            wards. Targets internal mental reserves, consuming{' '}
                            <b>Willpower Points</b> directly.
                        </p>
                    </div>
                </div>
            </div>

            {/* MATRIX TABLE MATRIX (FULL WIDTH) */}
            <div className="flex flex-col gap-3">
                <span className="font-mono text-[9px] font-bold text-neutral-400 uppercase tracking-wider block">
                    4 x D6 Trap & Hazard Core Matrix Ledger
                </span>

                <div className="border border-black rounded overflow-hidden shadow bg-white">
                    <div className="grid grid-cols-12 bg-neutral-900 text-white font-mono text-[9.5px] uppercase font-bold py-2.5 px-3 text-center border-b border-black">
                        <div className="col-span-2 text-left text-amber-400">
                            4 x D6 Roll Range
                        </div>
                        <div className="col-span-2 text-left">
                            Trap Core Category
                        </div>
                        <div className="col-span-2 text-left">
                            Primary Attribute Taxed
                        </div>
                        <div className="col-span-3 text-left">
                            Design Materials / Triggers
                        </div>
                        <div className="col-span-3 text-left">
                            Mechanical Systemic Fallout
                        </div>
                    </div>

                    <div className="flex flex-col divide-y divide-neutral-100">
                        {TRAP_ROWS_DATA.map((row) => (
                            <div
                                key={row.rollRange}
                                className="grid grid-cols-12 text-[11px] font-mono py-3.5 px-3 items-center hover:bg-neutral-50/50">
                                {/* Roll range index */}
                                <div className="col-span-2 text-left">
                                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-neutral-100 text-neutral-800 border border-neutral-200">
                                        Rolls {row.rollRange}
                                    </span>
                                </div>

                                {/* Trap Category */}
                                <div className="col-span-2 text-left font-serif font-black text-rose-800 leading-tight">
                                    {row.category}
                                </div>

                                {/* Attribute Taxed */}
                                <div className="col-span-2 text-left text-neutral-900 font-semibold italic text-[10.5px]">
                                    {row.attribute}
                                </div>

                                {/* Specific examples */}
                                <div className="col-span-3 text-left text-neutral-600 leading-tight pr-3 text-xs font-sans">
                                    {row.examples}
                                </div>

                                {/* Mechanical Loop effect */}
                                <div className="col-span-3 text-left text-neutral-700 leading-relaxed font-serif text-[11.5px] pr-2">
                                    [!] {row.consequence}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* DETAILED SOLO PROCEDURAL RULES (BOTTOM BANNER WITH TWO-COL COLUMNS) */}
            <div className="border border-black bg-stone-100/50 rounded p-5 flex flex-col gap-3">
                <span className="font-mono text-[9px] font-bold text-neutral-500 uppercase tracking-widest flex items-center gap-1.5 border-b border-neutral-300 pb-1.5">
                    <Compass className="w-4 h-4 text-neutral-700 border-none outline-none" />
                    II. Standalone Solo Procedural Rules & Pitfalls
                </span>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-serif text-xs text-neutral-700 leading-relaxed">
                    <div className="space-y-1.5">
                        <span className="font-mono text-[9px] font-bold text-[#b45309] uppercase block border-b border-amber-200 pb-0.5">
                            A. Active Exploration Searching vs. Lazy Slogging
                        </span>
                        <p className="text-[12px] text-neutral-600">
                            A player cannot simply issue a blanket claim of "I
                            seek for traps constantly" to bypass coordinates.
                            Inspecting coordinates requires a formal, designated
                            action which consumes a <b>10-minute time chunk</b>.
                            If your hero opts against burning this precious
                            lighting time-slice and simply treads forward, they
                            step instantly onto triggers--forcing the 4 x D6
                            Trap Roll with zero warning or defensive prepare
                            phase.
                        </p>
                    </div>
                    <div className="space-y-1.5">
                        <span className="font-mono text-[9px] font-bold text-red-700 uppercase block border-b border-red-200 pb-0.5">
                            B. The Critical Failure Accidental Trigger loop
                        </span>
                        <p className="text-[12px] text-neutral-600">
                            When actively searching, failing your Scouting or
                            Spot Hidden check holds explicit, severe feedback.
                            In a GM-less system, failing a test to locate a trap
                            indicates your investigator has{' '}
                            <b>
                                accidentally triggered the snare during
                                inspection
                            </b>
                            . You must resolve the resulting trap impact
                            instantly, adding a severe{' '}
                            <b>Bane (disadvantage)</b> to your saving defensive
                            dodge check.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}
