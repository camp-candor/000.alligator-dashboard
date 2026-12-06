import React, { useMemo, useState } from 'react'
import {
    Compass,
    MapPin,
    Flame,
    Sparkles,
    Layers,
    BookOpen,
    Workflow,
} from 'lucide-react'

interface LocationDetail {
    id: string
    name: string
    type: 'coordinate' | 'combat'
    hexId: string
    hexName: string
    coordinates: string
    layerName: string
    layerVal: number
    terrain: string
    lore: string
    classification: string
    hazardThreatRating: string
    hazardLevelVal: number
    ethericResonanceVal: number
    lootSecrets: string
    tacticalGuideline?: string
    factionDominance: string
    factionStatus: 'Friendly' | 'Hostile' | 'Neutral' | 'None'
}

const COORDINATE_TYPE_MAPPING: Record<string, string> = {
    'loc-dining-car': 'corinth',
    'loc-luxury-sleeper': 'heirloom',
    'loc-engine-cab': 'keep',
    'loc-luggage-vault': 'library',
    'loc-derailed-site': 'moat crown',
    'loc-foothills-path': 'path',
    'loc-crossroads': 'path',
    'loc-town-hall': 'church',
    'loc-combat-boiler': 'studio',
    'loc-combat-roof': 'tower',
    'loc-combat-cargo': 'library',
    'loc-combat-swamp': 'path',
    'loc-combat-gates': 'keep',
}

const TYPE_STYLES: Record<
    string,
    { bg: string; border: string; icon: string }
> = {
    'clinic': {
        bg: 'bg-emerald-50 text-emerald-800',
        border: 'border-emerald-250',
        icon: '',
    },
    'corinth': {
        bg: 'bg-amber-50 text-amber-800',
        border: 'border-amber-250',
        icon: '',
    },
    'hexagon': {
        bg: 'bg-purple-50 text-purple-850',
        border: 'border-purple-250',
        icon: '',
    },
    'garden': {
        bg: 'bg-emerald-50 text-emerald-900',
        border: 'border-emerald-300',
        icon: '',
    },
    'tower': {
        bg: 'bg-indigo-50 text-indigo-800',
        border: 'border-indigo-250',
        icon: '',
    },
    'memorial': {
        bg: 'bg-teal-50 text-teal-800',
        border: 'border-teal-250',
        icon: '',
    },
    'heirloom': {
        bg: 'bg-amber-100 text-amber-900',
        border: 'border-amber-300',
        icon: '',
    },
    'library': {
        bg: 'bg-cyan-50 text-cyan-800',
        border: 'border-cyan-250',
        icon: '',
    },
    'port': {
        bg: 'bg-blue-50 text-blue-800',
        border: 'border-blue-250',
        icon: '',
    },
    'moat crown': {
        bg: 'bg-sky-50 text-sky-850',
        border: 'border-sky-300',
        icon: '',
    },
    'keep': {
        bg: 'bg-slate-100 text-slate-800 border-slate-300',
        border: 'border-slate-300',
        icon: '',
    },
    'studio': {
        bg: 'bg-pink-50 text-pink-800',
        border: 'border-pink-250',
        icon: '',
    },
    'path': {
        bg: 'bg-stone-50 text-stone-850',
        border: 'border-stone-250',
        icon: '',
    },
    'church': {
        bg: 'bg-rose-50 text-rose-800',
        border: 'border-rose-250',
        icon: '',
    },
}

