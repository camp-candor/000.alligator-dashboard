import React from 'react'
import {
    Cable,
    Radio,
    FileCode,
    Flame,
    Key,
    ShieldAlert,
    Sun,
    Eye,
    Activity,
    Anchor,
    PenTool,
} from 'lucide-react'

// Table 7-26: Technological Items
const TECH_ITEMS = [
    {
        name: 'Cable line, titanium (10 ft)',
        level: 1,
        price: 5,
        hands: '1',
        bulk: 'L',
        capacity: '--',
        usage: '--',
    },
    {
        name: 'Comm unit, personal',
        level: 1,
        price: 7,
        hands: '--',
        bulk: 'L',
        capacity: '80',
        usage: '1/hr',
    },
    {
        name: 'Detonator',
        level: 1,
        price: 150,
        hands: '--',
        bulk: 'L',
        capacity: '--',
        usage: '--',
    },
    {
        name: 'Fire extinguisher',
        level: 1,
        price: 15,
        hands: '1',
        bulk: '1',
        capacity: '20',
        usage: '1/act',
    },
    {
        name: 'Flashlight',
        level: 1,
        price: 1,
        hands: '1',
        bulk: 'L',
        capacity: '10',
        usage: '1/hr',
    },
    {
        name: 'Grappler',
        level: 1,
        price: 70,
        hands: '1',
        bulk: 'L',
        capacity: '--',
        usage: '--',
    },
    {
        name: 'Lock, simple (DC 20)',
        level: 1,
        price: 100,
        hands: '--',
        bulk: 'L',
        capacity: '--',
        usage: '--',
    },
    {
        name: 'Medpatch',
        level: 1,
        price: 15,
        hands: '2',
        bulk: 'L',
        capacity: '--',
        usage: '--',
    },
    {
        name: 'Restraints, binders (5-pack)',
        level: 1,
        price: 5,
        hands: '--',
        bulk: 'L',
        capacity: '--',
        usage: '--',
    },
    {
        name: 'Restraints, manacles',
        level: 1,
        price: 125,
        hands: '--',
        bulk: 'L',
        capacity: '--',
        usage: '--',
    },
    {
        name: 'Tool kit (specific skill)',
        level: 1,
        price: 20,
        hands: '--',
        bulk: '1',
        capacity: '--',
        usage: '--',
    },
    {
        name: 'Medkit, basic',
        level: 1,
        price: 100,
        hands: '2',
        bulk: '1',
        capacity: '--',
        usage: '--',
    },
    {
        name: 'Holoskin',
        level: 2,
        price: 750,
        hands: '--',
        bulk: 'L',
        capacity: '20',
        usage: '1/hr',
    },
    {
        name: 'Laser microphone',
        level: 2,
        price: 120,
        hands: '1',
        bulk: 'L',
        capacity: '20',
        usage: '1/hr',
    },
    {
        name: 'Motion detector',
        level: 2,
        price: 200,
        hands: '1',
        bulk: 'L',
        capacity: '20',
        usage: '1/hr',
    },
    {
        name: 'Spy drone',
        level: 2,
        price: 250,
        hands: '--',
        bulk: 'L',
        capacity: '--',
        usage: '--',
    },
    {
        name: 'Lock, average (DC 25)',
        level: 3,
        price: 500,
        hands: '--',
        bulk: 'L',
        capacity: '--',
        usage: '--',
    },
    {
        name: 'Signal jammer, mk 1',
        level: 1,
        price: 100,
        hands: '1',
        bulk: '1',
        capacity: '10',
        usage: '1/rd',
    },
    {
        name: 'Signal jammer, mk 5',
        level: 5,
        price: 1500,
        hands: '1',
        bulk: '1',
        capacity: '10',
        usage: '1/rd',
    },
    {
        name: 'Medkit, advanced',
        level: 5,
        price: 2700,
        hands: '2',
        bulk: '1',
        capacity: '--',
        usage: '--',
    },
    {
        name: 'X-ray visor',
        level: 5,
        price: 3250,
        hands: '--',
        bulk: 'L',
        capacity: '10',
        usage: '1/rd',
    },
    {
        name: 'Lock, good (DC 30)',
        level: 6,
        price: 2000,
        hands: '--',
        bulk: 'L',
        capacity: '--',
        usage: '--',
    },
    {
        name: 'Lock, advanced (DC 35)',
        level: 9,
        price: 10000,
        hands: '--',
        bulk: 'L',
        capacity: '--',
        usage: '--',
    },
    {
        name: 'Medical lab',
        level: 10,
        price: 15000,
        hands: '2',
        bulk: '10',
        capacity: '--',
        usage: '--',
    },
    {
        name: 'Regeneration table',
        level: 10,
        price: 18000,
        hands: '--',
        bulk: '10',
        capacity: '--',
        usage: '--',
    },
    {
        name: 'Lock, superior (DC 40)',
        level: 12,
        price: 40000,
        hands: '--',
        bulk: 'L',
        capacity: '--',
        usage: '--',
    },
]

