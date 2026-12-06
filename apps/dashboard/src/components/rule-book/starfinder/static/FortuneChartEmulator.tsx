import React from 'react'
import {
    Dice5,
    ShieldAlert,
    Sparkles,
    HelpCircle,
    TrendingDown,
    BrainCircuit,
    MessageSquare,
    BadgeAlert,
} from 'lucide-react'

interface ChartRow {
    roll: string
    yesNo: string
    quantity: string
    quality: string
    demeanor: string
    extremes: string
}

const FORTUNE_CHART_ROWS: ChartRow[] = [
    {
        roll: '4-8',
        yesNo: 'Extreme No',
        quantity: 'None / One',
        quality: 'Weak / Flawed',
        demeanor: 'Hostile',
        extremes:
            '[Value 4] Cataclysmic Doom: Complete equipment failure, immediate hostile ambush, or onset of deadlier environmental hazard.',
    },
    {
        roll: '9-13',
        yesNo: 'No',
        quantity: 'Few',
        quality: 'Moderate / Mundane',
        demeanor: 'Wary',
        extremes:
            '[Value 12] Deadpan Halt: Absolute stalemate and status quo. Time advances, rations burn, but no progress is made.',
    },
    {
        roll: '14-19',
        yesNo: 'Yes',
        quantity: 'Several',
        quality: 'Formidable / Fine',
        demeanor: 'Open',
        extremes:
            '[Value 18] Rising Momentum: A favorable situational asset reveals itself, or nearby faction attitude shifts warm.',
    },
    {
        roll: '20-24',
        yesNo: 'Extreme Yes',
        quantity: 'Numerous',
        quality: 'Incredible / Precious',
        demeanor: 'Friendly',
        extremes:
            '[Value 28] Zenith Triumph: Divine favor realized. Foes surrender, artifact discovery, or immediate room bypass secured.',
    },
]

