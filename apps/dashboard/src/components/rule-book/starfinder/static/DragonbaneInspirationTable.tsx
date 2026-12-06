import React from 'react'
import {
    Compass,
    HelpCircle,
    BookOpen,
    Sparkles,
    Flame,
    FileText,
    Scroll,
    Workflow,
} from 'lucide-react'

interface InspirationRow {
    roll: number
    action: string
    attribute: string
    thing: string
    color: string
    colorClass: string // for the colored badge background/dot
}

const INSPIRATION_TABLE_ROWS: InspirationRow[] = [
    {
        roll: 6,
        action: 'Cleanse',
        attribute: 'Bloodstained',
        thing: 'Vault',
        color: 'unborn-achromatic',
        colorClass: 'bg-slate-200 text-slate-750 border border-slate-350',
    },
    {
        roll: 7,
        action: 'Seize',
        attribute: 'Violent',
        thing: 'Weapon',
        color: 'slanderous-achromatic',
        colorClass: 'bg-rose-500 text-white border border-rose-600',
    },
    {
        roll: 8,
        action: 'Deliver',
        attribute: 'Arcane',
        thing: 'Temple',
        color: 'quixotic-achromatic',
        colorClass: 'bg-indigo-300 text-indigo-900 border border-indigo-400',
    },
    {
        roll: 9,
        action: 'Explore',
        attribute: 'Ancient',
        thing: 'Captivity',
        color: 'odious-achromatic',
        colorClass: 'bg-emerald-950 text-emerald-100 border border-black',
    },
    {
        roll: 10,
        action: 'Strengthen',
        attribute: 'Broken',
        thing: 'Beast',
        color: 'mordant-achromatic',
        colorClass: 'bg-zinc-800 text-zinc-100 border border-zinc-900',
    },
    {
        roll: 11,
        action: 'Destroy',
        attribute: 'Cursed',
        thing: 'Artifact',
        color: 'kleptomaniacal-achromatic',
        colorClass: 'bg-zinc-600 text-white border border-zinc-700',
    },
    {
        roll: 12,
        action: 'Protect',
        attribute: 'Hidden',
        thing: 'Settlement',
        color: 'irrational-achromatic',
        colorClass: 'bg-zinc-400 text-white border border-zinc-500',
    },
    {
        roll: 13,
        action: 'Escort',
        attribute: 'Noble',
        thing: 'Outpost',
        color: 'grotesque-achromatic',
        colorClass: 'bg-stone-800 text-stone-100 border border-stone-900',
    },
    {
        roll: 14,
        action: 'Betray',
        attribute: 'Savage',
        thing: 'Secret',
        color: 'execrable-achromatic',
        colorClass: 'bg-stone-600 text-stone-100 border border-stone-700',
    },
    {
        roll: 15,
        action: 'Uncover',
        attribute: 'Corrupted',
        thing: 'Ritual',
        color: 'criminal-achromatic',
        colorClass: 'bg-stone-500 text-white border border-stone-650',
    },
    {
        roll: 16,
        action: 'Heal',
        attribute: 'Sacred',
        thing: 'Ruins',
        color: 'asymmetrical-achromatic',
        colorClass: 'bg-stone-200 text-stone-900 border border-stone-300',
    },
    {
        roll: 17,
        action: 'Infiltrate',
        attribute: 'Dark',
        thing: 'Tomb',
        color: 'chromatic-peach',
        colorClass: 'bg-orange-300 text-orange-950 border border-orange-400',
    },
    {
        roll: 18,
        action: 'Secure',
        attribute: 'Radiant',
        thing: 'Key',
        color: 'chromatic-nobel',
        colorClass: 'bg-slate-300 text-slate-800 border border-slate-400',
    },
    {
        roll: 19,
        action: 'Defend',
        attribute: 'Forgotten',
        thing: 'Merchant',
        color: 'chromatic-straw',
        colorClass: 'bg-yellow-400 text-yellow-950 border border-yellow-500',
    },
    {
        roll: 20,
        action: 'Retrieve',
        attribute: 'Frozen',
        thing: 'Portal',
        color: 'chromatic-virid',
        colorClass: 'bg-emerald-600 text-emerald-50 border border-emerald-700',
    },
    {
        roll: 21,
        action: 'Summon',
        attribute: 'Burning',
        thing: 'Entity',
        color: 'achromatic-light',
        colorClass:
            'bg-white text-zinc-850 border border-zinc-300 font-extrabold',
    },
    {
        roll: 22,
        action: 'Banish',
        attribute: 'Haunting',
        thing: 'Shield',
        color: 'achromatic-blood',
        colorClass: 'bg-red-700 text-white border border-red-800',
    },
    {
        roll: 23,
        action: 'Awaken',
        attribute: 'Venomous',
        thing: 'Relic',
        color: 'chromatic-marine',
        colorClass: 'bg-cyan-700 text-cyan-50 border border-cyan-800',
    },
    {
        roll: 24,
        action: 'Silence',
        attribute: 'Golden',
        thing: 'Guardian',
        color: 'chromatic-ink',
        colorClass: 'bg-stone-900 text-stone-100 border border-stone-950',
    },
    {
        roll: 25,
        action: 'Overthrow',
        attribute: 'Spectral',
        thing: 'Maze',
        color: 'chromatic-amber',
        colorClass: 'bg-amber-600 text-amber-50 border border-amber-700',
    },
    {
        roll: 26,
        action: 'Confront',
        attribute: 'Silent',
        thing: 'Covenant',
        color: 'chromatic-coffee',
        colorClass: 'bg-[#7c2d12] text-amber-100 border border-[#4c1d0f]',
    },
    {
        roll: 27,
        action: 'Unveil',
        attribute: 'Necrotic',
        thing: 'Citadel',
        color: 'bootlegged-achromatic',
        colorClass: 'bg-stone-400 text-stone-950 border border-stone-500',
    },
    {
        roll: 28,
        action: 'Steal',
        attribute: 'Poisonous',
        thing: 'Tower',
        color: 'defunct-achromatic',
        colorClass: 'bg-stone-500 text-stone-100 border border-stone-600',
    },
    {
        roll: 29,
        action: 'Rescue',
        attribute: 'Sunken',
        thing: 'Prisoner',
        color: 'fallacious-achromatic',
        colorClass: 'bg-stone-700 text-stone-100 border border-stone-800',
    },
    {
        roll: 30,
        action: 'Escort',
        attribute: 'Shadowy',
        thing: 'Caravan',
        color: 'horrible-achromatic',
        colorClass: 'bg-zinc-300 text-zinc-800 border border-zinc-400',
    },
    {
        roll: 31,
        action: 'Slay',
        attribute: 'Elder',
        thing: 'Dragon',
        color: 'jejune-achromatic',
        colorClass: 'bg-zinc-500 text-white border border-zinc-600',
    },
    {
        roll: 32,
        action: 'Steal',
        attribute: 'Forbidden',
        thing: 'Grimoire',
        color: 'loathsome-achromatic',
        colorClass: 'bg-zinc-700 text-zinc-100 border border-zinc-800',
    },
    {
        roll: 33,
        action: 'Escort',
        attribute: 'Mournful',
        thing: 'Pilgrim',
        color: 'nasty-achromatic',
        colorClass: 'bg-zinc-900 text-zinc-100 border border-black',
    },
    {
        roll: 34,
        action: 'Recover',
        attribute: 'Shattered',
        thing: 'Monolith',
        color: 'profane-achromatic',
        colorClass: 'bg-zinc-950 text-zinc-100 border border-black',
    },
    {
        roll: 35,
        action: 'Subdue',
        attribute: 'Wild',
        thing: 'Chimera',
        color: 'rapacious-achromatic',
        colorClass: 'bg-amber-800 text-white border border-amber-900',
    },
    {
        roll: 36,
        action: 'Banish',
        attribute: 'Infernal',
        thing: 'Idol',
        color: 'tyrannical-achromatic',
        colorClass: 'bg-purple-900 text-purple-100 border border-purple-950',
    },
    {
        roll: 37,
        action: 'Guide',
        attribute: 'Blind',
        thing: 'Oracle',
        color: 'vehement-achromatic',
        colorClass: 'bg-red-700 text-white border border-red-800',
    },
    {
        roll: 38,
        action: 'Reclaim',
        attribute: 'Lost',
        thing: 'Throne',
        color: 'worthless-achromatic',
        colorClass: 'bg-zinc-100 text-zinc-650 border border-zinc-250',
    },
    {
        roll: 39,
        action: 'Investigate',
        attribute: 'Whispering',
        thing: 'Catacomb',
        color: 'xenophobic-achromatic',
        colorClass: 'bg-red-950 text-red-100 border border-red-950',
    },
    {
        roll: 40,
        action: 'Seal',
        attribute: 'Abyssal',
        thing: 'Rift',
        color: 'yucky-achromatic',
        colorClass: 'bg-lime-900 text-lime-100 border border-lime-950',
    },
    {
        roll: 41,
        action: 'Defy',
        attribute: 'Tyrannical',
        thing: 'Monarch',
        color: 'zeronic-achromatic',
        colorClass:
            'bg-neutral-900 border border-neutral-950 text-white animate-pulse',
    },
]

