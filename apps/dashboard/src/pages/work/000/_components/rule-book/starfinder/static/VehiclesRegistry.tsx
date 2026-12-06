import React from 'react'
import {
    Compass,
    Zap,
    ShieldAlert,
    Flame,
    Shield,
    Eye,
    Activity,
} from 'lucide-react'

// Table 7-32: Vehicle Collision Damage
const COLLISION_DAMAGE = [
    { size: 'Small', lowSpeed: '1d4 B', midSpeed: '2d4 B', highSpeed: '3d4 B' },
    {
        size: 'Medium',
        lowSpeed: '1d6 B',
        midSpeed: '2d6 B',
        highSpeed: '3d6 B',
    },
    {
        size: 'Large',
        lowSpeed: '1d10 B',
        midSpeed: '2d10 B',
        highSpeed: '3d10 B',
    },
    { size: 'Huge', lowSpeed: '2d8 B', midSpeed: '4d8 B', highSpeed: '6d8 B' },
    {
        size: 'Gargantuan',
        lowSpeed: '3d10 B',
        midSpeed: '6d10 B',
        highSpeed: '10d10 B',
    },
    {
        size: 'Colossal',
        lowSpeed: '4d12 B',
        midSpeed: '8d12 B',
        highSpeed: '12d12 B',
    },
]

// Sample Vehicles Database
const VEHICLES_DATABASE = [
    {
        name: 'Hover Pod',
        level: 1,
        price: 150,
        size: 'Small',
        type: 'Hover',
        speed: 'Tac: 25 ft, Ov: 2 mph',
        eac: 9,
        kac: 11,
        hp: 6,
        hardness: 1,
        passengers: 1,
        modifiers: '-1 Piloting',
        attack: 'Coll: 1d2 B',
    },
    {
        name: 'Goblin Junkcycle',
        level: 1,
        price: 475,
        size: 'Medium',
        type: 'Ground',
        speed: 'Tac: 30 ft, Ov: 3 mph',
        eac: 10,
        kac: 12,
        hp: 8,
        hardness: 2,
        passengers: 0,
        modifiers: '-2 Piloting',
        attack: 'Coll: 1d4 B',
    },
    {
        name: 'Basic Enercycle',
        level: 1,
        price: 950,
        size: 'Medium',
        type: 'Ground',
        speed: 'Tac: 50 ft, Ov: 5 mph',
        eac: 10,
        kac: 12,
        hp: 12,
        hardness: 2,
        passengers: 0,
        modifiers: '+1 Piloting',
        attack: 'Coll: 1d4 B',
    },
    {
        name: 'Exploration Buggy',
        level: 2,
        price: 1450,
        size: 'Large',
        type: 'Ground',
        speed: 'Tac: 40 ft, Ov: 4 mph',
        eac: 11,
        kac: 13,
        hp: 22,
        hardness: 3,
        passengers: 3,
        modifiers: '-1 Piloting',
        attack: 'Coll: 1d6 B',
    },
    {
        name: 'Torpedo Minisub',
        level: 2,
        price: 1650,
        size: 'Medium',
        type: 'Water',
        speed: 'Tac: 40 ft, Ov: 4 mph',
        eac: 10,
        kac: 12,
        hp: 14,
        hardness: 2,
        passengers: 1,
        modifiers: '+0 Piloting',
        attack: 'Coll: 1d4 B',
    },
    {
        name: 'Urban Cruiser',
        level: 3,
        price: 2800,
        size: 'Large',
        type: 'Hover',
        speed: 'Tac: 60 ft, Ov: 6 mph',
        eac: 12,
        kac: 14,
        hp: 28,
        hardness: 4,
        passengers: 4,
        modifiers: '+0 Piloting',
        attack: 'Coll: 1d6 B',
    },
    {
        name: 'Police Cruiser',
        level: 4,
        price: 5400,
        size: 'Large',
        type: 'Hover',
        speed: 'Tac: 70 ft, Ov: 7 mph',
        eac: 13,
        kac: 15,
        hp: 35,
        hardness: 5,
        passengers: 4,
        modifiers: '+1 Piloting',
        attack: 'Coll: 1d6 B',
    },
    {
        name: 'All-Terrain Transport',
        level: 5,
        price: 10500,
        size: 'Huge',
        type: 'Ground',
        speed: 'Tac: 45 ft, Ov: 4 mph',
        eac: 15,
        kac: 17,
        hp: 60,
        hardness: 8,
        passengers: 9,
        modifiers: '-2 Piloting',
        attack: 'Coll: 1d8 B',
    },
    {
        name: 'Pump-Jet Sub',
        level: 5,
        price: 12000,
        size: 'Huge',
        type: 'Water',
        speed: 'Tac: 50 ft, Ov: 5 mph',
        eac: 14,
        kac: 16,
        hp: 55,
        hardness: 8,
        passengers: 11,
        modifiers: '-2 Piloting',
        attack: 'Coll: 1d8 B',
    },
]

