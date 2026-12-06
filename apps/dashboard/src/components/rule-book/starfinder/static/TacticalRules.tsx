import React from 'react'
import {
    Shield,
    Activity,
    Tv,
    AlertTriangle,
    Compass,
    Skull,
    Flame,
    Heart,
    FileText,
    Crosshair,
    Zap,
    Wind,
    PlusCircle,
    TrendingUp,
    MapPin,
    Clock,
} from 'lucide-react'

// Table 8-1: Actions in Combat
export const COMBAT_ACTIONS_DATABASE = [
    {
        action: 'Attack (Melee or Ranged)',
        type: 'Standard',
        provokes: 'Ranged only',
        note: 'Standard single attack with an armed weapon or unarmed strike.',
    },
    {
        action: 'Cast a Spell',
        type: 'Standard',
        provokes: 'Yes',
        note: 'Cast a spell from your class directory (some may be longer actions).',
    },
    {
        action: 'Activate an Item',
        type: 'Standard',
        provokes: 'Usually',
        note: 'Boot up, inject, or configure technical/magical apparatus.',
    },
    {
        action: 'Combat Maneuver',
        type: 'Standard',
        provokes: 'No',
        note: 'Resolve specialized physical trick against KAC + 8.',
    },
    {
        action: 'Cover Fire',
        type: 'Standard',
        provokes: 'Yes',
        note: "Provide cover benefits (+2 AC) to an ally against a target's attacks.",
    },
    {
        action: 'Fight Defensively',
        type: 'Standard',
        provokes: 'No',
        note: 'Take -4 to attacks to gain +2 to AC for 1 round.',
    },
    {
        action: 'Misdirection',
        type: 'Standard',
        provokes: 'Yes',
        note: "Distract target; next ally's attack gets +2 vs target.",
    },
    {
        action: 'Use Special Ability',
        type: 'Standard',
        provokes: 'Varies',
        note: 'Execute class features, racial potentials, or monster traits.',
    },
    {
        action: 'Move Your Speed',
        type: 'Move',
        provokes: 'Yes',
        note: 'Traverse up to your tactical land, swim, fly, or burrow speed.',
    },
    {
        action: 'Crawl',
        type: 'Move',
        provokes: 'Yes',
        note: 'Move 5 feet while prone on the ground.',
    },
    {
        action: 'Draw Weapon',
        type: 'Move',
        provokes: 'No',
        note: 'Retrieve a weapon from a holster, harness, or sheath.',
    },
    {
        action: 'Sheathe Weapon',
        type: 'Move',
        provokes: 'Yes',
        note: 'Stow a weapon safely back into a holster, harness, or sheath (provokes opportunity attacks).',
    },
    {
        action: 'Guarded Step',
        type: 'Move',
        provokes: 'No',
        note: 'Carefully step 5 feet without provoking any opportunity attacks.',
    },
    {
        action: 'Manipulate an Item',
        type: 'Move',
        provokes: 'Yes',
        note: 'Retrieve stored item, open/close doors, or access computers.',
    },
    {
        action: 'Reload',
        type: 'Move',
        provokes: 'No',
        note: 'Insert battery, cartridge, or clip into an empty weapon.',
    },
    {
        action: 'Stand Up',
        type: 'Move',
        provokes: 'Yes',
        note: 'Stand from prone, shaking off the flat-footed penalty.',
    },
    {
        action: 'Change Armor Mode',
        type: 'Swift',
        provokes: 'No',
        note: 'Toggle active shield arrays, filtration, or cooling seals.',
    },
    {
        action: 'Drop Prone',
        type: 'Swift',
        provokes: 'No',
        note: 'Throw yourself to the ground, gaining ranged defenses.',
    },
    {
        action: 'Retarget',
        type: 'Swift',
        provokes: 'No',
        note: 'Re-align focus grids, heavy mounts, or tracking links.',
    },
    {
        action: 'Charge',
        type: 'Full',
        provokes: 'Yes',
        note: 'Move up to double your speed in straight line and attack at -2.',
    },
    {
        action: 'Coup de Grace',
        type: 'Full',
        provokes: 'Yes',
        note: 'Deliver auto-critical attack against a helpless adjacent target.',
    },
    {
        action: 'Full Attack',
        type: 'Full',
        provokes: 'No',
        note: 'Perform two armed attacks at a joint -4 penalty to each.',
    },
    {
        action: 'Run',
        type: 'Full',
        provokes: 'Yes',
        note: 'Sprint in a straight line at 4x speed (3x in heavy armor).',
    },
    {
        action: 'Withdraw',
        type: 'Full',
        provokes: 'No',
        note: "retreat out of threatened squares; 1st square doesn't provoke.",
    },
    {
        action: 'Attack of Opportunity',
        type: 'Reaction',
        provokes: 'No',
        note: 'Free strike against adjacent target making provoking actions.',
    },
]

// Table 8-2: Combat Maneuvers (vs KAC + 8)
export const COMBAT_MANEUVERS = [
    {
        name: 'Bull Rush',
        effect: 'Push target back 5 feet. For every 5 points you beat KAC+8, push an additional 5 feet.',
    },
    {
        name: 'Disarm',
        effect: "Knock wielded object out of target's grip. Object lands in target's square (or adjacent).",
    },
    {
        name: 'Grapple',
        effect: 'Hold target in place. Target gets Grappled condition. You must maintain grapple next round.',
    },
    {
        name: 'Heave',
        effect: 'Reposition an object or fling a smaller creature. Displace small items or throw foes.',
    },
    {
        name: 'Overrun',
        effect: "Move through target's square. Beat KAC+8 to pass; beat by 5+ to knock target Prone.",
    },
    {
        name: 'Reposition',
        effect: 'Move target to any square within reach. Destination cannot be hazardous unless lethal.',
    },
    {
        name: 'Sunder',
        effect: 'Deliver heavy damage directly to wore or held item (weapons, shields, tool harnesses).',
    },
    {
        name: 'Trip',
        effect: 'Knock target prone. Only works on creatures on ground; flying targets are unaffected.',
    },
]

// Cover & Concealment Registry
export const COVER_CONCEALMENT_REGISTRY = [
    {
        name: 'Partial Cover',
        modifier: '+2 AC, +1 Reflex Saves',
        detail: "At least 1/4th but less than half of target's body is obscured.",
    },
    {
        name: 'Cover (Normal)',
        modifier: '+4 AC, +2 Reflex Saves',
        detail: 'Intervening architecture, trees, or structural rails block half of body.',
    },
    {
        name: 'Improved Cover',
        modifier: '+8 AC, +4 Reflex, +4 Stealth',
        detail: 'Near full obstruction from fortified bunkers or armored arrow slits.',
    },
    {
        name: 'Total Cover',
        modifier: 'Cannot Target Directly',
        detail: 'Target is completely shielded from physical attacks and line of sight.',
    },
    {
        name: 'Soft Cover',
        modifier: '+4 AC, no Reflex bonus',
        detail: 'Intervening friendly or enemy creatures block line of fire.',
    },
    {
        name: 'Concealment (Normal)',
        modifier: '20% Miss Chance',
        detail: 'Shadows, dense smoke, foliage, or light refractive mist hides form.',
    },
    {
        name: 'Total Concealment',
        modifier: '50% Miss Chance & Blank Square',
        detail: 'Full darkness, complete invisibility, or heavy visual jamming fields.',
    },
]