export function FortuneChartEmulator() {
    return (
        <section
            id="section-fortune-chart-static"
            className="border-4 border-double border-black p-6 rounded bg-amber-50/15 flex flex-col gap-6 selection:bg-neutral-800 selection:text-white">
            {/* SECTION HEADER */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-black pb-4">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-black text-amber-50 rounded">
                        <Dice5 className="w-5 h-5 text-amber-400" />
                    </div>
                    <div>
                        <h2 className="font-serif text-2xl font-black uppercase tracking-tight text-neutral-900">
                            Runner
                        </h2>
                    </div>
                </div>
            </div>

            {/* OPERATIONAL CORE MANUAL (FULL WIDTH AT TOP) */}
            <div className="bg-neutral-950 text-[#F5F2E9] border border-black rounded-lg p-5 flex flex-col gap-4 shadow-md">
                <div className="flex items-center gap-2 border-b border-neutral-800 pb-2.5">
                    <BrainCircuit className="w-5 h-5 text-amber-400" />
                    <h3 className="font-serif font-black text-xs text-white uppercase tracking-wider">
                        Operational Core Manual
                    </h3>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 leading-relaxed">
                    <div className="space-y-4">
                        <p className="font-sans text-[12px] text-zinc-350 leading-normal">
                            When playing solo without a Game Master and
                            requiring direct binary, qualitative, or
                            quantitative answers (e.g.{' '}
                            <i>&ldquo;Is this door locked?&rdquo;</i>,{' '}
                            <i>&ldquo;What is their response?&rdquo;</i>),
                            consult this reference manual to instantly translate
                            numeric fates into organic dramatic twists.
                        </p>
                        <p className="font-sans text-[12px] text-zinc-400 leading-normal">
                            Roll <strong>4 x D6</strong> to generate base values
                            between <strong>4 and 24</strong>. Combat
                            adjustments, character attributes, or heroic
                            multipliers can add modifiers up to{' '}
                            <strong>+4</strong>, stretching the upper horizon of
                            destiny to <strong>28</strong>.
                        </p>
                    </div>

                    <div className="space-y-3 lg:border-l lg:border-neutral-800 lg:pl-5">
                        <span className="font-mono text-[9px] text-amber-400 uppercase tracking-widest block font-bold">
                            Absolute Extreme Thresholds (4 & 28)
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px]">
                            <div className="p-2.5 bg-rose-950/40 border border-rose-900/30 rounded text-rose-200">
                                <span className="font-mono font-black text-rose-400 block mb-1">
                                    [4] CRITICAL CATACLYSM
                                </span>
                                Rolling the absolute minimum of 4 (all ones)
                                triggers an immediate, unavoidable threat.
                                Equipment checked breaks, and hostiles trigger
                                surprise attacks.
                            </div>
                            <div className="p-2.5 bg-emerald-950/40 border border-emerald-900/30 rounded text-emerald-200">
                                <span className="font-mono font-black text-emerald-400 block mb-1">
                                    [28] ZENITH EXALTATION
                                </span>
                                Attaining a roll of 24 (all sixes) or rising to
                                28 with critical modifiers realizes legendary
                                triumphs. Foes yield instantly, and legendary
                                hidden vaults open.
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* CORE FORTUNE CHART PRESENTATION */}
            <div className="flex flex-col gap-6">
                {/* HIGH-CONTRAST REFERENCE GRID */}
                <div className="flex flex-col gap-3 w-full">
                    <span className="font-mono text-[9px] font-bold text-neutral-400 uppercase tracking-wider block">
                        Decryption Matrix
                    </span>

                    <div className="border border-black rounded overflow-hidden shadow bg-white">
                        {/* Header */}
                        <div className="grid grid-cols-12 bg-neutral-900 text-white font-mono text-[9px] uppercase font-semibold py-2 px-3 text-center border-b border-black">
                            <div className="col-span-1.5 col-span-2 text-left text-amber-400">
                                4 x D6 Roll
                            </div>
                            <div className="col-span-2 text-left">Yes/No</div>
                            <div className="col-span-1 text-left">Qty</div>
                            <div className="col-span-1.5 col-span-2 text-left">
                                Quality/Size
                            </div>
                            <div className="col-span-1 text-left font-normal">
                                React
                            </div>
                            <div className="col-span-4 text-left text-orange-400">
                                Extreme Twist (4 / 28)
                            </div>
                        </div>

                        {/* Rows */}
                        <div className="flex flex-col">
                            {FORTUNE_CHART_ROWS.map((row) => {
                                const isSpecial =
                                    row.roll === '4-8' || row.roll === '20-24'
                                return (
                                    <div
                                        key={row.roll}
                                        className="grid grid-cols-12 text-xs font-mono py-3.5 px-3 border-b border-neutral-100 last:border-b-0 items-center hover:bg-neutral-50/50">
                                        {/* D6 range */}
                                        <div className="col-span-2 text-left">
                                            <span
                                                className={`px-2 py-0.5 rounded text-[10px] font-black text-center inline-block ${
                                                    row.roll === '4-8'
                                                        ? 'bg-rose-50 text-rose-700 border border-rose-200'
                                                        : row.roll === '20-24'
                                                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                                                          : 'bg-neutral-100 text-neutral-700 border border-neutral-200'
                                                }`}>
                                                [{row.roll}]
                                            </span>
                                        </div>

                                        {/* Columns */}
                                        <div
                                            className={`col-span-2 text-left ${isSpecial ? 'font-bold text-neutral-900' : 'text-neutral-700'}`}>
                                            {row.yesNo}
                                        </div>
                                        <div className="col-span-1 text-left text-neutral-600">
                                            {row.quantity}
                                        </div>
                                        <div className="col-span-2 text-left text-neutral-600">
                                            {row.quality}
                                        </div>
                                        <div className="col-span-1 text-left text-neutral-600">
                                            {row.demeanor}
                                        </div>
                                        <div className="col-span-4 text-left text-[11px] font-sans text-neutral-700 font-medium border-l border-neutral-100 pl-2">
                                            {row.extremes}
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </div>

                {/* NARRATIVE RULES & NUANCES */}
                <div className="border border-black bg-white rounded p-5 flex flex-col gap-4 shadow-sm w-full">
                    <div className="flex items-center gap-2 border-b border-neutral-200 pb-2">
                        <ShieldAlert className="w-4 h-4 text-rose-600" />
                        <span className="font-serif font-black text-xs text-neutral-900 uppercase">
                            Interactive Nuances
                        </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="flex flex-col gap-1">
                            <span className="font-mono font-bold text-[9px] text-[#b45309] uppercase tracking-wide">
                                Dramatic Narrative Twists
                            </span>
                            <p className="font-serif text-xs text-neutral-700 leading-relaxed">
                                An <b>Extreme No (4-8)</b> or{' '}
                                <b>Extreme Yes (20-24)</b> introduces a critical
                                dramatic twist. For instance, asking{' '}
                                <i>&ldquo;Is the chest trapped?&rdquo;</i> and
                                rolling a <b>20-24</b> means it is not just
                                trapped, but possesses a deadlier
                                room-encompassing hazard.
                            </p>
                        </div>

                        <div className="flex flex-col gap-1">
                            <span className="font-mono font-bold text-[9px] text-[#4f46e5] uppercase tracking-wide">
                                Panic & Surrender Morale Check
                            </span>
                            <p className="font-serif text-xs text-neutral-700 leading-relaxed">
                                If hostile combat opponents are reduced to{' '}
                                <b>25% or less Health</b>, the Solo Player can
                                roll on the <b>Yes/No</b> column. Use the output
                                to determine if they throw down weapons,
                                surrender, or scatter in panic.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
