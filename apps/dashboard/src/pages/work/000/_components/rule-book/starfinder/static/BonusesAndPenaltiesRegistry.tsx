import React from 'react'
import {
    CheckCircle,
    XCircle,
    ShieldAlert,
    Coins,
    HelpCircle,
    Compass,
    ShieldCheck,
    Boxes,
} from 'lucide-react'

// Bonuses Database Array
const BONUSES_DATABASE = [
    {
        name: 'Ability Bonus',
        source: 'Intrinsic Physical / Cognitive Modifiers',
        mechanics:
            "Derived directly from your positive ability score modifiers (Str, Dex, Con, Int, Wis, Cha). If an ability specifies adding an 'Ability Bonus', you add this modifier, but **only if the modifier is positive**. Negative modifiers never apply here.",
    },
    {
        name: 'Armor Bonus',
        source: 'Worn Defensive Armor & Spells',
        mechanics:
            'Physical protective barriers making attacks less likely to hit. Refines your Energy Armor Class (EAC) and Kinetic Armor Class (KAC). Armor bonuses **never stack** with other armor bonuses, but stack cleanly with other AC modifiers (such as Dexterity).',
    },
    {
        name: 'Base Bonus',
        source: 'Class Progression Level Tracks',
        mechanics:
            'Inherent combat and defense ratings consisting of **Base Attack Bonus (BAB)** and base saving throw metrics (Fortitude, Reflex, Will). If multiclassing, base bonuses acquired from separate levels stack together.',
    },
    {
        name: 'Circumstance Bonus',
        source: 'Conditional Tactical Scenarios',
        mechanics:
            'Favorable environmental factors or tactical layouts (e.g., elevated targeting). **Stands as a rare exception**: Circumstance bonuses **DO stack together** with other circumstance bonuses, unless they derive from the exact same source.',
    },
    {
        name: 'Divine Bonus',
        source: 'Holy Deities & Supernatural Beings',
        mechanics:
            'Granted by magical divine blessings, high priests, or holy relic systems. Provides powerful spiritual reinforcement to checks.',
    },
    {
        name: 'Enhancement Bonus',
        source: 'Supernatural Item Augmentations',
        mechanics:
            'Accentuates the physical utility or resilience of an object or attempt. Almost never applies directly to raw combat attack rolls.',
    },
    {
        name: 'Insight Bonus',
        source: 'Specialized Training & Precognitive Logic',
        mechanics:
            'Represents mental expertise, advanced tactical training, or supernatural glimpses of immediate future timelines.',
    },
    {
        name: 'Luck Bonus',
        source: 'Fickle Fortune & Chance Gradients',
        mechanics:
            'Good fortune strong enough to alter die rolls. Subtly pulls success from failure when matching tight target ranges.',
    },
    {
        name: 'Morale Bonus',
        source: 'Courage, Determination, & Hope',
        mechanics:
            'Emotional focus under stressful firefights. **Nonintelligent creatures** (Intelligence rating of exact 0 or lacking minds entirely) are completely immune, and cannot benefit from morale bonuses.',
    },
    {
        name: 'Racial Bonus',
        source: 'Cultural Heritages & Innate Biology',
        mechanics:
            'Derived from biological physiology or cultural development. If your creature type changes (such as death and reincarnation lines), you immediately lose all former racial bonuses and gain the benefits of your new form.',
    },
]

