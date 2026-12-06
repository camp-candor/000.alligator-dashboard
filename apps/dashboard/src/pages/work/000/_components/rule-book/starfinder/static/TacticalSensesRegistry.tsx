import React from 'react'
import {
    Eye,
    EyeOff,
    Sun,
    HelpCircle,
    ShieldAlert,
    Sliders,
    Flame,
    Zap,
    Info,
} from 'lucide-react'

// Senses Awareness States
const STATES_OF_AWARENESS = [
    {
        state: 'Unaware',
        trigger: 'Creature is hidden, or you failed your Perception scroll.',
        targeting: 'Forbidden',
        details:
            'You do not even know another creature is present. You cannot directly target them under any circumstances. They can be damaged by area-of-effect templates.',
    },
    {
        state: 'Aware of Presence',
        trigger:
            'Creature reveals itself (noise, spellcasting) then hides, or you beat a Perception check with a standard imperfect sense.',
        targeting: 'Forbidden (Area only)',
        details:
            'You know a hostile exists in the vicinity but have zero coordinates. You cannot directly target, but can blind-fire area attacks into structural blocks.',
    },
    {
        state: 'Aware of Location',
        trigger:
            'Successfully pinpoint target via Blindsense, or beat Perception check using an imprecise sense.',
        targeting: 'Targetable (50% Miss Chance)',
        details:
            'You identify the precise five-foot square the creature occupies. Attack coordinates are valid, but they enjoy Total Concealment (50% miss flat-check). Subject to area effects.',
    },
    {
        state: 'Observing',
        trigger:
            'Direct visual line or pinpoint via Blindsight precise sweeps.',
        targeting: 'Full Targeting',
        details:
            'You perceive the creature in full physical detail. You can attack normally with zero miss penalties. Target cannot attempt Stealth checks unless they break observation via cover or Bluff.',
    },
]

// Sensing mechanisms
const SENSING_MECHANISMS = [
    {
        name: 'Emotion',
        type: 'Imprecise / Precise',
        detail: 'Perceive biological chemical swings or empathic patterns directly.',
    },
    {
        name: 'Life',
        type: 'Imprecise / Precise',
        detail: 'Map raw cellular electrical flow, heartbeats, or biopresence bounds.',
    },
    {
        name: 'Scent',
        type: 'Imprecise / Precise',
        detail: 'Track airborne chemical particles, pheromones, and trail residuals.',
    },
    {
        name: 'Sound',
        type: 'Imprecise / Precise',
        detail: 'Register acoustics, auditory harmonics, echo profiles, or mechanical hums.',
    },
    {
        name: 'Thought',
        type: 'Imprecise / Precise',
        detail: 'Scan telepathic waves, cognitive synaptic fire, or cerebral loops.',
    },
    {
        name: 'Vibration',
        type: 'Imprecise / Precise',
        detail: 'Trace kinetic feedback waves traveling through solid floors or air.',
    },
    {
        name: 'Vision',
        type: 'Precise by Default',
        detail: 'Form solid shape, color, and depth maps using optical light receptors.',
    },
]

