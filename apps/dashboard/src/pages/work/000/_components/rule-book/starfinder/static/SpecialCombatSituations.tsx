import React from 'react'
import {
    Wind,
    Activity,
    MapPin,
    ShieldAlert,
    Skull,
    Zap,
    Clock,
    Heart,
    Compass,
    AlertTriangle,
    TrendingUp,
    Info,
} from 'lucide-react'

// Table: Aerial Combat Reference Modifiers
const AERIAL_COMBAT_DATA = [
    {
        check: 'Trivial Gusts / Light Breeze',
        dc: 'No Acrobatics required',
        penalty: 'None',
        notes: 'Standard stable conditions. Ideal flight pathing.',
    },
    {
        check: 'Moderate Winds (11-20 mph)',
        dc: 'DC 15 Acrobatics to stay aligned',
        penalty: '-2 on Ranged Attacks',
        notes: 'Minor drift; flyer must maintain active grip vectors.',
    },
    {
        check: 'Strong Winds (21-30 mph)',
        dc: 'DC 20 Acrobatics to stay aloft',
        penalty: '-4 on Ranged and Melee',
        notes: 'Stall dangers. Failure forces 10-ft altitude drop.',
    },
    {
        check: 'Taking Damage While Flying',
        dc: 'Acrobatics DC 10 or Damage Dealt (highest)',
        penalty: 'Immediate loss of 15 ft of altitude',
        notes: 'Stun waves force stabilizers offline. Fail by 5+ causes a full stall.',
    },
    {
        check: 'Clumsy Maneuverability Tiers',
        dc: 'Acrobatics skill checks take -8',
        penalty: 'No hovering without Perfect/Average tools',
        notes: 'Standard bulky heavy gear configurations or thick wings.',
    },
]

// Table: Mounted Combat Actions and Survivals
const MOUNTED_COMBAT_DATA = [
    {
        action: 'Mount or Dismount Creature',
        actionType: 'Standard Action',
        survivalDC: 'Survival DC 20 (as Move Action)',
        effect: 'Mounting physically joins you and your beast. Success on Survival lets you mount as a move action to save economy.',
    },
    {
        action: 'Control Mount in Active Fire',
        actionType: 'Move Action',
        survivalDC: 'Survival DC 15',
        effect: 'Required each round your mount is under fire or combat tension. Failure forces mount to make raw random sprint.',
    },
    {
        action: 'Melee Attacking While Mounted',
        actionType: 'Attack Action',
        survivalDC: '--',
        effect: 'Single attack allowed if mount moves normal speed. Mount double-moving or running inflicts a severe **-4 attack penalty**.',
    },
    {
        action: 'Ranged Attacking While Mounted',
        actionType: 'Attack Action',
        survivalDC: '--',
        effect: 'Full accuracy at normal speed. Mount double-moving or running triggers **-4 penalty** on all ranged rolls.',
    },
    {
        action: 'Leap for cover behind mount',
        actionType: 'Reaction',
        survivalDC: 'Survival DC 15',
        effect: 'Use mount as physical shield layer. Success awards standard **Cover (+4 AC, +2 Reflex)** against a single targeted blast.',
    },
]

// Table: Underwater Combat Weapon Physics
const UNDERWATER_COMBAT_WEAPONS = [
    {
        weaponType: 'Slashing & Bludgeoning Melee',
        modifier: '-2 Attack Roll Penalty // Half Damage',
        exception:
            'Normal attacks if you have Natural Swim Speed or weighted heavy anchors',
        specs: 'Physics of water drag absorbs momentum of wide swings. Spear-slashes fail.',
    },
    {
        weaponType: 'Piercing Melee',
        modifier: 'No Penalty // Full Damage',
        exception: 'None',
        specs: 'Linear stabbing paths bypass dense fluid resistance. Tridents are dominant.',
    },
    {
        weaponType: 'Thrown & Standard Ranged',
        modifier: '-2 Attack for every 5 feet of travel',
        exception: 'Halved range increments apply',
        specs: 'Water slows bullets or throwing blocks instantly. Laser fire is capped by steam.',
    },
    {
        weaponType: 'Laser Weapons',
        modifier: 'Half Damage // Halved range increment',
        exception: 'Blocked entirely if steam bubbles build',
        specs: 'High-temperature light beams boil surrounding fluid, forming massive scattering shields.',
    },
]