export default function BonusesAndPenaltiesRegistry() {
    return (
        <div className="border-4 border-double border-pink-950 p-4 sm:p-6 bg-[#fffdfd] shadow-[4px_4px_0px_rgba(236,72,153,1)] flex flex-col gap-6 text-neutral-900 mt-6 font-serif">
            {/* SECTION HEADER */}
            <div className="border-b-4 border-pink-900 pb-4 flex justify-between items-start font-sans">
                <div className="flex flex-col gap-1">
                    <span className="text-pink-800 text-[10px] font-mono font-black tracking-widest uppercase block">
                        MODIFIERS & STACKING PROTOCOLS // CHAPTER 8 (PAGES 266 -
                        267)
                    </span>
                    <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight text-pink-955">
                        BONUSES, PENALTIES, & THE STACKING LAWS
                    </h3>
                </div>
                <div className="bg-pink-50 border border-pink-800 px-3 py-1 text-pink-850 shrink-0 font-mono text-sm font-black shadow-sm uppercase">
                    MOD DECK
                </div>
            </div>

            {/* THE MASTER STACKING RULE */}
            <div className="border-2 border-dashed border-pink-700 bg-pink-50/20 p-4 rounded-xs text-neutral-800 leading-relaxed text-xs md:text-[13px]">
                <h4 className="font-sans font-black uppercase text-pink-950 text-xs tracking-wider mb-1 flex items-center gap-1.5">
                    <HelpCircle className="w-4.5 h-4.5 text-pink-850" /> THE
                    GOLDEN RULE OF STACKING MODIFIERS
                </h4>
                <p className="mb-2">
                    Whenever multiple bonuses apply to a single statistic (such
                    as Armor Class, Melee Attacks, or Reflex Saves), they do
                    **not** add together if they share a common named
                    classification (or "type"). Only the **highest single
                    bonus** applies.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3 font-sans text-xs">
                    <div className="p-3 bg-white border border-pink-100 rounded-sm">
                        <span className="font-black text-[9.5px] uppercase tracking-wider text-pink-900 block">
                            TYPED BONUSES (NON-STACKING):
                        </span>
                        <p className="font-serif text-[11px] leading-snug text-neutral-600 mt-0.5">
                            If Keskodai has a <code>+2 morale bonus</code> in
                            saves from an angelic aura, and then casts a spell
                            granting a <code>+4 morale bonus</code>, his save
                            modifier increases to **+4** (not +6). Both are
                            morale bonuses, so only the highest applies.
                        </p>
                    </div>
                    <div className="p-3 bg-white border border-pink-100 rounded-sm">
                        <span className="font-black text-[9.5px] uppercase tracking-wider text-pink-900 block">
                            UNTYPED BONUSES (ALWAYS STACK):
                        </span>
                        <p className="font-serif text-[11px] leading-snug text-neutral-600 mt-0.5">
                            Any bonus that does **not** list a specific name
                            category (referred to as an untyped bonus) is highly
                            versatile. Untyped bonuses stack cleanly with all
                            other typed and untyped bonuses in the game.
                        </p>
                    </div>
                </div>
            </div>

            {/* GRID : SPECIAL DETAILED INDEX */}
            <div className="flex flex-col gap-3 font-sans">
                <h4 className="font-sans font-black text-xs text-pink-950 uppercase tracking-widest border-b border-pink-950 pb-1 flex items-center gap-1.5">
                    <Boxes className="w-4 h-4 text-pink-850" /> THE TEN
                    CLASSIFICATIONS OF BONUSES
                </h4>
                <p className="font-serif text-xs text-neutral-600 leading-relaxed max-w-4xl mt-[-4px]">
                    All beneficial modifiers must categorize under one of these
                    ten named types. Knowing their precise physical or spiritual
                    source avoids calculation overlaps during tight tactical
                    combat phases.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {BONUSES_DATABASE.map((bon, idx) => (
                        <div
                            key={idx}
                            className="border border-pink-950/15 bg-white p-3.5 rounded-xs flex flex-col gap-1 text-xs">
                            <div className="flex justify-between items-center border-b border-pink-100 pb-1">
                                <span className="font-sans font-black text-pink-900 uppercase tracking-wider">
                                    {bon.name}
                                </span>
                                <span className="font-serif text-[10px] text-neutral-500 italic">
                                    {bon.source}
                                </span>
                            </div>
                            <p className="font-serif text-[11px] leading-relaxed text-neutral-600 mt-1">
                                {bon.mechanics}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* PENALTIES & SLIPPERY FLOORS */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 font-serif text-xs leading-relaxed text-neutral-800 mt-1">
                {/* Col 1: Raw Penalties Rules */}
                <div className="flex flex-col gap-3">
                    <h4 className="font-sans font-black text-xs text-pink-950 uppercase tracking-widest border-b border-pink-900 pb-1.5 flex items-center gap-1.5">
                        <XCircle className="w-4.5 h-4.5 text-pink-750" />{' '}
                        PENALTIES & SUBTRACTIONS
                    </h4>
                    <p className="text-[11.5px] text-neutral-700">
                        Unlike bonuses, penalties do **not** possess individual
                        types. Multiple applications of distinct penalties
                        always add together to reduce your parameters. However,
                        you can never stack penalties stemming from the **exact
                        same source**.
                    </p>
                    <div className="p-3 bg-red-50 border border-red-200 text-red-950 text-[11px] rounded-xs font-serif leading-snug">
                        <strong>The Double Freeze Rule:</strong> Slipping on a
                        frozen lake inflicts an Acrobatics penalty. Artificially
                        freezing the lake a second time does **not** double the
                        friction penalty -- only the highest single icy floor
                        hazard applies.
                    </div>
                </div>

                {/* Col 2: Stacking environmental penalties */}
                <div className="flex flex-col gap-3">
                    <h4 className="font-sans font-black text-xs text-pink-950 uppercase tracking-widest border-b border-pink-900 pb-1.5 flex items-center gap-1.5">
                        <ShieldAlert className="w-4.5 h-4.5 text-pink-750" />{' '}
                        INDEPENDENT ENVIRO-STRIKES
                    </h4>
                    <p className="text-[11.5px] text-neutral-700">
                        Distinct environmental sources of friction or impact
                        always stack together to cripple a target's agility:
                    </p>
                    <ul className="list-disc pl-4 text-[11px] text-neutral-600 flex flex-col gap-1 mb-1 font-sans">
                        <li>
                            <strong>Severe Winds:</strong> Gusts and planetary
                            storms subtract from ranged trajectory checks and
                            stack on top of slippery ground modifiers.
                        </li>
                        <li>
                            <strong>Rough Declines:</strong> Slopes and deep
                            planetary craters increase movement constraints,
                            stacking with baseline gravity pulls.
                        </li>
                        <li>
                            <strong>Atmospheric Earthquakes:</strong> Sudden
                            seismic ruptures trigger balance refchecks in
                            addition to ongoing frozen-surface parameters.
                        </li>
                    </ul>
                </div>

                {/* Col 3: Ultimate GM Arbitrator */}
                <div className="flex flex-col gap-3">
                    <h4 className="font-sans font-black text-xs text-pink-950 uppercase tracking-widest border-b border-pink-900 pb-1.5 flex items-center gap-1.5">
                        <ShieldCheck className="w-4.5 h-4.5 text-pink-750" />{' '}
                        THE ULTIMATE GM ARBITER
                    </h4>
                    <p className="text-[11.5px] text-neutral-700">
                        The Game Master is the final judge determining whether
                        separate conditions count as the same source.
                    </p>
                    <div className="bg-pink-50 border border-pink-200 p-3 text-[11px] text-neutral-750 rounded-xs">
                        "While freezing a wet metal grid twice doesn't double
                        the slickness penalty, pouring thick industrial shipping
                        lubricant on top of the slippery ice layer adds a
                        brand-new, compounding environmental hazard."
                    </div>
                </div>
            </div>
        </div>
    )
}
