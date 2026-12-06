import React from 'react'
import {
    Zap,
    Sparkles,
    Activity,
    Clock,
    Flame,
    ShieldCheck,
    Ghost,
    Compass,
    EyeOff,
    Wifi,
    BookOpen,
} from 'lucide-react'

// Ability Classification Array
const SPECIAL_ABILITY_TYPES = [
    {
        name: 'Extraordinary (Ex)',
        type: 'Non-Magical',
        effects:
            "Physical/biological feats. Cannot be disrupted in combat like spells. Work normally in magic-suppressed/negated zones. Save DC = 10 + 1/2 creature's Level/CR + relevant Ability Modifier. Requires a standard action to initiate unless noted.",
    },
    {
        name: 'Spell-Like (Sp)',
        type: 'Magical Spell Mimicry',
        effects:
            "Magical abilities mimicking standard spell levels. Subject to Spell Resistance (SR) and Dispel Magic. Fail immediately in magic-negated zones. Usually limited by daily uses with caster level equal to Level/CR. Does NOT cost credits/Resolve Points. Provokes Attacks of Opportunity. Save DC = 10 + spell's level + Charisma modifier.",
    },
    {
        name: 'Supernatural (Su)',
        type: 'Inherent Magical Forces',
        effects:
            'Magical traits independent of spells (e.g. energy breath, teleporting steps). Cannot be disrupted in combat. Immune to Spell Resistance and Dispel Magic. Fail immediately in magic-dead regions or suppressed zones. Action is standard unless stated. Save DC = 10 + 1/2 Level/CR + relevant Ability Modifier.',
    },
]

// Special Sense Protocols list
const SPECIAL_SENSE_PROTOCOLS = [
    {
        sense: 'Blindsense',
        nature: 'Imprecise (Scent / Life / Sound / Temp)',
        scope: "Specified radius (e.g. 60 ft.). Pinpoints target's occupied five-foot square coordinates directly (Aware of Location). Attacks vs targets still suffer the full Total Concealment miss flat-check (50% block). Bypasses visual physical wall barriers and complete state invisibility.",
    },
    {
        sense: 'Blindsight',
        nature: 'Precise (Echolocation / EM Waves / Bio)',
        scope: 'Specified radius. Acts as a complete replacement for premium visual checks. Negates standard concealment, displacement, invisibility, and complete darkness. Still blocked by material obstacles conforming to the physics of the tracking medium (e.g. deafened state blocks sonar blindsight). Cannot read written texts.',
    },
    {
        sense: 'Darkvision',
        nature: 'Precise Optical Spectrum',
        scope: '60 to 120 ft. range. Bypasses complete physical darkness, ignoring Blinded condition penalties. Operates inside high-contrast black-and-white scales only. Does not penetrate standard magical concealment unless stated.',
    },
    {
        sense: 'Low-Light Vision',
        nature: 'Optical Amplification',
        scope: 'Infinite distance. Translates standard dim light into bright light layouts, completely overriding the 20% Dim Light miss chances.',
    },
    {
        sense: 'Sense Through',
        nature: 'Supernatural obstacle penetration',
        scope: 'Allows standard visual or imprecise perception to pierce solid solid physical blockades (e.g. lead screens, dense smoke screens, or bulkhead doors). Often limited to a single sensor bracket, such as **Sense Through [Vision (Smoke Only)]**.',
    },
]