export default function SpecialCombatSituations() {
    return (
        <div
            className="border-4 border-double border-amber-950 p-4 sm:p-6 bg-[#fffefc] shadow-[4px_4px_0px_rgba(245,158,11,1)] flex flex-col gap-6 text-neutral-900 mt-6"
            id="special-combat-situations-container">
            {/* SECTION HEADER */}
            <div className="border-b-4 border-amber-900 pb-4 flex justify-between items-start font-sans">
                <div className="flex flex-col gap-1">
                    <span className="text-amber-800 text-[10px] font-mono font-black tracking-widest uppercase block">
                        OFFWORLD OPERATIONS // CHAPTER 8 (PAGES 272 - 275)
                    </span>
                    <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight text-amber-955">
                        SPECIAL COMBAT SITUATIONS & DYNAMIC HAZARDS
                    </h3>
                </div>
                <div className="bg-amber-50 border border-amber-800 px-3 py-1 text-amber-850 shrink-0 font-mono text-sm font-black shadow-sm uppercase">
                    HAZARD FILES
                </div>
            </div>

            <p className="font-serif italic text-xs md:text-sm text-neutral-850 bg-[#faf6ee] border-l-4 border-amber-600 p-4 leading-relaxed mt-[-4px]">
                Offworld operating theatres present unique physical parameters.
                Combatants navigating coordinates through high winds, riding
                native galactic beasts, sinking inside dense aquatic levels, or
                drifting in zero gravity must align their tactical maneuvers
                under these special combat mechanical parameters.
            </p>

            {/* TWO COLUMN GRID: AERIAL & MOUNTED COMBAT */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* PANEL 1: AERIAL COMBAT LAWS */}
                <div className="border border-amber-950/20 bg-white p-4 rounded-xs shadow-xs flex flex-col gap-3">
                    <h4 className="font-sans font-black text-xs text-amber-955 uppercase tracking-widest border-b border-amber-900 pb-1.5 flex items-center gap-1.5">
                        <Wind className="w-4 h-4 text-amber-800" /> AERIAL
                        COMBAT & AIRBORNE TRAJECTORIES
                    </h4>
                    <p className="font-serif text-[11.5px] leading-relaxed text-neutral-700">
                        Flying characters operate in three dimensions, making
                        physical balancing checks mandatory during wind friction
                        anomalies or incoming fire:
                    </p>
                    <div className="flex flex-col gap-3">
                        <ul className="list-disc pl-4 text-[11px] text-neutral-600 flex flex-col gap-1.5 font-sans leading-normal">
                            <li>
                                <strong>Maneuverability Constraints:</strong>{' '}
                                Rated as Clumsy (-8 check), Average (+1 check),
                                or Perfect (+8 check to Acrobatics). Clumsy
                                flyers fail turns less than 90 degrees and
                                cannot perform stationery hovers.
                            </li>
                            <li>
                                <strong>Stalling Failures:</strong> Undergoing
                                severe wind turbulence or landing critical hits
                                triggers stall thresholds. Stalled characters
                                fall instantly.
                            </li>
                            <li>
                                <strong>Falling Speeds:</strong> Falls consume
                                **500 feet inside the first combat round** and
                                **1,000 feet in each subsequent round**.
                                Physical kinetic impact deals{' '}
                                <code>1d6 bludgeoning damage</code> per 10 feet
                                of altitude lost (max 20d6).
                            </li>
                            <li>
                                <strong>Weight Encumbrance Limits:</strong>{' '}
                                Encumbered or overburdened characters lose
                                flight potentials immediately, rendering active
                                flight spell grids depleted or engines jammed.
                            </li>
                        </ul>

                        {/* Table: Aerial Wind Matrices */}
                        <div className="border border-amber-950/30 rounded-xs overflow-hidden mt-1 font-sans">
                            <table className="w-full text-left text-[11px] border-collapse">
                                <thead>
                                    <tr className="bg-amber-50/50 border-b border-amber-950 font-mono text-[8px] font-bold uppercase text-amber-900">
                                        <th className="p-1.5 border-r border-amber-950/15 w-1/3">
                                            WIND / DAMAGE CHECK
                                        </th>
                                        <th className="p-1.5 border-r border-amber-950/15 text-center">
                                            SKILL DIFFICULTY
                                        </th>
                                        <th className="p-1.5 text-center">
                                            TACTICAL PENALTY
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="font-mono text-[10px] divide-y divide-amber-950/15 leading-tight">
                                    {AERIAL_COMBAT_DATA.map((ar, idx) => (
                                        <tr
                                            key={idx}
                                            className="hover:bg-amber-50/5">
                                            <td className="p-1.5 border-r border-amber-950/15 font-sans font-bold text-neutral-850 leading-tight">
                                                {ar.check}
                                            </td>
                                            <td className="p-1.5 border-r border-amber-950/15 text-center font-bold text-amber-900">
                                                {ar.dc}
                                            </td>
                                            <td className="p-1.5 text-center font-sans text-red-900 font-bold leading-normal">
                                                {ar.penalty}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* PANEL 2: MOUNTED COMBAT MECHANICS */}
                <div className="border border-amber-950/20 bg-white p-4 rounded-xs shadow-xs flex flex-col gap-3">
                    <h4 className="font-sans font-black text-xs text-amber-955 uppercase tracking-widest border-b border-amber-900 pb-1.5 flex items-center gap-1.5">
                        <Activity className="w-4 h-4 text-amber-800" /> MOUNTED
                        COMBAT & BEAST COMMANDS
                    </h4>
                    <p className="font-serif text-[11.5px] leading-relaxed text-neutral-700">
                        Controlling a biological coordinate system (a mount)
                        demands constant focus, risking tactical shifts if
                        enemies open direct suppressive fire:
                    </p>
                    <div className="flex flex-col gap-3">
                        <ul className="list-disc pl-4 text-[11px] text-neutral-600 flex flex-col gap-1.5 font-sans leading-normal">
                            <li>
                                <strong>Shared Position Bounds:</strong>{' '}
                                Mounting merges player and creature coordinates.
                                Both occupy the mount's larger grid space. All
                                physical movement uses the mount's speed rate.
                            </li>
                            <li>
                                <strong>Mounted Combat Feat Bonus:</strong>{' '}
                                Lacking the Mounted Combat training feat
                                prevents adding personal checks to horse/beast
                                armor ratings during hostile fire.
                            </li>
                            <li>
                                <strong>The Panic Reaction:</strong> If your
                                mount takes damage and you fail your active
                                Survival checks, it immediately expends its next
                                action in a random direction away from danger.
                            </li>
                            <li>
                                <strong>Ranged Recoil Handling:</strong> Firing
                                heavy projectiles while on a galloping beast
                                drops trajectory math indices sharply, requiring
                                brace rigs to cancel penalties.
                            </li>
                        </ul>

                        {/* Table: Mounted Actions */}
                        <div className="border border-amber-950/30 rounded-xs overflow-hidden mt-1 font-sans">
                            <table className="w-full text-left text-[11px] border-collapse">
                                <thead>
                                    <tr className="bg-amber-50/50 border-b border-amber-950 font-mono text-[8px] font-bold uppercase text-amber-900">
                                        <th className="p-1.5 border-r border-amber-950/15 w-1/3">
                                            ACTION TYPE
                                        </th>
                                        <th className="p-1.5 border-r border-amber-950/15 text-center">
                                            RECOGNIZED EXECUTION
                                        </th>
                                        <th className="p-1.5 text-center">
                                            SURVIVAL DC
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="font-mono text-[10px] divide-y divide-amber-950/15 leading-tight">
                                    {MOUNTED_COMBAT_DATA.map((md, idx) => (
                                        <tr
                                            key={idx}
                                            className="hover:bg-amber-50/5">
                                            <td className="p-1.5 border-r border-amber-950/15 font-sans font-bold text-neutral-850 leading-tight">
                                                {md.action}
                                            </td>
                                            <td className="p-1.5 border-r border-amber-950/15 text-center font-bold text-neutral-605 font-sans leading-tight">
                                                {md.actionType}
                                            </td>
                                            <td className="p-1.5 text-center text-amber-950 font-bold bg-amber-50/10">
                                                {md.survivalDC}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            {/* PANEL 3: UNDERWATER COMBAT */}
            <div className="border border-blue-900/20 bg-white p-4 rounded-xs shadow-xs flex flex-col gap-3">
                <h4 className="font-sans font-black text-xs text-blue-955 uppercase tracking-widest border-b border-blue-900 pb-1.5 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-blue-800" /> UNDERWATER
                    FLUID COMBAT & WEAPON PHYSICS
                </h4>
                <p className="font-serif text-[11.5px] leading-relaxed text-neutral-700">
                    Heavy water densities wrap physical combat in immense
                    friction drag, mutating kinetic velocities and completely
                    blocking standard electrical discharge arcs:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                    <div className="md:col-span-4 flex flex-col gap-2.5 font-serif text-[11px] text-neutral-650 leading-relaxed pr-2 border-r border-dashed border-blue-950/10">
                        <div className="p-2.5 bg-blue-50/20 border border-blue-150 rounded-xs">
                            <strong className="font-sans font-black uppercase text-[10px] text-blue-950 block">
                                UNDERWATER DROWNING CLOCKS:
                            </strong>
                            <p className="leading-snug mt-0.5 text-neutral-700">
                                You can hold your breath for exactly{' '}
                                <code>2x your Constitution score</code> in
                                combat rounds. After this threshold, you must
                                succeed at a{' '}
                                <strong>
                                    Constitution Check each round (DC 10 + 1 per
                                    previous check)
                                </strong>
                                . Failure causes you to begin drowning
                                immediately: zero HP, unconscious, with death
                                occurring scheduled next round.
                            </p>
                        </div>
                        <div className="p-2.5 bg-blue-50/20 border border-blue-150 rounded-xs">
                            <strong className="font-sans font-black uppercase text-[10px] text-blue-950 block">
                                BUOYANCY GRAV-PULLS:
                            </strong>
                            <p className="leading-snug mt-0.5 text-neutral-700">
                                Floating or sinking is governed by your
                                equipment bulk. Heavy metal plate armor sinks
                                characters to the bottom depths, treating seabed
                                movement coordinates fully as{' '}
                                <strong>Difficult Terrain</strong>.
                            </p>
                        </div>
                    </div>

                    <div className="md:col-span-8 flex flex-col gap-3 font-sans text-xs">
                        <span className="font-black text-[9px] uppercase text-blue-900 border-b border-blue-50 pb-1 mb-1 block tracking-wider">
                            WEAPON ACTION & COLLISION TABLES (PAGE 273)
                        </span>
                        <div className="border border-blue-950 bg-white rounded-xs overflow-hidden">
                            <table className="w-full text-left text-[11px] border-collapse font-sans">
                                <thead>
                                    <tr className="bg-blue-50/40 border-b border-blue-950 font-mono text-[8px] font-bold uppercase text-blue-900">
                                        <th className="p-2 border-r border-blue-950/25">
                                            WEAPON CLASSIFICATION
                                        </th>
                                        <th className="p-2 border-r border-blue-950/25 text-center">
                                            TACTICAL MODIFIER
                                        </th>
                                        <th className="p-2 border-r border-blue-950/25 text-center">
                                            EXCEPTIONS
                                        </th>
                                        <th className="p-2">
                                            PHYSICS EXPLANATION
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="font-mono text-[10.5px] divide-y divide-blue-955/15 leading-tight">
                                    {UNDERWATER_COMBAT_WEAPONS.map(
                                        (uw, idx) => (
                                            <tr
                                                key={idx}
                                                className="hover:bg-blue-50/10">
                                                <td className="p-1.5 border-r border-blue-950/15 font-sans font-bold text-blue-950 leading-tight">
                                                    {uw.weaponType}
                                                </td>
                                                <td className="p-1.5 border-r border-blue-950/15 text-center font-bold text-red-900 leading-normal">
                                                    {uw.modifier}
                                                </td>
                                                <td className="p-1.5 border-r border-blue-950/15 text-center font-sans text-[11px] font-bold text-neutral-600 leading-snug">
                                                    {uw.exception}
                                                </td>
                                                <td className="p-1.5 font-serif text-neutral-550 text-[10.5px] leading-snug pr-1.5">
                                                    {uw.specs}
                                                </td>
                                            </tr>
                                        ),
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            {/* PANEL 4: ZERO-GRAVITY COMBAT */}
            <div className="border border-amber-950/20 bg-white p-4 rounded-xs shadow-xs flex flex-col gap-3">
                <h4 className="font-sans font-black text-xs text-amber-955 uppercase tracking-widest border-b border-amber-900 pb-1.5 flex items-center gap-1.5">
                    <Zap className="w-4 h-4 text-amber-800" /> ZERO-GRAVITY LAWS
                    & RECOIL GEOMETRY
                </h4>
                <p className="font-serif text-[11.5px] leading-relaxed text-neutral-700">
                    In zero-G voids, typical movement coordinates fail. Without
                    solid ground pushing back, physical recoil forces and
                    unchecked kinetic momentum govern position shifts:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-serif text-xs leading-relaxed text-neutral-800">
                    <div className="flex flex-col gap-2 p-3 bg-amber-50/15 border border-amber-100 rounded-sm">
                        <span className="font-sans font-black uppercase text-[10px] text-amber-950 border-b border-amber-100 pb-1 block tracking-wider flex items-center gap-1">
                            <Compass className="w-3.5 h-3.5 text-amber-700" />{' '}
                            DRIFTING LAWS
                        </span>
                        <p className="text-[11px] leading-snug text-neutral-600">
                            Without a flight system engine or magnetic boots,
                            you must use a standard move action to **push off**
                            a bulkhead or ship console wall. You drift in a
                            continuous straight vector at that speed. Pushing
                            off allies requires mutual Acrobatics checks or you
                            both drift apart.
                        </p>
                    </div>

                    <div className="flex flex-col gap-2 p-3 bg-amber-50/15 border border-amber-100 rounded-sm">
                        <span className="font-sans font-black uppercase text-[10px] text-amber-950 border-b border-amber-100 pb-1 block tracking-wider flex items-center gap-1">
                            <ShieldAlert className="w-3.5 h-3.5 text-amber-700" />{' '}
                            OFF-KILTER SYSTEM
                        </span>
                        <p className="text-[11px] leading-snug text-neutral-600">
                            Failing a heavy physical attack or getting struck by
                            kinetic impacts in zero-G triggers the severe
                            **Off-Kilter** condition. You are permanently
                            flat-footed, receive a <code>-2 penalty to AC</code>
                            , and must waste an entire **Move Action**
                            stabilizing your gyros before attempting attacks.
                        </p>
                    </div>

                    <div className="flex flex-col gap-2 p-3 bg-amber-50/15 border border-amber-100 rounded-sm">
                        <span className="font-sans font-black uppercase text-[10px] text-amber-950 border-b border-amber-100 pb-1 block tracking-wider flex items-center gap-1">
                            <Zap className="w-3.5 h-3.5 text-amber-700" />{' '}
                            RECOIL DISPLACEMENT
                        </span>
                        <p className="text-[11px] leading-snug text-neutral-600">
                            Firing projectile weapons or high-velocity
                            slugthrowers exerts immense backward force. **You
                            are pushed backward 5 feet** along your firing line
                            per attack action, unless your framework is
                            electromagnetically anchored or stabilizers are
                            running. Energy lasers exert{' '}
                            <strong>zero recoil drift</strong>.
                        </p>
                    </div>
                </div>
            </div>

            {/* PANEL 5: DYNAMIC OFFWORLD ENVIRONMENTAL MODIFIERS */}
            <div className="border border-dashed border-amber-800 bg-amber-50/15 p-4 rounded-xs">
                <h5 className="font-sans font-black text-xs uppercase text-amber-950 tracking-wider pb-1.5 border-b border-amber-150 mb-2.5 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-amber-700" />{' '}
                    OFFWORLD PHYSICAL DATA MODULE: TEMPERATURE, RADIATION, &
                    GRAVITY VECTOR SPECS
                </h5>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-serif text-xs leading-relaxed text-neutral-800">
                    {/* Col 1: Gravity Metrics */}
                    <div className="flex flex-col gap-2.5 bg-white border border-amber-100 p-3.5 rounded-sm">
                        <span className="font-sans font-black text-[10px] uppercase text-amber-900 border-b border-amber-50 pb-1 mb-1 block tracking-wide flex items-center gap-1">
                            <TrendingUp className="w-3.5 h-3.5 text-amber-800" />{' '}
                            GRAVITY VECTOR VARIATIONS (PAGE 402)
                        </span>
                        <div className="flex flex-col gap-2 leading-relaxed text-[11px] text-neutral-650">
                            <p>
                                <strong>Low Gravity:</strong> Physical jump
                                heights are immediately **tripled**. Carrying
                                capacity bounds are **doubled**, rendering heavy
                                projectile weapons easy to swing. Falling
                                kinetic impact damages are entirely **halved**.
                            </p>
                            <p>
                                <strong>Heavy Gravity:</strong> Jump heights are
                                **quartered**. Carrying capacities are
                                **halved**, forcing quick encumbrance states.
                                Characters take a constant **-2 penalty** to all
                                attack rolls and physical skill checks. Falling
                                damages are **doubled**.
                            </p>
                        </div>
                    </div>

                    {/* Col 2: Suffocation Hazards */}
                    <div className="flex flex-col gap-2.5 bg-white border border-amber-100 p-3.5 rounded-sm">
                        <span className="font-sans font-black text-[10px] uppercase text-red-900 border-b border-red-50 pb-1 mb-1 block tracking-wide flex items-center gap-1">
                            <Skull className="w-3.5 h-3.5 text-red-700" />{' '}
                            SUFFOCATION & SPACE VACUUM (PAGE 404)
                        </span>
                        <p className="text-[11px] text-neutral-650 leading-relaxed">
                            Exposing bare biological skin to standard space
                            vacuum triggers immediate decompression layers,
                            boiling blood within coordinates.
                        </p>
                        <p className="text-[11px] text-neutral-650 leading-relaxed">
                            A character without suit filtration or life bubble
                            spells suffocates after exactly{' '}
                            <strong>1 round per point of Constitution</strong>.
                            After this, they must make a{' '}
                            <strong>
                                Fortitude save (DC 15 + 1 per check)
                            </strong>
                            . Failure drops HP to exactly 0, falling
                            unconscious. They expire completely in the next
                            scheduled combat turn.
                        </p>
                    </div>

                    {/* Col 3: Thermal & Radiation Tracks */}
                    <div className="flex flex-col gap-2.5 bg-white border border-amber-100 p-3.5 rounded-sm">
                        <span className="font-sans font-black text-[10px] uppercase text-amber-900 border-b border-amber-50 pb-1 mb-1 block tracking-wide flex items-center gap-1">
                            <Heart className="w-3.5 h-3.5 text-amber-800" />{' '}
                            THERMAL TRACKS & RADIATION RADS (PAGE 403)
                        </span>
                        <div className="flex flex-col gap-2 leading-relaxed text-[11px] text-neutral-650">
                            <p>
                                <strong>Extreme Temperature:</strong> Extreme
                                cold (below -20 degC) or extreme heat (above 60
                                degC) inflicts{' '}
                                <code>1d6 nonlethal damage per minute</code>{' '}
                                unless protected by thermal armor seals or life
                                bubbles. Extended exposure triggers permanent
                                Hypothermia or Heat Stroke.
                            </p>
                            <p>
                                <strong>Radiation RAD Exposure:</strong> Tracked
                                in four toxicity exposure bands (Low, Medium,
                                High, Severe). Low RADs introduce mild fatigue;
                                High and Severe RADs digest cells directly,
                                inflicting physical constitution damage at start
                                of day.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