export default function TechnologicalItemsRegistry() {
    return (
        <div className="border-4 border-double border-black p-4 sm:p-6 bg-white shadow-[4px_4px_0px_rgba(0,0,0,1)] flex flex-col gap-6 text-black mt-8">
            {/* HEADER */}
            <div className="border-b-4 border-black pb-4 flex justify-between items-start">
                <div className="flex flex-col gap-1">
                    <span className="text-emerald-700 text-[10px] font-mono font-black tracking-widest uppercase block">
                        EQUIPMENT SYSTEM REGISTRY // HARDWARE DEVISE
                    </span>
                    <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight">
                        TECHNOLOGICAL ITEMS & UTILITIES
                    </h3>
                </div>
                <div className="bg-emerald-50 border border-emerald-600 px-3 py-1 text-emerald-700 shrink-0 font-mono text-sm font-black shadow-sm">
                    PAGES 218 - 221
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Table 7-26 (7 cols) */}
                <div className="lg:col-span-7 border-2 border-black bg-white rounded-xs self-start">
                    <div className="bg-emerald-950 text-white font-mono text-[10.5px] font-black uppercase p-2 border-b-2 border-black flex justify-between items-center">
                        <span>TABLE 7-26: TECHNOLOGICAL ITEMS DATABASE</span>
                    </div>
                    <table className="w-full text-left font-sans text-xs border-collapse">
                        <thead>
                            <tr className="bg-[#f0fdf4] border-b border-black font-mono text-[9px] font-bold uppercase text-slate-700 text-left">
                                <th className="p-2 border-r border-black/10">
                                    Item Name
                                </th>
                                <th className="p-2 border-r border-black/10 text-center">
                                    Lvl
                                </th>
                                <th className="p-2 border-r border-black/10 text-center">
                                    Price
                                </th>
                                <th className="p-2 border-r border-black/10 text-center">
                                    Hands
                                </th>
                                <th className="p-2 border-r border-black/10 text-center">
                                    Bulk
                                </th>
                                <th className="p-2 border-r border-black/10 text-center">
                                    Capacity
                                </th>
                                <th className="p-2 text-center">Usage</th>
                            </tr>
                        </thead>
                        <tbody className="font-mono text-[11px] divide-y divide-black/10">
                            {TECH_ITEMS.map((item, idx) => (
                                <tr
                                    key={idx}
                                    className="hover:bg-emerald-50/30">
                                    <td className="p-1.5 border-r border-black/10 font-sans font-bold text-[11.5px]">
                                        {item.name}
                                    </td>
                                    <td className="p-1.5 border-r border-black/10 text-center font-bold">
                                        {item.level}
                                    </td>
                                    <td className="p-1.5 border-r border-black/10 text-center font-bold text-emerald-950">
                                        {item.price.toLocaleString()} C
                                    </td>
                                    <td className="p-1.5 border-r border-black/10 text-center">
                                        {item.hands}
                                    </td>
                                    <td className="p-1.5 border-r border-black/10 text-center font-bold">
                                        {item.bulk}
                                    </td>
                                    <td className="p-1.5 border-r border-black/10 text-center">
                                        {item.capacity}
                                    </td>
                                    <td className="p-1.5 text-center">
                                        {item.usage}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Descriptions (5 cols) */}
                <div className="lg:col-span-5 flex flex-col gap-4 font-serif text-xs md:text-[13px] leading-relaxed text-neutral-800">
                    <h4 className="font-sans font-black text-xs text-emerald-950 uppercase tracking-widest border-b border-black pb-1.5 flex items-center gap-1.5">
                        <Anchor className="w-4 h-4 text-emerald-700" />{' '}
                        TECHNOLOGICAL SPECIFICATIONS
                    </h4>
                    <p>
                        Technological items run the gamut from small tools to
                        heavy research platforms. They utilize batteries or
                        internal nuclear fusion cells. When checking item stats,{' '}
                        <strong>Capacity</strong> indicates how many charges a
                        standard energy cell holds, and <strong>Usage</strong>{' '}
                        is how quickly it expends those charges.
                    </p>

                    <div className="flex flex-col gap-3 font-serif text-xs text-neutral-700 max-h-[500px] overflow-hidden">
                        {/* Cable Line */}
                        <div className="p-2 border-l-2 border-emerald-500 pl-2">
                            <strong className="font-sans font-bold text-emerald-950 text-[10px] uppercase block">
                                CABLE LINE, TITANIUM:
                            </strong>
                            Ultra-thin high-tensile composite line. Can sustain
                            up to 1000 lbs without breaking. Can be connected to
                            Grapplers.
                        </div>

                        {/* Comm Unit */}
                        <div className="p-2 border-l-2 border-emerald-500 pl-2">
                            <strong className="font-sans font-bold text-emerald-950 text-[10px] uppercase block">
                                COMM UNIT, PERSONAL:
                            </strong>
                            Universal handheld transmitter. Allows planet-wide
                            text, audio, and basic holographic data streams.
                        </div>

                        {/* Detonator */}
                        <div className="p-2 border-l-2 border-emerald-500 pl-2">
                            <strong className="font-sans font-bold text-emerald-950 text-[10px] uppercase block">
                                DETONATOR:
                            </strong>
                            Enables electronic safety keys to trigger explosive
                            blocks wirelessly up to 1000 feet, or after preset
                            timers (up to 1 hour).
                        </div>

                        {/* Laser Microphone */}
                        <div className="p-2 border-l-2 border-emerald-500 pl-2">
                            <strong className="font-sans font-bold text-emerald-950 text-[10px] uppercase block">
                                LASER MICROPHONE:
                            </strong>
                            Measures sound vibration of physical panels (e.g.
                            windows, metal doors) over distances up to 500 feet
                            to intercept talk.
                        </div>

                        {/* Holoskin */}
                        <div className="p-2 border-l-2 border-emerald-500 pl-2">
                            <strong className="font-sans font-bold text-emerald-950 text-[10px] uppercase block">
                                HOLOSKIN:
                            </strong>
                            A web of micro-projectors layered into armor or
                            skin. Emits holographic overlays (+2 competence
                            bonus to Disguise).
                        </div>

                        {/* Locks */}
                        <div className="p-2 border-l-2 border-emerald-500 pl-2">
                            <strong className="font-sans font-bold text-emerald-950 text-[10px] uppercase block">
                                SECURITY LOCKS:
                            </strong>
                            Protects entry vectors. DC to pick or bypass varies
                            based on tier: Simple (DC 20), Average (DC 25), Good
                            (DC 30), Advanced (DC 35), Superior (DC 40).
                        </div>
                    </div>
                </div>
            </div>

            {/* DETAILED LIFE AND DEATH UTILITIES (SLIDE 14 & 15) */}
            <div className="border-2 border-black p-4 bg-emerald-50/10 rounded-xs grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-2 text-xs font-serif text-neutral-700">
                {/* Medical Gear */}
                <div className="p-3 bg-white border border-emerald-200 rounded-sm">
                    <strong className="font-sans font-black text-emerald-900 block text-[9.5px] uppercase border-b border-emerald-100 pb-0.5 mb-1.5 flex items-center gap-1">
                        <Activity className="w-3.5 h-3.5" /> MEDICAL GEAR &
                        CLINICS
                    </strong>
                    <ul className="flex flex-col gap-1.5 text-neutral-600 text-[11px] leading-snug">
                        <li>
                            <strong>Medpatch (15 C):</strong> Instant-bonding
                            bandage applied as standard action. Stabilizes dying
                            target or treats wounds.
                        </li>
                        <li>
                            <strong>Sprayflesh (30 C):</strong> Foam sealer,
                            stops bleeding or heals 1d6 HP to dying targets as
                            standard action.
                        </li>
                        <li>
                            <strong>Basic Medkit (100 C):</strong> Supplies to
                            treat toxic symptoms, stabilize, or heal points over
                            resting periods.
                        </li>
                        <li>
                            <strong>Advanced Medkit (2700 C):</strong>{' '}
                            Professional utensils, adds +2 competence bonus to
                            Medicine skill checks.
                        </li>
                        <li>
                            <strong>Medical Lab (15000 C):</strong> Massive
                            diagnosis system (Bulk 10). Grants +4 competence
                            bonus to Medicine.
                        </li>
                    </ul>
                </div>

                {/* Sensory & Scouting Gear */}
                <div className="p-3 bg-white border border-emerald-200 rounded-sm">
                    <strong className="font-sans font-black text-emerald-900 block text-[9.5px] uppercase border-b border-emerald-100 pb-0.5 mb-1.5 flex items-center gap-1">
                        <Eye className="w-3.5 h-3.5" /> SENSORY & SCOUTING TOOLS
                    </strong>
                    <ul className="flex flex-col gap-1.5 text-neutral-600 text-[11px] leading-snug">
                        <li>
                            <strong>Motion Detector (200 C):</strong> Scans
                            ultrasonic/thermal frequencies in a 30-foot cone.
                            Flags invisible creatures.
                        </li>
                        <li>
                            <strong>Flashlight (1 C):</strong> Emits bright beam
                            up to 40 ft, dim light up to 80 ft. Fits on
                            small-arm weapons.
                        </li>
                        <li>
                            <strong>Spy Drone (250 C):</strong> Tiny aerial lens
                            (Bulk L) controlled up to 1 mile away. Transmits
                            remote visual and audio feeds.
                        </li>
                        <li>
                            <strong>X-Ray Visor (3250 C):</strong> Pierces solid
                            barriers up to 2 ft of thickness (wood, stone,
                            plaster). Blocked completely by lead lining.
                        </li>
                    </ul>
                </div>

                {/* Survival & Mechanics Gear */}
                <div className="p-3 bg-white border border-emerald-200 rounded-sm md:col-span-2 lg:col-span-1">
                    <strong className="font-sans font-black text-emerald-900 block text-[9.5px] uppercase border-b border-emerald-100 pb-0.5 mb-1.5 flex items-center gap-1">
                        <Key className="w-3.5 h-3.5" /> ADVANCED EXPEDITION
                        UTILITIES
                    </strong>
                    <ul className="flex flex-col gap-1.5 text-neutral-600 text-[11px] leading-snug">
                        <li>
                            <strong>Regeneration Table (18,000 C):</strong> Bulk
                            10 intensive bed. Restores dead characters (if dead
                            under 24 hours) or completely regrows severed limbs
                            in 2d4 hours.
                        </li>
                        <li>
                            <strong>Restraints, Binders (5 C):</strong> Plastic
                            compression cuffs. Break DC 20, escape DC 25.
                        </li>
                        <li>
                            <strong>Restraints, Manacles (125 C):</strong>{' '}
                            Hardened carbon alloy locks. Break DC 30, escape DC
                            35.
                        </li>
                        <li>
                            <strong>Tool Kit (20 C):</strong> Full mechanical
                            kits (computers, demotech, hacking) essential for
                            professional skill checks.
                        </li>
                        <li>
                            <strong>Signal Jammer (100 C+):</strong> Floods
                            wireless airflows with noise, blocking
                            communications in 100 ft+. DC to bypass = 15 +
                            Jammer Mk.
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    )
}
