import React from 'react'
import {
    Globe,
    Building,
    Users,
    Coins,
    Crown,
    Shield,
    Terminal,
    Compass,
} from 'lucide-react'

interface SettlementGov {
    name: string
    description: string
}

interface SettlementQual {
    name: string
    description: string
}

export default function GMSettlements() {
    const settlementGovs: SettlementGov[] = [
        {
            name: 'Anarchy',
            description:
                'A lack of structured government or laws leads to a settlement where nearly anything goes.',
        },
        {
            name: 'Autocracy',
            description:
                'A single individual has complete control over the community.',
        },
        {
            name: 'Council',
            description:
                'A group of councilors, sometimes elected, sometimes self-appointed, leads the settlement.',
        },
        {
            name: 'Magocracy',
            description:
                'An individual or group with potent magical power holds sway over the citizens.',
        },
        {
            name: 'Military',
            description:
                'A military force controls the settlement, whether martial law or a soldier base.',
        },
        {
            name: 'Oligarchy',
            description:
                'The settlement is ruled by a small group or a particular class of citizens.',
        },
        {
            name: 'Secret Syndicate',
            description:
                'An unofficial or illegal group rules behind the scenes using puppet rulers.',
        },
        {
            name: 'Plutocracy',
            description:
                'The wealthiest and most influential individuals rule the settlement; the poor are derided.',
        },
        {
            name: 'Utopia',
            description:
                'The settlement was founded on lofty ideals, where all members have a voice in governance.',
        },
    ]

    const settlementQualities: SettlementQual[] = [
        {
            name: 'Academic',
            description:
                'Easier to perform research; home to a large school, research facility, or great repository.',
        },
        {
            name: 'Bureaucratic',
            description:
                'A nightmarish, confusing maze of red tape, licenses, and official paperwork.',
        },
        {
            name: 'Cultured',
            description:
                'Well known for being a place where artistry, theater, and music thrive.',
        },
        {
            name: 'Devout',
            description:
                "Devoted to a specific deity or religious creed aligned with the community's values.",
        },
        {
            name: 'Financial Center',
            description:
                'Home to large banks, currency exchanges, and powerful trading corporations.',
        },
        {
            name: 'Insular',
            description:
                'Isolated physically or socially. Citizens are fiercely loyal, making secrets hard to acquire.',
        },
        {
            name: 'Notorious',
            description:
                'Reputation as a den of iniquity. It is significantly easier to procure illegal goods.',
        },
        {
            name: 'Polluted',
            description:
                'Magical or high-tech manufacturing waste fills the ground, soils, and skies with smog.',
        },
        {
            name: 'Technologically Advanced',
            description:
                'Produces and utilizes a level of technology rarely seen elsewhere in other sectors.',
        },
        {
            name: 'Technologically Average',
            description:
                'Maintains a baseline technology level similar to most star systems.',
        },
        {
            name: 'Technologically Underdeveloped',
            description:
                'Bypassed by modern shipping networks; relies on antique hardware.',
        },
    ]

    const sizes = [
        {
            size: 'Outpost',
            pop: '1 to 100',
            itemLvl: '1st',
            danger: '-4',
            qualities: 1,
        },
        {
            size: 'Village',
            pop: '101 to 1,000',
            itemLvl: '2nd',
            danger: '-2',
            qualities: 1,
        },
        {
            size: 'Town',
            pop: '1,001 to 5,000',
            itemLvl: '3rd',
            danger: '-1',
            qualities: 1,
        },
        {
            size: 'Small City',
            pop: '5,001 to 25,000',
            itemLvl: '5th',
            danger: '+0',
            qualities: 2,
        },
        {
            size: 'Large City',
            pop: '25,001 to 100,000',
            itemLvl: '7th',
            danger: '+1',
            qualities: 3,
        },
        {
            size: 'Metropolis',
            pop: '100,001+',
            itemLvl: '10th',
            danger: '+2',
            qualities: 4,
        },
    ]

    return (
        <div className="bg-amber-50/40 p-6 rounded-lg border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-6">
            {/* Title Header */}
            <div className="border-b-4 border-slate-900 pb-4">
                <div className="flex items-center gap-2 text-indigo-700">
                    <Globe className="w-6 h-6" />
                    <span className="font-mono text-xs font-bold tracking-widest bg-indigo-200 px-2 py-0.5 rounded border border-slate-900">
                        SECTION 02 / URBANOLOGY
                    </span>
                </div>
                <h2 className="font-sans text-3xl font-black text-slate-900 tracking-tight mt-1">
                    SETTLEMENT COMPENDIUM & TECH DCS
                </h2>
                <p className="font-sans text-sm text-slate-700 mt-1">
                    Planetary outposts, colony stat blocks, and hacking
                    difficulties. Ref: Corebook Pag. 405-406.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Column 1: Size Classifications & Hacking Tech */}
                <div className="space-y-6">
                    {/* Table 11-4 Size Classifications */}
                    <div className="bg-white p-5 rounded-md border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] space-y-3">
                        <h3 className="font-sans text-lg font-bold text-slate-900 flex items-center gap-2 border-b-2 border-slate-900 pb-2">
                            <Users className="w-5 h-5 text-indigo-600" />
                            Settlement Scales
                        </h3>
                        <p className="font-sans text-xs text-slate-700">
                            Typical settlement size limits, baseline equipment
                            level availability, and regional danger modifiers.
                        </p>

                        <div className="border border-slate-400 rounded overflow-hidden">
                            <table className="w-full font-mono text-[10px] text-left">
                                <thead className="bg-indigo-900 text-white">
                                    <tr>
                                        <th className="p-1.5 px-2 border-r border-indigo-805 font-normal">
                                            Scale
                                        </th>
                                        <th className="p-1.5 px-2 border-r border-indigo-805 font-normal">
                                            Population
                                        </th>
                                        <th className="p-1.5 border-indigo-805 font-normal text-center">
                                            Item Lvl
                                        </th>
                                        <th className="p-1.5 font-normal text-center">
                                            Danger
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200">
                                    {sizes.map((row, idx) => (
                                        <tr
                                            key={idx}
                                            className={
                                                idx % 2 === 0
                                                    ? 'bg-white'
                                                    : 'bg-slate-50'
                                            }>
                                            <td className="p-1.5 px-2 border-r border-slate-200 font-bold text-slate-800">
                                                {row.size}
                                            </td>
                                            <td className="p-1.5 px-2 border-r border-slate-200 text-slate-600">
                                                {row.pop}
                                            </td>
                                            <td className="p-1.5 border-r border-slate-200 text-slate-700 text-center">
                                                {row.itemLvl}
                                            </td>
                                            <td className="p-1.5 text-center font-bold text-indigo-700">
                                                {row.danger}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Technology Lock Hack DCs */}
                    <div className="bg-slate-900 text-amber-400 p-5 rounded-md border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] space-y-3">
                        <h3 className="font-sans text-lg font-bold text-white flex items-center gap-2 border-b border-amber-500 pb-2">
                            <Terminal className="w-5 h-5 text-amber-500" />
                            Settlement Network Grafts
                        </h3>
                        <p className="font-sans text-xs text-slate-300">
                            Computers & Engineering DCs to disable municipal
                            devices, security grids, and physical server door
                            locks:
                        </p>

                        <div className="space-y-2 font-mono text-xs">
                            <div className="flex justify-between items-center bg-slate-800 p-2 rounded border border-slate-700">
                                <span className="font-bold text-teal-400">
                                    Civil Tech:
                                </span>
                                <span className="font-sans bg-teal-900/40 text-teal-300 px-2.5 py-0.5 rounded border border-teal-500">
                                    DC 23 to Hack
                                </span>
                            </div>

                            <div className="flex justify-between items-center bg-slate-800 p-2 rounded border border-slate-700">
                                <span className="font-bold text-indigo-400">
                                    Commercial Tech:
                                </span>
                                <span className="font-sans bg-indigo-900/40 text-indigo-300 px-2.5 py-0.5 rounded border border-indigo-500">
                                    DC 18 to Hack
                                </span>
                            </div>

                            <div className="flex justify-between items-center bg-slate-800 p-2 rounded border border-slate-700">
                                <span className="font-bold text-rose-400">
                                    Restricted Tech:
                                </span>
                                <span className="font-sans bg-rose-900/40 text-rose-300 px-2.5 py-0.5 rounded border border-rose-500">
                                    DC 30 to Hack
                                </span>
                            </div>

                            <div className="flex justify-between items-center bg-slate-800 p-2 rounded border border-slate-700">
                                <span className="font-bold text-amber-400">
                                    Custom / Governess:
                                </span>
                                <span className="font-sans bg-amber-900/40 text-amber-300 px-2.5 py-0.5 rounded border border-amber-500">
                                    DC up to 40
                                </span>
                            </div>
                        </div>
                        <p className="text-[10px] text-slate-400 italic">
                            *Requires engineering/computer toolkit to access
                            hardware couplers directly.
                        </p>
                    </div>
                </div>

                {/* Column 2: Government & Qualities List */}
                <div className="space-y-4 lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Government Typologies */}
                    <div className="bg-white p-5 rounded-md border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] space-y-3">
                        <h3 className="font-sans text-lg font-bold text-slate-900 flex items-center gap-2 border-b-2 border-slate-900 pb-2">
                            <Crown className="w-5 h-5 text-indigo-600" />
                            Government Typologies
                        </h3>
                        <div className="space-y-3 font-sans text-xs">
                            {settlementGovs.map((gov, idx) => (
                                <div
                                    key={idx}
                                    className="pb-2 border-b border-slate-100 last:border-0 last:pb-0">
                                    <span className="font-semibold text-indigo-800 block text-[13px]">
                                        {gov.name}
                                    </span>
                                    <p className="text-slate-600 mt-0.5 leading-relaxed">
                                        {gov.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Municipal Qualities */}
                    <div className="bg-white p-5 rounded-md border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] space-y-3">
                        <h3 className="font-sans text-lg font-bold text-slate-900 flex items-center gap-2 border-b-2 border-slate-900 pb-2">
                            <Coins className="w-5 h-5 text-indigo-600" />
                            Settlement Qualities
                        </h3>
                        <div className="space-y-3 font-sans text-xs">
                            {settlementQualities.map((qual, idx) => (
                                <div
                                    key={idx}
                                    className="pb-2 border-b border-slate-100 last:border-0 last:pb-0">
                                    <span className="font-semibold text-emerald-800 block text-[13px]">
                                        {qual.name}
                                    </span>
                                    <p className="text-slate-600 mt-0.5 leading-relaxed">
                                        {qual.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Sample Settlements Stat Blocks */}
            <div className="bg-white p-5 rounded-lg border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] space-y-4">
                <h3 className="font-sans text-lg font-bold text-slate-900 flex items-center gap-2 border-b-2 border-slate-900 pb-1.5">
                    <Building className="w-5 h-5 text-indigo-600" />
                    Representative Settlement Stat Blocks
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-mono text-xs">
                    {/* 01 Space Station */}
                    <div className="bg-slate-50 p-4 rounded border-2 border-slate-900 relative space-y-2">
                        <div className="absolute right-3 top-3 border border-slate-900 font-bold bg-indigo-100 text-indigo-800 text-[10px] px-2 py-0.5 rounded">
                            Sample 01
                        </div>
                        <h4 className="font-sans text-xl font-extrabold text-slate-900 tracking-tight">
                            01
                        </h4>
                        <p className="text-slate-500 font-bold text-[10px]">
                            ALIGNMENT & TYPE: LN Space Station
                        </p>
                        <div className="space-y-1 text-slate-700 border-t border-slate-200 pt-2 text-[11px]">
                            <p>
                                <span className="font-bold text-slate-900">
                                    Population:
                                </span>{' '}
                                26,013
                            </p>
                            <p>
                                <span className="font-bold text-slate-900">
                                    Government:
                                </span>{' '}
                                Oligarchy (Military council & tech directorate)
                            </p>
                            <p>
                                <span className="font-bold text-slate-900">
                                    Qualities:
                                </span>{' '}
                                Bureaucratic, Technologically Advanced
                            </p>
                            <p className="text-emerald-700 font-bold">
                                <span className="text-slate-950 font-bold">
                                    Max Item Level:
                                </span>{' '}
                                16th
                            </p>
                        </div>
                        <p className="font-sans text-[11px] text-slate-600 leading-relaxed italic border-t border-slate-200 pt-2">
                            A heavily fortified orbital platform hosting
                            advanced weapon fabricators and rigorous naval
                            control bureaus.
                        </p>
                    </div>

                    {/* Estuar Trading Post */}
                    <div className="bg-slate-50 p-4 rounded border-2 border-slate-900 relative space-y-2">
                        <div className="absolute right-3 top-3 border border-slate-900 font-bold bg-amber-100 text-amber-800 text-[10px] px-2 py-0.5 rounded">
                            Sample 02
                        </div>
                        <h4 className="font-sans text-xl font-extrabold text-slate-900 tracking-tight text-amber-800">
                            ESTUAR
                        </h4>
                        <p className="text-slate-500 font-bold text-[10px]">
                            ALIGNMENT & TYPE: CN Trading Post
                        </p>
                        <div className="space-y-1 text-slate-700 border-t border-slate-200 pt-2 text-[11px]">
                            <p>
                                <span className="font-bold text-slate-900">
                                    Population:
                                </span>{' '}
                                2,340
                            </p>
                            <p>
                                <span className="font-bold text-slate-900">
                                    Government:
                                </span>{' '}
                                Secret Syndicate (Smuggler assembly)
                            </p>
                            <p>
                                <span className="font-bold text-slate-900">
                                    Qualities:
                                </span>{' '}
                                Notorious, Technologically Average
                            </p>
                            <p className="text-emerald-700 font-bold">
                                <span className="text-slate-950 font-bold">
                                    Max Item Level:
                                </span>{' '}
                                4th
                            </p>
                        </div>
                        <p className="font-sans text-[11px] text-slate-600 leading-relaxed italic border-t border-slate-200 pt-2">
                            A swampy planetary outport riddled with gray-market
                            dealers where corporate oversight is virtually
                            nonexistent.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