export function GridZoneDetailsInspector() {
    const [searchTerm, setSearchTerm] = useState('')

    const locationDetailsList: LocationDetail[] = useMemo(() => {
        return [
            // ================= LINE-00: SURFACE COACH CARS =================
            {
                id: 'loc-dining-car',
                name: 'The Dining Car & Salon',
                type: 'coordinate',
                hexId: 'hex-00',
                hexName: 'Dining Carriage Line',
                coordinates: 'q: 0, r: 0, s: 0',
                layerName: 'Coach Line 0 (Surface)',
                layerVal: 0,
                terrain: 'luxury_compartment',
                lore: 'The majestic social center of the Lickskillet Express. Decorated in mahogany wood and brass, Conductor Mercer stands near the cabin door auditing tickets using his signature glowing puncher.',
                classification: 'Social Hub & Sanctuary',
                hazardThreatRating: 'Danger Class I (Safe)',
                hazardLevelVal: 0,
                ethericResonanceVal: 62,
                lootSecrets:
                    "1x Gilded Ticket Puncher, 2x Rations, Conductor's Private Journal Logs.",
                factionDominance: 'Train Attendants & Crew',
                factionStatus: 'Friendly',
            },
            {
                id: 'loc-luxury-sleeper',
                name: 'First Class Sleeper Car',
                type: 'coordinate',
                hexId: 'hex-00',
                hexName: 'Dining Carriage Line',
                coordinates: 'q: 0, r: 0, s: 0',
                layerName: 'Coach Line 0 (Surface)',
                layerVal: 0,
                terrain: 'private_berths',
                lore: 'Gilded parlor cabins where elite passengers like Madame Vanderbilt reside. Plush velvet curtains block the howling gale, but failing gaslights flicker ominously.',
                classification: 'Elite Safe Haven',
                hazardThreatRating: 'Danger Class II (Tense)',
                hazardLevelVal: 15,
                ethericResonanceVal: 48,
                lootSecrets:
                    "1x Grand Spa Pass card, Madame Vanderbilt's hidden jewelry container.",
                factionDominance: "Madame Vanderbilt's Entourage",
                factionStatus: 'Neutral',
            },
            {
                id: 'loc-derailed-site',
                name: 'Derailed Carriage site',
                type: 'coordinate',
                hexId: 'hex-01',
                hexName: 'Derailed Crash Site',
                coordinates: 'q: 1, r: -1, s: 0',
                layerName: 'Coach Line 0 (Surface)',
                layerVal: 0,
                terrain: 'overturned_carriage',
                lore: 'The structural wreckage where the rear Pullman sleeper coaches tore open after the smog monster attack. Debris blocks escape, and chilling marsh fog rolls inside.',
                classification: 'Crash Site Ruins',
                hazardThreatRating: 'Danger Class IV (Extreme)',
                hazardLevelVal: 65,
                ethericResonanceVal: 12,
                lootSecrets:
                    '1x Reinforced Train Luggage Lid (Makeshift Shield), Emergency flare cartridges.',
                factionDominance: 'Trackside Crawlers',
                factionStatus: 'Hostile',
            },
            {
                id: 'loc-foothills-path',
                name: 'Forest Foothills Track Path',
                type: 'coordinate',
                hexId: 'hex-01',
                hexName: 'Derailed Crash Site',
                coordinates: 'q: 1, r: -1, s: 0',
                layerName: 'Coach Line 0 (Surface)',
                layerVal: 0,
                terrain: 'rugged_wetlands',
                lore: 'A treacherous forest border trail stretching along the railroad ballast. Heavy storm rains have turned the track bed into slippery, dangerous mudslides.',
                classification: 'Wilderness Escapes Trail',
                hazardThreatRating: 'Danger Class V (Severe)',
                hazardLevelVal: 82,
                ethericResonanceVal: 42,
                lootSecrets:
                    "Smuggler's Charcoal Map detailing paths avoiding the deep swampy bog pits.",
                factionDominance: 'None',
                factionStatus: 'None',
            },
            {
                id: 'loc-town-hall',
                name: 'Lickskillet Town Hall Shelter',
                type: 'coordinate',
                hexId: 'hex-02-surface',
                hexName: 'Lickskillet Township',
                coordinates: 'q: 3, r: -2, s: -1',
                layerName: 'Coach Line 0 (Surface)',
                layerVal: 0,
                terrain: 'stone_township',
                lore: 'The thick-stone town hall of the rural village Lickskillet. This is the only surrounding coordinate structurally capable of surviving the approaching Category-5 hurricane.',
                classification: 'Ultimate Sanctuary Shelter',
                hazardThreatRating: 'Danger Class I (None)',
                hazardLevelVal: 5,
                ethericResonanceVal: 85,
                lootSecrets:
                    'Emergency coal stove rations, mechanical gate control levers, town hall charter.',
                factionDominance: 'Lickskillet Local Authorities',
                factionStatus: 'Friendly',
            },

            // ================= LINE-1: UNDERBELLY MECHANICAL =================
            {
                id: 'loc-engine-cab',
                name: 'Locomotive Engine No. 9 Cab',
                type: 'coordinate',
                hexId: 'hex-02',
                hexName: 'Steam Locomotive Core',
                coordinates: 'q: 3, r: -2, s: -1',
                layerName: 'Underbelly Line -1 (Subterranean)',
                layerVal: -1,
                terrain: 'iron_machinery',
                lore: 'The dark, roaring metal cabin of the locomotive. Superheated steam valves leak, and soot piles high. Stubborn Engineer Hatcher attempts to stabilize the slipping throttle.',
                classification: 'Locomotive Core',
                hazardThreatRating: 'Danger Class III (Significant)',
                hazardLevelVal: 45,
                ethericResonanceVal: 35,
                lootSecrets:
                    '1x Steam Vent Lever, 1x Stoker Shovel, Boiler Pressure Blueprints.',
                factionDominance: 'Engineer Hatcher & Stokers',
                factionStatus: 'Friendly',
            },

            // ================= COMBAT SITES & HAZARDS =================
            {
                id: 'loc-combat-roof',
                name: 'Dining Car Roof Girders',
                type: 'combat',
                hexId: 'hex-00',
                hexName: 'Dining Carriage Line',
                coordinates: 'q: 0, r: 0, s: 0',
                layerName: 'Coach Line 0 (Surface)',
                layerVal: 0,
                terrain: 'metal_roofing_gales',
                lore: 'Wind-swept metal girders atop the dining carriage. Characters must balance atop the moving train while trackside crawlers attempt to pull them into the roaring hurricane gale.',
                classification: 'Active Skirmish Deck',
                hazardThreatRating: 'Extreme Danger (High Velocity)',
                hazardLevelVal: 75,
                ethericResonanceVal: 22,
                lootSecrets:
                    'Lost passenger leather satchel, gold pocket watch.',
                tacticalGuideline:
                    'Wind gusts periodically trigger Reflex/Strength checks. Failing a save drags characters toward the carriage roof edges. Use electrical charges to ground the coiling crawlers.',
                factionDominance: 'Restless Smog Parasites',
                factionStatus: 'Hostile',
            },
            {
                id: 'loc-combat-boiler',
                name: 'Engine Steam Vent Pipes',
                type: 'combat',
                hexId: 'hex-02',
                hexName: 'Steam Locomotive Core',
                coordinates: 'q: 3, r: -2, s: -1',
                layerName: 'Underbelly Line -1 (Subterranean)',
                layerVal: -1,
                terrain: 'scalding_steam_ducts',
                lore: 'Superheated steam pipes that snake around locomotive dynamos. Choking coal soot fills the cabin, and boiling water vents spray out at regular intervals.',
                classification: 'Steam Pressure Hazard',
                hazardThreatRating: 'Cataclysmic Danger (Scalding)',
                hazardLevelVal: 95,
                ethericResonanceVal: 88,
                lootSecrets:
                    'Titanium-threaded pipe sealants, copper release pin.',
                tacticalGuideline:
                    'Steam vents deal 2d8 fire damage on pre-defined trigger rounds. Players must locate and coordinate the three bypass levers to dump pressure reservoirs before the boiler ruptures.',
                factionDominance: 'Coiling Smog Beast',
                factionStatus: 'Hostile',
            },
            {
                id: 'loc-combat-cargo',
                name: 'Luggage Cargo Compartments',
                type: 'combat',
                hexId: 'hex-sub-01',
                hexName: 'Under-Carriage Chutes',
                coordinates: 'q: 2, r: -2, s: 0',
                layerName: 'Underbelly Line -1 (Subterranean)',
                layerVal: -1,
                terrain: 'confined_baggage_piles',
                lore: 'Incredibly tight, dark luggage cells running below the Sleeper Cabin. Rogue stowaway thieves and ravenous steam parasites battle over contraband crates in the dark.',
                classification: 'Confined Combat Arena',
                hazardThreatRating: 'Significant (Soot Choked)',
                hazardLevelVal: 48,
                ethericResonanceVal: 25,
                lootSecrets:
                    '1x Railroad Signaling Flare Gun, Stolen insurance agreements ledger.',
                tacticalGuideline:
                    'Cramped coordinates apply a -2 modifier to heavy long-weapon attacks. Gaslight flickers force constant low-light disadvantage checks unless flares or flashlights are lit.',
                factionDominance: 'Stowaway Smugglers',
                factionStatus: 'Hostile',
            },
            {
                id: 'loc-combat-swamp',
                name: 'Swampy Track Foothills',
                type: 'combat',
                hexId: 'hex-01',
                hexName: 'Derailed Crash Site',
                coordinates: 'q: 1, r: -1, s: 0',
                layerName: 'Coach Line 0 (Surface)',
                layerVal: 0,
                terrain: 'muddy_reeds_swamps',
                lore: 'Silt marshes holding the derailed ruins. Mud and deep water pits bog down movement, while the howling storm decreases ranged bow and gun accuracy to zero.',
                classification: 'Waterlogged Swamp Hazard',
                hazardThreatRating: 'High Danger (Sinking Muds)',
                hazardLevelVal: 70,
                ethericResonanceVal: 18,
                lootSecrets:
                    'Medicinal Sulphur Salve, heavy steel coal shovel.',
                tacticalGuideline:
                    'Characters without outland or marsh boots treat all marshes as difficult terrain. Sinking muds demand athletics checks (DC 13) to avoid becoming restrained and exposed to crawler ambushes.',
                factionDominance: 'Trackside Crawlers',
                factionStatus: 'Hostile',
            },
        ]
    }, [])

    const filteredLocations = useMemo(() => {
        return locationDetailsList.filter((loc) => {
            const matchText = searchTerm.toLowerCase()
            return (
                loc.name.toLowerCase().includes(matchText) ||
                loc.hexId.toLowerCase().includes(matchText) ||
                loc.terrain.toLowerCase().includes(matchText) ||
                loc.classification.toLowerCase().includes(matchText)
            )
        })
    }, [searchTerm, locationDetailsList])

    const coordinateLocations = useMemo(() => {
        return filteredLocations.filter((item) => item.type === 'coordinate')
    }, [filteredLocations])

    const combatSites = useMemo(() => {
        return filteredLocations.filter((item) => item.type === 'combat')
    }, [filteredLocations])

    return (
        <section
            id="grid-zone-details-inspector-panel"
            className="border border-black p-6 rounded bg-stone-50/15 flex flex-col gap-6 w-full">
            <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-black pb-4 gap-2">
                <div className="flex items-center gap-2">
                    <Workflow className="w-5 h-5 text-neutral-850" />
                    <h3 className="font-serif text-lg font-black uppercase tracking-wide text-neutral-950">
                        Grid Zone Locator & Threat Inspector
                    </h3>
                </div>
                <div className="font-mono text-[9px] text-neutral-500 bg-neutral-100 border px-2 py-1 rounded">
                    DATABASE COMPILED:{' '}
                    <b>{locationDetailsList.length} ACTIVE BLOCKS</b>
                </div>
            </div>

            <p className="font-sans text-xs text-neutral-600 leading-relaxed -mt-2">
                Search railroad coordinates, luxury cabins, overturned baggage
                bins, and tactical hazard sites across the three active lines.
            </p>

            {/* FILTER SEARCH FIELD */}
            <div className="flex gap-4">
                <input
                    id="location-search-input"
                    type="text"
                    placeholder="Filter train cars, compartments, hazards (e.g. 'dining', 'boiler', 'swamp')..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="bg-white border border-stone-300 font-mono text-xs px-4 py-3 rounded w-full focus:outline-none focus:ring-1 focus:ring-neutral-800"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-2">
                {/* COL 1: COORDINATE LOCATIONS */}
                <div className="flex flex-col gap-4">
                    <span className="font-mono text-[10.5px] font-black text-emerald-800 uppercase tracking-widest flex items-center gap-1.5 border-b border-emerald-800/10 pb-2">
                        <MapPin className="w-4 h-4 text-emerald-700" /> 1. COACH
                        COMPARTMENTS & ROAD MARKS ({coordinateLocations.length})
                    </span>

                    <div className="flex flex-col gap-4">
                        {coordinateLocations.map((item, idx) => {
                            const typeCode =
                                COORDINATE_TYPE_MAPPING[item.id] || 'hexagon'
                            const style = TYPE_STYLES[typeCode]

                            return (
                                <div
                                    key={item.id}
                                    className="bg-white/75 border border-stone-300 rounded p-4 font-mono text-xs flex flex-col gap-3 shadow-none hover:shadow-xs transition-shadow-all duration-200">
                                    <div className="flex justify-between items-start gap-2 border-b border-stone-200 pb-2">
                                        <div className="flex flex-col">
                                            <span className="font-serif font-black text-sm uppercase text-neutral-950">
                                                {idx + 1}. {item.name}
                                            </span>
                                            <span className="text-[9px] text-neutral-400 font-bold uppercase mt-0.5">
                                                ID: {item.id} &bull;{' '}
                                                {item.classification}
                                            </span>
                                        </div>
                                        <span
                                            className={`text-[9.5px] font-black px-2 py-0.5 rounded border flex items-center gap-1 uppercase shrink-0 ${style.bg} ${style.border}`}>
                                            <span>{style.icon}</span> {typeCode}
                                        </span>
                                    </div>

                                    {/* GRID METRICS */}
                                    <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-[10.5px] pb-2 border-b border-dashed border-stone-250">
                                        <div>
                                            <span className="text-neutral-400 block uppercase text-[8px] font-bold">
                                                Hex Sector / Coordinates
                                            </span>
                                            <span className="font-bold text-neutral-900">
                                                {item.hexId} // (
                                                {item.coordinates})
                                            </span>
                                        </div>
                                        <div>
                                            <span className="text-neutral-400 block uppercase text-[8px] font-bold">
                                                Terrain Type
                                            </span>
                                            <span className="font-bold text-neutral-800 select-all">
                                                {item.terrain}
                                            </span>
                                        </div>
                                        <div>
                                            <span className="text-neutral-400 block uppercase text-[8px] font-bold">
                                                Roster Line // Level
                                            </span>
                                            <span className="font-bold text-neutral-800">
                                                {item.layerName} // Level{' '}
                                                {item.layerVal}
                                            </span>
                                        </div>
                                        <div>
                                            <span className="text-neutral-400 block uppercase text-[8px] font-bold">
                                                Controlling Guild // Status
                                            </span>
                                            <span className="font-bold text-neutral-800">
                                                {item.factionDominance} //{' '}
                                                <b className="text-emerald-800 font-extrabold">
                                                    {item.factionStatus}
                                                </b>
                                            </span>
                                        </div>
                                    </div>

                                    {/* LORE CAPTION */}
                                    <div className="flex flex-col gap-1">
                                        <span className="text-[8px] font-bold text-neutral-400 uppercase flex items-center gap-1">
                                            <BookOpen className="w-3 h-3 text-neutral-450" />{' '}
                                            Carriage Details / Chronicles
                                        </span>
                                        <p className="font-serif text-[12px] leading-relaxed text-neutral-700 italic bg-stone-50/50 p-2.5 rounded border border-neutral-200">
                                            &ldquo;{item.lore}&rdquo;
                                        </p>
                                    </div>

                                    {/* LOOT OR SECRETS FOUND */}
                                    <div className="flex items-center justify-between text-[10px] bg-amber-500/5 px-2.5 py-1.5 rounded border border-amber-500/20 text-amber-900">
                                        <span>
                                            <b>Caches & Cargo:</b>{' '}
                                            {item.lootSecrets}
                                        </span>
                                        <span className="bg-amber-100 border border-amber-300 font-bold text-[8.5px] px-1 rounded uppercase tracking-wider">
                                            SECURE
                                        </span>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>

                {/* COL 2: COMBAT SITES */}
                <div className="flex flex-col gap-4">
                    <span className="font-mono text-[10.5px] font-black text-rose-800 uppercase tracking-widest flex items-center gap-1.5 border-b border-rose-800/10 pb-2">
                        <Flame className="w-4 h-4 text-rose-700" /> 2. ACTIVE
                        TACTICAL HAZARDS & BRAWL DECKS ({combatSites.length})
                    </span>

                    <div className="flex flex-col gap-4">
                        {combatSites.map((item, idx) => {
                            const isCataclysmic = item.hazardLevelVal >= 90
                            const isExtreme =
                                item.hazardLevelVal >= 75 &&
                                item.hazardLevelVal < 90

                            let threatBadgeColor =
                                'bg-rose-100 text-rose-900 border-rose-300 font-bold shadow-xs'
                            if (isCataclysmic)
                                threatBadgeColor =
                                    'bg-red-600 text-white border-red-800 font-black shadow-sm'
                            else if (isExtreme)
                                threatBadgeColor =
                                    'bg-amber-600 text-white border-amber-800 font-extrabold shadow-sm'

                            return (
                                <div
                                    key={item.id}
                                    className="bg-white/70 border border-stone-300 rounded p-4 font-mono text-xs flex flex-col gap-3 shadow-none hover:shadow-xs transition-shadow-all duration-200">
                                    <div className="flex justify-between items-start gap-2 border-b border-stone-200 pb-2">
                                        <div className="flex flex-col">
                                            <span className="font-serif font-black text-sm uppercase text-neutral-950">
                                                {idx + 1}. {item.name}
                                            </span>
                                            <span className="text-[9px] text-neutral-400 uppercase font-semibold mt-0.5">
                                                ID: {item.id} //{' '}
                                                {item.classification}
                                            </span>
                                        </div>
                                        <span
                                            className={`text-[9px] font-bold px-1.5 py-0.5 rounded border uppercase shrink-0 ${threatBadgeColor}`}>
                                            HAZARD
                                        </span>
                                    </div>

                                    {/* GRID METRICS */}
                                    <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-[10px] pb-2 border-b border-dashed border-stone-200">
                                        <div>
                                            <span className="text-neutral-400 block uppercase text-[8px] font-bold">
                                                Hex Sector / Threat
                                            </span>
                                            <span className="font-bold text-rose-900">
                                                {item.hexId} //{' '}
                                                {item.hazardThreatRating}
                                            </span>
                                        </div>
                                        <div>
                                            <span className="text-neutral-400 block uppercase text-[8px] font-bold">
                                                Coordinates
                                            </span>
                                            <span className="font-bold text-neutral-900">
                                                {item.coordinates}
                                            </span>
                                        </div>
                                        <div>
                                            <span className="text-neutral-400 block uppercase text-[8px] font-bold">
                                                Danger Level // Layer
                                            </span>
                                            <span className="font-bold text-neutral-800">
                                                {item.hazardLevelVal}% Threat
                                                Intensity // {item.layerName}
                                            </span>
                                        </div>
                                        <div>
                                            <span className="text-neutral-400 block uppercase text-[8px] font-bold">
                                                Claimant Hostility // Dominance
                                            </span>
                                            <span className="font-bold text-neutral-800">
                                                {item.factionStatus ===
                                                'Hostile'
                                                    ? '[!] Hostile'
                                                    : item.factionStatus}{' '}
                                                //{' '}
                                                <b className="font-serif text-neutral-905">
                                                    {item.factionDominance}
                                                </b>
                                            </span>
                                        </div>
                                    </div>

                                    {/* LORE STATEMENT */}
                                    <div className="flex flex-col gap-1">
                                        <span className="text-[8px] font-bold text-neutral-400 uppercase flex items-center gap-1">
                                            <BookOpen className="w-3 h-3 text-neutral-450" />{' '}
                                            Recorded Threat Dossier
                                        </span>
                                        <p className="font-serif text-[12px] leading-relaxed text-neutral-800 italic bg-stone-50/50 p-2.5 rounded border border-neutral-250">
                                            &ldquo;{item.lore}&rdquo;
                                        </p>
                                    </div>

                                    {/* TACTICAL GUIDELINES */}
                                    {item.tacticalGuideline && (
                                        <div className="bg-rose-500/5 border border-rose-500/20 rounded p-2.5 text-[10.5px]">
                                            <span className="text-[8.5px] font-black text-rose-800 uppercase tracking-wider block mb-1 flex items-center gap-1">
                                                <Flame className="w-3 h-3 text-rose-700" />{' '}
                                                GM Tactical Encounter Guidelines
                                            </span>
                                            <p className="text-rose-950 font-sans leading-relaxed">
                                                {item.tacticalGuideline}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>

            {/* FOOTER METRICS BAR */}
            <div className="border-t border-black/10 pt-4 mt-2 font-mono text-[9px] text-neutral-500 flex flex-col sm:flex-row justify-between items-baseline gap-2 select-none">
                <span className="font-extrabold uppercase text-[8.5px] tracking-wide text-neutral-400">
                    lickskillet lines records ledger completed
                </span>
                <div className="flex gap-4">
                    <span>
                        COORDINATES COMPILED:{' '}
                        <b>
                            {
                                locationDetailsList.filter(
                                    (l) => l.type === 'coordinate',
                                ).length
                            }{' '}
                            RECORDS
                        </b>
                    </span>
                    <span>
                        COMBAT SENSORS ACTIVE:{' '}
                        <b>
                            {
                                locationDetailsList.filter(
                                    (l) => l.type === 'combat',
                                ).length
                            }{' '}
                            RECORDS
                        </b>
                    </span>
                    <span>
                        VALVES FLOW STATUS: <b>OK</b>
                    </span>
                </div>
            </div>
        </section>
    )
}