export default function SpecialAbilitiesRegistry() {
    return (
        <div className="border-4 border-double border-violet-950 p-4 sm:p-6 bg-[#fefdff] shadow-[4px_4px_0px_rgba(139,92,246,1)] flex flex-col gap-6 text-neutral-900 mt-6">
            {/* SECTION HEADER */}
            <div className="border-b-4 border-violet-900 pb-4 flex justify-between items-start">
                <div className="flex flex-col gap-1">
                    <span className="text-violet-800 text-[10px] font-mono font-black tracking-widest uppercase block">
                        DEFENSIVE & MAGICAL PROPERTIES // CHAPTER 8 (PAGES 262 -
                        265)
                    </span>
                    <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight text-violet-955">
                        SPECIAL ABILITIES, REST PROTOCOLS, & SPELL RESISTANCE
                    </h3>
                </div>
                <div className="bg-violet-50 border border-violet-800 px-3 py-1 text-violet-850 shrink-0 font-mono text-sm font-black shadow-sm uppercase">
                    RULES INDEX
                </div>
            </div>

            {/* THREE SPECIAL ABILITY CATEGORIES (Ex, Sp, Su) */}
            <div className="flex flex-col gap-3">
                <h4 className="font-sans font-black text-xs text-violet-950 uppercase tracking-widest border-b border-violet-950 pb-1 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-violet-800" />{' '}
                    CLASSIFICATION OF SPECIAL ABILITIES
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {SPECIAL_ABILITY_TYPES.map((ab, idx) => (
                        <div
                            key={idx}
                            className="border border-violet-200 bg-violet-50/20 p-4 rounded-xs flex flex-col gap-2">
                            <div className="flex justify-between items-center border-b border-violet-900/10 pb-1.5">
                                <span className="font-sans font-black text-xs uppercase text-violet-950 tracking-wide">
                                    {ab.name}
                                </span>
                                <span className="font-mono text-[9px] text-cyan-800 uppercase font-black tracking-wider bg-white border border-cyan-200 px-1.5 py-0.5">
                                    {ab.type}
                                </span>
                            </div>
                            <p className="font-serif text-[11.5px] leading-relaxed text-neutral-700">
                                {ab.effects}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* REGAIN PROTOCOLS */}
            <div className="border border-violet-200 bg-[#faf8ff] p-4 rounded-xs">
                <h5 className="font-sans font-black text-xs uppercase text-violet-950 tracking-wider pb-1.5 border-b border-violet-150 mb-2.5 flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-violet-700" /> DAILY-USE
                    RECOVERY & COG-REST Timelines
                </h5>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-serif text-xs md:text-[11.5px] leading-relaxed text-neutral-750">
                    <div className="flex flex-col gap-1.5">
                        <strong>The 8-Hour Rest Standard:</strong>
                        <p className="text-neutral-600">
                            Recovering limited-use supernatural traits or daily
                            spell-slots requires spending **8 continuous hours
                            of uninterrupted rest** inside a standard 24-hour
                            cycle. Physical activity, spell-firing, and heavy
                            skill sweeps immediately terminate rest.
                        </p>
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <strong>Interruption Penalty Clocks:</strong>
                        <p className="text-neutral-600">
                            You do not have to sleep for every minute of the
                            rest sequence. However, if your rest timeline is
                            broken by combat actions, exercises, or magic
                            incantations, **add exactly 1 hour** of required
                            resting time per interruption episode.
                        </p>
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <strong>The 15-Minute Concentration Ritual:</strong>
                        <p className="text-neutral-600">
                            Mental spellcasters, including Mystics and
                            Technomancers, must devote exactly **15 minutes of
                            uninterrupted quiet concentration** immediately
                            following rest to correctly organize their slots and
                            minds for the day's travels.
                        </p>
                    </div>
                </div>
            </div>

            {/* SENSE THROUGH MECHANICS & LEAD BLOCKING SPANS */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 font-serif text-xs leading-relaxed text-neutral-800 mt-1">
                {/* Col 1: Sense Through */}
                <div className="flex flex-col gap-3">
                    <h4 className="font-sans font-black text-xs text-violet-950 uppercase tracking-widest border-b border-violet-950 pb-1.5 flex items-center gap-1.5">
                        <Compass className="w-4.5 h-4.5 text-violet-750" />{' '}
                        SENSE THROUGH SYSTEMS
                    </h4>
                    <p className="text-[11.5px] text-neutral-700">
                        Sense through is the specialized ability to pierce
                        opaque blockades (doors, cargo crates, shields) that
                        would normally terminate visual or thermal perception
                        checks entirely.
                    </p>
                    <ul className="list-disc pl-4 text-[11px] text-neutral-600 flex flex-col gap-1 mb-1 font-sans">
                        <li>
                            <strong>Darkvision Coupling:</strong> Pure **Sense
                            Through (Vision)** grants darkvision out to **60
                            feet** unless stated otherwise.
                        </li>
                        <li>
                            <strong>Search Accelerators:</strong> This allows
                            operatives to scan objects, armor, briefcases, and
                            storage compartments rapidly, compiling up to a
                            **20-foot-by-20-foot area** in a single round.
                        </li>
                        <li>
                            <strong>Selective Material Filters:</strong> Limits
                            listed in brackets (e.g., *Vision [Smoke Only]*)
                            bypass the named material but fail against other
                            standard blockades.
                        </li>
                    </ul>
                </div>

                {/* Col 2: Blocking Sense Through Density Rules */}
                <div className="flex flex-col gap-3">
                    <h4 className="font-sans font-black text-xs text-violet-950 uppercase tracking-widest border-b border-violet-950 pb-1.5 flex items-center gap-1.5">
                        <Activity className="w-4.5 h-4.5 text-violet-750" />{' '}
                        SENSE THROUGH BARRIERS & DENSITIES
                    </h4>
                    <p className="text-[11.5px] text-neutral-700">
                        Unless stated otherwise, physical materials block sense
                        through sweeps at predetermined thickness thresholds:
                    </p>
                    <div className="bg-white border border-violet-200 rounded-sm p-3 shadow-none flex flex-col gap-1.5">
                        <div className="flex justify-between border-b border-black/5 pb-1">
                            <span className="font-bold text-[11px] text-violet-950">
                                WOOD / PLASTIC:
                            </span>
                            <span className="font-mono text-[11px] text-neutral-600">
                                Blocked by 10 feet
                            </span>
                        </div>
                        <div className="flex justify-between border-b border-black/5 pb-1">
                            <span className="font-bold text-[11px] text-violet-950">
                                STONE:
                            </span>
                            <span className="font-mono text-[11px] text-neutral-600">
                                Blocked by 5 feet
                            </span>
                        </div>
                        <div className="flex justify-between border-b border-black/5 pb-1">
                            <span className="font-bold text-[11px] text-violet-950">
                                COMMON METAL:
                            </span>
                            <span className="font-mono text-[11px] text-neutral-600">
                                Blocked by 1 foot
                            </span>
                        </div>
                        <div className="flex justify-between">
                            <span className="font-bold text-[11px] text-red-900">
                                LEAD / STARMETAL (ADAMANTINE):
                            </span>
                            <span className="font-mono text-[11px] text-red-955 font-bold">
                                Blocked by 6 inches
                            </span>
                        </div>
                    </div>
                </div>

                {/* Col 3: Damage Reduction (DR) */}
                <div className="flex flex-col gap-3">
                    <h4 className="font-sans font-black text-xs text-violet-950 uppercase tracking-widest border-b border-violet-950 pb-1.5 flex items-center gap-1.5">
                        <ShieldCheck className="w-4.5 h-4.5 text-violet-750" />{' '}
                        DAMAGE REDUCTION (DR)
                    </h4>
                    <p className="text-[11.5px] text-neutral-700">
                        Defensive thick skin, alloy scales, or kinetic shields
                        absorb incoming physical attacks:
                    </p>
                    <ul className="list-disc pl-4 text-[11px] text-neutral-600 flex flex-col gap-1 font-sans">
                        <li>
                            <strong>Kinetic Bound:</strong> DR strictly
                            mitigates **bludgeoning, piercing, and slashing**
                            damage. It cannot block elemental energy (acid,
                            fire, ice, lightning, sonic).
                        </li>
                        <li>
                            <strong>Overcoming DR:</strong> Written as *DR
                            X/Material* (e.g. `DR 5/Cold Iron`). Weapons
                            matching the modifier bypass the check. *DR 5/--*
                            cannot be bypassed.
                        </li>
                        <li>
                            <strong>Injury Nullification:</strong> If DR absorbs
                            100% of an incoming attack's physical damage, **it
                            negates all secondary effects** matching the attack
                            (contact poisons, debilitations, disease injection,
                            traps).
                        </li>
                        <li>
                            <strong>Non-Stacking:</strong> Multiple DR layers do
                            not add up. Keep the highest single DR.
                        </li>
                    </ul>
                </div>
            </div>

            {/* SENSES DATA */}
            <div className="flex flex-col gap-3 font-sans mt-1">
                <h4 className="font-sans font-black text-xs text-violet-950 uppercase tracking-widest border-b border-violet-950 pb-1 flex items-center gap-1.5">
                    <Wifi className="w-4 h-4 text-violet-850" /> SPECIAL SENSES
                    & ENVIRONMENTAL PROTOCOLS
                </h4>
                <div className="border border-violet-950 bg-white rounded-xs overflow-hidden">
                    <table className="w-full text-left text-xs border-collapse font-sans">
                        <thead>
                            <tr className="bg-violet-50 border-b border-violet-950 font-mono text-[9px] font-bold uppercase text-violet-900">
                                <th className="p-2 border-r border-violet-950/25 w-48">
                                    SENSE CAPABILITY
                                </th>
                                <th className="p-2 border-r border-violet-950/25 w-52">
                                    SENSORY NATURE
                                </th>
                                <th className="p-2">
                                    MECHANICAL PARAMETERS & EXCLUSIONS
                                </th>
                            </tr>
                        </thead>
                        <tbody className="font-mono text-[11px] divide-y divide-violet-950/15">
                            {SPECIAL_SENSE_PROTOCOLS.map((sp, idx) => (
                                <tr key={idx} className="hover:bg-violet-50/10">
                                    <td className="p-1.5 border-r border-violet-950/15 font-sans font-black text-violet-950">
                                        {sp.sense}
                                    </td>
                                    <td className="p-1.5 border-r border-violet-950/15 text-neutral-750 font-sans text-[11px] pr-1.5 font-semibold bg-violet-50/5">
                                        {sp.nature}
                                    </td>
                                    <td className="p-1.5 font-serif text-neutral-600 text-[11px] leading-snug pr-2">
                                        {sp.scope}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* INCORPOREAL, INVISIBLE, SPELL RESISTANCE & TELEPATHY CODES */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 font-serif text-[11px] leading-relaxed text-neutral-700 mt-1">
                <div className="p-3.5 bg-white border border-violet-200 rounded-sm">
                    <h6 className="font-sans font-black text-[10.5px] text-violet-950 uppercase border-b border-violet-100 pb-1 mb-1.5 flex items-center gap-1">
                        <Ghost className="w-3.5 h-3.5 text-violet-800" />{' '}
                        INCORPOREAL SYSTEM
                    </h6>
                    <p className="leading-relaxed">
                        Organisms lacking physical chemical bodies. **Immune to
                        nonmagical kinetic strikes**. Magical items and spells
                        inflict 100% standard damage. Spells causing zero-damage
                        have a 50% flat chance to miss. Target EAC with physical
                        hits. Weightless, float, immune to pressure-sensitive
                        landmines and falling impact.
                    </p>
                </div>

                <div className="p-3.5 bg-white border border-violet-200 rounded-sm">
                    <h6 className="font-sans font-black text-[10.5px] text-violet-950 uppercase border-b border-violet-100 pb-1 mb-1.5 flex items-center gap-1">
                        <EyeOff className="w-3.5 h-3.5 text-violet-800" />{' '}
                        INVISIBILITY PERMISSION
                    </h6>
                    <p className="leading-relaxed">
                        Completely visually undetectable to standard visual
                        arrays. Bypassed by Blindsight sweeps, but remains
                        invisible underwater or inside fog (can still be tracked
                        by residual scent, sound, and footprints). High **+2
                        circumstance bonus** to escape grapples, but offers zero
                        defense against the original grab sweep.
                    </p>
                </div>

                <div className="p-3.5 bg-white border border-violet-200 rounded-sm">
                    <h6 className="font-sans font-black text-[10.5px] text-violet-950 uppercase border-b border-violet-100 pb-1 mb-1.5 flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-violet-800" />{' '}
                        SPELL RESISTANCE (SR)
                    </h6>
                    <p className="leading-relaxed">
                        Magical armor protection class. Casters must roll **1d20
                        + Caster Level vs creature's SR**. Fail spells on check
                        defeat. Does not interfere with creature's own
                        items/abilities. Voluntary lowering is a **Standard
                        Action** (returns automatically at start of next turn).
                        SR checks separately for each targets in area spells.
                    </p>
                </div>

                <div className="p-3.5 bg-white border border-violet-200 rounded-sm">
                    <h6 className="font-sans font-black text-[10.5px] text-violet-950 uppercase border-b border-violet-100 pb-1 mb-1.5 flex items-center gap-1">
                        <Wifi className="w-3.5 h-3.5 text-violet-800" />{' '}
                        TELEPATHY LINKS
                    </h6>
                    <p className="leading-relaxed">
                        Mentally transmit syntax to any organism inside range
                        (usually **100 feet**) possessing any spoken
                        terminology. **Limited Telepathy** requires sharing a
                        explicit common language between nodes. Mental
                        broadcasts can reach multiple hostiles, but clean
                        private linkages remain highly complex.
                    </p>
                </div>
            </div>
        </div>
    )
}
