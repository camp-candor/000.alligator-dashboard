import React from 'react'
import {
    Skull,
    Sparkles,
    Dice5,
    ShieldAlert,
    ShieldX,
    Flame,
    Brain,
    Activity,
    BookOpen,
    Zap,
} from 'lucide-react'

interface MonsterManeuver {
    roll: number
    category: string
    exampleName: string
    impactType: string
    mechanic: string
}

const MONSTER_MATRIX_ROWS: MonsterManeuver[] = [
    {
        roll: 4,
        category: 'Lethal Swipe',
        exampleName: 'Shattering Ground Slam',
        impactType: 'Moderate Damage',
        mechanic:
            'Unleashes a sudden shockwave dealing 2D8 bludgeoning damage; knocks adjacent heroes Prone on missed AGL check.',
    },
    {
        roll: 5,
        category: 'Roar of Fright',
        exampleName: 'Terror Shriek',
        impactType: 'Fear Condition',
        mechanic:
            'Emit a bone-chilling cry. Targets within 10m must pass a WIL check or suffer the Scared condition (adds Bane to all actions).',
    },
    {
        roll: 6,
        category: 'Bite & Capture',
        exampleName: 'Vampiric Clamp',
        impactType: 'Stuck Condition',
        mechanic:
            "Bites with razor-sharp teeth dealing 1D10 damage. The hero is Stuck in the monster's maw, taking automatic damage each initiative.",
    },
    {
        roll: 7,
        category: 'Sweeping Cleave',
        exampleName: 'Tail Whip Stomp',
        impactType: 'Massive Knockback',
        mechanic:
            'Sweeps with unmatched power. Deals 2D12 damage and flings targets 2D6 meters in a random direction.',
    },
    {
        roll: 8,
        category: 'Acidic Discharge',
        exampleName: 'Corrosive Vomit',
        impactType: 'Armor Melting',
        mechanic:
            'Spews burning gastric acid. Deals 2D10 acid damage and strips 1 point of permanent armor rating on a direct hit.',
    },
    {
        roll: 9,
        category: 'Primal Charge',
        exampleName: 'Bull-Rush Stampede',
        impactType: 'Physical Displacement',
        mechanic:
            'Charges 10 meters forward. Anyone in the path suffers 2D8 bludgeoning damage and is pushed back and knocked Prone.',
    },
    {
        roll: 10,
        category: 'Blinding Dust',
        exampleName: 'Dirt Cloud Kick',
        impactType: 'Blinded Condition',
        mechanic:
            'Scrapes the ground to fling debris. Targets within 5 meters must make a reflex test or suffer Blinded for 1 turn.',
    },
    {
        roll: 11,
        category: 'Disarming Blow',
        exampleName: 'Shield Cracker Hand',
        impactType: 'Weapon Loss',
        mechanic:
            'Delivers a heavy overhead blow dealing 1D12 damage and forces target to drop their currently equipped shield or weapon.',
    },
    {
        roll: 12,
        category: 'Toxic Spores',
        exampleName: 'Felling Spore Expulsion',
        impactType: 'Poison Condition',
        mechanic:
            'Expels a cloud of deadly spores. Unshielded heroes take 1D6 toxic damage and gain the Poisoned condition.',
    },
    {
        roll: 13,
        category: 'Energy Drain',
        exampleName: 'Void Gaze Infusion',
        impactType: 'Action Exhaustion',
        mechanic:
            'Fixes an alien eye on the challenger. The target must pass a WIL check or lose their next Action turn entirely.',
    },
    {
        roll: 14,
        category: 'Piercing Horns',
        exampleName: 'Gore Thrust Burst',
        impactType: 'Armor Penetration',
        mechanic:
            'Thrusts natural spikes forward, dealing 3D6 damage and completely bypassing any armor protections.',
    },
    {
        roll: 15,
        category: 'Entangling Grapple',
        exampleName: 'Tendril Snare Wraps',
        impactType: 'Action Economy Lockout',
        mechanic:
            'Sprouts grasping vines or tentacles. Securely wraps 1 target, dealing 2D6 damage over time until an escape roll is passed.',
    },
    {
        roll: 16,
        category: 'Heat Combustion',
        exampleName: 'Sulfur Fire Breath',
        impactType: 'Heavy Fire AoE',
        mechanic:
            'Breathes a cone of hot sulfuric flame. All characters in front take 3D6 fire damage, igniting flammable gear.',
    },
    {
        roll: 17,
        category: 'Paralyzing Gaze',
        exampleName: 'Stonework Petrifying Look',
        impactType: 'Stun Duration',
        mechanic:
            'Casts a freezing gaze on an opponent. Target is paralyzed with fear (Stunned) until they can recover with a CON check.',
    },
    {
        roll: 18,
        category: 'Double Cleave Flurry',
        exampleName: 'Dual Claw Frenzy',
        impactType: 'High Physical Output',
        mechanic:
            'Strikes twice in swift succession. Resolves two distinct claw tests dealing 1D10 damage each to nearby targets.',
    },
    {
        roll: 19,
        category: 'Ethereal Distortion',
        exampleName: 'Phase Shift Jump',
        impactType: 'Teleport Attack',
        mechanic:
            'Dissolves into mist, teleporting up to 12 meters behind the furthest ranged hero and executing a 2D8 surprise strike.',
    },
    {
        roll: 20,
        category: 'Corrupting Presence',
        exampleName: 'Blight Malediction Word',
        impactType: 'Willpower Siphon',
        mechanic:
            'Utters a dark ancient chant. All heroes within line of sight lose 2D6 Willpower points, draining spellcasting pools.',
    },
    {
        roll: 21,
        category: 'Crushing Swallow',
        exampleName: 'Apex Feasting Gulp',
        impactType: 'Total Suppression',
        mechanic:
            "Gulps down a Prone target whole. Deals 3D10 crushing damage. Swallowed targets are blind, suffocated, and can't use items.",
    },
    {
        roll: 22,
        category: 'Searing Heatwave',
        exampleName: 'Magma Pool Fount',
        impactType: 'Extreme Fire Splash',
        mechanic:
            'Triggers a geothermal eruption. All floor tiles within 8 meters become molten rock, dealing 3D8 fire damage per round.',
    },
    {
        roll: 23,
        category: 'Vortex Attraction',
        exampleName: 'Gravitational Singularity',
        impactType: 'Strategic Pull',
        mechanic:
            'Manipulates space-time. Pulls all characters 4 meters inward towards the center point and deals 2D12 crushing impact damage.',
    },
    {
        roll: 24,
        category: 'Cataclysmic Apex Strike',
        exampleName: 'Ultimate Apocalyptic Fall',
        impactType: 'Severe Fatal Doom',
        mechanic:
            'Leaps and crashes down dealing 4D12 massive bludgeoning damage. Triggers direct limb injury tests and ignores half-damage parries.',
    },
]

