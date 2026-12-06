import React from 'react'
import {
    Compass,
    MapPin,
    ChevronRight,
    ArrowUpRight,
    ChevronsUp,
    TrendingUp,
    Activity,
    AlertCircle,
    Wind,
} from 'lucide-react'

// Table 8-1: Creature Size
const CREATURE_SIZE_DATABASE = [
    {
        category: 'Fine',
        dim: '6 in. or less',
        weight: '1/8 lb. or less',
        space: '1/2 ft.',
        reachTall: '0 ft.',
        reachLong: '0 ft.',
    },
    {
        category: 'Diminutive',
        dim: '6 in. to 1 ft.',
        weight: '1/8 to 1 lb.',
        space: '1 ft.',
        reachTall: '0 ft.',
        reachLong: '0 ft.',
    },
    {
        category: 'Tiny',
        dim: '1 to 2 ft.',
        weight: '1 to 8 lbs.',
        space: '2-1/2 ft.',
        reachTall: '0 ft.',
        reachLong: '0 ft.',
    },
    {
        category: 'Small',
        dim: '2 to 4 ft.',
        weight: '8 to 60 lbs.',
        space: '5 ft.',
        reachTall: '5 ft.',
        reachLong: '5 ft.',
    },
    {
        category: 'Medium',
        dim: '4 to 8 ft.',
        weight: '60 to 500 lbs.',
        space: '5 ft.',
        reachTall: '5 ft.',
        reachLong: '5 ft.',
    },
    {
        category: 'Large',
        dim: '8 to 16 ft.',
        weight: '500 lbs. to 2 tons',
        space: '10 ft.',
        reachTall: '10 ft.',
        reachLong: '5 ft.',
    },
    {
        category: 'Huge',
        dim: '16 to 32 ft.',
        weight: '2 to 16 tons',
        space: '15 ft.',
        reachTall: '15 ft.',
        reachLong: '10 ft.',
    },
    {
        category: 'Gargantuan',
        dim: '32 to 64 ft.',
        weight: '16 to 125 tons',
        space: '20 ft.',
        reachTall: '20 ft.',
        reachLong: '15 ft.',
    },
    {
        category: 'Colossal',
        dim: '64 ft. or more',
        weight: '125 tons or more',
        space: '30 ft.+',
        reachTall: '30 ft.',
        reachLong: '20 ft.',
    },
]

// Tactical Speed Scales Chart
const SPEED_SCALES_MATRIX = [
    {
        index: 'Round (Tactical Walk)',
        speed20: '20 ft.',
        speed30: '30 ft.',
        speed40: '40 ft.',
    },
    {
        index: 'Round (Tactical Hustle)',
        speed20: '40 ft.',
        speed30: '60 ft.',
        speed40: '80 ft.',
    },
    {
        index: 'Round (Tactical Run)',
        speed20: '80 ft.',
        speed30: '120 ft.',
        speed40: '160 ft.',
    },
    {
        index: 'Minute (Local Walk)',
        speed20: '200 ft.',
        speed30: '300 ft.',
        speed40: '400 ft.',
    },
    {
        index: 'Minute (Local Hustle)',
        speed20: '400 ft.',
        speed30: '600 ft.',
        speed40: '800 ft.',
    },
    {
        index: 'Minute (Local Run)',
        speed20: '800 ft.',
        speed30: '1,200 ft.',
        speed40: '1,600 ft.',
    },
    {
        index: 'Day (Overland Walk - 8 hrs)',
        speed20: '16 miles',
        speed30: '24 miles',
        speed40: '32 miles',
    },
]

// Terrain Travel Multipliers
const TERRAIN_MULTIPLIERS = [
    {
        terrain: 'Desert (All Temps)',
        highway: 'x1',
        road: 'x1/2',
        trackless: 'x1/2',
    },
    {
        terrain: 'Forest (Typical)',
        highway: 'x1',
        road: 'x1',
        trackless: 'x1/2',
    },
    {
        terrain: 'Forest (Dense)',
        highway: 'x1',
        road: 'x3/4',
        trackless: 'x1/4',
    },
    { terrain: 'Hill', highway: 'x1', road: 'x3/4', trackless: 'x1/2' },
    { terrain: 'Marsh', highway: 'x1', road: 'x3/4', trackless: 'x1/2' },
    { terrain: 'Mountain', highway: 'x3/4', road: 'x3/4', trackless: 'x1/2' },
    { terrain: 'Plains', highway: 'x1', road: 'x1', trackless: 'x3/4' },
    { terrain: 'Urban', highway: 'x3/4', road: 'x1/2', trackless: 'x1/2' },
]

