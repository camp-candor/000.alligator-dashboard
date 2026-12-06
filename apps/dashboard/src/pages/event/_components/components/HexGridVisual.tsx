import React from 'react'
import { Compass, Layers, Network, Activity, MapPin } from 'lucide-react'

interface HexNode {
    id: string
    name: string
    q: number
    r: number
    s: number
    layer: number
    scale_miles?: number
    scale_ft?: number
    terrain: string
    status: 'completed' | 'active' | 'locked'
    desc: string
    runic_wind: string
    etheric_pressure: string
    relative_humidity: string
    spectral_density: string
    acoustic_echo: string
    spawn_zones?: string[]
    registered_locations?: string[]
}

export const COORDINATE_LOCATIONS_BY_HEX: Record<string, string[]> = {
    'hex-00': [
        'First Class Sleeper Car',
        'Dining Car Salon',
        'Conductor Desk',
        'VIP Bar Parlor',
        'Common Coach Room',
        'Ticket Collection Chest',
    ],
    'hex-01': [
        'Derailed Pullman Car',
        'Silt Marsh Shore',
        'Forest Foothills Track',
        'Flipped Dining Tender',
        'Cargo Carriage Sump',
        'Luggage Vault Box',
    ],
    'hex-02': [
        'Locomotive Engine No. 9',
        'Boiler Maintenance Deck',
        'Coal Fuel Chute',
        'Safety Valve Stand',
        'Steam Throttle Chamber',
    ],
    'hex-02-surface': [
        'Lickskillet Town Hall Shelter',
        'Sooty Road Milestone',
        'Wet Timber Church',
        'Marsh Crossroads Anchor',
        'Sooty Engineers Outpost',
    ],
    'hex-sub-01': [
        'Under-Carriage Baggage Chutes',
        'Canal Spillway Pipe',
        'Smuggler Cargo Hide',
        'Emergency Vent Duct',
    ],
    'hex-sub-02': [
        'Locomotive Coal Bin',
        'Drainage Sump Well',
        'Boiler Furnace Grid',
    ],
    'hex-ast-01': [
        'Boiler Steam Vent Pipes',
        'High Pressure Regulator',
        'Steam Condense Ring',
    ],
    'hex-ast-02': [
        'Failing Gaslight Valve',
        'Contact Sieve Board',
        'Electrical Dynamos Desk',
    ],
    'hex-ast-03': [],
}

export const COMBAT_SITES_BY_HEX: Record<string, string[]> = {
    'hex-00': ['Dining Car Roof'],
    'hex-01': ['Luggage Cargo Compartment', 'Silt Marsh Shore'],
    'hex-02-surface': ['Lickskillet Town Hall Gates', 'Lickskillet Crossroads'],
    'hex-02': ['Boiler Maintenance Deck', 'Steam Throttle Chamber'],
    'hex-sub-01': ['Under-Carriage Baggage Chutes'],
    'hex-sub-02': ['Locomotive Coal Bin'],
    'hex-ast-01': ['Boiler Steam Vent Pipes'],
    'hex-ast-02': ['Electrical Dynamos Desk'],
    'hex-ast-03': ['Electrical Dynamos Desk'],
}