export default function VehiclesRegistry() {
    return (
        <div className="border-4 border-double border-black p-4 sm:p-6 bg-white shadow-[4px_4px_0px_rgba(0,0,0,1)] flex flex-col gap-6 text-black mt-8">
            {/* HEADER */}
            <div className="border-b-4 border-black pb-4 flex justify-between items-start">
                <div className="flex flex-col gap-1">
                    <span className="text-amber-800 text-[10px] font-mono font-black tracking-widest uppercase block">
                        PROPULSION SYSTEMS // DEVISE FLEET
                    </span>
                    <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight">
                        VEHICLE PARADIGMS & MOBILITY TABLES
                    </h3>
                </div>
                <div className="bg-amber-50 border border-amber-600 px-3 py-1 text-amber-700 shrink-0 font-mono text-sm font-black shadow-sm">
                    PAGES 228 - 229
                </div>
            </div>

            {/* OPERATIVE OVERVIEWS */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 font-serif text-xs md:text-[13px] leading-relaxed text-neutral-800">
                <div className="lg:col-span-8 flex flex-col gap-3">
                    <h4 className="font-sans font-black text-xs text-amber-950 uppercase tracking-widest border-b border-black pb-1.5 flex items-center gap-1.5">
                        <Compass className="w-4 h-4 text-amber-700" /> PLANETARY
                        & TACTICAL MOBILITY
                    </h4>
                    <p>
                        Whether searching badlands, patrolling metropolitan
                        districts, or exploring underwater ruins, biological
                        explorers rely on specialized ground-effect, hover, or
                        aquatic vehicles. Understanding vehicle capabilities is
                        key to running chases, chases, or vehicular combat.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-1.5 text-neutral-700 font-serif">
                        <div className="p-3 bg-amber-50/20 border border-amber-200 rounded-sm">
                            <strong className="font-sans text-[11px] font-bold text-amber-950 uppercase block mb-1">
                                VEHICLE SPEED TYPES
                            </strong>
                            Vehicles specify two speeds:{' '}
                            <strong>Tactical Speed</strong> (feet per round,
                            used during combat and maneuvers) and{' '}
                            <strong>Overland Speed</strong> (miles per hour,
                            used for wide-scale planetary travel). Overlapping
                            travel terrains can drop speed to half.
                        </div>
                        <div className="p-3 bg-amber-50/20 border border-amber-200 rounded-sm">
                            <strong className="font-sans text-[11px] font-bold text-amber-950 uppercase block mb-1">
                                DEFENSIVE RATINGS: EAC & KAC
                            </strong>
                            Unlike characters, vehicles do not possess
                            individual Dexterity bonuses. Instead, their
                            **Energy Armor Class (EAC)** and **Kinetic Armor
                            Class (KAC)** are set ratings based on physical
                            chassis width, stabilizers, and engine placements.
                        </div>
                    </div>
                    <p className="mt-1">
                        <strong>Cover and Harnesses:</strong> Ground vehicles
                        grant passengers and pilots varying cover: Ground
                        enercycles provide **No Cover**, open-cab buggies
                        provide **Partial Cover**, and heavily armored
                        transports supply passengers with **Total Cover**,
                        blocking direct targeting.
                    </p>
                </div>

                {/* STAT BLOCK PARTS */}
                <div className="lg:col-span-4 border border-dashed border-neutral-300 p-4 bg-slate-50 rounded-xs">
                    <h4 className="font-sans font-bold text-xs uppercase text-slate-800 border-b border-neutral-300 pb-1 mb-2">
                        STAT BLOCK SCHEMA EXPLAINED
                    </h4>
                    <ul className="text-[11px] leading-relaxed flex flex-col gap-1.5 font-sans text-neutral-600">
                        <li>
                            <strong>Level & Price:</strong> Indicates build
                            complexity and cost.
                        </li>
                        <li>
                            <strong>Size & Type:</strong> Small, Medium, Large,
                            Huge. Ground, Hover, Water.
                        </li>
                        <li>
                            <strong>HP & Hardness:</strong> Heavy vehicle
                            materials deflect flat damage (Hardness) before
                            losing hit points.
                        </li>
                        <li>
                            <strong>Piloting Mod:</strong> Added (or subtracted)
                            from the pilot&apos;s Piloting skill check.
                        </li>
                        <li>
                            <strong>Attack Mode:</strong> Refers to default
                            Collision damage dealt on rams.
                        </li>
                    </ul>
                </div>
            </div>

            {/* MASTER SAMPLE VEHICLE REGISTER */}
            <div className="border-2 border-black bg-white rounded-xs mt-1">
                <div className="bg-amber-900 text-white font-mono text-[11px] font-black uppercase p-2.5 border-b-2 border-black flex justify-between items-center">
                    <span>MASTER SAMPLE VEHICLE REGISTER</span>
                    <span className="text-amber-200 text-[10px]">
                        CORE CATALOGUE // CHASSIS TYPES
                    </span>
                </div>
                <div
                    className="overflow-x-auto"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                    <table className="w-full text-left font-sans text-xs border-collapse">
                        <thead>
                            <tr className="bg-amber-50 border-b border-black font-mono text-[9px] font-bold uppercase text-slate-700 text-left">
                                <th className="p-2 border-r border-black/10">
                                    Vehicle Name
                                </th>
                                <th className="p-2 border-r border-black/10 text-center">
                                    Lvl
                                </th>
                                <th className="p-2 border-r border-black/10 text-center">
                                    Price
                                </th>
                                <th className="p-2 border-r border-black/10 text-center">
                                    Size & Type
                                </th>
                                <th className="p-2 border-r border-black/10">
                                    Speed (Tact / Ov)
                                </th>
                                <th className="p-2 border-r border-black/10 text-center">
                                    EAC/KAC
                                </th>
                                <th className="p-2 border-r border-black/10 text-center">
                                    HP/Hard
                                </th>
                                <th className="p-2 border-r border-black/10 text-center font-bold">
                                    Pass
                                </th>
                                <th className="p-2 border-r border-black/10 text-center">
                                    Pilot Mod
                                </th>
                                <th className="p-2 text-center">
                                    Collision Atk
                                </th>
                            </tr>
                        </thead>
                        <tbody className="font-mono text-[11px] divide-y divide-black/10">
                            {VEHICLES_DATABASE.map((v, i) => (
                                <tr key={i} className="hover:bg-amber-50/20">
                                    <td className="p-1.5 border-r border-black/10 font-sans font-bold text-[11.5px]">
                                        {v.name}
                                    </td>
                                    <td className="p-1.5 border-r border-black/10 text-center font-bold">
                                        {v.level}
                                    </td>
                                    <td className="p-1.5 border-r border-black/10 text-center font-bold text-amber-950">
                                        {v.price.toLocaleString()} C
                                    </td>
                                    <td className="p-1.5 border-r border-black/10 text-center font-sans">
                                        {v.size} {v.type}
                                    </td>
                                    <td className="p-1.5 border-r border-black/10 font-mono text-[10px]">
                                        {v.speed}
                                    </td>
                                    <td className="p-1.5 border-r border-black/10 text-center">
                                        {v.eac}/{v.kac}
                                    </td>
                                    <td className="p-1.5 border-r border-black/10 text-center font-bold text-neutral-700">
                                        {v.hp}/{v.hardness}
                                    </td>
                                    <td className="p-1.5 border-r border-black/10 text-center font-black text-amber-800">
                                        {v.passengers}
                                    </td>
                                    <td className="p-1.5 border-r border-black/10 text-center font-sans font-bold">
                                        {v.modifiers}
                                    </td>
                                    <td className="p-1.5 text-center font-black text-red-900">
                                        {v.attack}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* COLLISION RULES & TABLE 7-32 (SLIDE 23) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-2">
                {/* Left: Table 7-32 collision damage (5 cols) */}
                <div className="lg:col-span-5 border-2 border-black bg-white rounded-xs">
                    <div className="bg-red-800 text-white font-mono text-[10px] font-black uppercase p-2 border-b-2 border-black flex justify-between items-center">
                        <span>
                            TABLE 7-32: COLLISION DAMAGE BY SIZE & VELOCITY
                        </span>
                    </div>
                    <table className="w-full text-center font-sans text-[11px] border-collapse">
                        <thead>
                            <tr className="bg-red-50/50 border-b border-black font-mono text-[8.5px] font-bold uppercase text-red-900">
                                <th className="p-2 border-r border-black/10">
                                    CHASSIS SIZE
                                </th>
                                <th className="p-2 border-r border-black/10">
                                    SPEED &lt; 50 FT
                                </th>
                                <th className="p-2 border-r border-black/10">
                                    SPEED 50 - 100 FT
                                </th>
                                <th className="p-2">SPEED &gt; 100 FT</th>
                            </tr>
                        </thead>
                        <tbody className="font-mono text-[11px] divide-y divide-black/10">
                            {COLLISION_DAMAGE.map((row, idx) => (
                                <tr key={idx} className="hover:bg-red-50/20">
                                    <td className="p-1.5 border-r border-black/10 font-sans font-bold text-[11px] text-neutral-800">
                                        {row.size}
                                    </td>
                                    <td className="p-1.5 border-r border-black/10 text-center text-neutral-700">
                                        {row.lowSpeed}
                                    </td>
                                    <td className="p-1.5 border-r border-black/10 text-center font-bold text-red-900">
                                        {row.midSpeed}
                                    </td>
                                    <td className="p-1.5 text-center font-black text-red-950">
                                        {row.highSpeed}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Right: Collision rules explanation (7 cols) */}
                <div className="lg:col-span-7 flex flex-col gap-3 font-serif text-xs text-neutral-700 leading-relaxed">
                    <h4 className="font-sans font-black text-xs text-red-950 uppercase tracking-widest border-b border-black pb-1.5 flex items-center gap-1.5">
                        <ShieldAlert className="w-4 h-4 text-red-700" />{' '}
                        COLLISION MECHANICS & DAMAGE PROTOCOLS
                    </h4>
                    <p>
                        When a vehicle rams into an obstacle, creature, or other
                        vehicle--either intentionally as a **Ram** combat action
                        or accidentally on pilot control failures--it inflicts
                        collision damage. Collision damage is determined by the
                        vehicle&apos;s **Chassis Size** and the **Tactical
                        Speed** it went in the round of impact.
                    </p>
                    <div className="p-3 bg-red-100/20 border border-red-300 rounded-sm">
                        <h5 className="font-sans font-bold text-red-950 uppercase text-[10px] mb-1">
                            IMPACT MECHANICS & SAVING THROWS:
                        </h5>
                        <ul className="list-disc pl-4 text-[11px] text-neutral-600 leading-snug flex flex-col gap-1.5 font-sans">
                            <li>
                                <strong>Reflex Saves:</strong> Any creature
                                struck by a colliding vehicle can make a
                                **Reflex saving throw** (DC = 10 + Pilot Skill
                                check bonus) to take half damage.
                            </li>
                            <li>
                                <strong>Vehicle Damage:</strong> The colliding
                                vehicle also sustains collision damage matching
                                the chassis of the object struck. This damage is
                                reduced by the vehicle&apos;s **Hardness**
                                rating.
                            </li>
                            <li>
                                <strong>Total Crash:</strong> If a vehicle is
                                reduced to **0 HP**, it crashes instantly,
                                sliding 2d6 feet, and ejects all passengers (who
                                sustain 1d6 falling damage per 10 ft thrown).
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}
