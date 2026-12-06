import React from 'react'
import {
    Building,
    Lock,
    Unlock,
    Lightbulb,
    Key,
    Shield,
    Package,
    Zap,
    BookOpen,
} from 'lucide-react'

interface WallSpec {
    type: string
    thickness: string
    breakDc: number
    hardness: number
    hp: number
    athleticsDc: number
}

interface DoorSpec {
    type: string
    thickness: string
    hardness: number
    hp: number
    stuckDc: number
    lockedDc: number
}

interface MaterialSpec {
    material: string
    hardness: number
    hp: number
}

export default function GMEngineering() {
    const walls: WallSpec[] = [
        {
            type: 'Concrete',
            thickness: '3 ft.',
            breakDc: 45,
            hardness: 15,
            hp: 540,
            athleticsDc: 25,
        },
        {
            type: 'Plastic',
            thickness: '5 in.',
            breakDc: 25,
            hardness: 8,
            hp: 75,
            athleticsDc: 28,
        },
        {
            type: 'Starship bulkhead',
            thickness: '5 ft.',
            breakDc: 55,
            hardness: 35,
            hp: 2400,
            athleticsDc: 25,
        },
        {
            type: 'Starship interior',
            thickness: '3 ft.',
            breakDc: 45,
            hardness: 30,
            hp: 1440,
            athleticsDc: 20,
        },
        {
            type: 'Steel',
            thickness: '3 in.',
            breakDc: 30,
            hardness: 20,
            hp: 90,
            athleticsDc: 25,
        },
        {
            type: 'Unworked stone',
            thickness: '5 ft.',
            breakDc: 65,
            hardness: 15,
            hp: 900,
            athleticsDc: 15,
        },
        {
            type: 'Wooden',
            thickness: '6 in.',
            breakDc: 20,
            hardness: 5,
            hp: 60,
            athleticsDc: 21,
        },
    ]

    const doors: DoorSpec[] = [
        {
            type: 'Wooden',
            thickness: '1-1/2 in.',
            hardness: 5,
            hp: 15,
            stuckDc: 16,
            lockedDc: 18,
        },
        {
            type: 'Plastic',
            thickness: '2 in.',
            hardness: 8,
            hp: 30,
            stuckDc: 22,
            lockedDc: 24,
        },
        {
            type: 'Stone',
            thickness: '4 in.',
            hardness: 15,
            hp: 60,
            stuckDc: 28,
            lockedDc: 28,
        },
        {
            type: 'Steel',
            thickness: '2 in.',
            hardness: 20,
            hp: 60,
            stuckDc: 28,
            lockedDc: 28,
        },
        {
            type: 'Airlock door',
            thickness: '4 in.',
            hardness: 35,
            hp: 160,
            stuckDc: 40,
            lockedDc: 40,
        },
    ]

    const materials: MaterialSpec[] = [
        { material: 'Glass', hardness: 1, hp: 1 },
        { material: 'Cloth, paper, or rope', hardness: 0, hp: 2 },
        { material: 'Ice', hardness: 0, hp: 3 },
        { material: 'Leather or hide', hardness: 3, hp: 5 },
        { material: 'Wood', hardness: 5, hp: 10 },
        { material: 'Plastic', hardness: 8, hp: 15 },
        { material: 'Ceramic', hardness: 10, hp: 10 },
        { material: 'Transparent aluminum', hardness: 10, hp: 15 },
        { material: 'Stone or concrete', hardness: 15, hp: 15 },
        { material: 'Iron or steel', hardness: 20, hp: 30 },
        { material: 'Adamantine alloy', hardness: 30, hp: 40 },
        { material: 'Nanocarbon', hardness: 35, hp: 60 },
        { material: 'Polycarbon plate', hardness: 45, hp: 60 },
        { material: 'Pure adamantine', hardness: 50, hp: 80 },
    ]

    return (
        <div className="bg-amber-50/40 p-6 rounded-lg border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-6">
            {/* Title Header */}
            <div className="border-b-4 border-slate-900 pb-4">
                <div className="flex items-center gap-2 text-rose-700">
                    <Building className="w-6 h-6" />
                    <span className="font-mono text-xs font-bold tracking-widest bg-rose-200 px-2 py-0.5 rounded border border-slate-900">
                        SECTION 03 / ENGINEERING METRICS
                    </span>
                </div>
                <h2 className="font-sans text-3xl font-black text-slate-900 tracking-tight mt-1">
                    STRUCTURAL DAMAGE & HARDNESS TABLES
                </h2>
                <p className="font-sans text-sm text-slate-700 mt-1">
                    Metrics for breaking doors, smashing lights, hacking locks,
                    and material tolerances. Ref: Corebook Pag. 406-408.
                </p>
            </div>

            {/* Grid of Rules */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Breaking Doors Guidelines */}
                <div className="bg-white p-5 rounded-md border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] space-y-3">
                    <h3 className="font-sans text-lg font-bold text-slate-900 flex items-center gap-2 border-b-2 border-slate-900 pb-2">
                        <Unlock className="w-5 h-5 text-rose-600" />
                        Breaking Doors
                    </h3>
                    <p className="font-sans text-xs text-slate-700 leading-relaxed">
                        Standard guidelines for forcing open heavy door panels
                        based on Strength break checks:
                    </p>
                    <div className="bg-slate-50 p-2.5 rounded border border-slate-300 space-y-2 font-sans text-xs">
                        <div>
                            <span className="font-bold text-slate-900">
                                DC 10 or Lower:
                            </span>
                            <p className="text-slate-600">
                                Anyone can break open easily with standard
                                actions.
                            </p>
                        </div>
                        <div>
                            <span className="font-bold text-slate-900">
                                DC 11-15:
                            </span>
                            <p className="text-slate-600">
                                A strong person can break in a single try;
                                average person 1-2 tries.
                            </p>
                        </div>
                        <div>
                            <span className="font-bold text-slate-900">
                                DC 16-20:
                            </span>
                            <p className="text-slate-600">
                                Almost anyone can break open given enough
                                uninterrupted time.
                            </p>
                        </div>
                        <div>
                            <span className="font-bold text-slate-900">
                                DC 21-25:
                            </span>
                            <p className="text-slate-600">
                                Only a exceptionally strong person has a hope,
                                usually not on the first try.
                            </p>
                        </div>
                        <div>
                            <span className="font-bold text-slate-900">
                                DC 26 or Higher:
                            </span>
                            <p className="text-slate-600 font-semibold text-rose-700">
                                Virtually impossible; requires exceptional tools
                                or cybernetic enhancement.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Lock Hardware */}
                <div className="bg-white p-5 rounded-md border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] space-y-3">
                    <h3 className="font-sans text-lg font-bold text-slate-900 flex items-center gap-2 border-b-2 border-slate-900 pb-2">
                        <Lock className="w-5 h-5 text-rose-600" />
                        Secure Locks Info
                    </h3>
                    <p className="font-sans text-xs text-slate-700 leading-relaxed">
                        Hacking or bypassing locking mechanisms requires
                        professional alignment tools and electronic decoders.
                    </p>

                    <div className="bg-slate-50 p-3 rounded border border-slate-300 space-y-2 font-sans text-xs">
                        <p className="font-bold text-slate-900 flex items-center gap-1">
                            <Key className="w-4 h-4 text-rose-600" />
                            Lock Properties:
                        </p>
                        <ul className="list-disc list-inside space-y-1 text-slate-600">
                            <li>
                                <span className="font-semibold text-slate-800">
                                    Hardness:
                                </span>{' '}
                                20 per latch casing.
                            </li>
                            <li>
                                <span className="font-semibold text-slate-800">
                                    Hit Points:
                                </span>{' '}
                                30 to smash.
                            </li>
                            <li>
                                <span className="font-semibold text-slate-800">
                                    Computers/Eng DC:
                                </span>{' '}
                                Range from{' '}
                                <span className="font-bold">20 to 40</span>{' '}
                                depending on security grade.
                            </li>
                        </ul>
                    </div>

                    <div className="bg-amber-50 border border-amber-200 p-2.5 rounded font-sans text-xs">
                        <p className="font-semibold text-amber-900 flex items-center gap-1.5">
                            <Lightbulb className="w-4 h-4 text-amber-600" />
                            Lighting Fixtures Rules:
                        </p>
                        <p className="text-amber-800 mt-1 leading-relaxed">
                            Typically controlled by a wall switch, touch pad,
                            vocal sensor, or a central breaker board. Smashed
                            light fixtures have{' '}
                            <span className="font-bold text-slate-950">
                                Hardness 3, 10 HP
                            </span>
                            ; smashing requires a target hit against{' '}
                            <span className="font-bold text-slate-950">
                                DC 18
                            </span>
                            .
                        </p>
                    </div>
                </div>

                {/* Table 11-11: Core Material Hardness & HP */}
                <div className="bg-white p-5 rounded-md border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] space-y-3">
                    <h3 className="font-sans text-lg font-bold text-slate-900 flex items-center gap-2 border-b-2 border-slate-900 pb-2">
                        <Package className="w-5 h-5 text-rose-600" />
                        Table 11-11: Materials
                    </h3>
                    <p className="font-sans text-xs text-slate-700">
                        Hardness and Hit Point metrics evaluated per{' '}
                        <span className="font-bold text-slate-950">
                            inch of thickness
                        </span>
                        .
                    </p>

                    <div className="border border-slate-300 rounded overflow-hidden max-h-[295px] overflow-y-auto custom-scrollbar">
                        <table className="w-full font-mono text-[10px] text-left">
                            <thead className="bg-rose-900 text-white sticky top-0">
                                <tr>
                                    <th className="p-1 px-2 border-r border-rose-850 font-normal">
                                        Material Name
                                    </th>
                                    <th className="p-1 px-1 border-r border-rose-850 text-center font-normal">
                                        H
                                    </th>
                                    <th className="p-1 text-center font-normal">
                                        HP / in
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200">
                                {materials.map((m, idx) => (
                                    <tr
                                        key={idx}
                                        className={
                                            idx % 2 === 0
                                                ? 'bg-white'
                                                : 'bg-slate-50'
                                        }>
                                        <td className="p-1 px-2 border-r border-slate-200 font-sans text-slate-800">
                                            {m.material}
                                        </td>
                                        <td className="p-1 border-r border-slate-200 text-center font-bold text-slate-900">
                                            {m.hardness}
                                        </td>
                                        <td className="p-1 text-center text-rose-700 font-bold">
                                            {m.hp}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Structural Walls and Doors Tables */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
                {/* Table 11-9 Walls */}
                <div className="bg-white p-5 rounded-lg border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] space-y-3">
                    <h3 className="font-sans text-lg font-bold text-slate-900 flex items-center gap-2 border-b-2 border-slate-900 pb-1.5">
                        <Shield className="w-5 h-5 text-rose-600" />
                        Table 11-9: Wall Materials
                    </h3>

                    <div className="border border-slate-300 rounded overflow-hidden">
                        <table className="w-full font-mono text-[10px] text-left">
                            <thead className="bg-[#1e293b] text-white">
                                <tr>
                                    <th className="p-2 border-r border-slate-800 font-normal">
                                        Wall Type
                                    </th>
                                    <th className="p-2 border-r border-slate-800 text-center font-normal">
                                        Thickness
                                    </th>
                                    <th className="p-2 border-r border-slate-800 text-center font-normal">
                                        Break DC
                                    </th>
                                    <th className="p-2 border-r border-slate-800 text-center font-normal">
                                        Hardness
                                    </th>
                                    <th className="p-2 border-r border-slate-800 text-center font-normal">
                                        HP
                                    </th>
                                    <th className="p-2 text-center font-normal">
                                        Climb DC
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200 text-[11px]">
                                {walls.map((w, idx) => (
                                    <tr
                                        key={idx}
                                        className={
                                            idx % 2 === 0
                                                ? 'bg-white'
                                                : 'bg-slate-50'
                                        }>
                                        <td className="p-2 border-r border-slate-200 font-sans font-bold text-slate-800">
                                            {w.type}
                                        </td>
                                        <td className="p-2 border-r border-slate-200 text-center text-slate-600">
                                            {w.thickness}
                                        </td>
                                        <td className="p-2 border-r border-slate-200 text-center font-bold text-rose-700">
                                            {w.breakDc}
                                        </td>
                                        <td className="p-2 border-r border-slate-200 text-center font-bold text-slate-900">
                                            {w.hardness}
                                        </td>
                                        <td className="p-2 border-r border-slate-200 text-center text-slate-700">
                                            {w.hp}
                                        </td>
                                        <td className="p-2 text-center text-indigo-700 font-bold">
                                            {w.athleticsDc}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Table 11-10 Doors */}
                <div className="bg-white p-5 rounded-lg border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] space-y-3">
                    <h3 className="font-sans text-lg font-bold text-slate-900 flex items-center gap-2 border-b-2 border-slate-900 pb-1.5">
                        <Lock className="w-5 h-5 text-rose-600" />
                        Table 11-10: Structural Doors
                    </h3>

                    <div className="border border-slate-300 rounded overflow-hidden">
                        <table className="w-full font-mono text-[10px] text-left">
                            <thead className="bg-[#1e293b] text-white">
                                <tr>
                                    <th className="p-2 border-r border-slate-800 font-normal">
                                        Door Type
                                    </th>
                                    <th className="p-2 border-r border-slate-800 text-center font-normal">
                                        Thickness
                                    </th>
                                    <th className="p-2 border-r border-slate-800 text-center font-normal">
                                        Hardness
                                    </th>
                                    <th className="p-2 border-r border-slate-800 text-center font-normal">
                                        HP
                                    </th>
                                    <th className="p-2 border-r border-slate-800 text-center font-normal">
                                        Stuck DC
                                    </th>
                                    <th className="p-2 text-center font-normal">
                                        Locked DC
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200 text-[11px]">
                                {doors.map((d, idx) => (
                                    <tr
                                        key={idx}
                                        className={
                                            idx % 2 === 0
                                                ? 'bg-white'
                                                : 'bg-slate-50'
                                        }>
                                        <td className="p-2 border-r border-slate-200 font-sans font-bold text-slate-800">
                                            {d.type}
                                        </td>
                                        <td className="p-2 border-r border-slate-200 text-center text-slate-600">
                                            {d.thickness}
                                        </td>
                                        <td className="p-2 border-r border-slate-200 text-center font-bold text-slate-950">
                                            {d.hardness}
                                        </td>
                                        <td className="p-2 border-r border-slate-200 text-center text-slate-700">
                                            {d.hp}
                                        </td>
                                        <td className="p-2 border-r border-slate-200 text-center text-rose-600 font-bold">
                                            {d.stuckDc}
                                        </td>
                                        <td className="p-2 text-center text-rose-800 font-bold">
                                            {d.lockedDc}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p className="text-[10px] text-slate-500 italic block mt-1 leading-tight">
                        *The standard latch padlock has Hardness 20, 30 HP,
                        bypassable via engineering lockpicks.
                    </p>
                </div>
            </div>
        </div>
    )
}