export default function TacticalMovementRegistry() {
    return (
        <div className="border-4 border-double border-cyan-950 p-4 sm:p-6 bg-[#fcfdff] shadow-[4px_4px_0px_rgba(8,145,178,1)] flex flex-col gap-6 text-neutral-900 mt-6">
            {/* SECTION HEADER */}
            <div className="border-b-4 border-cyan-900 pb-4 flex justify-between items-start">
                <div className="flex flex-col gap-1">
                    <span className="text-cyan-800 text-[10px] font-mono font-black tracking-widest uppercase block">
                        MOVEMENT & COORDINATION // CHAPTER 8 (PAGES 255 - 259)
                    </span>
                    <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight text-cyan-950">
                        TACTICAL MOVEMENT, POSITION, & SPEEDS
                    </h3>
                </div>
                <div className="bg-cyan-50 border border-cyan-800 px-3 py-1 text-cyan-850 shrink-0 font-mono text-sm font-black shadow-sm uppercase">
                    METRICS & SIZE SYSTEMS
                </div>
            </div>

            {/* RE-RENDER BLOCKS: SIZE AND SPACE */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 font-serif text-xs md:text-[13px] leading-relaxed text-neutral-800">
                {/* Col 1: Size and Space Rules */}
                <div className="flex flex-col gap-3">
                    <h4 className="font-sans font-black text-xs text-cyan-950 uppercase tracking-widest border-b border-cyan-900 pb-1.5 flex items-center gap-1.5">
                        <Compass className="w-4 h-4 text-cyan-700" />{' '}
                        BIO-PHYSICAL VOLUMES & SPACES
                    </h4>
                    <p className="text-[11.5px] leading-relaxed text-neutral-700">
                        Creatures come in varying volumetric structures,
                        occupying predetermined configurations of the standard
                        5-foot battle grid. The nine size classifications govern
                        mechanical reaches and occupied spaces.
                    </p>
                    <div className="flex flex-col gap-2 border-l-2 border-cyan-700 pl-3">
                        <p className="text-[11px] leading-snug text-neutral-600">
                            <strong>Fine, Diminutive, and Tiny:</strong> These
                            occupy less than 1 square. Tiny creatures (2-1/2 ft.
                            across) can group up to 4 per single square. You can
                            pack 25 Diminutive or 100 Fine organisms within a
                            5-foot coordinates block.
                        </p>
                        <p className="text-[11px] leading-snug text-neutral-600">
                            <strong>Small and Medium:</strong> Standard
                            player-character bounds. Both utilize and threaten a
                            single 5-foot square block.
                        </p>
                        <p className="text-[11px] leading-snug text-neutral-600">
                            <strong>Large, Huge, Gargantuan, Colossal:</strong>{' '}
                            Volumetric monsters occupying multi-square zones.
                            Large spans standard 10 feet (4 squares); Colossal
                            mounts 30 feet or more (36+ squares).
                        </p>
                    </div>
                </div>

                {/* Col 2: Reach and Threatened Squares */}
                <div className="flex flex-col gap-3">
                    <h4 className="font-sans font-black text-xs text-cyan-950 uppercase tracking-widest border-b border-cyan-900 pb-1.5 flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-cyan-700" /> REACH &
                        THREATENED SQUARES
                    </h4>
                    <p className="text-[11.5px] leading-relaxed text-neutral-700">
                        Your reach defines the physical distance at which you
                        can provoke, threaten, and strike opponents in
                        hand-to-hand combat.
                    </p>
                    <ul className="list-disc pl-4 text-[11px] text-neutral-600 flex flex-col gap-1.5">
                        <li>
                            <strong>Threatened Bounds:</strong> Hostiles provoke
                            Attacks of Opportunity (AoO) if they cast spells,
                            fire ranged weapons, or exit any square you
                            threaten.
                        </li>
                        <li>
                            <strong>Natural Reach:</strong> Medium humanoids
                            enjoy 5 ft. of reach. Large (tall) monsters strike
                            out to 10 ft. and can target the diagonal
                            second-square directly without penalty.
                        </li>
                        <li>
                            <strong>Sub-Square Combat:</strong> Hostiles with
                            size less than Small have 0 ft of natural reach. To
                            strike melee, they must enter your personal square
                            first, provoking an immediate opportunity counter.
                        </li>
                        <li>
                            <strong>Reach Weapon Protocols:</strong> Attaching
                            high-reach modifications extends standard reach by
                            exactly 5 feet, keeping hostiles away.
                        </li>
                    </ul>
                </div>

                {/* Col 3: Movement Scales & Scales of Time */}
                <div className="flex flex-col gap-3">
                    <h4 className="font-sans font-black text-xs text-cyan-950 uppercase tracking-widest border-b border-cyan-900 pb-1.5 flex items-center gap-1.5">
                        <ArrowUpRight className="w-4 h-4 text-cyan-700" />{' '}
                        MOVEMENT SCALES & TIMING
                    </h4>
                    <p className="text-[11.5px] leading-relaxed text-neutral-700">
                        The system tracks exploration and positional coordinates
                        across three distinct logistical scales:
                    </p>
                    <ul className="list-disc pl-4 text-[11px] text-neutral-600 flex flex-col gap-1.5">
                        <li>
                            <strong>Tactical Movement:</strong> Evaluated
                            round-by-round (6 seconds) in feet and 5-foot
                            squares during combat interactions.
                        </li>
                        <li>
                            <strong>Local Scale:</strong> Handled in feet per
                            minute for exploring unknown structures, starship
                            terminals, or deep atmospheric bays.
                        </li>
                        <li>
                            <strong>Overland Scale:</strong> Calculated in miles
                            per hour or miles per standard 8-hour travel day
                            across terrestrial wilderness sectors.
                        </li>
                    </ul>
                    <div className="p-2 bg-cyan-50 border border-cyan-200 rounded-sm font-sans text-[10px] leading-tight text-cyan-950">
                        <strong>The Double Move:</strong> Executing two
                        consecutive move coordinates in a single round bypasses
                        attacks, letting you cross double your speed metric.
                    </div>
                </div>
            </div>

            {/* TABLE 8-1: CREATURE SIZE DATA */}
            <div className="flex flex-col gap-3 mt-1 text-black font-sans">
                <h4 className="font-sans font-black text-xs text-cyan-950 uppercase tracking-widest border-b border-cyan-900 pb-1 flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4 text-cyan-800" /> TABLE 8-1:
                    BIOMETRIC CREATURE SIZE & REACH CLASSIFICATIONS
                </h4>
                <div className="border border-cyan-950 bg-white rounded-xs overflow-hidden">
                    <table className="w-full text-left text-xs border-collapse font-sans">
                        <thead>
                            <tr className="bg-cyan-50 border-b border-cyan-950 font-mono text-[9px] font-bold uppercase text-cyan-900">
                                <th className="p-2 border-r border-cyan-950/25">
                                    SIZE CATEGORY
                                </th>
                                <th className="p-2 border-r border-cyan-950/25 text-center">
                                    HEIGHT / LENGTH (1)
                                </th>
                                <th className="p-2 border-r border-cyan-950/25 text-center">
                                    AVERAGE WEIGHT (2)
                                </th>
                                <th className="p-2 border-r border-cyan-950/25 text-center font-bold">
                                    GRID SPACE
                                </th>
                                <th className="p-2 border-r border-cyan-950/25 text-center">
                                    NATURAL REACH (TALL 3)
                                </th>
                                <th className="p-2 text-center">
                                    NATURAL REACH (LONG 3)
                                </th>
                            </tr>
                        </thead>
                        <tbody className="font-mono text-[11px] divide-y divide-cyan-950/15">
                            {CREATURE_SIZE_DATABASE.map((sz, idx) => (
                                <tr key={idx} className="hover:bg-cyan-50/10">
                                    <td className="p-1.5 border-r border-cyan-950/15 font-bold text-cyan-950">
                                        {sz.category}
                                    </td>
                                    <td className="p-1.5 border-r border-cyan-950/15 text-center text-neutral-700">
                                        {sz.dim}
                                    </td>
                                    <td className="p-1.5 border-r border-cyan-950/15 text-center text-neutral-600">
                                        {sz.weight}
                                    </td>
                                    <td className="p-1.5 border-r border-cyan-950/15 text-center font-black text-cyan-900 bg-cyan-100/10">
                                        {sz.space}
                                    </td>
                                    <td className="p-1.5 border-r border-cyan-950/15 text-center font-bold text-neutral-700">
                                        {sz.reachTall}
                                    </td>
                                    <td className="p-1.5 text-center text-neutral-500 font-bold">
                                        {sz.reachLong}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <p className="font-serif text-[10.5px] text-neutral-500 leading-normal italic pl-1">
                    (1) Biped's standard height or quadruped's body length (nose
                    to base of tail). (2) Weight calculations assume organic
                    density similar to regular terran animals. (3) Standard
                    reach metrics. Exceptions exist based on physical tentacles
                    or mechanical mounts.
                </p>
            </div>

            {/* GRID 2: TACTICAL RULES AND OBSTACLES */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-1 font-serif text-xs leading-relaxed text-neutral-800">
                {/* Left: Tactical Grid Navigation */}
                <div className="flex flex-col gap-3">
                    <h4 className="font-sans font-black text-xs text-cyan-950 uppercase tracking-widest border-b border-cyan-900 pb-1.5 flex items-center gap-1.5">
                        <Activity className="w-4 h-4 text-cyan-700" /> TACTICAL
                        GRID LAWS & PATH CALCULATIONS
                    </h4>
                    <p>
                        Standard grid laws map movement constraints precisely to
                        preserve balance in battle situations:
                    </p>
                    <ul className="list-disc pl-4 text-[11px] text-neutral-600 flex flex-col gap-1.5 font-sans">
                        <li>
                            <strong>Diagonals Rule:</strong> Traversing diagonal
                            grid lines counts as **5 feet** for the first
                            square, then **10 feet** for the second square. The
                            pattern alternates: 5, 10, 5, 10.
                        </li>
                        <li>
                            <strong>Hard Corners:</strong> You cannot cut
                            diagonally past a solid architectural corner (such
                            as heavy starship hulls, reinforced column corners,
                            or door frames). Complete diagonal clearance is
                            required.
                        </li>
                        <li>
                            <strong>Moving past characters:</strong> You can
                            move diagonally through adjacent coordinates
                            occupied by characters.
                        </li>
                        <li>
                            <strong>
                                Moving through Occupied Coordinates:
                            </strong>
                            <ul className="list-circle pl-4 mt-1 flex flex-col gap-1">
                                <li>
                                    <strong>Allies:</strong> You can pass
                                    through squares of companions with zero
                                    penalty. They do not provide you with
                                    defensive cover.
                                </li>
                                <li>
                                    <strong>Opponents:</strong> You cannot pass
                                    through squares of hostile enemies unless
                                    they are completely helpless (prone /
                                    unconscious). Large structures might be
                                    bypassed with difficult Acrobatics (Tumble
                                    check).
                                </li>
                            </ul>
                        </li>
                        <li>
                            <strong>Grid Placement:</strong> You cannot end your
                            move action inside the same square as another mobile
                            creature.
                        </li>
                    </ul>
                </div>

                {/* Right: Terrain, Obstacles & Squeezing */}
                <div className="flex flex-col gap-3">
                    <h4 className="font-sans font-black text-xs text-cyan-950 uppercase tracking-widest border-b border-cyan-900 pb-1.5 flex items-center gap-1.5">
                        <AlertCircle className="w-4 h-4 text-cyan-700" />{' '}
                        TERRAIN, COUPLING & SQUEEZING LAWS
                    </h4>
                    <p>
                        Physical architecture and tight structures impede
                        physical velocity:
                    </p>
                    <div className="flex flex-col gap-2.5">
                        <div className="p-3 bg-cyan-100/10 border border-cyan-150 rounded-xs">
                            <strong className="font-sans font-black uppercase text-[10px] text-cyan-950 block">
                                DIFFICULT TERRAIN RULES:
                            </strong>
                            <p className="text-[11px] text-neutral-600 leading-snug mt-0.5">
                                Steep debris, deep marsh water, metal rubble, or
                                wire clusters double movement requirements. Each
                                square counts as 2 normal squares (diagonals
                                count as 3 squares). You cannot execute standard
                                **Running** or **Charge Actions** in difficult
                                environments.
                            </p>
                        </div>
                        <div className="p-3 bg-cyan-100/10 border border-cyan-150 rounded-xs">
                            <strong className="font-sans font-black uppercase text-[10px] text-cyan-950 block">
                                SQUEEZING LAWS:
                            </strong>
                            <p className="text-[11px] text-neutral-600 leading-snug mt-0.5">
                                Traversing corridors less than your standard
                                space allows is Squeezing. You move at half
                                speed, take a -2 penalty to AC, and are
                                permanently **Off-Balance** while inside.
                                Squeezed tunnels must be at least half as wide
                                as your size category.
                            </p>
                        </div>
                        <div className="p-3 bg-red-50/20 border border-red-200 rounded-xs text-[10.5px]">
                            <strong>Standard Minimum Movement Law:</strong> No
                            matter the negative speed multipliers or heavy armor
                            encumbrance, you can always take a full action to
                            move exactly **5 feet** in any direction in a round
                            (even diagonally), unless blocked by physically
                            impassable blockades. This move provokes normal
                            attacks of opportunity.
                        </div>
                    </div>
                </div>
            </div>

            {/* SPEEDS SCALES CHART AND TERRAIN TRAVEL MODIFIERS */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-1 font-sans text-xs">
                {/* Scale speed and overland metrics */}
                <div className="flex flex-col gap-3">
                    <h4 className="font-sans font-black text-xs text-cyan-950 uppercase tracking-widest border-b border-cyan-900 pb-1.5 flex items-center gap-1.5">
                        <ChevronsUp className="w-4.5 h-4.5 text-cyan-700" />{' '}
                        SYSTEM OVERLAND TRAVEL RATES
                    </h4>
                    <div className="border border-cyan-950 bg-white rounded-xs overflow-hidden">
                        <table className="w-full text-left text-[11px] border-collapse font-sans">
                            <thead>
                                <tr className="bg-cyan-50/50 border-b border-cyan-950 font-mono text-[9px] font-bold uppercase text-cyan-900">
                                    <th className="p-2 border-r border-cyan-950/20">
                                        TRAVEL RATE SCALES
                                    </th>
                                    <th className="p-2 border-r border-cyan-950/20 text-center font-bold">
                                        20 FT. BASES
                                    </th>
                                    <th className="p-2 border-r border-cyan-950/20 text-center font-bold">
                                        30 FT. BASES
                                    </th>
                                    <th className="p-2 text-center font-bold">
                                        40 FT. BASES
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="font-mono text-[10.5px] divide-y divide-cyan-950/15">
                                {SPEED_SCALES_MATRIX.map((sc, idx) => (
                                    <tr
                                        key={idx}
                                        className="hover:bg-cyan-50/5">
                                        <td className="p-1.5 border-r border-cyan-950/15 font-sans font-medium text-neutral-800">
                                            {sc.index}
                                        </td>
                                        <td className="p-1.5 border-r border-cyan-950/15 text-center text-cyan-950 font-bold">
                                            {sc.speed20}
                                        </td>
                                        <td className="p-1.5 border-r border-cyan-950/15 text-center text-cyan-950 font-bold bg-cyan-100/5">
                                            {sc.speed30}
                                        </td>
                                        <td className="p-1.5 text-center text-cyan-950 font-bold">
                                            {sc.speed40}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div className="bg-amber-50/20 border border-amber-200 p-2.5 rounded-sm font-serif leading-snug">
                        <strong>Forced March Rules:</strong> Traveling more than
                        8 hours daily requires opposed Constitution checks (DC
                        10 + 2 per previous extra hour) at the end of each hour.
                        Failure inflicts <code>1d6 nonlethal damage</code> and
                        places the character inside the tired **Fatigued**
                        condition.
                    </div>
                </div>

                {/* Global Overland Speed Multipliers */}
                <div className="flex flex-col gap-3 text-black">
                    <h4 className="font-sans font-black text-xs text-cyan-950 uppercase tracking-widest border-b border-cyan-900 pb-1.5 flex items-center gap-1.5">
                        <Wind className="w-4.5 h-4.5 text-cyan-700" /> REGIONAL
                        TERRAIN VELOCITY MULTIPLIERS
                    </h4>
                    <div className="border border-cyan-950 bg-white rounded-xs overflow-hidden">
                        <table className="w-full text-left text-[11px] border-collapse font-sans">
                            <thead>
                                <tr className="bg-cyan-50 border-b border-cyan-950 font-mono text-[9px] font-bold uppercase text-cyan-900">
                                    <th className="p-2 border-r border-cyan-950/20 w-40">
                                        TERRAIN SECTOR
                                    </th>
                                    <th className="p-2 border-r border-cyan-950/20 text-center font-bold">
                                        HIGHWAY (1)
                                    </th>
                                    <th className="p-2 border-r border-cyan-950/20 text-center font-bold">
                                        ROAD / TRAIL (2)
                                    </th>
                                    <th className="p-2 text-center font-bold">
                                        TRACKLESS
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="font-mono text-[10.5px] divide-y divide-cyan-950/15">
                                {TERRAIN_MULTIPLIERS.map((ter, idx) => (
                                    <tr
                                        key={idx}
                                        className="hover:bg-cyan-50/5">
                                        <td className="p-1.5 border-r border-cyan-950/15 font-sans font-bold text-neutral-850">
                                            {ter.terrain}
                                        </td>
                                        <td className="p-1.5 border-r border-cyan-950/15 text-center text-cyan-900 font-bold">
                                            {ter.highway}
                                        </td>
                                        <td className="p-1.5 border-r border-cyan-950/15 text-center text-cyan-950 font-bold bg-cyan-100/5">
                                            {ter.road}
                                        </td>
                                        <td className="p-1.5 text-center text-neutral-500 font-bold">
                                            {ter.trackless}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p className="font-serif text-[10px] text-neutral-500 leading-tight">
                        (1) Highway represents prepared concrete, mag-lev beds,
                        or paved tracks. (2) Road represents unpaved trails or
                        dirt clearance paths. Evasion actions during chase
                        scenarios apply opposed Dexterity sweeps if base
                        velocities match.
                    </p>
                </div>
            </div>

            {/* ADDITIONAL MOVEMENT TYPES */}
            <div className="border border-cyan-200 bg-[#f7fafd] p-4 rounded-xs mt-1">
                <h5 className="font-sans font-black text-xs uppercase text-cyan-950 tracking-wider pb-1.5 border-b border-cyan-155 mb-2.5">
                    SPECIAL CORRECTIONS: ADDITIONAL TRANSIT MODES (BURROW,
                    CLIMB, FLY, SWIM)
                </h5>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 font-serif text-[11px] leading-relaxed text-neutral-700">
                    <div className="p-3 bg-white border border-cyan-100 rounded-sm">
                        <h6 className="font-sans font-bold text-[10px] text-cyan-900 uppercase border-b border-cyan-50 pb-1 mb-1">
                            BURROWING SPEEDS
                        </h6>
                        <p className="leading-snug">
                            Allows slow displacement through sand, gravel, and
                            dirt. Unless specified, a character cannot tunnel
                            through solid bedrock. Soil moves and quickly
                            **closes back behind you** completely.
                        </p>
                    </div>

                    <div className="p-3 bg-white border border-cyan-100 rounded-sm">
                        <h6 className="font-sans font-bold text-[10px] text-cyan-900 uppercase border-b border-cyan-50 pb-1 mb-1">
                            CLIMBING SYSTEMS
                        </h6>
                        <p className="leading-snug">
                            Imparts a <strong>+8 bonus</strong> to standard
                            Athletics checks to climb. You can always take 10 on
                            rolls and are <strong>not flat-footed</strong> while
                            scaling sheer structures or starship hulls.
                        </p>
                    </div>

                    <div className="p-3 bg-white border border-cyan-100 rounded-sm">
                        <h6 className="font-sans font-bold text-[10px] text-cyan-900 uppercase border-b border-cyan-50 pb-1 mb-1">
                            FLYING MECHANICS
                        </h6>
                        <p className="leading-snug">
                            Governed by maneuverability (
                            <strong>Clumsy -8, Average, Perfect +8</strong> to
                            checks). Must declare a primary direction of flight.
                            Hovering requires Perfect/Average maneuver or
                            specialized Acrobatics.
                        </p>
                    </div>

                    <div className="p-3 bg-white border border-cyan-100 rounded-sm">
                        <h6 className="font-sans font-bold text-[10px] text-cyan-900 uppercase border-b border-cyan-50 pb-1 mb-1">
                            SWIMMING PROTOCOLS
                        </h6>
                        <p className="leading-snug">
                            Gain a <strong>+8 bonus</strong> to Athletics checks
                            in water, and can take 10. Does not grant in-water
                            breathing features; characters must use suits or
                            environmental armor seals to prevent drowning.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