export function DragonbaneInspirationTable() {
    return (
        <section
            id="section-inspiration-table-static"
            className="border-4 border-double border-black p-6 rounded bg-stone-50/10 flex flex-col gap-6 selection:bg-neutral-800 selection:text-white">
            {/* SECTION HEADER */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-black pb-4">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-black text-amber-50 rounded">
                        <Compass className="w-5 h-5 text-amber-500" />
                    </div>
                    <div>
                        <h2 className="font-serif text-2xl font-black uppercase tracking-tight text-neutral-900">
                            Inspiration Table
                        </h2>
                    </div>
                </div>
            </div>

            {/* THREE INTERACTIVE MATRIX COLUMNS (6xD6 RANGE) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* STRUCTURAL ARCHITECTURE DETAILS (COL-SPAN 4) */}
                <div className="lg:col-span-4 flex flex-col gap-4">
                    {/* I. Structural Columns */}
                    <div className="border border-black bg-white rounded p-4 flex flex-col gap-3 shadow-xs">
                        <div className="flex items-center gap-1.5 border-b border-neutral-200 pb-2">
                            <Scroll className="w-4 h-4 text-[#b45309]" />
                            <h4 className="font-serif font-black text-xs text-neutral-900 uppercase">
                                I. Structural Columns
                            </h4>
                        </div>

                        <div className="flex flex-col gap-3 font-serif text-[12.5px] leading-relaxed text-neutral-800">
                            <div>
                                <b className="text-neutral-950 font-bold block">
                                    1. The Beat Column
                                </b>
                                <span className="text-xs text-neutral-600 leading-snug">
                                    Provides the operative kinetic goal.
                                    Examples: <i>Seize</i>, <i>Deliver</i>,{' '}
                                    <i>Explore</i>. Drives characters from
                                    passive observation into immediate momentum.
                                </span>
                            </div>
                            <div className="h-px bg-neutral-100" />
                            <div>
                                <b className="text-neutral-950 font-bold block">
                                    2. The Talent Column
                                </b>
                                <span className="text-xs text-neutral-600 leading-snug">
                                    Provides the flavor, tone, or condition.
                                    Examples: <i>Violent</i>, <i>Arcane</i>,{' '}
                                    <i>Ancient</i>. Turns generic concepts into
                                    highly specific aspects.
                                </span>
                            </div>
                            <div className="h-px bg-neutral-100" />
                            <div>
                                <b className="text-neutral-950 font-bold block">
                                    3. The Ratchet Column
                                </b>
                                <span className="text-xs text-neutral-600 leading-snug">
                                    Provides the objective, target, or physical
                                    setting. Examples: <i>Weapon</i>,{' '}
                                    <i>Temple</i>, <i>Captivity</i>. Grounds
                                    abstracts into concrete scenery.
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* II. Mechanical Scenarios */}
                    <div className="border border-black bg-white rounded p-4 flex flex-col gap-3 shadow-xs">
                        <div className="flex items-center gap-1.5 border-b border-neutral-200 pb-2">
                            <Workflow className="w-4 h-4 text-[#4f46e5]" />
                            <h4 className="font-serif font-black text-xs text-neutral-900 uppercase">
                                II. Mechanical Scenarios
                            </h4>
                        </div>

                        <div className="flex flex-col gap-3 text-xs leading-relaxed text-neutral-800">
                            <div>
                                <span className="font-mono font-bold text-[9px] text-amber-700 uppercase block mb-0.5">
                                    Scenario A: The Full Quest Prompt
                                </span>
                                <p className="font-serif">
                                    When at a narrative standstill, roll 6 x D6
                                    on all three columns to construct a full
                                    sentence:{' '}
                                    <b>[Beat] + [Talent] + [Ratchet]</b>.
                                    <br />
                                    <span className="text-neutral-500 italic">
                                        Example: Roll 6 (Cleanse) + Roll 7
                                        (Violent) + Roll 8 (Temple) = Interpret
                                        as cleansing a defiled and violent
                                        temple.
                                    </span>
                                </p>
                            </div>
                            <div className="h-px bg-neutral-100" />
                            <div>
                                <span className="font-mono font-bold text-[9px] text-[#4f46e5] uppercase block mb-0.5">
                                    Scenario B: The Focused Prompt
                                </span>
                                <p className="font-serif">
                                    Roll on a single column or mix any two when
                                    the core context is already known, but
                                    specific details are missing.
                                    <br />
                                    <span className="text-neutral-500 italic">
                                        Example: Roll "Violent" adjective to
                                        reveal that an encountered artifact
                                        sword is cursed with bloodshed demand.
                                    </span>
                                </p>
                            </div>
                            <div className="h-px bg-neutral-100" />
                            <div>
                                <span className="font-mono font-bold text-[9px] text-emerald-800 uppercase block mb-0.5">
                                    Scenario C: Contextual Pivots
                                </span>
                                <p className="font-serif">
                                    Roll a single term to resolve an abstract
                                    query where basic yes/no metrics are
                                    insufficient. Answers "what is inside the
                                    dry well besides moss?" index.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* COLUMNS MATRIX (COL-SPAN 8) */}
                <div className="lg:col-span-8 flex flex-col gap-3">
                    <div className="flex justify-between items-end border-b border-neutral-200 pb-1.5">
                        <span className="font-mono text-[9px] font-bold text-neutral-400 uppercase tracking-wider">
                            6 x D6 Inspiration Prompt Matrix
                        </span>
                        <span className="font-mono text-[9px] text-neutral-500 uppercase">
                            6 x D6 Index
                        </span>
                    </div>

                    <div className="border border-black rounded overflow-hidden shadow-md bg-white">
                        <div className="grid grid-cols-12 bg-neutral-900 text-white font-mono text-[9.5px] uppercase font-bold py-2.5 px-3 text-center border-b border-black">
                            <div className="col-span-2 text-left text-amber-400">
                                6 x D6
                            </div>
                            <div className="col-span-3 text-left">1. Beat</div>
                            <div className="col-span-2 text-left">
                                2. Talent
                            </div>
                            <div className="col-span-3 text-left">
                                3. Ratchet
                            </div>
                            <div className="col-span-2 text-left font-normal uppercase">
                                4. flavor
                            </div>
                        </div>

                        <div className="flex flex-col divide-y divide-neutral-100">
                            {INSPIRATION_TABLE_ROWS.map((row) => (
                                <div
                                    key={row.roll}
                                    className="grid grid-cols-12 text-xs font-mono py-2 px-3 items-center hover:bg-neutral-50/50">
                                    {/* Roll Range */}
                                    <div className="col-span-2 text-left">
                                        <span className="px-1.5 py-0.5 rounded text-[10px] font-extrabold text-neutral-700 bg-neutral-100 border border-neutral-200">
                                            {row.roll}
                                        </span>
                                    </div>

                                    {/* Actions */}
                                    <div className="col-span-3 text-left font-serif text-neutral-900 font-semibold">
                                        {row.action}
                                    </div>

                                    {/* Attributes */}
                                    <div className="col-span-2 text-left text-neutral-600">
                                        {row.attribute}
                                    </div>

                                    {/* Things */}
                                    <div className="col-span-3 text-left text-neutral-800 font-serif italic">
                                        {row.thing}
                                    </div>

                                    {/* Color */}
                                    <div className="col-span-2 text-left flex items-center gap-1.5">
                                        <span
                                            className={`w-2.5 h-2.5 rounded-full ${row.colorClass.split(' ')[0]} border border-black/15 shadow-2xs`}
                                        />
                                        <span className="text-[11px] font-medium text-neutral-700">
                                            {row.color}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* PLAYERS INTERPRETATION GUIDELINE BANNER */}
                    <div className="border border-black/10 bg-stone-100/50 rounded p-4 flex flex-col gap-3 font-sans text-xs">
                        <div className="flex items-center gap-1.5 font-bold font-serif text-neutral-900 uppercase">
                            <BookOpen className="w-4 h-4 text-amber-700" />
                            <span>III. Nuance & Interpretation Principles</span>
                        </div>
                        <ul className="list-disc pl-5 font-serif text-neutral-700 space-y-1.5 text-[12px] leading-relaxed">
                            <li>
                                <b>Contextual Grounding:</b> Abstracts are meant
                                to map into local geography. Rolling{' '}
                                <i>&ldquo;Deliver Violent Temple&rdquo;</i>{' '}
                                should immediately guide the player's sights to
                                a known regional site on the campaign map (e.g.,{' '}
                                <i>Temple of the Purple Flame</i>).
                            </li>
                            <li>
                                <b>Narrative Connective Tissue:</b> The engine
                                provides the initial sparks; the player must
                                construct the logical bridge explaining{' '}
                                <i>why</i> acts are occurring and which entities
                                commissioned them.
                            </li>
                            <li>
                                <b>Iterative Rolling:</b> The table is a
                                catalyst for momentum, not a rigid constraint.
                                If a prompt lacks situational compatibility or
                                threatens a creative brick wall, players are
                                expected to re-roll elements.
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    )
}