export function DragonbaneMonsterAttacksTable() {
    return (
        <section
            id="section-monster-attacks-static"
            className="border-4 border-double border-black p-6 rounded bg-stone-50/15 flex flex-col gap-6 selection:bg-neutral-800 selection:text-white">
            {/* SECTION HEADER */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-black pb-4">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-black text-amber-50 rounded">
                        <Skull className="w-5 h-5 text-red-500" />
                    </div>
                    <div>
                        <h2 className="font-serif text-2xl font-black uppercase tracking-tight text-neutral-900">
                            Monster Attack Table
                        </h2>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* PARADIGM COLUMN 1: THE AUTO-HIT CERTAINTY */}
                <div className="border border-black bg-white rounded p-4 flex flex-col gap-3 shadow-2xs">
                    <div className="flex items-center gap-2 border-b border-neutral-200 pb-2">
                        <ShieldX className="w-4 h-4 text-red-600" />
                        <h4 className="font-serif font-black text-xs text-neutral-900 uppercase">
                            I. The Auto-Hit Certainty
                        </h4>
                    </div>
                    <p className="font-serif text-xs text-neutral-700 leading-relaxed">
                        The fundamental design pillar of the{' '}
                        <b>Monster Attacks Matrix</b> is the total elimination
                        of standard humanoid attack 4 x D6 accuracy checks.
                    </p>
                    <ul className="list-disc pl-5 font-serif text-xs text-neutral-600 space-y-1">
                        <li>
                            <b>Guaranteed Hits:</b> Monsters never roll 4 x D6
                            to test armor penetration or combat ratings. Their
                            triggered initiative maneuvers activate and land
                            instantly.
                        </li>
                        <li>
                            <b>Brutal Action Economy Tax:</b> These actions
                            cannot be parsed or parried with standard weapons or
                            shields. Adventurers face a severe logistical
                            trade-off: immediately burn their sole action for
                            the round to roll a hazard-evade check, or stand
                            passive and absorb raw damage into armor and core
                            HP.
                        </li>
                    </ul>
                </div>

                {/* PARADIGM COLUMN 2: THE FEROCITY VARIABLE */}
                <div className="border border-black bg-white rounded p-4 flex flex-col gap-3 shadow-2xs">
                    <div className="flex items-center gap-2 border-b border-neutral-200 pb-2">
                        <Zap className="w-4 h-4 text-amber-500" />
                        <h4 className="font-serif font-black text-xs text-neutral-900 uppercase">
                            II. The Ferocity Variable
                        </h4>
                    </div>
                    <p className="font-serif text-xs text-neutral-700 leading-relaxed">
                        To scale massive behemoths against multiple party heroes
                        or high-level adventurers, the system utilizes the{' '}
                        <b>Ferocity</b> dynamic stat.
                    </p>
                    <ul className="list-disc pl-5 font-serif text-xs text-neutral-600 space-y-1">
                        <li>
                            <b>Initiative Influx:</b> A monster draws extra
                            initiative card slots based on its Ferocity rating.
                            A standard giant might act on Ferocity 1, whereas a
                            Dragon draws separate turns across Ferocity 3.
                        </li>
                        <li>
                            <b>Multiplying Output:</b> This multiple turn-draw
                            system forces a flurry of 4D6 attacks within a
                            single round. Players must map and prioritize
                            character defensive action reactions like a highly
                            coordinated supply chain puzzle.
                        </li>
                    </ul>
                </div>
            </div>

            {/* THE 4D6 MONSTER ATTACK MATRIX LEDGER */}
            <div className="flex flex-col gap-3">
                <span className="font-mono text-[9px] font-bold text-neutral-400 uppercase tracking-wider block">
                    Standard Monster Tactical Behavior Matrix (4 x D6 Roll)
                </span>

                <div className="border border-black rounded overflow-hidden shadow bg-white">
                    <div className="grid grid-cols-12 bg-neutral-900 text-white font-mono text-[9px] uppercase font-bold py-2.5 px-3 text-center border-b border-black">
                        <div className="col-span-1 text-left text-amber-400 font-mono">
                            4D6 Roll
                        </div>
                        <div className="col-span-3 text-left">
                            Tactical Category
                        </div>
                        <div className="col-span-3 text-left">
                            Example Maneuver
                        </div>
                        <div className="col-span-5 text-left">
                            Mechanical Execution & Status Impact
                        </div>
                    </div>

                    <div className="flex flex-col divide-y divide-neutral-100">
                        {MONSTER_MATRIX_ROWS.map((row) => (
                            <div
                                key={row.roll}
                                className="grid grid-cols-12 text-[11px] font-mono py-3.5 px-3 items-center hover:bg-neutral-50/50">
                                {/* Roll Index */}
                                <div className="col-span-1 text-left">
                                    <span className="px-1.5 py-0.5 rounded text-[9.5px] font-bold text-red-800 bg-red-50 border border-red-100">
                                        {row.roll}
                                    </span>
                                </div>

                                {/* Tactical Category */}
                                <div className="col-span-3 text-left font-serif text-neutral-900 font-bold leading-tight">
                                    {row.category}
                                </div>

                                {/* Example Name */}
                                <div className="col-span-3 text-left text-neutral-700 font-semibold italic">
                                    {row.exampleName}
                                </div>

                                {/* Mechanic */}
                                <div className="col-span-5 text-left text-neutral-600 leading-relaxed font-sans text-xs">
                                    <span className="font-bold text-neural-950 text-[11px] block text-stone-850 mb-0.5 tracking-wide uppercase">
                                        {row.impactType}
                                    </span>
                                    {row.mechanic}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* SYSTEMIC RUNTIME RULES FOR SOLO ADVENTURE */}
            <div className="border border-black bg-stone-100/50 rounded-lg p-5 flex flex-col gap-3">
                <span className="font-mono text-[9.5px] font-bold text-neutral-500 uppercase tracking-widest flex items-center gap-1.5 border-b border-neutral-300 pb-1.5">
                    <BookOpen className="w-4 h-4 text-neutral-700" />
                    IV. Systemic Solo Combat Nuances
                </span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-1.5">
                        <span className="font-mono text-[9px] font-bold text-rose-800 uppercase block">
                            1. Information After Asymmetry
                        </span>
                        <p className="font-serif text-xs text-neutral-700 leading-relaxed">
                            Against standard humanoid NPCs, you only understand
                            if an action connects after their attack roll
                            resolves. When battling a Monster, however, the
                            moment the 4D6 land-trigger reveals the catalog row,
                            you immediately hold{' '}
                            <b>explicit advance information</b> concerning the
                            exact damage metrics and debuffs. This enables
                            strategic resource allocation and defensive
                            optimization before choosing to commit.
                        </p>
                    </div>
                    <div className="space-y-1.5">
                        <span className="font-mono text-[9px] font-bold text-amber-700 uppercase block">
                            2. The Anti-Repetition Safe Guard
                        </span>
                        <p className="font-serif text-xs text-neutral-700 leading-relaxed">
                            To prevent statistical glitches where a Behemoth
                            consecutive execution of the same lethal attack
                            (such as a Dragon breathing hellfire back-to-back on
                            a multi-action turn) instantly isolates and
                            eliminates a player, the standalone rules enforce a
                            re-roll. If a beast rolls the exact same 4D6 matrix
                            target value sequentially in a round, you instantly
                            re-cast to maintain a dynamic combat loop.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}
