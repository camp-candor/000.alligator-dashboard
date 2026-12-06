import React from 'react'
import {
    Sparkles,
    Search,
    Flame,
    Compass,
    HelpCircle,
    BookOpen,
    ShieldAlert,
    Coins,
    AlertTriangle,
    Lightbulb,
    FileText,
} from 'lucide-react'

interface LootRow {
    rollRange: string
    tier: string
    item: string
    mechanicalEffect: string
}

const SCAVENGE_4xD6_ITEMS: LootRow[] = [
    {
        rollRange: '4-5',
        tier: 'Nothing / Threat trigger',
        item: 'Loose Gravel & Old Dust',
        mechanicalEffect:
            'Search fails. Threat Track increments by 1 or triggers a lurking monster trap.',
    },
    {
        rollRange: '6-7',
        tier: 'Tier 1: Consumables',
        item: '1-Hour Tallow Torch & Flint',
        mechanicalEffect:
            'Essential light source. Keeps dark-penalty Banes off tactical combat checks.',
    },
    {
        rollRange: '8-9',
        tier: 'Tier 1: Consumables',
        item: 'Mundane Salted Rations (1 Use)',
        mechanicalEffect:
            'Can be consumed during a rest phase to clear the Exhausted status condition.',
    },
    {
        rollRange: '10-11',
        tier: 'Tier 1: Consumables',
        item: 'Skin of Clean Mountain Water',
        mechanicalEffect:
            'Replenishes stamina, avoiding penalties to survival scouting tests.',
    },
    {
        rollRange: '12-13',
        tier: 'Tier 2: Mundane Gear',
        item: 'Hempen Rope (10m) & Iron Spikes',
        mechanicalEffect:
            'Allows characters to bypass physical Byte-hazards without burning skill checks.',
    },
    {
        rollRange: '14-15',
        tier: 'Tier 2: Mundane Gear',
        item: 'Heavy Iron Crowbar',
        mechanicalEffect:
            'Grants a Boon (Advantage) when forcing locked treasury vault doors.',
    },
    {
        rollRange: '16-17',
        tier: 'Tier 2: Mundane Gear',
        item: 'Debris Ammo (D6 arrows / stones)',
        mechanicalEffect:
            'Restores ranged ammunition. Helps sustain distance zoning capabilities.',
    },
    {
        rollRange: '18-19',
        tier: 'Tier 3: Narrative Catalysts',
        item: 'Bloodstained Guard Letter & Key',
        mechanicalEffect:
            'Unlocks concrete plot vectors or reveals a secret passage bypassing local sentries.',
    },
    {
        rollRange: '20-21',
        tier: 'Tier 3: Narrative Catalysts',
        item: 'Detailed Leather Sector Map',
        mechanicalEffect:
            'Reveals one previously unknown neighboring dungeon room, mapping hazards.',
    },
    {
        rollRange: '22-24',
        tier: 'Treasure Card Deck Roll',
        item: 'Silver Brooch / Gold Gem Ring',
        mechanicalEffect:
            'Pull a Treasure Card. Currency holds zero direct tactical combat value unless modified.',
    },
]