export function HexGridVisual() {
    // Layer 0: Surface - Luxury Carriage Cars
    const surfaceHexes: HexNode[] = [
        {
            id: 'hex-00',
            name: 'The Express Carriage Line',
            q: 0,
            r: 0,
            s: 0,
            layer: 0,
            scale_miles: 6,
            terrain: 'dining_car',
            status: 'completed',
            desc: 'The clattering carriages of the Lickskillet Express. Comfort is high, but steam pressures are spiking.',
            runic_wind: 'Heavy Compartment Draft',
            etheric_pressure: '1.02 atm (Dining Salon)',
            relative_humidity: '45% (Dry Warmth)',
            spectral_density: '0.2% Steam Leak Ratio',
            acoustic_echo: 'Clattering Gilded Tableware Echo',
            spawn_zones: ['Dining Car Roof'],
            registered_locations: COORDINATE_LOCATIONS_BY_HEX['hex-00'],
        },
        {
            id: 'hex-01',
            name: 'The Derailed Crash Site',
            q: 1,
            r: -1,
            s: 0,
            layer: 0,
            scale_miles: 6,
            terrain: 'derailed_coach',
            status: 'active',
            desc: 'Where the rear cabins crashed on waterlogged silt tracks, 30 minutes out from the luxury spa resort.',
            runic_wind: 'Swirling Rain Gusts',
            etheric_pressure: '1.08 atm (Damp Corridor)',
            relative_humidity: '98% (Saturated Steam)',
            spectral_density: '35% Choking Soot Mist Ratio',
            acoustic_echo: 'Screaming Vent Exhaust Vibrations',
            spawn_zones: ['Luggage Cargo Compartment', 'Silt Marsh Shore'],
            registered_locations: COORDINATE_LOCATIONS_BY_HEX['hex-01'],
        },
        {
            id: 'hex-02-surface',
            name: 'Lickskillet Township',
            q: 3,
            r: -2,
            s: -1,
            layer: 0,
            scale_miles: 6,
            terrain: 'lickskillet_township',
            status: 'active',
            desc: 'The small rural town and muddy boundary gate where critical hurricane shelter waits.',
            runic_wind: 'Hurricane Force Gale',
            etheric_pressure: '0.94 atm (Gale Outdoors)',
            relative_humidity: '100% (Drifting Rainstorm)',
            spectral_density: '15% Eldritch Smog Particles',
            acoustic_echo: 'Deafening Torrential Storm Roar',
            spawn_zones: [
                'Lickskillet Town Hall Gates',
                'Lickskillet Crossroads',
            ],
            registered_locations: COORDINATE_LOCATIONS_BY_HEX['hex-02-surface'],
        },
    ]

    // Layer -1: Subterranean Underbelly
    const subterraneanHexes: HexNode[] = [
        {
            id: 'hex-02',
            name: 'Steam Locomotive Core',
            q: 3,
            r: -2,
            s: -1,
            layer: -1,
            scale_ft: 5,
            terrain: 'locomotive_core',
            status: 'locked',
            desc: 'The narrow, scorching boiler machine cab of Engine No. 9, now plagued by steam leaks.',
            runic_wind: 'Superheated Valve Air',
            etheric_pressure: '2.10 atm (Boiler Cabin)',
            relative_humidity: '100% (Scalding Vapors)',
            spectral_density: '85% Poison Coal Exhaust',
            acoustic_echo: 'Thunderous Metal Shuddering Resonance',
            spawn_zones: ['Boiler Maintenance Deck', 'Steam Throttle Chamber'],
            registered_locations: COORDINATE_LOCATIONS_BY_HEX['hex-02'],
        },
        {
            id: 'hex-sub-01',
            name: 'Under-Carriage Chutes',
            q: 2,
            r: -2,
            s: 0,
            layer: -1,
            scale_ft: 10,
            terrain: 'baggage_chutes',
            status: 'active',
            desc: 'The cramped luggage hulls that run beneath the passenger cabins, containing hidden smuggler caches.',
            runic_wind: 'Faint drafts from track gaps',
            etheric_pressure: '1.02 atm (Damp Cavity)',
            relative_humidity: '92% (Damp Cargo Boxes)',
            spectral_density: '12% Soot Residue Index',
            acoustic_echo: 'Clanking wheels directly below',
            spawn_zones: ['Under-Carriage Baggage Chutes'],
            registered_locations: COORDINATE_LOCATIONS_BY_HEX['hex-sub-01'],
        },
        {
            id: 'hex-sub-02',
            name: 'Locomotive Coal Fuel Bin',
            q: 4,
            r: -3,
            s: -1,
            layer: -1,
            scale_ft: 10,
            terrain: 'coal_furnace_bin',
            status: 'locked',
            desc: 'The locked fuel carriage storing stoker coal, coal shovels, and soot registries.',
            runic_wind: 'Muted Draft Carrying Ash',
            etheric_pressure: '1.01 atm (Furnace Vent)',
            relative_humidity: '35% (Dry Soot)',
            spectral_density: '95% Heavy Coal Spores',
            acoustic_echo: 'Dull shuffling steel vibrations',
            spawn_zones: ['Locomotive Coal Bin'],
            registered_locations: COORDINATE_LOCATIONS_BY_HEX['hex-sub-02'],
        },
    ]

    // Layer 1: Thermodynamic Power Matrix
    const astralHexes: HexNode[] = [
        {
            id: 'hex-ast-01',
            name: 'Boiler Steam Vent Grid',
            q: 0,
            r: 1,
            s: -1,
            layer: 1,
            scale_miles: 1,
            terrain: 'conduit_pipes',
            status: 'active',
            desc: 'The piping network distributing high-pressure boiler steam across the carriages.',
            runic_wind: 'Sub-harmonic steam screams',
            etheric_pressure: '3.50 atm (Severe)',
            relative_humidity: '100% (Vaporized Sieve)',
            spectral_density: '99% Glowing Kinetic Condensation',
            acoustic_echo: 'High-frequency metallic screeching feedback',
            spawn_zones: ['Boiler Steam Vent Pipes'],
            registered_locations: COORDINATE_LOCATIONS_BY_HEX['hex-ast-01'],
        },
        {
            id: 'hex-ast-02',
            name: 'Electrical Dynamos Board',
            q: -1,
            r: 0,
            s: 1,
            layer: 1,
            scale_miles: 2,
            terrain: 'electric_conduit',
            status: 'locked',
            desc: 'The electric terminal controlling gaslights, train brakes, and warning sirens.',
            runic_wind: 'Flickering Ozone static blasts',
            etheric_pressure: '1.00 atm',
            relative_humidity: '10% (Static Dry)',
            spectral_density: '45% High Voltage Air Spark',
            acoustic_echo: 'Loud electric hum cycle',
            spawn_zones: ['Electrical Dynamos Desk'],
            registered_locations: COORDINATE_LOCATIONS_BY_HEX['hex-ast-02'],
        },
        {
            id: 'hex-ast-03',
            name: 'High-Voltage Contact Bar',
            q: 1,
            r: 0,
            s: -1,
            layer: 1,
            scale_miles: 2,
            terrain: 'spark_discharge',
            status: 'locked',
            desc: 'The lightning rod connector routing emergency power to ground cables during the storm.',
            runic_wind: 'Severe gale storm shears',
            etheric_pressure: '0.85 atm',
            relative_humidity: '90% (Saturated Static)',
            spectral_density: '99% High Energy Lightning Flow',
            acoustic_echo: 'Sudden thunder crack echoes',
            spawn_zones: ['Electrical Dynamos Desk'],
            registered_locations: COORDINATE_LOCATIONS_BY_HEX['hex-ast-03'],
        },
    ]

    const renderHexCards = (hexes: HexNode[], colorScheme: string) => {
        return (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {hexes.map((hex) => (
                    <div
                        key={hex.id}
                        className="p-5 bg-white border border-stone-300 rounded flex flex-col justify-between shadow-xs select-all">
                        <div>
                            <div className="flex justify-between items-baseline mb-2 pb-1.5 border-b border-stone-100">
                                <span className="font-serif font-black text-xs uppercase tracking-wider text-black select-all">
                                    {hex.name.toUpperCase()}
                                </span>
                                <span
                                    className={`font-mono text-[9.5px] font-black uppercase select-all ${colorScheme}`}>
                                    {hex.id}
                                </span>
                            </div>
                            <p className="font-sans text-xs text-neutral-600 mb-4 leading-relaxed select-all">
                                {hex.desc}
                            </p>

                            {/* ENCOUNTER PLAY ZONES CARD REGISTRY */}
                            {hex.spawn_zones && hex.spawn_zones.length > 0 && (
                                <div className="mb-3">
                                    <span className="font-mono text-[9.5px] font-black text-red-700 uppercase tracking-wider block mb-1 flex items-center gap-1 select-all">
                                        [X] Combat Sites:
                                    </span>
                                    <div className="flex flex-wrap gap-1 leading-normal select-all">
                                        {hex.spawn_zones.map((zone, idx) => (
                                            <span
                                                key={idx}
                                                className="bg-red-50 text-red-900 border border-red-200/60 text-[9.5px] px-2 py-0.5 rounded font-mono font-bold select-all">
                                                {zone}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* LOCATIONS WITHIN COORD */}
                            {hex.registered_locations &&
                                hex.registered_locations.length > 0 && (
                                    <div className="mb-4">
                                        <span className="font-mono text-[9.5px] font-black text-emerald-800 uppercase tracking-wider block mb-1 flex items-center gap-1 select-all">
                                            Coordinate Locations:
                                        </span>
                                        <div className="flex flex-wrap gap-1 leading-normal select-all">
                                            {hex.registered_locations.map(
                                                (loc, idx) => (
                                                    <span
                                                        key={idx}
                                                        className="bg-emerald-50 text-emerald-950 border border-emerald-250/20 text-[9.5px] px-2 py-0.5 rounded font-mono font-bold select-all">
                                                        {loc}
                                                    </span>
                                                ),
                                            )}
                                        </div>
                                    </div>
                                )}
                        </div>

                        <div className="border-t border-dashed border-stone-200 pt-3 flex flex-col gap-1 font-mono text-[10.5px] select-all">
                            <div className="flex justify-between items-center text-stone-500 select-all">
                                <span>Carriage Coordinates:</span>
                                <b className="text-black font-extrabold select-all">
                                    ({hex.q}, {hex.r}, {hex.s})
                                </b>
                            </div>
                            <div className="border-t border-neutral-150 my-1"></div>
                            <div className="flex justify-between items-center text-stone-800 font-bold mb-0.5 select-all">
                                <span>Power Weight:</span>
                                <b className="text-black select-all">
                                    {hex.scale_miles
                                        ? `${hex.scale_miles} Compartments`
                                        : `${hex.scale_ft} Valve units`}
                                </b>
                            </div>
                            <div className="flex justify-between items-center text-stone-500 pl-2 select-all">
                                <span>+ Wind / Draft:</span>
                                <span className="text-neutral-700 text-right select-all">
                                    {hex.runic_wind}
                                </span>
                            </div>
                            <div className="flex justify-between items-center text-stone-500 pl-2 select-all">
                                <span>+ Steam Pressure:</span>
                                <span className="text-neutral-700 text-right select-all">
                                    {hex.etheric_pressure}
                                </span>
                            </div>
                            <div className="flex justify-between items-center text-stone-500 pl-2 select-all">
                                <span>+ Condensation:</span>
                                <span className="text-neutral-700 text-right select-all">
                                    {hex.relative_humidity}
                                </span>
                            </div>
                            <div className="flex justify-between items-center text-stone-500 pl-2 select-all">
                                <span>+ Emission Density:</span>
                                <span className="text-neutral-700 text-right select-all">
                                    {hex.spectral_density}
                                </span>
                            </div>
                            <div className="flex justify-between items-center text-stone-500 pl-2 select-all">
                                <span>+ Wheel Clatter Echo:</span>
                                <span className="text-neutral-700 text-right select-all">
                                    {hex.acoustic_echo}
                                </span>
                            </div>

                            <div className="border-t border-dashed border-stone-200 my-1 pt-1.5 flex justify-between items-center font-bold text-[9px] text-neutral-500 select-all">
                                <span>STATUS:</span>
                                <span className="text-black font-extrabold uppercase select-all">
                                    {hex.status}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        )
    }

    return (
        <div
            id="hex-interactive-map-panel"
            className="border border-black p-6 rounded bg-stone-50/10 flex flex-col gap-8 w-full select-all">
            <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-black pb-4 gap-2 select-all">
                <div className="flex items-center gap-2 select-all">
                    <Layers className="w-5 h-5 text-neutral-800" />
                    <h3 className="font-serif text-lg font-black uppercase tracking-wide select-all">
                        Grid Zone Display
                    </h3>
                </div>
            </div>

            <div className="flex flex-col gap-10 mt-1 select-all font-mono">
                {/* DISPLAY 1: SURFACE LAYER */}
                <div className="border border-stone-300 p-6 rounded bg-stone-50/20 flex flex-col gap-4 select-all">
                    <div className="flex justify-between items-center border-b border-stone-300 pb-3 select-all">
                        <span className="font-mono text-[10.5px] font-black text-black flex items-center gap-1.5 uppercase tracking-wide select-all">
                            <Compass className="w-4 h-4 text-neutral-750" />{' '}
                            SURFACE COACH CARS REGISTRY
                        </span>
                        <span className="font-mono text-[9px] bg-[#FEF3C7] text-amber-900 border border-amber-300/40 font-bold px-2 py-0.5 rounded uppercase tracking-wider select-all">
                            LINE 0
                        </span>
                    </div>

                    <div className="flex flex-col items-center justify-center my-6 z-0 select-all">
                        {/* Top Card: hex-00 */}
                        <div className="border border-black bg-white px-10 py-5 text-center w-52 mb-[-1px] relative z-10 select-all">
                            <span className="font-mono text-[10px] font-bold text-amber-900 block uppercase tracking-wide select-all">
                                hex-00
                            </span>
                            <span className="font-serif font-black text-xs uppercase block tracking-wider mt-1 select-all">
                                Dining Line
                            </span>
                            <span className="font-mono text-[9px] text-neutral-500 block mt-1 select-all">
                                (q:0, r:0, s:0)
                            </span>
                        </div>
                        {/* Bottom Row: hex-01 & hex-02-surface */}
                        <div className="flex justify-center select-all">
                            <div className="border border-black bg-white px-10 py-5 text-center w-52 mr-[-1px] relative z-0 select-all">
                                <span className="font-mono text-[10px] font-bold text-teal-800 block uppercase tracking-wide select-all">
                                    hex-01
                                </span>
                                <span className="font-serif font-black text-xs uppercase block tracking-wider mt-1 select-all">
                                    Derailed Site
                                </span>
                                <span className="font-mono text-[9px] text-neutral-500 block mt-1 select-all">
                                    (q:1, r:-1, s:0)
                                </span>
                            </div>
                            <div className="border border-black bg-white px-10 py-5 text-center w-52 relative z-0 select-all">
                                <span className="font-mono text-[10px] font-bold text-neutral-900 block uppercase tracking-wide select-all">
                                    hex-02-surface
                                </span>
                                <span className="font-serif font-black text-xs uppercase block tracking-wider mt-1 select-all">
                                    Lickskillet
                                </span>
                                <span className="font-mono text-[9px] text-neutral-500 block mt-1 select-all">
                                    (q:3, r:-2, s:-1)
                                </span>
                            </div>
                        </div>
                    </div>

                    {renderHexCards(surfaceHexes, 'text-amber-800')}
                </div>

                {/* DISPLAY 2: SUBTERRANEAN LAYER */}
                <div className="border border-stone-300 p-6 rounded bg-stone-50/20 flex flex-col gap-4 select-all">
                    <div className="flex justify-between items-center border-b border-stone-300 pb-3 select-all">
                        <span className="font-mono text-[10.5px] font-black text-black flex items-center gap-1.5 uppercase tracking-wide select-all">
                            <Network className="w-4 h-4 text-neutral-750" />{' '}
                            locomotive machinery and cargo registry
                        </span>
                        <span className="font-mono text-[9px] bg-purple-100 text-purple-900 border border-purple-300/40 font-bold px-2 py-0.5 rounded uppercase tracking-wider select-all">
                            LINE -1
                        </span>
                    </div>

                    <div className="flex flex-col items-center justify-center my-6 z-0 select-all">
                        {/* Top Card: hex-02 */}
                        <div className="border border-black bg-white px-10 py-5 text-center w-52 mb-[-1px] relative z-10 select-all">
                            <span className="font-mono text-[10px] font-bold text-fuchsia-900 block uppercase tracking-wide select-all">
                                hex-02
                            </span>
                            <span className="font-serif font-black text-xs uppercase block tracking-wider mt-1 select-all">
                                Steam Engine
                            </span>
                            <span className="font-mono text-[9px] text-neutral-500 block mt-1 select-all">
                                (q:3, r:-2, s:-1)
                            </span>
                        </div>
                        {/* Bottom Row */}
                        <div className="flex justify-center select-all">
                            <div className="border border-black bg-white px-10 py-5 text-center w-52 mr-[-1px] relative z-0 select-all">
                                <span className="font-mono text-[10px] font-bold text-purple-800 block uppercase tracking-wide select-all">
                                    hex-sub-01
                                </span>
                                <span className="font-serif font-black text-xs uppercase block tracking-wider mt-1 select-all">
                                    Baggage Chutes
                                </span>
                                <span className="font-mono text-[9px] text-neutral-500 block mt-1 select-all">
                                    (q:2, r:-2, s:0)
                                </span>
                            </div>
                            <div className="border border-black bg-white px-10 py-5 text-center w-52 relative z-0 select-all">
                                <span className="font-mono text-[10px] font-bold text-pink-700 block uppercase tracking-wide select-all">
                                    hex-sub-02
                                </span>
                                <span className="font-serif font-black text-xs uppercase block tracking-wider mt-1 select-all">
                                    Coal fuel compartment
                                </span>
                                <span className="font-mono text-[9px] text-neutral-500 block mt-1 select-all">
                                    (q:4, r:-3, s:-1)
                                </span>
                            </div>
                        </div>
                    </div>

                    {renderHexCards(subterraneanHexes, 'text-purple-800')}
                </div>

                {/* DISPLAY 3: THERMODYNAMIC MATRIX */}
                <div className="border border-stone-300 p-6 rounded bg-stone-50/20 flex flex-col gap-4 select-all">
                    <div className="flex justify-between items-center border-b border-stone-300 pb-3 select-all">
                        <span className="font-mono text-[10.5px] font-black text-black flex items-center gap-1.5 uppercase tracking-wide select-all">
                            <Activity className="w-4 h-4 text-neutral-750" />{' '}
                            steam piping and dynamos grid
                        </span>
                        <span className="font-mono text-[9px] bg-indigo-100 text-indigo-900 border border-indigo-300/40 font-bold px-2 py-0.5 rounded uppercase tracking-wider select-all">
                            LINE +1
                        </span>
                    </div>

                    <div className="flex flex-col items-center justify-center my-6 z-0 select-all">
                        {/* Top Card */}
                        <div className="border border-black bg-white px-10 py-5 text-center w-52 mb-[-1px] relative z-10 select-all">
                            <span className="font-mono text-[10px] font-bold text-indigo-700 block uppercase tracking-wide select-all">
                                hex-ast-01
                            </span>
                            <span className="font-serif font-black text-xs uppercase block tracking-wider mt-1 select-all">
                                Steam Piping
                            </span>
                            <span className="font-mono text-[9px] text-neutral-500 block mt-1 select-all">
                                (q:0, r:1, s:-1)
                            </span>
                        </div>
                        {/* Bottom Row */}
                        <div className="flex justify-center select-all">
                            <div className="border border-black bg-white px-10 py-5 text-center w-52 mr-[-1px] relative z-0 select-all">
                                <span className="font-mono text-[10px] font-bold text-pink-700 block uppercase tracking-wide select-all">
                                    hex-ast-02
                                </span>
                                <span className="font-serif font-black text-xs uppercase block tracking-wider mt-1 select-all">
                                    Dynamos Cab
                                </span>
                                <span className="font-mono text-[9px] text-neutral-500 block mt-1 select-all">
                                    (q:-1, r:0, s:1)
                                </span>
                            </div>
                            <div className="border border-black bg-white px-10 py-5 text-center w-52 relative z-0 select-all">
                                <span className="font-mono text-[10px] font-bold text-sky-700 block uppercase tracking-wide select-all">
                                    hex-ast-03
                                </span>
                                <span className="font-serif font-black text-xs uppercase block tracking-wider mt-1 select-all">
                                    Relay Spark
                                </span>
                                <span className="font-mono text-[9px] text-neutral-500 block mt-1 select-all">
                                    (q:1, r:0, s:-1)
                                </span>
                            </div>
                        </div>
                    </div>

                    {renderHexCards(astralHexes, 'text-indigo-800')}
                </div>
            </div>
        </div>
    )
}
