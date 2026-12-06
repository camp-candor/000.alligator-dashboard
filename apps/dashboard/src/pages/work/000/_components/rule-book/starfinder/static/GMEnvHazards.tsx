import React from 'react'
import {
    ShieldAlert,
    Flame,
    Snowflake,
    Compass,
    AlertTriangle,
    Anchor,
    Activity,
    Moon,
    Wind,
    Droplet,
    BookOpen,
} from 'lucide-react'

export default function GMEnvHazards() {
    return (
        <div className="bg-amber-50/40 p-6 rounded-lg border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-6">
            {/* Title Header */}
            <div className="border-b-4 border-slate-900 pb-4">
                <div className="flex items-center gap-2 text-amber-700">
                    <BookOpen className="w-6 h-6" />
                    <span className="font-mono text-xs font-bold tracking-widest bg-amber-200 px-2 py-0.5 rounded border border-slate-900">
                        SECTION 01 / HAZARDS
                    </span>
                </div>
                <h2 className="font-sans text-3xl font-black text-slate-900 tracking-tight mt-1">
                    ENVIRONMENTAL EXTREMES & SURVIVAL
                </h2>
                <p className="font-sans text-sm text-slate-700 mt-1">
                    Core planetary, vacuum, and tactical guidelines. Ref:
                    Corebook Pag. 394 & 403-405.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Decompression & Vacuum */}
                <div className="bg-white p-5 rounded-md border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] space-y-3">
                    <div className="flex items-center justify-between border-b-2 border-slate-900 pb-2">
                        <h3 className="font-sans text-lg font-bold text-slate-900 flex items-center gap-2">
                            <ShieldAlert className="w-5 h-5 text-red-600 animate-pulse" />
                            Vacuum Exposure
                        </h3>
                        <span className="font-mono text-[10px] bg-red-100 text-red-700 font-bold px-2 py-px border border-slate-900 rounded">
                            P. 394
                        </span>
                    </div>
                    <p className="font-sans text-xs text-slate-700 leading-relaxed">
                        Decompression in the space void causes immediate oxygen
                        starvation, rapid swelling of tissues, and blood
                        boiling.
                    </p>
                    <div className="bg-slate-50 p-2.5 rounded border border-slate-300 space-y-1.5 font-sans text-xs">
                        <p className="font-bold text-slate-900">
                            Holding Breath:
                        </p>
                        <p className="text-slate-700 pl-2">
                            Requires Fortitude saves each round (
                            <span className="font-medium">
                                DC 15 + 1 per previous check
                            </span>
                            ). Fails trigger immediate suffocation.
                        </p>
                        <p className="font-bold text-slate-900">
                            Not Holding Breath:
                        </p>
                        <p className="text-slate-700 pl-2">
                            Bypasses safe rounds. Drops instantly to 0 HP,
                            becomes unconscious, and begins dying.
                        </p>
                        <p className="font-bold text-slate-900">
                            Decompression Damage:
                        </p>
                        <p className="text-slate-700 pl-2">
                            Takes 1d6 bludgeoning damage per round of vacuum
                            exposure due to cell expansion.
                        </p>
                        <p className="font-bold text-slate-900">
                            Void Temperatures:
                        </p>
                        <p className="text-slate-700 pl-2">
                            Severe Heat in daylight (1d6 fire/rd) or Severe Cold
                            in eclipse shadows (1d6 cold/rd).
                        </p>
                    </div>
                </div>

                {/* Radiation & Sickness */}
                <div className="bg-white p-5 rounded-md border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] space-y-3 col-span-1 md:col-span-1">
                    <div className="flex items-center justify-between border-b-2 border-slate-900 pb-2">
                        <h3 className="font-sans text-lg font-bold text-slate-900 flex items-center gap-2">
                            <Activity className="w-5 h-5 text-emerald-600" />
                            Radiation Mechanics
                        </h3>
                        <span className="font-mono text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-px border border-slate-900 rounded">
                            P. 403-404
                        </span>
                    </div>
                    <p className="font-sans text-xs text-slate-700 leading-relaxed">
                        Radiation bypasses armor unless sealed in environmental
                        suits. Radiation behaves as an environmental hazard and
                        a progressive disease.
                    </p>

                    <div className="border border-slate-300 rounded overflow-hidden">
                        <table className="w-full font-mono text-[11px] text-left">
                            <thead className="bg-slate-900 text-white">
                                <tr>
                                    <th className="p-1 px-2 border-r border-slate-800 font-normal">
                                        Level
                                    </th>
                                    <th className="p-1 px-2 border-r border-slate-800 font-normal">
                                        DC
                                    </th>
                                    <th className="p-1 font-normal">
                                        Check Freq.
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200">
                                <tr className="bg-white">
                                    <td className="p-1 px-2 border-r border-slate-200 font-bold">
                                        Low
                                    </td>
                                    <td className="p-1 px-2 border-r border-slate-200">
                                        DC 13
                                    </td>
                                    <td className="p-1">1 / Hour</td>
                                </tr>
                                <tr className="bg-slate-50">
                                    <td className="p-1 px-2 border-r border-slate-200 font-bold text-amber-700">
                                        Medium
                                    </td>
                                    <td className="p-1 px-2 border-r border-slate-200">
                                        DC 17
                                    </td>
                                    <td className="p-1">1 / Minute</td>
                                </tr>
                                <tr className="bg-white">
                                    <td className="p-1 px-2 border-r border-slate-200 font-bold text-orange-600">
                                        High
                                    </td>
                                    <td className="p-1 px-2 border-r border-slate-200">
                                        DC 22
                                    </td>
                                    <td className="p-1">1 / Round</td>
                                </tr>
                                <tr className="bg-slate-50">
                                    <td className="p-1 px-2 border-r border-slate-200 font-bold text-red-600">
                                        Severe
                                    </td>
                                    <td className="p-1 px-2 border-r border-slate-200">
                                        DC 30
                                    </td>
                                    <td className="p-1">1 / Round</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <div className="bg-slate-50 p-2.5 rounded border border-slate-300 space-y-1 font-sans text-xs">
                        <p className="font-bold text-slate-900">
                            Radiation Sickness:
                        </p>
                        <p className="text-slate-700 pl-2 leading-relaxed">
                            Noncontagious disease. Symptoms include intense
                            nausea, constant vomiting, and severe loss of hair.
                        </p>
                        <p className="font-bold text-slate-900 mt-1.5">
                            Treatment & Cure:
                        </p>
                        <p className="text-slate-700 pl-2 leading-relaxed">
                            Requires 3 consecutive successful saves to cure
                            naturally, or casting a{' '}
                            <span className="underline">
                                remove radioactivity
                            </span>{' '}
                            spell. Standard poison cures apply when leaving the
                            zone, but{' '}
                            <span className="italic">remove affliction</span>{' '}
                            does not cure radiation poisoning without targeted
                            rest.
                        </p>
                    </div>
                </div>

                {/* Sleep Deprivation & Smoke */}
                <div className="bg-white p-5 rounded-md border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] space-y-3">
                    <div className="flex items-center justify-between border-b-2 border-slate-900 pb-2">
                        <h3 className="font-sans text-lg font-bold text-slate-900 flex items-center gap-2">
                            <Moon className="w-5 h-5 text-cyan-600" />
                            Sleep & Smoke
                        </h3>
                        <span className="font-mono text-[10px] bg-cyan-100 text-cyan-800 font-bold px-2 py-px border border-slate-900 rounded">
                            P. 404
                        </span>
                    </div>

                    <div className="space-y-3.5">
                        <div className="space-y-1 font-sans text-xs">
                            <p className="font-sans font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5 text-[11px]">
                                <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></span>
                                Sleep Deprivation
                            </p>
                            <p className="text-slate-700 leading-relaxed pl-2">
                                Creatures need 6 hours of sleep daily. Absent
                                this, must pass a Fortitude save (
                                <span className="font-bold">
                                    DC 15 + 1 per previous check
                                </span>
                                ) after each night skipped.
                            </p>
                            <ul className="list-disc list-inside pl-4 text-slate-700 space-y-0.5">
                                <li>
                                    <span className="font-semibold text-slate-900">
                                        1st Fail:
                                    </span>{' '}
                                    Fatigued, -1 penalty to saves against
                                    "asleep" condition effects.
                                </li>
                                <li>
                                    <span className="font-semibold text-slate-900">
                                        2nd Fail:
                                    </span>{' '}
                                    Exhausted, save penalty increases to -2.
                                </li>
                            </ul>
                        </div>

                        <div className="space-y-1 font-sans text-xs border-t border-slate-200 pt-2">
                            <p className="font-sans font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5 text-[11px]">
                                <span className="w-1.5 h-1.5 bg-slate-500 rounded-full"></span>
                                Smoke Inhalation
                            </p>
                            <p className="text-slate-700 leading-relaxed pl-2">
                                Inhaling heavy smoke requires a Fortitude save
                                each round (
                                <span className="font-bold">
                                    DC 15 + 1 per previous check
                                </span>
                                ) or spend the round coughing and choking.
                            </p>
                            <ul className="list-disc list-inside pl-4 text-slate-700 space-y-0.5">
                                <li>
                                    Choking 2 rounds in a row inflicts{' '}
                                    <span className="font-semibold text-red-700">
                                        1d6 nonlethal damage
                                    </span>
                                    .
                                </li>
                                <li>
                                    Smoke obscures vision, granting{' '}
                                    <span className="font-semibold text-slate-900">
                                        Concealment (20% miss chance)
                                    </span>
                                    .
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Starvation & Thirst */}
                <div className="bg-white p-5 rounded-md border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] space-y-3">
                    <div className="flex items-center justify-between border-b-2 border-slate-900 pb-2">
                        <h3 className="font-sans text-lg font-bold text-slate-900 flex items-center gap-2">
                            <Droplet className="w-5 h-5 text-blue-600" />
                            Starvation & Thirst
                        </h3>
                        <span className="font-mono text-[10px] bg-blue-100 text-blue-800 font-bold px-2 py-px border border-slate-900 rounded">
                            P. 404
                        </span>
                    </div>
                    <p className="font-sans text-xs text-slate-700 leading-relaxed">
                        Characters must consume fluids and food based on
                        creature size. Hot/arid planetary climates multiply
                        fluid consumption requirements by 2x to 3x.
                    </p>

                    <div className="bg-slate-50 p-2.5 rounded border border-slate-300 space-y-2 font-sans text-xs">
                        <div className="grid grid-cols-2 gap-2 text-[11px] pb-1.5 border-b border-slate-200">
                            <div>
                                <span className="font-bold text-slate-900">
                                    Water Rate:
                                </span>
                                <p className="text-slate-600">
                                    1 gal/day (Medium)
                                    <br />
                                    0.5 gal/day (Small)
                                </p>
                            </div>
                            <div>
                                <span className="font-bold text-slate-900">
                                    Food Rate:
                                </span>
                                <p className="text-slate-600">
                                    Decent meal/day (Med)
                                    <br />
                                    Half size (Small)
                                </p>
                            </div>
                        </div>

                        <div className="space-y-1">
                            <p className="font-bold text-slate-900">
                                Water Deprivation Save:
                            </p>
                            <p className="text-slate-700 pl-2 leading-relaxed">
                                Begins after 1 day plus Constitution score
                                hours. Constitution check (
                                <span className="font-bold">
                                    DC 10 + 1 per previous check
                                </span>
                                ) each hour or take 1d6 nonlethal damage and
                                become fatigued.
                            </p>
                        </div>

                        <div className="space-y-1">
                            <p className="font-bold text-slate-900">
                                Food Deprivation Save:
                            </p>
                            <p className="text-slate-700 pl-2 leading-relaxed">
                                Begins after 3 days. Constitution check (
                                <span className="font-bold">
                                    DC 10 + 1 per previous check
                                </span>
                                ) each day or take 1d6 nonlethal damage and
                                become fatigued.
                            </p>
                        </div>

                        <p className="text-[10px] text-amber-800 font-medium italic">
                            *Note: Damage from starvation or thirst makes a
                            character fatigued. Recovery requires actual
                            food/water; magic cannot restore this damage until
                            sustenance is provided.
                        </p>
                    </div>
                </div>

                {/* Suffocation & Drowning */}
                <div className="bg-white p-5 rounded-md border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] space-y-3">
                    <div className="flex items-center justify-between border-b-2 border-slate-900 pb-2">
                        <h3 className="font-sans text-lg font-bold text-slate-900 flex items-center gap-2">
                            <Wind className="w-5 h-5 text-violet-600" />
                            Suffocation & Air Loss
                        </h3>
                        <span className="font-mono text-[10px] bg-violet-100 text-violet-800 font-bold px-2 py-px border border-slate-900 rounded">
                            P. 404
                        </span>
                    </div>

                    <div className="space-y-2.5 font-sans text-xs">
                        <div className="space-y-1">
                            <p className="font-bold text-slate-900">
                                Holding Breath:
                            </p>
                            <p className="text-slate-700 leading-relaxed">
                                A character can hold their breath for a number
                                of rounds equal to their{' '}
                                <span className="font-bold">
                                    Constitution score
                                </span>
                                . Standard or Full actions reduce the remaining
                                rounds timer by an additional round.
                            </p>
                        </div>

                        <div className="space-y-1 border-t border-slate-200 pt-1.5">
                            <p className="font-bold text-slate-900">
                                Out of Breath Saves:
                            </p>
                            <p className="text-slate-700 leading-relaxed">
                                Must succeed on a Constitution check (
                                <span className="font-bold">
                                    DC 10 + 1 per previous check
                                </span>
                                ) each round. Failure triggers active
                                suffocation:
                            </p>
                            <ul className="list-disc list-inside text-slate-600 pl-2 space-y-0.5">
                                <li>
                                    <span className="font-bold text-slate-800">
                                        Round 1:
                                    </span>{' '}
                                    Drops to 0 HP, becomes unconscious & stable.
                                </li>
                                <li>
                                    <span className="font-bold text-slate-800">
                                        Round 2:
                                    </span>{' '}
                                    Becomes unstable, starts dying.
                                </li>
                                <li>
                                    <span className="font-bold text-slate-800">
                                        Round 3:
                                    </span>{' '}
                                    Suffocates and dies.
                                </li>
                            </ul>
                        </div>

                        <div className="space-y-1 border-t border-slate-200 pt-1.5">
                            <p className="font-bold text-red-800">
                                Sudden Air Loss:
                            </p>
                            <p className="text-slate-700 leading-relaxed">
                                If already unconscious when air is cut off,
                                drops instantly to 0 HP and begins dying on
                                Round 1, suffocating to death on Round 2.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Slow Suffocation & Drowning */}
                <div className="bg-white p-5 rounded-md border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] space-y-3">
                    <div className="flex items-center justify-between border-b-2 border-slate-900 pb-2">
                        <h3 className="font-sans text-lg font-bold text-slate-900 flex items-center gap-2">
                            <AlertTriangle className="w-5 h-5 text-orange-600" />
                            Slow Suffocation
                        </h3>
                        <span className="font-mono text-[10px] bg-orange-100 text-orange-800 font-bold px-2 py-px border border-slate-900 rounded">
                            P. 404
                        </span>
                    </div>

                    <div className="bg-amber-50/50 p-2.5 rounded border border-amber-200 space-y-2 font-sans text-xs">
                        <p className="font-medium text-slate-900 leading-relaxed">
                            Rules for sealed environments:
                        </p>
                        <div className="space-y-1 text-slate-700">
                            <p>
                                A standard{' '}
                                <span className="font-bold text-slate-900">
                                    sealed 10-foot cube
                                </span>{' '}
                                contains enough oxygen for:
                            </p>
                            <ul className="list-disc list-inside pl-2 space-y-0.5 text-xs text-slate-600">
                                <li>
                                    <span className="font-semibold text-slate-800">
                                        1 Medium creature
                                    </span>{' '}
                                    for 6 hours.
                                </li>
                                <li>
                                    <span className="font-semibold text-slate-800">
                                        1 Small creature
                                    </span>{' '}
                                    consumes half (12 hours).
                                </li>
                                <li>
                                    Multiple creatures divide the total hours
                                    index proportionally.
                                </li>
                                <li>
                                    Active open flames consume oxygen as 1
                                    Medium creature.
                                </li>
                            </ul>
                            <p className="mt-1.5 font-bold text-red-800">
                                Oxygen Depleted Effects:
                            </p>
                            <p className="pl-1">
                                Once oxygen is spent, creatures take{' '}
                                <span className="font-semibold">
                                    1d6 nonlethal damage every 15 minutes
                                </span>
                                . Exhaustion sets in; unconsciousness is
                                followed by full suffocation.
                            </p>
                            <p className="mt-1.5 text-[10px] text-green-700 font-medium">
                                *Note: Environmental gear and starship life
                                support systems provide crucial backups to
                                extend these thresholds.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Underwater Operations & Combat */}
                <div className="bg-white p-5 rounded-md border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] space-y-3 col-span-1 md:col-span-2 lg:col-span-3">
                    <div className="flex items-center justify-between border-b-2 border-slate-900 pb-2">
                        <h3 className="font-sans text-lg font-bold text-slate-900 flex items-center gap-2">
                            <Anchor className="w-5 h-5 text-sky-600" />
                            Underwater Operations & Combat Rules
                        </h3>
                        <span className="font-mono text-[10px] bg-sky-100 text-sky-800 font-bold px-2 py-px border border-slate-900 rounded">
                            P. 405
                        </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-sans text-xs">
                        <div className="space-y-1.5">
                            <p className="font-bold text-slate-900 uppercase tracking-wide text-[10px] bg-slate-100 px-2 py-0.5 rounded inline-block">
                                Movement Obstruction
                            </p>
                            <p className="text-slate-700 leading-relaxed">
                                Land-based characters suffer severe difficulty
                                swimming, crawling along bottoms, or maintaining
                                footing on submerged terrain. Athletics checks
                                are required to advance.
                            </p>
                        </div>

                        <div className="space-y-1.5">
                            <p className="font-bold text-slate-900 uppercase tracking-wide text-[10px] bg-slate-100 px-2 py-0.5 rounded inline-block">
                                Combat Multipliers & Cover
                            </p>
                            <p className="text-slate-700 leading-relaxed">
                                Characters swimming/floating/fully immersed have{' '}
                                <span className="font-semibold">Cover</span>{' '}
                                against attacks launched from the surface.
                            </p>
                            <ul className="list-disc list-inside text-slate-600 space-y-0.5">
                                <li>
                                    <span className="font-semibold text-slate-900">
                                        Standard Melee:
                                    </span>{' '}
                                    -2 attack penalty, half damage.
                                </li>
                                <li>
                                    <span className="font-semibold text-slate-900">
                                        Electricity:
                                    </span>{' '}
                                    Takes -4 penalty instead of -2.
                                </li>
                                <li>
                                    <span className="font-semibold text-slate-900">
                                        Fire Damage:
                                    </span>{' '}
                                    Deals only{' '}
                                    <span className="font-bold text-red-700">
                                        1/4 damage
                                    </span>
                                    .
                                </li>
                                <li>
                                    <span className="font-semibold text-slate-900">
                                        Piercing Weapons:
                                    </span>{' '}
                                    Deal full damage.
                                </li>
                                <li>
                                    <span className="font-semibold text-slate-900">
                                        Thrown Weapons:
                                    </span>{' '}
                                    Wholly ineffective underwater.
                                </li>
                            </ul>
                        </div>

                        <div className="space-y-1.5">
                            <p className="font-bold text-slate-900 uppercase tracking-wide text-[10px] bg-slate-100 px-2 py-0.5 rounded inline-block">
                                Spellcasting Limits
                            </p>
                            <p className="text-slate-700 leading-relaxed">
                                To cast a spell with verbal components
                                underwater, the caster must pass a concentration
                                check (GM discretion). While holding breath,
                                spellcasting is extremely limited and generally
                                impossible to perform without specialized items
                                or traits or aquatically adapted respiratory
                                grafts.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