export default function TacticalSensesRegistry() {
    return (
        <div className="border-4 border-double border-emerald-950 p-4 sm:p-6 bg-[#fdfffe] shadow-[4px_4px_0px_rgba(16,185,129,1)] flex flex-col gap-6 text-neutral-900 mt-6">
            {/* SECTION HEADER */}
            <div className="border-b-4 border-emerald-900 pb-4 flex justify-between items-start">
                <div className="flex flex-col gap-1">
                    <span className="text-emerald-800 text-[10px] font-mono font-black tracking-widest uppercase block">
                        BIOMETRICS & SENSORY SYSTEM // CHAPTER 8 (PAGES 260 -
                        261)
                    </span>
                    <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight text-emerald-955">
                        SENSES, AWARENESS, & ENFORCED SIGHT LAWS
                    </h3>
                </div>
                <div className="bg-emerald-50 border border-emerald-800 px-3 py-1 text-emerald-850 shrink-0 font-mono text-sm font-black shadow-sm uppercase">
                    PERCEPTION GRID
                </div>
            </div>

            {/* CORE SENSES EXPLAINER: PRECISE VS IMPRECISE */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-serif text-xs md:text-[13px] leading-relaxed text-neutral-850">
                {/* Precise Senses */}
                <div className="border border-emerald-950/20 bg-white p-4 rounded-xs shadow-sm flex flex-col gap-2">
                    <h4 className="font-sans font-black text-xs text-emerald-950 uppercase tracking-wider border-b border-emerald-900/10 pb-1.5 flex items-center gap-1.5">
                        <Eye className="w-4 h-4 text-emerald-700" /> PRECISE
                        SENSORY ARRAYS
                    </h4>
                    <p className="text-[11.5px] leading-relaxed text-neutral-700">
                        A precise sense allows an organism to map out the
                        physical environment in clean, high-fidelity spatial
                        details. For the vast majority of sapient races,
                        **Vision** is the sole precise sense.
                    </p>
                    <p className="text-[11.5px] leading-relaxed text-neutral-700">
                        <strong>Precise Blind Detection:</strong> Utilizing
                        precise non-visual arrays (e.g. Blindsight) allows an
                        operative to bypass optical light blockades entirely,
                        observing creatures safely through standard physical
                        invisibility fields or pitch smoke.
                    </p>
                </div>

                {/* Imprecise Senses */}
                <div className="border border-emerald-950/20 bg-white p-4 rounded-xs shadow-sm flex flex-col gap-2">
                    <h4 className="font-sans font-black text-xs text-emerald-950 uppercase tracking-wider border-b border-emerald-900/10 pb-1.5 flex items-center gap-1.5">
                        <EyeOff className="w-4 h-4 text-emerald-700" />{' '}
                        IMPRECISE DETECTION SYSTEMS
                    </h4>
                    <p className="text-[11.5px] leading-relaxed text-neutral-700">
                        Imprecise senses compile general alerts, auditory
                        echoes, or aromatic trails. While they immediately
                        notify you of threat vectors, they **do not provide**
                        sufficient structural maps to bypass targeting
                        penalties.
                    </p>
                    <p className="text-[11.5px] leading-relaxed text-neutral-700">
                        <strong>The Blindsense Threshold:</strong> Imprecise
                        detection systems like blindsense allow you to pinpoint
                        the target's exact 5-foot coordinate square (Aware of
                        Location) but still impose full concealment miss
                        modifiers during direct attacks.
                    </p>
                </div>
            </div>

            {/* DETAILED: SENSING MECHANISMS */}
            <div className="flex flex-col gap-3">
                <h4 className="font-sans font-black text-xs text-emerald-950 uppercase tracking-widest border-b border-emerald-950 pb-1 flex items-center gap-1.5">
                    <Sliders className="w-4 h-4 text-emerald-850" /> PHYSICAL
                    DETECTION MECHANISMS
                </h4>
                <p className="font-serif text-xs text-neutral-600 leading-relaxed max-w-4xl">
                    Specific senses are always grouped by their physical
                    biological or mechanical mechanism. If a target's sensory
                    tracking mechanism becomes damaged or disabled (e.g.,
                    getting deafened blocks sound tracking), all derived
                    blindsense/blindsight ranges are lost.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-3">
                    {SENSING_MECHANISMS.map((sm, idx) => (
                        <div
                            key={idx}
                            className="border border-emerald-955/20 bg-white p-2.5 rounded-xs flex flex-col gap-1 text-xs">
                            <span className="font-sans font-black text-emerald-900 uppercase tracking-wider text-[10.5px]">
                                {sm.name}
                            </span>
                            <span className="font-mono text-[8.5px] text-cyan-800 uppercase font-bold tracking-tight">
                                {sm.type}
                            </span>
                            <p className="font-serif text-[10.5px] leading-snug text-neutral-500 mt-0.5">
                                {sm.detail}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* FOUR STATES OF AWARENESS TABLES */}
            <div className="flex flex-col gap-3 font-sans mt-1">
                <h4 className="font-sans font-black text-xs text-emerald-950 uppercase tracking-widest border-b border-emerald-950 pb-1 flex items-center gap-1.5">
                    <HelpCircle className="w-4 h-4 text-emerald-800" /> THE FOUR
                    STATES OF INTEL-AWARENESS
                </h4>
                <div className="border border-emerald-950 bg-white rounded-xs overflow-hidden">
                    <table className="w-full text-left text-xs border-collapse font-sans">
                        <thead>
                            <tr className="bg-emerald-50 border-b border-emerald-950 font-mono text-[9px] font-bold uppercase text-emerald-900">
                                <th className="p-2 border-r border-emerald-950/25 w-44">
                                    AWARENESS LEVEL
                                </th>
                                <th className="p-2 border-r border-emerald-950/25">
                                    ACQUISITION CRITERIA
                                </th>
                                <th className="p-2 border-r border-emerald-950/25 text-center w-52">
                                    TARGETING PARAMETERS
                                </th>
                                <th className="p-2">
                                    MECHANICAL & GAME EFFECTS
                                </th>
                            </tr>
                        </thead>
                        <tbody className="font-mono text-[11px] divide-y divide-emerald-950/15">
                            {STATES_OF_AWARENESS.map((st, idx) => (
                                <tr
                                    key={idx}
                                    className="hover:bg-emerald-50/10">
                                    <td className="p-1.5 border-r border-emerald-950/15 font-sans font-black text-emerald-950 text-[11.5px]">
                                        {st.state}
                                    </td>
                                    <td className="p-1.5 border-r border-emerald-950/15 font-serif text-neutral-600 text-[11px] leading-tight pr-1.5">
                                        {st.trigger}
                                    </td>
                                    <td className="p-1.5 border-r border-emerald-950/15 text-center font-bold text-red-900 bg-red-50/5 font-sans text-[10.5px]">
                                        {st.targeting}
                                    </td>
                                    <td className="p-1.5 font-serif text-neutral-700 text-[11px] leading-snug pr-1.5">
                                        {st.details}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* VISION & LIGHT & UNSEEN CREATURES RULES */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-1 font-serif text-xs leading-relaxed text-neutral-800">
                {/* Left: Dealing with Unseen Creatures */}
                <div className="border border-emerald-950/15 bg-white p-4 rounded-xs shadow-sm flex flex-col gap-3">
                    <h4 className="font-sans font-black text-xs text-emerald-950 uppercase tracking-widest border-b border-emerald-900/10 pb-1.5 flex items-center gap-1.5">
                        <ShieldAlert className="w-4 h-4 text-emerald-700" />{' '}
                        TACTICS VS UNSEEN HOSTILES
                    </h4>
                    <p className="text-[11.5px] leading-relaxed text-neutral-700">
                        If you are Unaware, Aware of Presence, or only Aware of
                        Location regarding a hostile target, they are classified
                        as **Unseen** for your character. Unseen enemies
                        leverage heavy defensive modifiers:
                    </p>
                    <ul className="list-disc pl-4 text-[11px] text-neutral-600 flex flex-col gap-1.5">
                        <li>
                            <strong>Stealth Bonus:</strong> A completely
                            stationary unseen creature adds a **+40 bonus** to
                            its Stealth check. This modifier drops to **+20** if
                            the unseen target is currently taking movement
                            actions.
                        </li>
                        <li>
                            <strong>Total Concealment:</strong> Direct strikes
                            suffer a mandatory **50% miss flat-check** (even if
                            your attack roll beats their physical Armor Class
                            score).{' '}
                        </li>
                        <li>
                            <strong>Enforced Flat-Footedness:</strong> You count
                            as permanently **Flat-Footed (-2 AC, cannot use
                            reactions or attacks of opportunity)** against any
                            incoming physical attack launched by an unseen
                            opponent.
                        </li>
                        <li>
                            <strong>Pinpointing:</strong> Slaying or locating an
                            unseen target requires expending your **Move
                            Action** to roll a dedicated Perception check vs
                            their Stealth. Beat it to transition them to 'Aware
                            of Location'. Melee attacks from adjacent unseen
                            foes automatically reveal their square location.
                        </li>
                    </ul>
                </div>

                {/* Right: Vision and Light Levels */}
                <div className="border border-emerald-950/15 bg-white p-4 rounded-xs shadow-sm flex flex-col gap-3">
                    <h4 className="font-sans font-black text-xs text-emerald-950 uppercase tracking-widest border-b border-emerald-900/10 pb-1.5 flex items-center gap-1.5">
                        <Sun className="w-4 h-4 text-emerald-700" /> VISION &
                        LUMINOSITY THRESHOLDS
                    </h4>
                    <p className="text-[11.5px] leading-relaxed text-neutral-700">
                        Light levels govern optical perception bounds, directly
                        invoking concealment checks or the severe Blinded state:
                    </p>
                    <div className="flex flex-col gap-2 font-sans">
                        <div className="flex justify-between border-b border-black/5 pb-1">
                            <span className="font-bold text-[11px] text-neutral-900">
                                BRIGHT LIGHT:
                            </span>
                            <span className="font-serif text-[11px] text-neutral-600 w-3/4 leading-snug">
                                Star port decks, blazing planetary systems, or
                                industrial deck spotlights. All characters see
                                perfectly. Zero visual miss chances.
                            </span>
                        </div>

                        <div className="flex justify-between border-b border-black/5 pb-1 pt-1">
                            <span className="font-bold text-[11px] text-neutral-900">
                                NORMAL LIGHT:
                            </span>
                            <span className="font-serif text-[11px] text-neutral-600 w-3/4 leading-snug">
                                Dense terran woodland layers, standard indoor
                                workspace illumination, or active flashlight
                                paths. Fully functional vision metrics.
                            </span>
                        </div>

                        <div className="flex justify-between border-b border-black/5 pb-1 pt-1">
                            <span className="font-bold text-[11px] text-neutral-900">
                                DIM LIGHT:
                            </span>
                            <span className="font-serif text-[11px] text-neutral-600 w-3/4 leading-snug">
                                Planetary moons, star fields, secondary backup
                                arrays. Dim light grants **Concealment (20% miss
                                chance)** to targets unless the attacker has
                                Low-Light Vision or Darkvision. Allows
                                attempting Stealth checks.
                            </span>
                        </div>

                        <div className="flex justify-between pb-1 pt-1">
                            <span className="font-bold text-[11px] text-red-900">
                                DARKNESS:
                            </span>
                            <span className="font-serif text-[11px] text-neutral-600 w-3/4 leading-snug">
                                Pitch cave chambers, open black space, disabled
                                starships. All characters without darkvision are
                                assigned the mechanical **Blinded Condition (-4
                                AC, -4 skills, cannot see targets)**.{' '}
                            </span>
                        </div>
                    </div>
                    <div className="bg-emerald-50 border border-emerald-150 p-2 text-[10.5px] rounded-xs font-serif leading-tight">
                        <strong>Low-Light Vision vs Darkvision:</strong>{' '}
                        Low-light systems render dim light as bright light.
                        Darkvision penetrates total darkness inside specified
                        visual ranges (appearing inside black and white only).
                    </div>
                </div>
            </div>
        </div>
    )
}