// Starfinder Conditions Dictionary
export const CONDITIONS_DICTIONARY = [
    {
        name: 'Bleed',
        effect: 'Take specified damage at start of turn. Ceases with DC 15 Medicine check or any healing.',
    },
    {
        name: 'Blinded',
        effect: 'Cannot see. Take -4 penalty to AC and most skill checks. Opponents gain total concealment.',
    },
    {
        name: 'Confused',
        effect: 'Determine actions randomly on % roll: 01-25 Act normally, 26-50 babbling, 51-75 self-harm, 76-100 attack nearest.',
    },
    {
        name: 'Entangled',
        effect: 'Move at half speed. Cannot run/charge. Take -2 to attacks, Dex-based skill checks, and AC.',
    },
    {
        name: 'Exhausted',
        effect: 'Move at half speed. Cannot run/charge. Take -3 penalty to Strength and Dexterity stats.',
    },
    {
        name: 'Fatigued',
        effect: 'Cannot run or charge. Take -1 penalty to Strength and Dexterity stats.',
    },
    {
        name: 'Flat-Footed',
        effect: 'Take -2 penalty to AC. Cannot make attacks of opportunity or take reactions.',
    },
    {
        name: 'Grappled',
        effect: 'Cannot move or take actions requiring two hands. Take -2 to AC, reflex, and attacks.',
    },
    {
        name: 'Nauseated',
        effect: 'Incompatible stomach or toxic feedback. Cannot attack or cast; can take only single Move Action.',
    },
    {
        name: 'Off-Balance',
        effect: 'Cannot take reactions. -2 penalty to AC. Off-kilter tracking penalties apply on ground.',
    },
    {
        name: 'Off-Kilter',
        effect: 'Zero-G visual spinning. -2 AC, flat-footed. Standard attacks require stabilizing move action.',
    },
    {
        name: 'Off-Target',
        effect: 'Target grids misaligned. Take a flat -2 penalty on all attack rolls.',
    },
    {
        name: 'Prone',
        effect: 'Flat on ground. -4 melee attacks. +4 AC vs ranged; -4 AC vs melee. Move action to rise.',
    },
    {
        name: 'Shaken',
        effect: 'Mild psychological panic. Take -2 penalty to attacks, saving throws, and skill checks.',
    },
    {
        name: 'Staggered',
        effect: 'Heavy system shock. Can take only a single Standard or Move Action each turn.',
    },
    {
        name: 'Stunned',
        effect: 'Overloaded circuitry or brain lock. Drop held items. Cannot take actions. AC drops by -2.',
    },
    {
        name: 'Unconscious',
        effect: 'Incapacitated and helpless. Flat-footed, -4 AC. Auto-fail Dexterity and Strength checks.',
    },
]

