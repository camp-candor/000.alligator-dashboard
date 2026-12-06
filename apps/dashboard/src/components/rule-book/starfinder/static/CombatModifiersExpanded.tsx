import React from 'react'
import {
    Crosshair,
    ShieldAlert,
    HelpCircle,
    User,
    Eye,
    ChevronRight,
    Compass,
    TrendingUp,
    Image,
} from 'lucide-react'

export default function CombatModifiersExpanded() {
    return (
        <div className="border-4 border-double border-blue-950 p-4 sm:p-6 bg-[#fcfdff] shadow-[4px_4px_0px_rgba(59,130,246,1)] flex flex-col gap-6 text-neutral-900 mt-6 md:p-6">
            {/* SECTION HEADER */}
            <div className="border-b-4 border-blue-900 pb-4 flex justify-between items-start font-sans">
                <div className="flex flex-col gap-1">
                    <span className="text-blue-800 text-[10px] font-mono font-black tracking-widest uppercase block">
                        COMBAT GEOMETRY // CHAPTER 8 (PAGES 253 - 254)
                    </span>
                    <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight text-blue-955">
                        TACTICAL ENVIRO-MODIFIERS, COVER, & FLANKING LAWS
                    </h3>
                </div>
                <div className="bg-blue-50 border border-blue-800 px-3 py-1 text-blue-850 shrink-0 font-mono text-sm font-black shadow-sm uppercase">
                    GEOMETRY GUIDE
                </div>
            </div>

            {/* THREE COLUMN DETAILS PAGE */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 font-serif text-xs md:text-[13px] leading-relaxed text-neutral-850">
                {/* Col 1: Concealment Mechanics */}
                <div className="flex flex-col gap-3">
                    <h4 className="font-sans font-black text-xs text-blue-950 uppercase tracking-widest border-b border-blue-900 pb-1.5 flex items-center gap-1.5">
                        <Eye className="w-4 h-4 text-blue-700" /> CONCEALMENT
                        PROTOCOLS
                    </h4>
                    <p className="text-[11.5px] leading-relaxed text-neutral-700">
                        Concealment originates from physical dust clouds,
                        battlefield positions, dense smoke, or camouflage. It
                        shadows a defender's precise coordinates, inflicting
                        miss chances:
                    </p>
                    <ul className="list-disc pl-4 text-[11px] text-neutral-600 flex flex-col gap-1.5 font-sans">
                        <li>
                            <strong>Line of Sight Interception:</strong> Choose
                            any single corner of the attacker's grid square. If
                            any line from this corner to any corner of the
                            defender's square crosses coordinates providing
                            smoke, mist, or shadows, the defender has
                            concealment.
                        </li>
                        <li>
                            <strong>Melee Obstructions:</strong> Adjacent
                            targets have concealment if their entire occupied
                            square is inside a smoke or refractive field.
                            Non-adjacent reach weapon targets use standard
                            ranged tracing rules.
                        </li>
                        <li>
                            <strong>20% Miss Chance:</strong> If your attack
                            roll hits the target's AC, you must roll **20% or
                            lower on a d%** (or a 1 on a d5) to miss. Multiple
                            concealment modifiers never stack.
                        </li>
                        <li>
                            <strong>Total Concealment (50% Chance):</strong>{' '}
                            Line of effect exists but line of sight is
                            completely blocked (total darkness / pure
                            invisibility). Blind-attacks are mandatory.
                        </li>
                    </ul>
                </div>

                {/* Col 2: Cover Calculations */}
                <div className="flex flex-col gap-3">
                    <h4 className="font-sans font-black text-xs text-blue-950 uppercase tracking-widest border-b border-blue-900 pb-1.5 flex items-center gap-1.5">
                        <Crosshair className="w-4.5 h-4.5 text-blue-700" />{' '}
                        COVER GEOMETRY LAWS
                    </h4>
                    <p className="text-[11.5px] leading-relaxed text-neutral-700">
                        Cover represents physical structural barriers
                        (bulkheads, columns, terminals) absorbing incoming
                        attacks.
                    </p>
                    <ul className="list-disc pl-4 text-[11px] text-neutral-600 flex flex-col gap-1.5 font-sans">
                        <li>
                            <strong>Standard Cover (+4 AC, +2 Reflex):</strong>{' '}
                            Half your body is blocked. Spread spells can curve
                            around corners, which negates the Reflex save bonus.
                        </li>
                        <li>
                            <strong>Low Obstacles (6-Square Threshold):</strong>{' '}
                            Bare concrete walls up to half your height provide
                            cover, but **only if the target is within 30 feet (6
                            squares)**. The attacker ignores low cover if they
                            are closer to the barrier than the target.
                        </li>
                        <li>
                            <strong>Soft Cover (+4 AC):</strong> Friendly troops
                            or enemy units standing in your line of fire provide
                            cover. Soft cover grants **no Reflex save bonuses**
                            and **prohibits attempting Stealth checks**.
                        </li>
                        <li>
                            <strong>
                                Attacks of Opportunity (AoO) Nullification:
                            </strong>{' '}
                            Possessing any cover relative to a hostile fully
                            immunizes you against their Attacks of Opportunity.
                        </li>
                    </ul>
                </div>

                {/* Col 3: Flanking & Prone Coordinates */}
                <div className="flex flex-col gap-3">
                    <h4 className="font-sans font-black text-xs text-blue-950 uppercase tracking-widest border-b border-blue-900 pb-1.5 flex items-center gap-1.5">
                        <User className="w-4.5 h-4.5 text-blue-700" /> FLANKING
                        & PRONE MATH
                    </h4>
                    <p className="text-[11.5px] leading-relaxed text-neutral-700">
                        Angled melee strikes and physical posture alter core
                        combat rolls significantly:
                    </p>
                    <div className="flex flex-col gap-2.5">
                        <div className="p-3 bg-blue-100/10 border border-blue-150 rounded-xs">
                            <strong className="font-sans font-black uppercase text-[10px] text-blue-950 block">
                                FLANKING Protocols (+2 Melee Bonus):
                            </strong>
                            <p className="text-[11px] text-neutral-605 leading-snug mt-0.5 font-sans">
                                If you and an ally threaten a target from
                                opposite borders or opposite corners of its
                                square, both gain a **+2 bonus to melee
                                attacks**. Creatures taking up multiple squares
                                gain flanking if any of their occupied squares
                                satisfy this trace. Organisms with 0 ft. reach
                                cannot flank.
                            </p>
                        </div>
                        <div className="p-3 bg-blue-100/10 border border-blue-150 rounded-xs">
                            <strong className="font-sans font-black uppercase text-[10px] text-blue-950 block">
                                PRONE DEBUFF METRICS:
                            </strong>
                            <p className="text-[11px] text-neutral-605 leading-snug mt-0.5 font-sans">
                                Lying flat on the ground inflicts a **-4 penalty
                                on your melee attacks**. You gain a **+4 bonus
                                to AC vs ranged attacks**, but take a severe
                                **-4 penalty to AC vs melee attacks**. If
                                knocked down in zero-g, you suffer the
                                **Off-Kilter** condition instead.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* DIAGRAMS AND EXAMPLES FROM COVER/FLANKING CORE TEXT */}
            <div className="border border-blue-200 bg-blue-50/15 p-4 rounded-xs mt-1">
                <h5 className="font-sans font-black text-xs uppercase text-blue-950 tracking-wider pb-1.5 border-b border-blue-150 mb-2.5 flex items-center gap-1">
                    <Compass className="w-4 h-4 text-blue-800" /> FIELD GEOMETRY
                    REPORTS: DIAGRAM CASE STUDIES
                </h5>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-sans text-xs">
                    {/* Cover Diagram Case Studies */}
                    <div className="flex flex-col gap-2 bg-white border border-blue-100 p-4 rounded-sm">
                        <span className="font-black text-[10px] uppercase text-blue-900 border-b border-blue-50 pb-1 mb-1 block">
                            COVER DETERMINATION (DIAGRAM CASES #1 - #3)
                        </span>
                        <div className="flex flex-col gap-3 font-serif text-[11px] text-neutral-700 leading-relaxed pr-1">
                            <p>
                                <strong>Case #1 (Clear Path):</strong> Altronus
                                stands adjacent to the ksarik with zero material
                                obstacles. They possess unobstructed lines of
                                effect. Ranged shots in adjacent squares provoke
                                an Attack of Opportunity.
                            </p>
                            <p>
                                <strong>Case #2 (Blocked Path):</strong> Obozaya
                                is adjacent to the ksarik, but all lines from
                                her combat corners to the ksarik cross or run
                                along the exact border of a structural wall.
                                Both gain Cover (+4 AC, +2 Reflex) from each
                                other. Because she has cover, Obozaya can safely
                                fire ranged weapons without provoking Attacks of
                                Opportunity from the ksarik.
                            </p>
                            <p>
                                <strong>Case #3 (Range Line Intercept):</strong>{' '}
                                Raia fires her laser rifle from a distance. No
                                matter which corner of her square she chooses as
                                an origin point, some lines of sight cut through
                                a solid physical bulkhead, meaning the ksarik
                                possesses standard cover against her attacks.
                            </p>
                        </div>
                    </div>

                    {/* Flanking Diagram Case Studies */}
                    <div className="flex flex-col gap-2 bg-white border border-blue-100 p-4 rounded-sm">
                        <span className="font-black text-[10px] uppercase text-blue-900 border-b border-blue-50 pb-1 mb-1 block">
                            FLANKING GEOMETRY (DIAGRAM CASES #1 - #3)
                        </span>
                        <div className="flex flex-col gap-3 font-serif text-[11px] text-neutral-700 leading-relaxed pr-1">
                            <p>
                                <strong>Flank #1 (Perfect Opposite):</strong>{' '}
                                Altronus and Raia stand on opposite sides of the
                                ksarik. The vector line drawn between them runs
                                through opposite walls of the ksarik's grid
                                square. Both gain a +2 bonus to melee attacks.
                            </p>
                            <p>
                                <strong>Flank #2 (Non-Matching Angle):</strong>{' '}
                                Obozaya is engaged, but cannot draw a line to
                                Altronus or Raia that passes through opposite
                                sides of the ksarik's space. Thus, she does not
                                receive the flanking bonus. Furthermore, she
                                cannot flank with Navasi because Navasi is not
                                adjacent and does not threaten the ksarik.
                            </p>
                            <p>
                                <strong>
                                    Flank #3 (Melee Reach Exception):
                                </strong>{' '}
                                The ksarik has reach and threatens Navasi. The
                                space goblin and the ksarik can draw a line
                                between their centers that passes through
                                opposite sides of Navasi. Because the ksarik
                                possesses sufficient reach, the goblin and
                                ksarik flank Navasi.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
