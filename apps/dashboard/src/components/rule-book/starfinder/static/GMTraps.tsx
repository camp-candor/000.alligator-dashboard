import React from 'react'
import {
    ShieldAlert,
    Eye,
    Activity,
    Zap,
    Flame,
    Cpu,
    Skull,
    AlertTriangle,
    TrendingUp,
    BookOpen,
} from 'lucide-react'

interface TrapStatRow {
    cr: string
    perception: number
    disable: number
    init: string
    ac: string
    goodSave: string
    poorSave: string
    hp: number
    attack: string
    damage: string
    saveDc: number
}

interface CoreTrapDetail {
    name: string
    cr: string
    xp: string
    type: string
    perception: string
    disable: string
    trigger: string
    reset: string
    bypass?: string
    duration?: string
    initiative?: string
    effect: string
    secondaryEffect?: string
    specs?: string
}

export default function GMTraps() {
    const matrix: TrapStatRow[] = [
        {
            cr: '1/2',
            perception: 17,
            disable: 12,
            init: '+4',
            ac: '9/13',
            goodSave: '+3',
            poorSave: '+0',
            hp: 12,
            attack: '+9',
            damage: '2d6 (7)',
            saveDc: 11,
        },
        {
            cr: '1',
            perception: 21,
            disable: 16,
            init: '+6',
            ac: '10/14',
            goodSave: '+4',
            poorSave: '+1',
            hp: 19,
            attack: '+11',
            damage: '3d6 (10)',
            saveDc: 12,
        },
        {
            cr: '2',
            perception: 23,
            disable: 18,
            init: '+7',
            ac: '12/16',
            goodSave: '+5',
            poorSave: '+2',
            hp: 25,
            attack: '+12',
            damage: '4d6 (14)',
            saveDc: 13,
        },
        {
            cr: '3',
            perception: 24,
            disable: 19,
            init: '+8',
            ac: '13/17',
            goodSave: '+6',
            poorSave: '+3',
            hp: 38,
            attack: '+13',
            damage: '6d6 (21)',
            saveDc: 14,
        },
        {
            cr: '4',
            perception: 26,
            disable: 21,
            init: '+9',
            ac: '15/19',
            goodSave: '+7',
            poorSave: '+4',
            hp: 50,
            attack: '+14',
            damage: '4d10+2 (24)',
            saveDc: 15,
        },
        {
            cr: '5',
            perception: 27,
            disable: 22,
            init: '+10',
            ac: '16/20',
            goodSave: '+8',
            poorSave: '+5',
            hp: 69,
            attack: '+15',
            damage: '4d12+4 (30)',
            saveDc: 15,
        },
        {
            cr: '6',
            perception: 29,
            disable: 24,
            init: '+11',
            ac: '17/21',
            goodSave: '+9',
            poorSave: '+6',
            hp: 88,
            attack: '+17',
            damage: '6d12 (39)',
            saveDc: 16,
        },
        {
            cr: '7',
            perception: 30,
            disable: 25,
            init: '+12',
            ac: '18/22',
            goodSave: '+10',
            poorSave: '+7',
            hp: 107,
            attack: '+19',
            damage: '8d10 (44)',
            saveDc: 17,
        },
        {
            cr: '8',
            perception: 32,
            disable: 27,
            init: '+14',
            ac: '19/23',
            goodSave: '+11',
            poorSave: '+8',
            hp: 125,
            attack: '+20',
            damage: '8d12 (52)',
            saveDc: 18,
        },
        {
            cr: '9',
            perception: 33,
            disable: 28,
            init: '+15',
            ac: '21/25',
            goodSave: '+12',
            poorSave: '+9',
            hp: 144,
            attack: '+22',
            damage: '10d10+5 (60)',
            saveDc: 18,
        },
        {
            cr: '10',
            perception: 35,
            disable: 30,
            init: '+16',
            ac: '22/26',
            goodSave: '+13',
            poorSave: '+10',
            hp: 163,
            attack: '+23',
            damage: '10d12 (65)',
            saveDc: 19,
        },
        {
            cr: '11',
            perception: 36,
            disable: 31,
            init: '+17',
            ac: '23/27',
            goodSave: '+14',
            poorSave: '+11',
            hp: 181,
            attack: '+24',
            damage: '12d12 (78)',
            saveDc: 20,
        },
        {
            cr: '12',
            perception: 38,
            disable: 31,
            init: '+19',
            ac: '25/29',
            goodSave: '+15',
            poorSave: '+12',
            hp: 200,
            attack: '+27',
            damage: '12d12+5 (83)',
            saveDc: 21,
        },
        {
            cr: '13',
            perception: 39,
            disable: 34,
            init: '+20',
            ac: '26/30',
            goodSave: '+16',
            poorSave: '+13',
            hp: 225,
            attack: '+28',
            damage: '14d12 (91)',
            saveDc: 21,
        },
        {
            cr: '14',
            perception: 41,
            disable: 36,
            init: '+21',
            ac: '27/31',
            goodSave: '+17',
            poorSave: '+14',
            hp: 250,
            attack: '+29',
            damage: '14d12+7 (98)',
            saveDc: 22,
        },
        {
            cr: '15',
            perception: 42,
            disable: 37,
            init: '+22',
            ac: '28/32',
            goodSave: '+18',
            poorSave: '+15',
            hp: 275,
            attack: '+30',
            damage: '14d12+15 (106)',
            saveDc: 23,
        },
        {
            cr: '16',
            perception: 44,
            disable: 39,
            init: '+23',
            ac: '29/33',
            goodSave: '+19',
            poorSave: '+16',
            hp: 300,
            attack: '+31',
            damage: '16d12+15 (119)',
            saveDc: 24,
        },
        {
            cr: '17',
            perception: 45,
            disable: 40,
            init: '+24',
            ac: '30/34',
            goodSave: '+20',
            poorSave: '+17',
            hp: 338,
            attack: '+32',
            damage: '16d12+30 (134)',
            saveDc: 24,
        },
        {
            cr: '18',
            perception: 47,
            disable: 42,
            init: '+26',
            ac: '31/35',
            goodSave: '+21',
            poorSave: '+18',
            hp: 375,
            attack: '+33',
            damage: '16d12+45 (149)',
            saveDc: 25,
        },
        {
            cr: '19',
            perception: 48,
            disable: 43,
            init: '+27',
            ac: '32/36',
            goodSave: '+22',
            poorSave: '+19',
            hp: 413,
            attack: '+34',
            damage: '16d12+60 (164)',
            saveDc: 26,
        },
        {
            cr: '20',
            perception: 50,
            disable: 45,
            init: '+28',
            ac: '34/38',
            goodSave: '+23',
            poorSave: '+20',
            hp: 463,
            attack: '+35',
            damage: '16d12+75 (179)',
            saveDc: 27,
        },
    ]

    const trapDetails: CoreTrapDetail[] = [
        {
            name: 'Pit Trap',
            cr: '1/2',
            xp: '200',
            type: 'Analog',
            perception: 'DC 17',
            disable: 'Engineering DC 12 (open trapdoor) or DC 18 (jam closed)',
            trigger: 'Location (10-ft. square floor panel)',
            reset: 'Manual',
            effect: '20-ft.-deep pit (2d6 falling damage); Reflex DC 11 avoids; multiple targets (all creatures in a 10-ft. square).',
        },
        {
            name: 'Laser Blast Trap',
            cr: '1',
            xp: '400',
            type: 'Technological',
            perception: 'DC 21',
            disable: 'Engineering DC 15 (disable motion sensors)',
            trigger: 'Proximity (motion sensor, 5 ft.)',
            reset: '1 minute',
            effect: 'Laser beam +11 ranged (3d6+1 Fire damage)',
        },
        {
            name: 'Jolting Console Trap',
            cr: '3',
            xp: '800',
            type: 'Technological',
            perception: 'DC 24',
            disable: 'Engineering DC 19 (disable shock plates)',
            trigger: 'Touch',
            reset: 'Immediate',
            bypass: 'Wireless key card reader (Computers DC 19)',
            effect: 'Arc of electricity (6d6 Electricity damage); Reflex DC 14 half.',
        },
        {
            name: 'Trash Compactor Trap',
            cr: '5',
            xp: '1,600',
            type: 'Technological',
            perception: 'DC 27',
            disable:
                'Engineering DC 19 (disable compaction for 1 round) or DC 25 (force exit doors open)',
            trigger: 'Location (entering containment room)',
            initiative: '+10',
            duration: '7 rounds',
            reset: '1 minute',
            effect: 'Initial: 60-ft. steep drop chute (3d6 falling, Reflex DC 18 avoids, multiple targets).',
            secondaryEffect:
                'Compaction: Crushing walls compress 10 ft. per round (Inflicts 2d6 Bludgeoning in round 1, progresses to 8d6 in round 2, and 32d6 in round 3; Reflex DC 15 half).',
            specs: 'EAC 14, KAC 20, Hardness 20, 69 HP',
        },
        {
            name: 'Mind Spores Trap',
            cr: '6',
            xp: '2,400',
            type: 'Hybrid',
            perception: 'DC 29',
            disable:
                'Engineering DC 24 (jam vent nozzles) or Mysticism DC 24 (neutralize magic spores)',
            trigger: 'Location (opening security vault)',
            reset: '1 hour',
            effect: 'Inhaled toxic spores (-4 penalty to Intelligence, Wisdom, and Charisma checks, skill checks, and saving throws for 1d4 hours); Will DC 16 negates; multiple targets (all creatures in a 30-ft. cone).',
        },
        {
            name: "Hacker's Curse Trap",
            cr: '7',
            xp: '3,200',
            type: 'Hybrid',
            perception: 'DC 30',
            disable:
                'Computers DC 25 (rewrite malicious code) or Mysticism DC 25 (dispel magical curse)',
            trigger: 'Touch (accessing infected server bank)',
            reset: '1 minute',
            effect: 'Digital Curse: Hacked technology items bestow a curse (-4 penalty to attack rolls, AC, and skill checks for 1d4 hours unless passing a Computers check DC 35 to purge); Will DC 17 negates; multiple targets (all technology systems and users within 60 ft.).',
        },
        {
            name: 'Explosive Detonation Trap',
            cr: '9',
            xp: '6,400',
            type: 'Technological',
            perception: 'DC 33',
            disable: 'Engineering DC 28 (defuse hidden thermal cell link)',
            trigger: 'Proximity (thermal sensor, 5 ft.)',
            reset: 'None (consumed)',
            effect: 'Explosion of shrapnel (8d12 Fire damage); Reflex DC 18 half; multiple targets (all creatures in a 20-ft. radius).',
        },
        {
            name: 'Nanoflechette Launcher Trap',
            cr: '11',
            xp: '12,800',
            type: 'Technological',
            perception: 'DC 36',
            disable:
                'Engineering DC 29 (malfunction dispenser) or DC 35 (override targeting matrix)',
            trigger: 'Location (entering secure hallway)',
            initiative: '+17',
            duration: '10 rounds',
            reset: '1 minute',
            effect: 'Wall nozzles spray flechettes +25 ranged (6d12 Piercing damage); multiple targets (all targets in target corridor).',
            specs: 'EAC 23, KAC 27, Fort +14, Ref +11, Hardness 10, 40 HP (closing individual nozzles reduces damage by 1d12 per nozzle closed).',
        },
        {
            name: 'Obedience Implant Trap',
            cr: '12',
            xp: '19,200',
            type: 'Hybrid',
            perception: 'DC 38',
            disable:
                'Engineering DC 33 (disassemble syringe launcher) or Mysticism DC 33 (dispel enchantment rune)',
            trigger: 'Proximity (visual scanner, 10 ft.)',
            reset: 'Manual',
            effect: 'Pneumatic needle +27 melee (3d6+10 Piercing damage plus dominate person effect, Will DC 21 negates).',
        },
        {
            name: 'Disintegration Chamber Trap',
            cr: '14',
            xp: '38,400',
            type: 'Technological',
            perception: 'DC 41',
            disable:
                'Engineering DC 36 (scramble focal focusing crystal lenses)',
            trigger: 'Location (stepping into decontamination tube)',
            reset: '1 minute',
            effect: 'Intense disintegration beam (Deals 14d12 Force damage; Fortitude DC 22 reduces damage to 4d12; onset delay 1 round; multiple targets).',
        },
        {
            name: 'Soul Upload Trap',
            cr: '17',
            xp: '102,400',
            type: 'Hybrid',
            perception: 'DC 45',
            disable:
                'Computers DC 45 (intercept digitization script) or Mysticism DC 40 (sever spiritual capture anchor)',
            trigger: 'Location (crossing biometric gateway)',
            reset: 'Immediate',
            effect: "Neural Extraction: Instantly digitizes and extracts the creature's soul, transferring it into an on-board memory core module (Creature dies immediately; Will DC 24 negates; onset delay 1 minute).",
        },
    ]

    return (
        <div className="bg-amber-50/40 p-6 rounded-lg border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-6">
            {/* Title Header */}
            <div className="border-b-4 border-slate-900 pb-4">
                <div className="flex items-center gap-2 text-red-700">
                    <ShieldAlert className="w-6 h-6 animate-pulse" />
                    <span className="font-mono text-xs font-bold tracking-widest bg-red-200 px-2 py-0.5 rounded border border-slate-900">
                        SECTION 04 / TRAPS COMPENDIUM
                    </span>
                </div>
                <h2 className="font-sans text-3xl font-black text-slate-900 tracking-tight mt-1">
                    TRAP DESIGNING & STATISTICS MATRIX
                </h2>
                <p className="font-sans text-sm text-slate-700 mt-1">
                    Complete planning metrics for mechanical, technological, and
                    hybrid security systems. Ref: Corebook Pag. 410-413.
                </p>
            </div>

            {/* Grid: Matrix Summary Table + Specs Decoders */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
                {/* Table 11-14: Trap Statistics Matrix - Left Column (Stretches across 2 cols) */}
                <div className="bg-white p-5 rounded-md border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] space-y-3 xl:col-span-2">
                    <div className="flex justify-between items-center border-b-2 border-slate-900 pb-2">
                        <h3 className="font-sans text-lg font-bold text-slate-900 flex items-center gap-2">
                            <Activity className="w-5 h-5 text-red-600" />
                            Table 11-14: Structural Trap Designing Matrix
                        </h3>
                        <span className="font-mono text-xs font-bold bg-red-100 text-red-700 px-2 py-0.5 border border-slate-900 rounded">
                            CR 1/2 to 20
                        </span>
                    </div>
                    <p className="font-sans text-xs text-slate-700">
                        Design stats by challenge rating. Hardness of the
                        components equals 2x the CR; HP scales directly with
                        materials chosen.
                    </p>

                    <div className="border border-slate-300 rounded overflow-hidden">
                        <table className="w-full font-mono text-[10px] text-left">
                            <thead className="bg-[#1e293b] text-white">
                                <tr>
                                    <th className="p-1 px-1.5 border-r border-slate-800 font-normal">
                                        CR
                                    </th>
                                    <th className="p-1 px-1.5 border-r border-slate-800 font-normal">
                                        Percep
                                    </th>
                                    <th className="p-1 px-1.5 border-r border-slate-800 font-normal">
                                        Disable
                                    </th>
                                    <th className="p-1 px-1.5 border-r border-slate-800 font-normal">
                                        Init
                                    </th>
                                    <th className="p-1 px-1.5 border-r border-slate-800 font-normal">
                                        EAC/KAC
                                    </th>
                                    <th className="p-1 px-1.5 border-r border-slate-800 font-normal">
                                        Saves (G/P)
                                    </th>
                                    <th className="p-1 px-1.5 border-r border-slate-800 font-normal">
                                        HP
                                    </th>
                                    <th className="p-1 px-1.5 border-r border-slate-800 font-normal">
                                        Atk
                                    </th>
                                    <th className="p-1 px-1.5 border-r border-slate-800 font-normal">
                                        Damage (Avg)
                                    </th>
                                    <th className="p-1 font-normal text-center">
                                        Save DC
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200">
                                {matrix.map((row, idx) => (
                                    <tr
                                        key={idx}
                                        className={
                                            idx % 2 === 0
                                                ? 'bg-white'
                                                : 'bg-slate-50'
                                        }>
                                        <td className="p-1 px-1.5 border-r border-slate-200 font-bold text-slate-900">
                                            {row.cr}
                                        </td>
                                        <td className="p-1 px-1.5 border-r border-slate-200 text-slate-700 font-semibold">
                                            {row.perception}
                                        </td>
                                        <td className="p-1 px-1.5 border-r border-slate-200 text-slate-700">
                                            {row.disable}
                                        </td>
                                        <td className="p-1 px-1.5 border-r border-slate-200 text-slate-500">
                                            {row.init}
                                        </td>
                                        <td className="p-1 px-1.5 border-r border-slate-200 text-slate-600">
                                            {row.ac}
                                        </td>
                                        <td className="p-1 px-1.5 border-r border-slate-200 text-slate-500">
                                            {row.goodSave} / {row.poorSave}
                                        </td>
                                        <td className="p-1 px-1.5 border-r border-slate-200 text-slate-700 font-semibold">
                                            {row.hp}
                                        </td>
                                        <td className="p-1 px-1.5 border-r border-slate-200 text-red-600 font-bold">
                                            {row.attack}
                                        </td>
                                        <td className="p-1 px-1.5 border-r border-slate-200 text-rose-700 font-medium">
                                            {row.damage}
                                        </td>
                                        <td className="p-1 text-center font-bold text-indigo-700">
                                            {row.saveDc}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Trap Elements breakdown - Right Column */}
                <div className="bg-white p-5 rounded-md border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] space-y-3 font-sans text-xs">
                    <h3 className="font-sans text-lg font-bold text-slate-900 flex items-center gap-2 border-b-2 border-slate-900 pb-2">
                        <TrendingUp className="w-5 h-5 text-red-600" />
                        Anatomy of a Starfinder Trap
                    </h3>
                    <p className="text-slate-600 leading-relaxed">
                        Every trap is fully defined by several properties to
                        allow seamless integration into exploration turns:
                    </p>

                    <div className="space-y-2 text-slate-700">
                        <div>
                            <span className="font-bold text-slate-950 uppercase text-[10px]">
                                Type:
                            </span>
                            <p className="pl-2">
                                Analog (mechanical leverage) or Technological
                                (sensors, electronic triggers). Can also be
                                complex Hybrid systems incorporating magical
                                signatures.
                            </p>
                        </div>
                        <div className="border-t border-slate-200 pt-1.5">
                            <span className="font-bold text-slate-950 uppercase text-[10px]">
                                Tigger Conditions:
                            </span>
                            <p className="pl-2">
                                Location-based (stepping on pressure plates),
                                Proximity-based (visual, audio, thermal,
                                infared), or direct Touch triggers (interacting
                                with consoles).
                            </p>
                        </div>
                        <div className="border-t border-slate-200 pt-1.5">
                            <span className="font-bold text-slate-950 uppercase text-[10px]">
                                Bypass Keys:
                            </span>
                            <p className="pl-2">
                                Specific codes, digital credentials, keycards,
                                or physical keyholes which allow friendly crew
                                to wander safely without triggering active
                                sensors.
                            </p>
                        </div>
                        <div className="border-t border-slate-200 pt-1.5">
                            <span className="font-bold text-slate-950 uppercase text-[10px]">
                                Stats and Defenses:
                            </span>
                            <p className="pl-2">
                                Traps that can be attacked have armor classes
                                (EAC and KAC), Saving Throws, and total Hit
                                Points before they break, alongside a hard
                                component hardness index.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* The 11 Detailed Traps Compendium */}
            <div className="bg-white p-5 rounded-lg border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] space-y-4">
                <h3 className="font-sans text-xl font-black text-slate-900 border-b-2 border-slate-900 pb-2">
                    REPRESENTATIVE THREAT ARCHIVE: THE 11 CORE TRAPS
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {trapDetails.map((trap, idx) => (
                        <div
                            key={idx}
                            className="bg-slate-50 p-4 rounded-md border-2 border-slate-900 relative flex flex-col justify-between">
                            <div className="space-y-2">
                                <div className="flex items-center justify-between border-b border-slate-350 pb-1.5">
                                    <h4 className="font-sans text-base font-extrabold text-slate-900">
                                        {trap.name}
                                    </h4>
                                    <span className="font-mono text-xs bg-red-100 text-red-800 font-bold px-2 py-0.5 rounded border border-slate-900">
                                        CR {trap.cr}
                                    </span>
                                </div>

                                <div className="font-mono text-[11px] text-slate-700 space-y-1">
                                    <p>
                                        <span className="font-bold text-slate-900">
                                            XP Reward:
                                        </span>{' '}
                                        {trap.xp}
                                    </p>
                                    <p>
                                        <span className="font-bold text-slate-900">
                                            System Type:
                                        </span>{' '}
                                        {trap.type}
                                    </p>
                                    <p>
                                        <span className="font-bold text-slate-900">
                                            Perception DC:
                                        </span>{' '}
                                        {trap.perception}
                                    </p>
                                    <p>
                                        <span className="font-bold text-slate-900">
                                            Disable Check:
                                        </span>{' '}
                                        <span className="text-slate-800">
                                            {trap.disable}
                                        </span>
                                    </p>
                                    <p>
                                        <span className="font-bold text-slate-900">
                                            Trigger:
                                        </span>{' '}
                                        {trap.trigger}
                                    </p>
                                    {trap.bypass && (
                                        <p>
                                            <span className="font-bold text-indigo-700">
                                                Bypass:
                                            </span>{' '}
                                            {trap.bypass}
                                        </p>
                                    )}
                                    {trap.initiative && (
                                        <p>
                                            <span className="font-bold text-slate-950">
                                                Initiative:
                                            </span>{' '}
                                            {trap.initiative}
                                        </p>
                                    )}
                                    {trap.duration && (
                                        <p>
                                            <span className="font-bold text-slate-950">
                                                Duration:
                                            </span>{' '}
                                            {trap.duration}
                                        </p>
                                    )}
                                    <p>
                                        <span className="font-bold text-slate-900">
                                            Reset Interval:
                                        </span>{' '}
                                        {trap.reset}
                                    </p>
                                </div>

                                <div className="bg-white p-2 border border-slate-300 rounded text-xs font-sans text-slate-700 space-y-1">
                                    <p className="font-bold text-slate-950 flex items-center gap-1">
                                        <Zap className="w-3.5 h-3.5 text-amber-500" />
                                        Trap Effect:
                                    </p>
                                    <p className="leading-relaxed text-[11px]">
                                        {trap.effect}
                                    </p>
                                    {trap.secondaryEffect && (
                                        <div className="border-t border-slate-100 pt-1 mt-1 text-[11px]">
                                            <p className="font-bold text-slate-900">
                                                Secondary Wall Phase:
                                            </p>
                                            <p className="leading-relaxed">
                                                {trap.secondaryEffect}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {trap.specs && (
                                <div className="mt-2 text-[10px] font-mono text-slate-500 text-right uppercase border-t border-slate-200 pt-1">
                                    {trap.specs}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