export default function TacticalRules() {
    return (
        <div className="border-4 border-double border-red-950 p-4 sm:p-6 bg-[#fcfaf7] shadow-[4px_4px_0px_rgba(153,27,27,1)] flex flex-col gap-6 text-neutral-900 mt-8">
            {/* SECTION HEADER */}
            <div className="border-b-4 border-red-900 pb-4 flex justify-between items-start">
                <div className="flex flex-col gap-1">
                    <span className="text-red-800 text-[10px] font-mono font-black tracking-widest uppercase block">
                        ENGAGEMENT PROTOCOLS // CHAPTER 8
                    </span>
                    <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight text-red-950">
                        TACTICAL RULES & COMBAT PROCEDURES
                    </h3>
                </div>
                <div className="bg-red-50 border border-red-800 px-3 py-1 text-red-850 shrink-0 font-mono text-sm font-black shadow-sm uppercase">
                    PAGES 240 - 275
                </div>
            </div>

            {/* THREE COLUMN GRID: TIMING / ATTRIBUTES / ACTIONS OUTLINE */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Timing Block */}
                <div className="border border-red-950/20 bg-white p-4 flex flex-col gap-2 rounded-xs shadow-sm">
                    <h4 className="font-sans font-black text-xs text-red-905 uppercase tracking-wider border-b border-red-900/10 pb-1.5 flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-red-700" /> COMBAT
                        HORIZON TIME
                    </h4>
                    <p className="font-serif text-[11.5px] leading-relaxed text-neutral-700">
                        Combat is resolved sequentially in rounds. Each **Combat
                        Round** represents exactly **6 seconds** of in-universe
                        time, segmented into **12 Ticks** (each representing a
                        physical half-second).
                    </p>
                    <ul className="list-disc pl-4 font-serif text-[11px] text-neutral-600 flex flex-col gap-1 mt-1">
                        <li>
                            <strong>The Tick:</strong> Considered the absolute
                            smallest operational unit of in-universe time
                            (exactly 0.5 seconds) within which any action,
                            trigger, or split-second reaction can occur,
                            resolve, or begin. No entity can act faster than a
                            single tick's scale.
                        </li>
                        <li>
                            <strong>Initiative:</strong> Determined at start
                            using <code>4d6 + Dex Modifier + Feats</code>. Runs
                            highest count to lowest with the higher counts
                            acting before those with lower during each Tick.
                        </li>
                        <li>
                            <strong>Turns:</strong> On your initiative, you take
                            your turn. You can expend actions in any valid
                            combination.
                        </li>
                        <li>
                            <strong>Delaying:</strong> You can voluntarily
                            reduce your initiative value to act later in the
                            round.
                        </li>
                    </ul>
                </div>

                {/* Action Types */}
                <div className="border border-red-950/20 bg-white p-4 flex flex-col gap-2 rounded-xs shadow-sm">
                    <h4 className="font-sans font-black text-xs text-red-905 uppercase tracking-wider border-b border-red-900/10 pb-1.5 flex items-center gap-1.5">
                        <Zap className="w-4 h-4 text-red-700" /> THE ACTION
                        ECONOMY
                    </h4>
                    <p className="font-serif text-[11.5px] leading-relaxed text-neutral-700">
                        Each turn, you receive a pool of actions. Managing this
                        economy determines tactical victory.
                    </p>
                    <ul className="list-disc pl-4 font-serif text-[11px] text-neutral-600 flex flex-col gap-1 mt-1">
                        <li>
                            <strong>Standard Action:</strong> Core offense -
                            attacks, active spell casting, activating major
                            devices.
                        </li>
                        <li>
                            <strong>Move Action:</strong> Relocating, safe
                            Guarded Steps, drawing firearms, or reloading
                            depleted batteries.
                        </li>
                        <li>
                            <strong>Swift Action:</strong> Minor gestures,
                            dropping prone, or switching minor gear modes.
                        </li>
                        <li>
                            <strong>Full Action:</strong> Consumes all of
                            Standard, Move, and Swift. Charging, sprinting, or
                            Full Attacks.
                        </li>
                    </ul>
                </div>

                {/* Saving Throws */}
                <div className="border border-red-950/20 bg-white p-4 flex flex-col gap-2 rounded-xs shadow-sm">
                    <h4 className="font-sans font-black text-xs text-red-905 uppercase tracking-wider border-b border-red-900/10 pb-1.5 flex items-center gap-1.5">
                        <Shield className="w-4 h-4 text-red-700" /> SAVING
                        THROWS & DC DATA
                    </h4>
                    <p className="font-serif text-[11.5px] leading-relaxed text-neutral-700">
                        Resistance against traps, spells, environmental
                        anomalies, and weapons hazards uses three distinct
                        saving categories:
                    </p>
                    <div className="flex flex-col gap-1.5 font-mono text-[10px] text-neutral-800 bg-[#fefafe] p-2 border border-red-800/10 mt-1">
                        <div className="flex justify-between border-b border-black/5 pb-0.5">
                            <span>
                                <strong>Fortitude :</strong> Constitution
                                modifier
                            </span>
                            <span className="text-red-800">
                                PHYSICAL RESIST
                            </span>
                        </div>
                        <div className="flex justify-between border-b border-black/5 pb-0.5">
                            <span>
                                <strong>Reflex :</strong> Dexterity modifier
                            </span>
                            <span className="text-red-800">EVASIVE REFLEX</span>
                        </div>
                        <div className="flex justify-between pb-0.5">
                            <span>
                                <strong>Will :</strong> Wisdom modifier
                            </span>
                            <span className="text-red-800">MENTAL GRID</span>
                        </div>
                    </div>
                    <p className="font-serif text-[10px] text-neutral-500 mt-1">
                        <strong>Standard Saving Throw DC</strong> ={' '}
                        <code>
                            10 + 1/2 Item/Class Level + Ability Modifier
                        </code>
                    </p>
                </div>
            </div>

            {/* ================= FULL-WIDTH ACTION ECONOMY DETAILED ANALYSIS ================= */}
            <div className="flex flex-col gap-5 mt-4">
                <h4 className="font-sans font-black text-xs text-red-950 uppercase tracking-widest border-b border-red-950 pb-1.5 flex items-center gap-1.5">
                    <Zap className="w-4 h-4 text-red-800" /> TIMING PROTOCOLS:
                    ACTION ECONOMY ANALYSES
                </h4>
                <p className="font-serif text-[11.5px] text-neutral-600 leading-relaxed max-w-5xl">
                    The tactical battlefield moves at an intense pace. To
                    represent the chaotic split-second decisions of swampfaring
                    conflict, characters operate under a strict, modular action
                    budget. Below are the definitive breakdowns of the six
                    action categories, with exact operational constraints,
                    mechanical substitutions, and temporal costs expressed in
                    physical half-seconds (where a full Combat Round represents
                    12 Ticks, or 12 half-seconds total).
                </p>

                <div className="flex flex-col gap-4">
                    {/* REACTION ACTION */}
                    <div className="border border-red-950/20 bg-white p-4 rounded-xs shadow-xs flex flex-col gap-2.5">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-red-950/10 pb-2 gap-2">
                            <div className="flex items-center gap-2">
                                <span className="bg-indigo-700 text-white font-sans font-black text-[9.5px] uppercase px-2 py-0.5 rounded-xs">
                                    REACTION
                                </span>
                                <h5 className="font-sans font-black text-xs md:text-sm text-neutral-900 uppercase tracking-tight">
                                    Reaction Action Beat // Opportunistic
                                    Tactics & Instant Responses
                                </h5>
                            </div>
                            <div className="bg-indigo-50 border border-indigo-700 text-indigo-900 font-mono text-[9px] font-black px-2 py-0.5 rounded-sm uppercase tracking-wide">
                                Temporal Cost: Exactly 0 Half-Seconds //
                                Instantaneous // 0 Combat Ticks
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                            <div className="lg:col-span-8 font-serif text-[11px] md:text-xs text-neutral-700 leading-relaxed flex flex-col gap-2">
                                <p>
                                    A Reaction is a special action category
                                    representing an instantaneous response to a
                                    specific trigger that occurs outside of your
                                    regular turn, even during another creature's
                                    turn. Reactions are highly situational,
                                    requiring an external triggering event--such
                                    as an enemy moving through a threatened
                                    coordinate, shooting a ranged weapon while
                                    adjacent to you, or casting a spell--to
                                    initiate. You do not spend any actions from
                                    your active turn's budget to complete a
                                    reaction, and it does not count against your
                                    standard Move, Swift, or Standard limits.
                                </p>
                                <p>
                                    <em>Operational Limits & Triggers:</em> Each
                                    combatant receives exactly **one Reaction
                                    per Combat Round**. This pool resets at the
                                    beginning of your active turn. Because
                                    reactions require split-second coordination
                                    and cognitive focus to anticipate incoming
                                    threats, you are strictly forbidden from
                                    taking a reaction if you are Flat-Footed,
                                    Off-Balance, or otherwise incapacitated. The
                                    premier reaction is the **Attack of
                                    Opportunity (AoO)**, which allows you to
                                    execute a single physical melee strike
                                    against an adjacent foe who triggers a
                                    tactical vulnerability. Other reactions may
                                    be granted by specialized equipment, class
                                    features, or feats.
                                </p>
                                <p>
                                    <em>Reactive Spellcraft Protocols:</em>{' '}
                                    Mystics and technomancers utilize **three
                                    primary classifications of spells** that
                                    enable or trigger Reactions to alter the
                                    tide of combat:
                                </p>
                                <ul className="list-decimal pl-4 font-serif text-neutral-600 flex flex-col gap-1.5">
                                    <li>
                                        <strong>
                                            Safeguarding Wards (Protective):
                                        </strong>{' '}
                                        These spells manifest immediate kinetic
                                        barriers, light-bending envelopes, or
                                        energy-phase dampeners (such as
                                        *Deflecting Shield*) specifically on
                                        reaction to being targeted by an attack,
                                        effectively boosting Armor Class or
                                        granting temporary resistances.
                                    </li>
                                    <li>
                                        <strong>
                                            Vitality-Saving Shunts (Unhealth
                                            Mitigation):
                                        </strong>{' '}
                                        Designed to preserve physical form,
                                        these spells intercept lethal toxin
                                        flows, sudden radiation bursts, or
                                        negative-energy feedback loop
                                        injections. By dynamically shielding
                                        cellular structures on reaction, they
                                        save characters from collapsing into
                                        critical "unhealth" statuses or the
                                        dying state.
                                    </li>
                                    <li>
                                        <strong>
                                            Retaliatory Arcana (Offensive):
                                        </strong>{' '}
                                        Triggered when a foe breaches personal
                                        space, deals physical damage, or
                                        finishes casting, these offensive
                                        reaction spells unleash automated energy
                                        lashes, micro-explosive firebacks, or
                                        electrical shocks to punish the attacker
                                        instantly.
                                    </li>
                                </ul>
                            </div>

                            <div className="lg:col-span-4 bg-[#fcf8f2] border border-red-950/10 p-3 rounded-xs flex flex-col gap-2 text-[10px] md:text-[11px]">
                                <span className="font-sans font-black text-red-900 uppercase tracking-widest block border-b border-red-950/10 pb-1">
                                    CORE REACTION PROTOCOLS
                                </span>
                                <ul className="list-disc pl-4 font-serif text-neutral-600 flex flex-col gap-1 font-sans">
                                    <li>
                                        <strong>Attack of Opportunity:</strong>{' '}
                                        Execute an immediate physical melee
                                        attack against an adjacent opponent who
                                        moves out of a threatened square, shoots
                                        a ranged weapon, or casts a spell.
                                    </li>
                                    <li>
                                        <strong>Auxiliary Mitigation:</strong>{' '}
                                        Trigger immediate micro-shield buffers
                                        or secondary armor energy dampeners on
                                        reaction.
                                    </li>
                                    <li>
                                        <strong>
                                            Counterspell Interference:
                                        </strong>{' '}
                                        Intercept and disrupt an opponent's
                                        magical frequency to unravel their spell
                                        (requires specialized feats).
                                    </li>
                                    <li>
                                        <strong>
                                            Emergency Reaction Step:
                                        </strong>{' '}
                                        Utilize exceptional environmental cues
                                        to jump or side-step out of sudden
                                        explosion radii.
                                    </li>
                                    <li>
                                        <strong>Broadcasting Intercept:</strong>{' '}
                                        Emit rapid biometric distress pings or
                                        automated security warnings to backup
                                        drone devices.
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* 1. STANDARD ACTION */}
                    <div className="border border-red-950/20 bg-white p-4 rounded-xs shadow-xs flex flex-col gap-2.5">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-red-950/10 pb-2 gap-2">
                            <div className="flex items-center gap-2">
                                <span className="bg-cyan-800 text-white font-sans font-black text-[9.5px] uppercase px-2 py-0.5 rounded-xs">
                                    STANDARD
                                </span>
                                <h5 className="font-sans font-black text-xs md:text-sm text-neutral-900 uppercase tracking-tight">
                                    Standard Action Beat // Primary Offensive &
                                    Mystical Execution
                                </h5>
                            </div>
                            <div className="bg-cyan-50 border border-cyan-800 text-cyan-900 font-mono text-[9px] font-black px-2 py-0.5 rounded-sm uppercase tracking-wide">
                                Temporal Cost: Exactly 6 Half-Seconds // 3.0
                                Seconds // 6 Combat Ticks
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                            <div className="lg:col-span-8 font-serif text-[11px] md:text-xs text-neutral-700 leading-relaxed flex flex-col gap-2">
                                <p>
                                    A Standard Action represents the core
                                    physical, mechanical, or mystical effort a
                                    character exerts within a round. While a
                                    combat round encompasses six seconds of
                                    real-world progression, your primary
                                    offensive power is focused within this
                                    three-second window. In standard encounters,
                                    unless your nervous system is impaired, you
                                    receive exactly one Standard Action per
                                    turn. This action allows you to execute
                                    individual attacks, cast short-duration
                                    spells, coordinate combat maneuvers,
                                    activate advanced technological equipment,
                                    or use major class abilities.
                                </p>
                                <p>
                                    <em>
                                        The Downgrade Nuance & Tactical
                                        Combinations:
                                    </em>{' '}
                                    One of the key tactical maneuvers in action
                                    management is the{' '}
                                    <strong>Action Downgrade</strong>. At any
                                    point during your active turn, you can
                                    voluntarily sacrifice your Standard Action
                                    to perform an additional{' '}
                                    <strong>Move Action</strong> instead. This
                                    allows for rapid repositioning, dual
                                    hardware configurations, or multiple weapon
                                    reloads, while sacrificing your primary
                                    offensive output. However, this is strictly
                                    a one-way channel: you are forbidden from
                                    upgrading a Move Action or Swift Action into
                                    a Standard Action. Additionally, System-wide
                                    debuffs primarily target your Standard
                                    Action; for instance, being "Staggered"
                                    forces you to choose between taking either a
                                    single Standard Action or a single Move
                                    Action during your turn, locking out all
                                    combined movements.
                                </p>
                            </div>

                            <div className="lg:col-span-4 bg-[#fcf8f2] border border-red-950/10 p-3 rounded-xs flex flex-col gap-2 text-[10px] md:text-[11px]">
                                <span className="font-sans font-black text-red-900 uppercase tracking-widest block border-b border-red-950/10 pb-1">
                                    CORE STANDARD PROTOCOLS
                                </span>
                                <ul className="list-disc pl-4 font-serif text-neutral-600 flex flex-col gap-1 font-sans">
                                    <li>
                                        <strong>Standard Attack:</strong>{' '}
                                        Unleash a single aimed strike with a
                                        light, standard, or heavy ranged or
                                        melee weapon (vs EAC/KAC).
                                    </li>
                                    <li>
                                        <strong>Spellcasting:</strong> Manifest
                                        a class spell or technological program
                                        with a manifestation interval of 1
                                        Standard Action (e.g. Area Blasters).
                                    </li>
                                    <li>
                                        <strong>Combat Maneuvers:</strong>{' '}
                                        Attempt a Bull Rush, Disarm, Grapple, or
                                        Sunder against the opponent's Kinetic
                                        Armor Class + 8 (KAC+8).
                                    </li>
                                    <li>
                                        <strong>First Aid Support:</strong>{' '}
                                        Perform an immediate medical
                                        intervention (Medicine DC 15) to
                                        stabilize an adjacent dying comrade.
                                    </li>
                                    <li>
                                        <strong>Tactical Suppression:</strong>{' '}
                                        Lay down suppressive Covering Fire or
                                        harrying distraction grids to bolster
                                        teammate vectors (+2 modifiers).
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* 2. MOVE ACTION */}
                    <div className="border border-red-950/20 bg-white p-4 rounded-xs shadow-xs flex flex-col gap-2.5">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-red-950/10 pb-2 gap-2">
                            <div className="flex items-center gap-2">
                                <span className="bg-amber-600 text-white font-sans font-black text-[9.5px] uppercase px-2 py-0.5 rounded-xs">
                                    MOVE
                                </span>
                                <h5 className="font-sans font-black text-xs md:text-sm text-neutral-900 uppercase tracking-tight">
                                    Move Action Beat // Spatial Displacement &
                                    Tactical Manipulation
                                </h5>
                            </div>
                            <div className="bg-amber-50 border border-amber-700 text-amber-905 font-mono text-[9px] font-black px-2 py-0.5 rounded-sm uppercase tracking-wide">
                                Temporal Cost: Exactly 6 Half-Seconds // 3.0
                                Seconds // 6 Combat Ticks
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                            <div className="lg:col-span-8 font-serif text-[11px] md:text-xs text-neutral-700 leading-relaxed flex flex-col gap-2">
                                <p>
                                    A Move Action governs all spatial
                                    displacement across the combat grid,
                                    including tactical land movement, swimming,
                                    clambering, flying, or burrowing. In
                                    high-stakes tactical engagements,
                                    positioning is vital--getting behind partial
                                    or improved cover can make the difference
                                    between surviving a plasma shot or getting
                                    your system ionized. A standard Move Action
                                    allows you to traverse a distance on the
                                    grid up to your character's designated land
                                    or flight speed.
                                </p>
                                <p>
                                    <em>
                                        Threat Opportunities & Guarded Steps:
                                    </em>{' '}
                                    Standard fast movement carries inherent
                                    physical risk. Exiting a square threatened
                                    by an adjacent hostile opponent triggers an
                                    immediate **Attack of Opportunity (AoO)**.
                                    To negotiate defensive space without
                                    provoking a reactive strike, you can utilize
                                    the <strong>Guarded Step</strong> protocol.
                                    A Guarded Step is a highly trained Move
                                    Action that allows you to step exactly 5
                                    feet (1 square) into any adjacent coordinate
                                    with complete physical alignment, shielding
                                    you from reactions. Equipment manipulation
                                    also rests under Move Actions: drawing
                                    weapon frames, drawing medical syringes,
                                    retrieve stowed cartridges, shifting
                                    computer data arrays, or reloading empty
                                    magazines (loading fusion cores, kinetic
                                    clips, or energy charges) each consume 1
                                    full Move Action.
                                </p>
                            </div>

                            <div className="lg:col-span-4 bg-[#fcf8f2] border border-red-950/10 p-3 rounded-xs flex flex-col gap-2 text-[10px] md:text-[11px]">
                                <span className="font-sans font-black text-red-900 uppercase tracking-widest block border-b border-red-950/10 pb-1">
                                    CORE MOVE PROTOCOLS
                                </span>
                                <ul className="list-disc pl-4 font-serif text-neutral-600 flex flex-col gap-1 font-sans">
                                    <li>
                                        <strong>Tactical Movement:</strong>{' '}
                                        Traverse your current terrestrial speed,
                                        climb ladders, crawl through conduits,
                                        or dive under debris.
                                    </li>
                                    <li>
                                        <strong>Guarded Step:</strong>{' '}
                                        Meticulously step exactly 5 feet to
                                        bypass all reactive threat coordinates
                                        (no AoO provoked).
                                    </li>
                                    <li>
                                        <strong>Manual Reload:</strong> Refeed
                                        depleted energy magazines, slot physical
                                        sniper rounds, or toggle heavy cooling
                                        loops.
                                    </li>
                                    <li>
                                        <strong>Draw or Stow:</strong> Retrieve
                                        heavy ordnance from safety harnesses or
                                        stow a standard blaster (or combine draw
                                        with movement if BAB is +1 or higher).
                                    </li>
                                    <li>
                                        <strong>Raise Frame:</strong> Stand up
                                        from a fallen, prone, or knee-locked
                                        condition, shrugging off flat-footed
                                        penalties (provokes AoO).
                                    </li>
                                    <li>
                                        <strong>Swamp Clamber-Drive:</strong>{' '}
                                        Ascend moss-laden mangrove columns or
                                        climb root tangles at half terrestrial
                                        speed.
                                    </li>
                                    <li>
                                        <strong>Debris Pivot:</strong> Change
                                        your facing or stance to maneuver around
                                        fallen skiff hulls or deep peat bogs.
                                    </li>
                                    <li>
                                        <strong>Retrieve Serum:</strong> Extract
                                        a bio-alchemical vial or medpatch from
                                        utility bandoliers or wet-packs.
                                    </li>
                                    <li>
                                        <strong>Toggle Auxiliary Gear:</strong>{' '}
                                        Start back-pack air pumps, bilge
                                        exhausts, or activate headlamps.
                                    </li>
                                    <li>
                                        <strong>Drag Ally:</strong> Drag a
                                        fallen or prone squadmate up to half
                                        your speed across slippery sludge or
                                        grass.
                                    </li>
                                    <li>
                                        <strong>Mount/Dismount:</strong> Climb
                                        onto or step off a swamp-stride skimmer
                                        or tamed reptilian beast.
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* 3. SWIFT ACTION */}
                    <div className="border border-red-950/20 bg-white p-4 rounded-xs shadow-xs flex flex-col gap-2.5">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-red-950/10 pb-2 gap-2">
                            <div className="flex items-center gap-2">
                                <span className="bg-emerald-700 text-white font-sans font-black text-[9.5px] uppercase px-2 py-0.5 rounded-xs">
                                    SWIFT
                                </span>
                                <h5 className="font-sans font-black text-xs md:text-sm text-neutral-900 uppercase tracking-tight">
                                    Swift Action Beat // Instantaneous Reflexes
                                    & Cybernetic Commands
                                </h5>
                            </div>
                            <div className="bg-emerald-50 border border-emerald-700 text-emerald-900 font-mono text-[9px] font-black px-2 py-0.5 rounded-sm uppercase tracking-wide">
                                Temporal Cost: Exactly 1 Half-Second // 0.5
                                Seconds // 1 Combat Tick
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                            <div className="lg:col-span-8 font-serif text-[11px] md:text-xs text-neutral-700 leading-relaxed flex flex-col gap-2">
                                <p>
                                    A Swift Action represents physical
                                    adjustments, rapid motor tasks, minor
                                    cybernetic activations, or split-second
                                    tactical commands that take negligible time
                                    to perform. Swift Actions are designed to be
                                    interwoven seamlessly with your standard
                                    combat turns, allowing fine modifications to
                                    gear or states. You suffer no Attacks of
                                    Opportunity when completing Swift Actions.
                                    Double-scaling of actions allows you to
                                    trade your Move Action for an extra Swift
                                    Action per round.
                                </p>
                                <p>
                                    <strong>
                                        Operational Dexterity Limit Grid:
                                    </strong>{' '}
                                    To simulate the neurological and biochemical
                                    bottlenecks of physical reaction speeds, a
                                    character's capacity to execute multiple
                                    Swift Actions in a single Combat Round is
                                    strictly bound by their overall motor
                                    agility. You can never complete more
                                    cumulative Swift Actions in a single round
                                    than your active{' '}
                                    <strong>Dexterity Modifier</strong> (minimum
                                    limit of 1). Under this limitation, a
                                    standard pioneer cannot trigger extreme
                                    sequences (e.g., executing multiple Swift
                                    commands) unless their coordination is
                                    masterfully honed. Reaching the peak
                                    performance of taking twelve Swift Actions
                                    in a single round is physically impossible
                                    unless the character is completely maxed out
                                    with a godlike Dexterity score of 34 or
                                    higher (+12 modifier), requiring multiple
                                    slot cybernetic bio-implants and rare
                                    marsh-fever chemical enhancements.
                                </p>
                                <p>
                                    <em>
                                        Systemic Configurations & Instant
                                        Adjustments:
                                    </em>{' '}
                                    The premier application of Swift Actions is
                                    modifying armor operation profiles. Tactical
                                    armor frames feature micro-shield matrices,
                                    chemical filtration systems, and mag-locks.
                                    Altering shield frequency, switching scopes
                                    (e.g., thermal to night-vision), or setting
                                    mag-grips requires a swift finger press.
                                    Moving into a flat-footed defense is another
                                    core option: throwing yourself flat onto the
                                    ship grating (<strong>Drop Prone</strong>)
                                    protects from sniper sights (+4 AC vs ranged
                                    attacks beyond 30 feet) while sacrificing
                                    melee posture. It can also manage targeting
                                    systems (shifting specialized target
                                    tracking dots or focus grids to a fresh
                                    enemy).
                                </p>
                            </div>

                            <div className="lg:col-span-4 bg-[#fcf8f2] border border-red-950/10 p-3 rounded-xs flex flex-col gap-2 text-[10px] md:text-[11px]">
                                <span className="font-sans font-black text-red-900 uppercase tracking-widest block border-b border-red-950/10 pb-1">
                                    CORE SWIFT PROTOCOLS
                                </span>
                                <ul className="list-disc pl-4 font-serif text-neutral-600 flex flex-col gap-1 font-sans">
                                    <li>
                                        <strong>Drop Prone:</strong> Instantly
                                        throw your frame flat onto the planetary
                                        ground or structural deck plates to
                                        evade range sight.
                                    </li>
                                    <li>
                                        <strong>Toggle Armor Mode:</strong>{' '}
                                        Activate energy shields, lock magnetic
                                        boot plates, or open oxygen/carbon
                                        recyclers.
                                    </li>
                                    <li>
                                        <strong>Weapon Retargeting:</strong>{' '}
                                        Shift electronic tracking focus, heavy
                                        turret configurations, or target-locked
                                        drones.
                                    </li>
                                    <li>
                                        <strong>Quick Draw:</strong> Retrieve a
                                        primary weapon from tactical holsters
                                        instantly (requires specialized Feats).
                                    </li>
                                    <li>
                                        <strong>Sub-Processor Ping:</strong>{' '}
                                        Send a quick verbal warning or fire
                                        short command telemetry codes to
                                        automated robotic drones.
                                    </li>
                                    <li>
                                        <strong>Drop Held Item:</strong> Release
                                        gripped flash-casters or manual machetes
                                        into the bog mud.
                                    </li>
                                    <li>
                                        <strong>Biomass Analysis:</strong>{' '}
                                        Glance at environmental hazard gauges to
                                        check local swamp acidity or gas levels.
                                    </li>
                                    <li>
                                        <strong>Muffle Boots:</strong> Press
                                        silent switches on mag-boots to engage
                                        rubberized dampener rings.
                                    </li>
                                    <li>
                                        <strong>Scope Twist:</strong> Toggle
                                        focus between short-range floodlights
                                        and long-wave infrared tracking beams.
                                    </li>
                                    <li>
                                        <strong>Quick Tap Reset:</strong> Slap
                                        the chassis of a clogged weapon to clear
                                        marsh algae debris from firing ports.
                                    </li>
                                    <li>
                                        <strong>Telemetry Squelch:</strong> Mute
                                        active audio transceiver lines to
                                        prevent bog gators from tracking vocal
                                        cords.
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* 4. FULL ACTION */}
                    <div className="border border-red-950/20 bg-white p-4 rounded-xs shadow-xs flex flex-col gap-2.5">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-red-950/10 pb-2 gap-2">
                            <div className="flex items-center gap-2">
                                <span className="bg-red-800 text-white font-sans font-black text-[9.5px] uppercase px-2 py-0.5 rounded-xs">
                                    FULL
                                </span>
                                <h5 className="font-sans font-black text-xs md:text-sm text-neutral-900 uppercase tracking-tight">
                                    Full Action Beat // Comprehensive Unbroken
                                    Momentum & Concentration
                                </h5>
                            </div>
                            <div className="bg-red-50 border border-red-800 text-red-900 font-mono text-[9px] font-black px-2 py-0.5 rounded-sm uppercase tracking-wide">
                                Temporal Cost: Exactly 12 Half-Seconds // 6.0
                                Seconds // All 12 Combat Ticks
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                            <div className="lg:col-span-8 font-serif text-[11px] md:text-xs text-neutral-700 leading-relaxed flex flex-col gap-2">
                                <p>
                                    A Full Action consumes the absolute limit of
                                    your character's focus, physical capacity,
                                    and time during a Combat Round. When
                                    initiating a Full Action, you consolidate
                                    all standard, move, and swift action phases
                                    into one cumulative sequence. It represents
                                    continuous output over the complete 6-second
                                    window, which means you must remain locked
                                    in position unless the Full Action itself
                                    dictates a specific movement component (such
                                    as charging or running).
                                </p>
                                <p>
                                    <em>Full Attack and Offensive Volume:</em>{' '}
                                    The hallmark of tactical offense is the
                                    **Full Attack**. This protocol allows you to
                                    execute two sequential attack rolls with
                                    your equipped weapons. Because rapid-fire
                                    recoil and split-second focus shift
                                    compromises accuracy, both attacks suffer a
                                    flat -4 penalty to the hit roll. However,
                                    doubling your offensive volume is often
                                    essential to pierce heavy stamina layers.
                                    Running represents another continuous Full
                                    Action, allowing you to sprint at 4x speed
                                    in a straight line, which leaves you
                                    completely flat-footed and disables
                                    reactions. Withdrawing is the ultimate
                                    escape; it lets you move at double speed out
                                    of threatened zones, ensuring that your
                                    starting square does not provoke any of
                                    opportunity attacks from adjacent enemies.
                                </p>
                            </div>

                            <div className="lg:col-span-4 bg-[#fcf8f2] border border-red-950/10 p-3 rounded-xs flex flex-col gap-2 text-[10px] md:text-[11px]">
                                <span className="font-sans font-black text-red-900 uppercase tracking-widest block border-b border-red-950/10 pb-1">
                                    CORE FULL PROTOCOLS
                                </span>
                                <ul className="list-disc pl-4 font-serif text-neutral-600 flex flex-col gap-1 font-sans">
                                    <li>
                                        <strong>Full Attack:</strong> Unleash
                                        two consecutive weaponry attacks
                                        (melee/ranged/unarmed) at a combined -4
                                        penalty to both.
                                    </li>
                                    <li>
                                        <strong>Tactical Charge:</strong> Move
                                        up to double your speed in a straight
                                        line and make one melee attack at -2
                                        (leaves you with a -2 AC penalty).
                                    </li>
                                    <li>
                                        <strong>Tactical Withdraw:</strong>{' '}
                                        Retreat from combat up to double speed,
                                        making the starting coordinate
                                        completely immune to AoOs.
                                    </li>
                                    <li>
                                        <strong>Run Sprint:</strong> Dash in a
                                        straight line at up to 4x your speed (3x
                                        in heavy frames), leaving you
                                        flat-footed.
                                    </li>
                                    <li>
                                        <strong>Coup de Grace:</strong> Execute
                                        an automatic critical coup-de-grace
                                        against a helpless adjacent target
                                        (Fortitude DC saves apply).
                                    </li>
                                    <li>
                                        <strong>Heavy Channeling:</strong>{' '}
                                        Recalibrate and rev up heavy turbine
                                        engines or spellcasting arrays under
                                        immense pressure.
                                    </li>
                                    <li>
                                        <strong>
                                            Swamp-Trek Force-Through:
                                        </strong>{' '}
                                        Muscle through thick, waist-deep
                                        quicksand bogs that normally require
                                        multiple rounds of movement.
                                    </li>
                                    <li>
                                        <strong>Heavy Weapon Set-Up:</strong>{' '}
                                        Mount a tripod-based plasma caster or
                                        continuous heavy flamer barrel onto
                                        muddy ground anchors.
                                    </li>
                                    <li>
                                        <strong>
                                            Complex Security Bypass:
                                        </strong>{' '}
                                        Hotwire a submerged security console
                                        lock or open pressurized submarine hatch
                                        doors.
                                    </li>
                                    <li>
                                        <strong>Suture Wound Protocol:</strong>{' '}
                                        Perform complex field surgery to halt
                                        persistent severe arterial bleeding
                                        (restores 1d4 Hit Points).
                                    </li>
                                    <li>
                                        <strong>Total System Purge:</strong> Run
                                        diagnostic sweeps to cleanse cybernetic
                                        grids of active cyber-toxins and
                                        neuro-poisons.
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* 5. DUAL-ROUND GRAND BEAT */}
                    <div className="border border-[#701a75]/30 bg-white p-4 rounded-xs shadow-xs flex flex-col gap-2.5">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-[#701a75]/20 pb-2 gap-2">
                            <div className="flex items-center gap-2">
                                <span className="bg-[#701a75] text-white font-sans font-black text-[9.5px] uppercase px-2 py-0.5 rounded-xs">
                                    GRAND
                                </span>
                                <h5 className="font-sans font-black text-xs md:text-sm text-neutral-900 uppercase tracking-tight">
                                    Dual-Round Grand Beat // Mega-System
                                    Overload & Ancient Swamp-Ritual Manipulation
                                </h5>
                            </div>
                            <div className="bg-purple-50 border border-purple-800 text-purple-900 font-mono text-[9px] font-black px-2 py-0.5 rounded-sm uppercase tracking-wide">
                                Temporal Cost: Exactly 24 Half-Seconds // 12.0
                                Seconds // All 24 Combat Ticks (Two Full Combat
                                Rounds)
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                            <div className="lg:col-span-8 font-serif text-[11px] md:text-xs text-neutral-700 leading-relaxed flex flex-col gap-2">
                                <p>
                                    A Dual-Round Grand Beat represents the
                                    absolute pinnacle of strategic commitment,
                                    spatial meditation, and processing load
                                    available to a swampfaring pioneer. This
                                    timing category covers actions so complex,
                                    heavy, or mystically intensive that they
                                    cannot be contained within the standard
                                    six-second local round. Initiating a
                                    Dual-Round Grand Beat requires you to commit
                                    your entire turn--Standard, Move, and Swift
                                    phases--for two consecutive Combat Rounds.
                                    During this twelve-second window of extreme
                                    concentration, your character is locked in
                                    key coordination frequencies, making you
                                    highly susceptible to enemy disruption.
                                </p>
                                <p>
                                    <em>
                                        Interruption Vectors & Defense
                                        Penalties:
                                    </em>{' '}
                                    Because your attention is entirely consumed
                                    by the grand beat, you suffer a flat{' '}
                                    <strong>-4 penalty to EAC and KAC</strong>{' '}
                                    while active, and you cannot react with any
                                    Attacks of Opportunity or make Saving Throws
                                    without risking a total system collapse. If
                                    you take damage from an opponent while
                                    conducting a Grand Beat, you must succeed at
                                    a **Fortitude or Will Saving Throw (DC = 10
                                    + Damage Received)** or the process is
                                    violently aborted, triggering a severe
                                    system backlash that leaves your character
                                    Stunned for one full tick. Completing a
                                    Dual-Round Grand Beat allows you to activate
                                    cataclysmic weapons, perform ultimate
                                    biosurgery, reboot master engine cores, or
                                    complete powerful marsh-shamanic rituals
                                    that reshape the environment.
                                </p>
                            </div>

                            <div className="lg:col-span-4 bg-[#faf5ff] border border-purple-900/10 p-3 rounded-xs flex flex-col gap-2 text-[10px] md:text-[11px]">
                                <span className="font-sans font-black text-purple-950 uppercase tracking-widest block border-b border-purple-900/10 pb-1">
                                    CORE GRAND BEAT PROTOCOLS
                                </span>
                                <ul className="list-disc pl-4 font-serif text-neutral-600 flex flex-col gap-1 font-sans">
                                    <li>
                                        <strong>
                                            Tectonic Marsh-Resonance:
                                        </strong>{' '}
                                        Attune your mental grid to the marsh,
                                        summoning roots to rise and entangle all
                                        enemies in a 30-foot radius.
                                    </li>
                                    <li>
                                        <strong>Ultimate Biosurgery:</strong>{' '}
                                        Recompile a badly mangled clone or
                                        robotic squadmate at 0 HP, restoring
                                        them to 50% Stamina and active state.
                                    </li>
                                    <li>
                                        <strong>
                                            Heavy Railfire Calibration:
                                        </strong>{' '}
                                        Power up and aim a double-slotted
                                        swamp-railgun to fire a
                                        hyper-accelerated kinetic charge through
                                        three solid structures.
                                    </li>
                                    <li>
                                        <strong>
                                            Submerged Sub-Core Reboot:
                                        </strong>{' '}
                                        Manually override the flooded main
                                        systems of a swamp-crawler vehicle to
                                        restart full engine thrusters.
                                    </li>
                                    <li>
                                        <strong>Bio-Toxin Synthesis:</strong>{' '}
                                        Brew a highly unstable concentrate of
                                        airborne toxic spores using local swamp
                                        lily bulbs and inject it into a
                                        wide-delivery aerosol launcher.
                                    </li>
                                    <li>
                                        <strong>Cataclysmic Spellcast:</strong>{' '}
                                        Churn a complex tier-5 arcane grid to
                                        call down an acidic meteor shower,
                                        melting cover and armor alike.
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* ACTION REGISTRY TABLE */}
            <div className="flex flex-col gap-3 mt-2">
                <h4 className="font-sans font-black text-xs text-red-950 uppercase tracking-widest border-b border-red-950 pb-1.5 flex items-center gap-1.5">
                    <FileText className="w-4 h-4 text-red-800" /> TABLE 8-1:
                    COMPLETE ACTION MATRIX PROTOCOL
                </h4>
                <div className="border border-red-950/40 bg-white rounded-xs">
                    <table className="w-full text-left font-sans text-xs border-collapse">
                        <thead>
                            <tr className="bg-[#fdf2f2] border-b border-red-950 font-mono text-[8.5px] font-bold uppercase text-red-900">
                                <th className="p-2 border-r border-red-950/20 w-44">
                                    ACTION PROTOCOL
                                </th>
                                <th className="p-2 border-r border-red-950/20 text-center w-24">
                                    TYPE
                                </th>
                                <th className="p-2 border-r border-red-950/20 text-center w-24">
                                    PROVOKES AoO?
                                </th>
                                <th className="p-2">
                                    OPERATIONAL PARAMETERS & RULES
                                </th>
                            </tr>
                        </thead>
                        <tbody className="font-mono text-[11px] divide-y divide-red-950/15">
                            {COMBAT_ACTIONS_DATABASE.map((act, idx) => (
                                <tr key={idx} className="hover:bg-red-50/30">
                                    <td className="p-1.5 border-r border-red-950/15 font-sans font-black text-neutral-900 text-[11.5px]">
                                        {act.action}
                                    </td>
                                    <td className="p-1.5 border-r border-red-950/15 text-center font-bold">
                                        <span
                                            className={`px-1.5 py-0.5 text-[9.5px] uppercase font-bold text-white rounded-xs ${
                                                act.type === 'Standard'
                                                    ? 'bg-cyan-800'
                                                    : act.type === 'Move'
                                                      ? 'bg-amber-600'
                                                      : act.type === 'Swift'
                                                        ? 'bg-emerald-700'
                                                        : act.type === 'Full'
                                                          ? 'bg-red-800'
                                                          : 'bg-neutral-800'
                                            }`}>
                                            {act.type}
                                        </span>
                                    </td>
                                    <td className="p-1.5 border-r border-red-950/15 text-center font-bold font-sans text-[#b91c1c] text-[10.5px]">
                                        {act.provokes}
                                    </td>
                                    <td className="p-1.5 font-serif text-neutral-600 text-[11px] leading-tight pr-1.5">
                                        {act.note}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* COMBAT MANEUVERS & DEFENSES */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-2">
                {/* Left: Combat Maneuvers vs KAC + 8 */}
                <div className="flex flex-col gap-3">
                    <h4 className="font-sans font-black text-xs text-red-950 uppercase tracking-widest border-b border-red-950 pb-1.5 flex items-center gap-1.5">
                        <Activity className="w-4 h-4 text-red-700" /> COMBAT
                        MANEUVERS MATRIX (TARGET: KAC + 8)
                    </h4>
                    <p className="font-serif text-[11.5px] text-neutral-600 leading-relaxed">
                        Combat maneuvers are specialized attacks that bypass
                        traditional damage tracking, altering combat positioning
                        or equipment status. Instead of targeting standard Armor
                        Class, you must roll vs{' '}
                        <strong>Kinetic Armor Class (KAC) + 8</strong>.
                        Modifiers for size and specialized feats apply.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-1">
                        {COMBAT_MANEUVERS.map((man, idx) => (
                            <div
                                key={idx}
                                className="border border-red-950/15 bg-white p-3 rounded-xs shadow-xs text-xs">
                                <span className="font-sans font-black text-red-900 border-b border-red-950/10 pb-1 mb-1 block uppercase text-[10.5px] tracking-wide">
                                    {man.name} Protocol
                                </span>
                                <p className="font-serif text-[11px] text-neutral-600 leading-snug">
                                    {man.effect}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right: Cover & Concealment */}
                <div className="flex flex-col gap-3">
                    <h4 className="font-sans font-black text-xs text-red-950 uppercase tracking-widest border-b border-red-950 pb-1.5 flex items-center gap-1.5">
                        <Crosshair className="w-4 h-4 text-red-700" /> TACTICAL
                        DEFENSE (COVER & CONCEALMENT MODIFIERS)
                    </h4>
                    <p className="font-serif text-[11.5px] text-neutral-600 leading-relaxed">
                        Intervening walls, atmospheric disruption, tactical
                        shields, or optical camouflage mitigate incoming damage
                        grids:
                    </p>
                    <div className="border border-red-950/40 bg-white rounded-xs">
                        <table className="w-full text-left font-sans text-xs border-collapse">
                            <thead>
                                <tr className="bg-[#fffbeb] border-b border-red-900 font-mono text-[8.5px] font-bold uppercase text-slate-700">
                                    <th className="p-2 border-r border-[#e5e7eb] w-36">
                                        DEFENSE TYPE
                                    </th>
                                    <th className="p-2 border-r border-[#e5e7eb] text-center w-36">
                                        TACTICAL MODIFIER
                                    </th>
                                    <th className="p-2">
                                        METRIC & STRUCTURAL PARAMETERS
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="font-mono text-[10.5px] divide-y divide-[#e5e7eb]">
                                {COVER_CONCEALMENT_REGISTRY.map((cov, idx) => (
                                    <tr
                                        key={idx}
                                        className="hover:bg-amber-50/5">
                                        <td className="p-1.5 border-r border-[#e5e7eb] font-sans font-black text-red-950 text-[11px]">
                                            {cov.name}
                                        </td>
                                        <td className="p-1.5 border-r border-[#e5e7eb] text-center font-bold text-red-900 text-[10px] bg-red-50/10">
                                            {cov.modifier}
                                        </td>
                                        <td className="p-1.5 font-serif text-neutral-600 text-[11px] leading-tight pr-1">
                                            {cov.detail}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div className="bg-[#f0f9ff] border border-blue-200 p-2.5 rounded-sm">
                        <h5 className="font-sans font-black text-[9px] uppercase text-blue-900 tracking-wider mb-1">
                            OPTICAL JAMMING & ZERO-VISION ENVIRONMENTS
                        </h5>
                        <p className="font-serif text-[10.5px] text-neutral-700 leading-normal">
                            If a creature is hidden in total concealment
                            (invisible or total shadows), its exact location
                            square must be guessed or detected via sound/thermal
                            scans unless actively identified.
                        </p>
                    </div>
                </div>
            </div>

            {/* HEALTH, STAMINA, INJURY AND DEATH PROTOCOLS */}
            <div className="border-2 border-red-950 p-4 bg-[#fff1f2] rounded-xs shadow-[2px_2px_0px_rgba(153,27,27,1)] flex flex-col gap-4 mt-2">
                <h4 className="text-xs font-mono font-black text-red-800 uppercase tracking-widest pb-1 border-b border-red-800 flex justify-between items-center">
                    <span className="flex items-center gap-1.5">
                        <Skull className="w-4 h-4 text-red-600" />
                        LIFE PROTOCOL METRICS & THE MORTAL COIL
                    </span>
                    <span className="text-neutral-400">PAG. 250 - 253</span>
                </h4>

                {/* Life cycle timeline visualization */}
                <div className="grid grid-cols-1 md:grid-cols-5 gap-3.5">
                    {/* Step 1 */}
                    <div className="border border-red-950/20 bg-white p-3 flex flex-col gap-1.5 text-xs">
                        <span className="font-mono text-[9px] font-bold text-[#15803d]">
                            HEALTHY STATE // 1
                        </span>
                        <h5 className="font-sans font-black border-b border-black/5 pb-0.5 uppercase text-neutral-900">
                            STAMINA BUFFER
                        </h5>
                        <p className="font-serif text-[10px] leading-tight text-neutral-600">
                            Incoming combat damage depletes Stamina Points (SP)
                            first. Real armor shields critical organs.
                        </p>
                    </div>

                    {/* Step 2 */}
                    <div className="border border-red-950/20 bg-white p-3 flex flex-col gap-1.5 text-xs">
                        <span className="font-mono text-[9px] font-bold text-[#b45309]">
                            WOUND STATE // 2
                        </span>
                        <h5 className="font-sans font-black border-b border-black/5 pb-0.5 uppercase text-neutral-900">
                            HIT POINTS DAMAGE
                        </h5>
                        <p className="font-serif text-[10px] leading-tight text-neutral-600">
                            With 0 SP, damage is subtracted from Hit Points
                            (HP). Internal skeletal or circuitry breaks begin.
                        </p>
                    </div>

                    {/* Step 3 */}
                    <div className="border border-red-950/20 bg-white p-3 flex flex-col gap-1.5 text-xs">
                        <span className="font-mono text-[9px] font-bold text-[#b91c1c]">
                            FALLEN STATE // 3
                        </span>
                        <h5 className="font-sans font-black border-b border-black/5 pb-0.5 uppercase text-neutral-900">
                            SYSTEM FAILURE
                        </h5>
                        <p className="font-serif text-[10px] leading-tight text-neutral-600">
                            Reaching 0 HP causes you to fall unconscious.
                            Unstable bleeding grids require stabilization.
                        </p>
                    </div>

                    {/* Step 4 */}
                    <div className="border border-red-950/20 bg-white p-3 flex flex-col gap-1.5 text-xs col-span-1 md:col-span-2 bg-red-100/30">
                        <span className="font-mono text-[9px] font-bold text-[#7f1d1d] flex items-center gap-1">
                            <AlertTriangle className="w-3 h-3 text-red-500" />{' '}
                            DYING & RESOLVE LIMITS // 4
                        </span>
                        <h5 className="font-sans font-black border-b border-red-950/15 pb-0.5 uppercase text-red-950">
                            THE DYING TIMELINE
                        </h5>
                        <p className="font-serif text-[10px] leading-tight text-neutral-700">
                            At start of turn, if dying, you lose{' '}
                            <strong>1 Resolve Point (RP)</strong>. If you are
                            ever forced to lose RP but have 0 RP remaining, you
                            expire instantly.
                        </p>
                    </div>
                </div>

                {/* Details boxes on Healing & Stabilization */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-serif text-xs text-neutral-850 leading-relaxed">
                    <div className="bg-white border border-red-950/25 p-3 flex flex-col gap-2">
                        <h5 className="font-sans font-black text-red-950 border-b border-red-950/10 pb-1 uppercase tracking-wide text-[10px] flex items-center gap-1">
                            <Heart className="w-3.5 h-3.5 text-green-700 font-bold" />{' '}
                            STABILIZING METHODOLOGY Protocols
                        </h5>
                        <p className="text-[11px] text-neutral-600">
                            A dying character can be stabilized through the
                            following operational steps:
                        </p>
                        <ul className="list-disc pl-4 text-[10.5px] text-neutral-600 flex flex-col gap-1 font-sans">
                            <li>
                                <strong>Spend Resolve (RP):</strong> On your
                                turn, you can spend **1/4th of your maximum RP**
                                (minimum 1, or 1 RP if low max) to instantly
                                stabilize. You cease bleeding but remain
                                unconscious at 0 HP.
                            </li>
                            <li>
                                <strong>
                                    First Aid Check (Medicine DC 15):
                                </strong>{' '}
                                An ally can administer advanced sutures or
                                injection clamps. Success stabilizes you.
                            </li>
                            <li>
                                <strong>Medpatch or Serum:</strong> Injecting
                                standard curative serums halts the dying process
                                automatically.
                            </li>
                        </ul>
                    </div>

                    <div className="bg-white border border-red-950/25 p-3 flex flex-col gap-2">
                        <h5 className="font-sans font-black text-red-950 border-b border-red-950/10 pb-1 uppercase tracking-wide text-[10px] flex items-center gap-1">
                            <Compass className="w-3.5 h-3.5 text-red-700" /> THE
                            SOLL-POINT REGION (STAYING ALIVE)
                        </h5>
                        <p className="text-[11px] text-neutral-600">
                            Once stable, your system begins internal synthesis
                            toward consciousness:
                        </p>
                        <ul className="list-disc pl-4 text-[10.5px] text-neutral-600 flex flex-col gap-1 font-sans">
                            <li>
                                <strong>Spend 1 RP to Stay Alive:</strong> If
                                stabilized, you can spend 1 RP to recover 1 HP.
                                You wake up and can act normally on your next
                                turn.
                            </li>
                            <li>
                                <strong>10-Minute Rest SP Recovery:</strong>{' '}
                                After an encounter, spent Stamina Points can be
                                restored entirely by resting for 10 sequential
                                minutes and spending exactly **1 Resolve
                                Point**. Mechanical repair links apply for
                                robotic characters.
                            </li>
                            <li>
                                <strong>Defeated (Coup de Grace):</strong>{' '}
                                Striking a helpless target adjacent to you is a
                                Full Action. Deals automatic critical damage. If
                                they survive, they must make a Fortitude save
                                (DC 10 + damage dealt) or die.
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* DETAILED TACTICAL CONDITIONS GLOSSARY */}
            <div className="flex flex-col gap-3 mt-2">
                <h4 className="font-sans font-black text-xs text-red-950 uppercase tracking-widest border-b border-red-950 pb-1.5 flex items-center gap-1.5 font-sans">
                    <TrendingUp className="w-4 h-4 text-red-800 font-bold" />{' '}
                    THE TACTICAL CONDITIONS & BIOMETRIC DEBUFFS INDEX
                </h4>
                <p className="font-serif text-xs text-neutral-600 leading-relaxed max-w-5xl">
                    Conditions modify standard attributes, limit action
                    distributions, or render tactical parameters faulty.
                    Characters can suffer multiple concurrent conditions. Read
                    the detailed Starfinder biometric diagnostic parameters
                    ledger below:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                    {CONDITIONS_DICTIONARY.map((con, idx) => (
                        <div
                            key={idx}
                            className="border border-red-950/15 bg-white p-3 rounded-xs shadow-xs flex flex-col gap-1 text-xs">
                            <span className="font-sans font-black text-red-950 uppercase tracking-wider text-[11px] border-b border-black/5 pb-1 block">
                                {con.name} Condition
                            </span>
                            <p className="font-serif text-[11px] text-neutral-600 leading-snug">
                                {con.effect}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* MOVEMENT GRID COORDINATION DETAILS */}
            <div className="border border-red-950 bg-white p-5 rounded-xs flex flex-col gap-3.5 mt-2">
                <h4 className="text-xs font-sans font-black text-red-950 uppercase tracking-widest pb-1 border-b border-red-950/15 flex justify-between items-center">
                    <span className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-red-800" />
                        GRID MOVEMENT & ANGLE THREAT COORDINATION
                    </span>
                    <span className="font-mono text-[9px] text-[#b45309] font-bold">
                        TACTICAL VECTOR GRID
                    </span>
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-serif text-xs leading-relaxed text-neutral-700">
                    <div className="flex flex-col gap-1.5 border-r border-dashed border-red-950/10 pr-4">
                        <strong className="font-sans font-black uppercase text-[10px] text-red-950">
                            Diagonal Calculation Protocol:
                        </strong>
                        <p className="text-[11px] text-neutral-600">
                            When tracing diagonal moves through the standard
                            5-foot battle grid, the first diagonal square counts
                            as **5 feet** of speed expended. The second diagonal
                            counts as **10 feet**, and this pattern continues (5
                            ft, 10 ft, 5 ft, 10 ft).
                        </p>
                    </div>

                    <div className="flex flex-col gap-1.5 border-r border-dashed border-red-950/10 pr-4">
                        <strong className="font-sans font-black uppercase text-[10px] text-red-950">
                            Attacks of Opportunity (AoO):
                        </strong>
                        <p className="text-[11px] text-neutral-600">
                            You threaten adjacent coordinates. Provoked if an
                            opponent exits a threatened square or performs a
                            non-melee action within reach (e.g. firing a ranged
                            weapon, throwing a grenade, or casting spells).
                            Standard reaction gives 1 free attack at your
                            highest attack bonus.
                        </p>
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <strong className="font-sans font-black uppercase text-[10px] text-red-950">
                            Flanking Coordination (+2 Bonus):
                        </strong>
                        <p className="text-[11px] text-neutral-600">
                            If two companions are in melee combat and can trace
                            a straight vector directly through opposite corners
                            or sides of an opponent's square, the target is
                            flanked, granting both attackers a **+2 insight
                            bonus** to melee attacks.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