export function DragonbaneScavengingTable() {
    return (
        <section
            id="section-scavenging-static"
            className="border-4 border-double border-black p-6 rounded bg-stone-50/15 flex flex-col gap-6 selection:bg-neutral-800 selection:text-white">
            {/* SECTION HEADER */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-black pb-4">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-black text-amber-50 rounded">
                        <Search className="w-5 h-5 text-amber-500" />
                    </div>
                    <div>
                        <h2 className="font-serif text-2xl font-black uppercase tracking-tight text-neutral-900">
                            Discovery Table
                        </h2>
                    </div>
                </div>
            </div>

            {/* SEARCH CORE PARADIGM FLOW */}
            <div className="border border-black bg-white rounded p-4 flex flex-col gap-3.5 shadow-2xs">
                <div className="flex items-center gap-1.5 border-b border-neutral-200 pb-2">
                    <Compass className="w-4 h-4 text-amber-700" />
                    <h4 className="font-serif font-black text-xs text-neutral-900 uppercase">
                        I. Mathematical Structure of the Search Loop
                    </h4>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-serif text-xs text-neutral-700">
                    <div className="bg-neutral-50/40 p-3 rounded border border-neutral-100 flex flex-col gap-1.5">
                        <span className="font-mono text-[9.5px] font-black text-neutral-500 uppercase">
                            1. The Skill Tax
                        </span>
                        <p className="leading-relaxed">
                            Searching is never automatic. A lone adventurer must
                            actively declare intent and succeed on a formal{' '}
                            <b>Scouting</b> or <b>Searching</b> test using 4 x
                            D6 to begin scavenging a sector.
                        </p>
                    </div>
                    <div className="bg-neutral-50/40 p-3 rounded border border-neutral-100 flex flex-col gap-1.5">
                        <span className="font-mono text-[9.5px] font-black text-[#a51c30] uppercase">
                            2. The Environmental Penalty (Banes)
                        </span>
                        <p className="leading-relaxed text-[#5b1921]">
                            If the room is pitch black, if the hero suffers
                            negative conditions (like <i>Exhausted</i> or{' '}
                            <i>Scared</i>), or if the location has already been
                            searched, testing is executed with a <b>Bane</b>{' '}
                            (roll 2x(4 x D6) and take the worse result).
                        </p>
                    </div>
                    <div className="bg-neutral-50/40 p-3 rounded border border-neutral-100 flex flex-col gap-1.5">
                        <span className="font-mono text-[9.5px] font-black text-[#1d4ed8] uppercase">
                            3. Resolution & Fallout
                        </span>
                        <p className="leading-relaxed text-[#1a365d]">
                            Failing the test triggers consequences on the{' '}
                            <i>Threat Track</i> (such as attracting monsters or
                            triggering traps). Success permits a direct roll on
                            the 4 x D6 Scavenging Matrix.
                        </p>
                    </div>
                </div>
            </div>

            {/* SCAVENGING D20 LEDGER TABLE */}
            <div className="flex flex-col gap-3">
                <span className="font-mono text-[9px] font-bold text-neutral-400 uppercase tracking-wider block">
                    Procedural 4 x D6 Scavenging Matrix
                </span>

                <div className="border border-black rounded overflow-hidden shadow bg-white">
                    <div className="grid grid-cols-12 bg-neutral-900 text-white font-mono text-[9px] uppercase font-bold py-2.5 px-3 text-center border-b border-black">
                        <div className="col-span-2 text-left text-amber-400">
                            4 x D6 roll
                        </div>
                        <div className="col-span-3 text-left">
                            Tactical Tier
                        </div>
                        <div className="col-span-3 text-left">
                            Uncovered Material / Item
                        </div>
                        <div className="col-span-4 text-left">
                            Mechanical & Logistical Impact
                        </div>
                    </div>

                    <div className="flex flex-col divide-y divide-neutral-100">
                        {SCAVENGE_4xD6_ITEMS.map((row) => (
                            <div
                                key={row.rollRange}
                                className="grid grid-cols-12 text-[11px] font-mono py-3.5 px-3 items-center hover:bg-neutral-50/50">
                                {/* Roll index */}
                                <div className="col-span-2 text-left">
                                    <span
                                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                            row.rollRange === '1-3'
                                                ? 'bg-red-50 text-red-800 border border-red-150'
                                                : 'bg-neutral-100 text-neutral-700 border border-neutral-200'
                                        }`}>
                                        {row.rollRange}
                                    </span>
                                </div>

                                {/* Tier classification */}
                                <div
                                    className={`col-span-3 text-left font-serif leading-tight ${
                                        row.tier.includes('Consumables')
                                            ? 'text-amber-800 font-bold'
                                            : row.tier.includes('Gear')
                                              ? 'text-indigo-800'
                                              : row.tier.includes('Catalysts')
                                                ? 'text-emerald-800'
                                                : 'text-neutral-500 italic'
                                    }`}>
                                    {row.tier}
                                </div>

                                {/* Uncovered Item */}
                                <div className="col-span-3 text-left text-neutral-900 font-bold font-sans">
                                    {row.item}
                                </div>

                                {/* Impact */}
                                <div className="col-span-4 text-left text-neutral-600 font-serif leading-normal text-xs pr-2">
                                    {row.mechanicalEffect}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
