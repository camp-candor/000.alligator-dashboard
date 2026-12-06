import React from 'react'
import {
    Sparkles,
    Heart,
    Shield,
    Eye,
    Activity,
    Award,
    Zap,
    Globe,
} from 'lucide-react'

// Table 7-27: Magic Items Database
const MAGIC_ITEMS_DATABASE = [
    { name: 'Serum of appearance change', level: 1, price: 75, bulk: 'L' },
    { name: 'Serum of healing, mk 1 (1d8)', level: 1, price: 50, bulk: 'L' },
    { name: 'Spell ampoule, lvl 0', level: 1, price: 45, bulk: 'L' },
    { name: 'Spell gem, lvl 0', level: 1, price: 140, bulk: '--' },
    { name: 'Spell ampoule, lvl 1', level: 1, price: 150, bulk: 'L' },
    { name: 'Aeon stone, clear spindle', level: 2, price: 245, bulk: '--' },
    { name: 'Serum of sex shift', level: 2, price: 150, bulk: 'L' },
    { name: 'Spell gem, lvl 1', level: 2, price: 300, bulk: '--' },
    { name: 'Amulet of camouflage', level: 3, price: 1200, bulk: 'L' },
    { name: 'Ring of resistance, mk 1 (+1)', level: 3, price: 750, bulk: '--' },
    { name: 'Spell ampoule, lvl 2', level: 4, price: 600, bulk: 'L' },
    { name: 'Serum of enhancement (varies)', level: 5, price: 450, bulk: 'L' },
    { name: 'Serum of healing, mk 2 (3d8)', level: 5, price: 425, bulk: 'L' },
    { name: 'Spell gem, lvl 2', level: 5, price: 1050, bulk: '--' },
    {
        name: 'Aeon stone, pearly white spindle',
        level: 7,
        price: 6200,
        bulk: '--',
    },
    { name: 'Charge cloak', level: 7, price: 6400, bulk: 'L' },
    { name: 'Ring of sustenance', level: 7, price: 7000, bulk: '--' },
    { name: 'Spell ampoule, lvl 3', level: 7, price: 2100, bulk: 'L' },
    {
        name: 'Ring of resistance, mk 2 (+2)',
        level: 8,
        price: 4500,
        bulk: '--',
    },
    { name: 'Spell gem, lvl 3', level: 8, price: 3000, bulk: '--' },
    { name: 'Ring of whispers', level: 9, price: 13150, bulk: '--' },
    { name: 'Serum of healing, mk 3 (6d8)', level: 9, price: 2900, bulk: 'L' },
    { name: 'Spell ampoule, lvl 4', level: 10, price: 5400, bulk: 'L' },
    { name: 'Spell gem, lvl 4', level: 11, price: 8000, bulk: '--' },
    {
        name: 'Aeon stone, dark blue rhomboid',
        level: 12,
        price: 33100,
        bulk: '--',
    },
    {
        name: 'Aeon stone, iridescent spindle',
        level: 12,
        price: 26200,
        bulk: '--',
    },
    { name: 'Glove of storing', level: 12, price: 34500, bulk: 'L' },
    { name: 'Staff of mystic healing', level: 12, price: 36000, bulk: '1' },
    {
        name: 'Ring of resistance, mk 3 (+3)',
        level: 13,
        price: 18000,
        bulk: '--',
    },
    { name: 'Rod of cancellation', level: 13, price: 41000, bulk: '1' },
    { name: 'Spell ampoule, lvl 5', level: 13, price: 16000, bulk: 'L' },
    { name: 'Spell gem, lvl 5', level: 14, price: 22500, bulk: '--' },
    { name: 'Shadow orb', level: 14, price: 73500, bulk: 'L' },
    {
        name: 'Tiara of translocation, mk 1',
        level: 14,
        price: 66500,
        bulk: '--',
    },
    {
        name: 'Ring of resistance, mk 4 (+4)',
        level: 17,
        price: 73000,
        bulk: '--',
    },
    {
        name: 'Tiara of translocation, mk 2',
        level: 18,
        price: 360000,
        bulk: '--',
    },
    { name: 'Ring of cosmic alignment', level: 20, price: 765000, bulk: '--' },
    {
        name: 'Ring of resistance, mk 5 (+5)',
        level: 20,
        price: 310000,
        bulk: '--',
    },
    {
        name: 'Tiara of translocation, mk 3',
        level: 20,
        price: 1850000,
        bulk: '--',
    },
]

export default function MagicItemsRegistry() {
    return (
        <div className="border-4 border-double border-black p-4 sm:p-6 bg-white shadow-[4px_4px_0px_rgba(0,0,0,1)] flex flex-col gap-6 text-black mt-8">
            {/* SECTION HEADER */}
            <div className="border-b-4 border-black pb-4 flex justify-between items-start">
                <div className="flex flex-col gap-1">
                    <span className="text-[#a21caf] text-[10px] font-mono font-black tracking-widest uppercase block">
                        MYSTICAL CODICES REGISTRY // ARCANUM UTILITY
                    </span>
                    <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight">
                        MAGIC ITEMS & SERUMS INDEX
                    </h3>
                </div>
                <div className="bg-fuchsia-50 border border-fuchsia-600 px-3 py-1 text-fuchsia-700 shrink-0 font-mono text-sm font-black shadow-sm">
                    PAGES 222 - 225
                </div>
            </div>

            {/* CORE LAWS OF ARCANUM */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 font-serif text-xs md:text-[13px] leading-relaxed text-neutral-800">
                <div className="lg:col-span-8 flex flex-col gap-3">
                    <h4 className="font-sans font-black text-xs text-fuchsia-950 uppercase tracking-widest border-b border-black pb-1.5 flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-fuchsia-700" />{' '}
                        METAMAGICAL WEAR & CHARGE LIMITATIONS
                    </h4>
                    <p>
                        Magic items are objects infused with mystical
                        properties. They are created using magical scripts and
                        active UPB structures, drawing powers from the Drift,
                        the planes, or direct cosmic connections. Magic items do
                        not consume energy cells; they function continuously or
                        require specific attunements to run.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-1.5 font-serif text-neutral-700">
                        <div className="p-3 bg-fuchsia-50/20 border border-fuchsia-200 rounded-sm">
                            <strong className="font-sans text-[11px] font-bold text-fuchsia-950 uppercase block mb-1">
                                THE TWO-ITEM ATTUNEMENT LIMIT
                            </strong>
                            A character can wear and benefit from{' '}
                            <strong>no more than two magic items</strong> at any
                            given time. If you wear a third magic item, it does
                            not function and you gain no benefits from it. This
                            limit only counts worn magic items; it does not
                            count consumed items (like serums or ampoules) or
                            weapons and crystals. Magic items carried inertly in
                            bags have no effect.
                        </div>
                        <div className="p-3 bg-fuchsia-50/20 border border-fuchsia-200 rounded-sm">
                            <strong className="font-sans text-[11px] font-bold text-fuchsia-950 uppercase block mb-1">
                                CHARGES & RECOVERY
                            </strong>
                            Some magic items hold charges that replenish
                            naturally at dawn each day, or can be restored by
                            expending Resolve Points (usually 1 Resolve Point
                            per charge). If a magic item&apos;s charges are
                            depleted, it remains physical but inactive until
                            recharged.
                        </div>
                    </div>
                    <p className="mt-1">
                        <strong>Spell Ampoules & Spell Gems:</strong> These are
                        single-use spell vectors. Ampoules allow a consumer to
                        swallow or inject the fluid to self-cast the spell.
                        Spell gems are physical storage crystals that a
                        spellcaster can access to channel the spell without
                        using their own daily spell slots.
                    </p>
                </div>

                {/* TABLE 7-27 DATABASE (4 cols) */}
                <div className="lg:col-span-4 border-2 border-black bg-white rounded-xs self-start max-h-[500px] overflow-hidden flex flex-col">
                    <div className="bg-fuchsia-900 text-white font-mono text-[10px] font-black uppercase p-2 border-b border-black flex justify-between items-center shrink-0">
                        <span>TABLE 7-27: MAGIC ITEMS</span>
                    </div>
                    <div
                        className="overflow-y-auto"
                        style={{
                            scrollbarWidth: 'none',
                            msOverflowStyle: 'none',
                        }}>
                        <table className="w-full text-center font-sans text-xs border-collapse">
                            <thead>
                                <tr className="bg-fuchsia-50 border-b border-black font-mono text-[9px] font-black uppercase text-fuchsia-900 text-center">
                                    <th className="p-1 px-2 border-r border-black/10 text-left">
                                        MAGIC ITEM NAME
                                    </th>
                                    <th className="p-1 border-r border-black/10 text-center">
                                        LVL
                                    </th>
                                    <th className="p-1 border-r border-black/10 text-center">
                                        PRICE
                                    </th>
                                    <th className="p-1 text-center">BULK</th>
                                </tr>
                            </thead>
                            <tbody className="font-mono text-[10.5px] divide-y divide-black/10">
                                {MAGIC_ITEMS_DATABASE.map((item, idx) => (
                                    <tr
                                        key={idx}
                                        className="hover:bg-fuchsia-50/20">
                                        <td className="p-1 border-r border-black/10 text-left font-sans font-bold text-[11px] pr-2 shrink-0">
                                            {item.name}
                                        </td>
                                        <td className="p-1 border-r border-black/10 text-center font-bold text-neutral-600">
                                            {item.level}
                                        </td>
                                        <td className="p-1 border-r border-black/10 text-center text-fuchsia-950 font-bold">
                                            {item.price.toLocaleString()} C
                                        </td>
                                        <td className="p-1 font-bold text-neutral-500">
                                            {item.bulk}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* AEON STONES & ITEM DESCRIPTIONS (SLIDE 16 & 17) */}
            <div className="border-2 border-black p-4 bg-fuchsia-50/10 rounded-xs flex flex-col gap-4">
                <h4 className="font-mono text-xs font-black text-fuchsia-950 uppercase tracking-widest border-b border-black pb-1.5 flex items-center gap-1">
                    <Globe className="w-4 h-4 text-fuchsia-700" /> AEON STONES &
                    CORE ARTIFACTS
                </h4>
                <p className="font-serif text-xs text-neutral-700 leading-relaxed max-w-5xl">
                    These mystical crystalline spheres always orbit 3 feet
                    around your head. To utilize their properties, they must be
                    orbiting. Orbiting stones are susceptible to direct sunder
                    attacks but otherwise stay secure in your personal
                    gravitational orbit.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="p-3 bg-white border border-fuchsia-200 rounded-sm">
                        <strong className="font-sans font-bold text-fuchsia-900 block text-[10px] uppercase border-b border-fuchsia-100 pb-0.5 mb-1">
                            * CLEAR SPINDLE (LVL 2)
                        </strong>
                        <p className="text-[11px] text-neutral-600 font-serif leading-relaxed">
                            Orbiting stone filters atmospheric toxins,
                            nourishing you without the food or water required
                            for biological survival.
                        </p>
                    </div>

                    <div className="p-3 bg-white border border-fuchsia-200 rounded-sm">
                        <strong className="font-sans font-bold text-fuchsia-900 block text-[10px] uppercase border-b border-fuchsia-100 pb-0.5 mb-1">
                            * IRIDESCENT SPINDLE (LVL 12)
                        </strong>
                        <p className="text-[11px] text-neutral-600 font-serif leading-relaxed">
                            Provides constant environmental life-support.
                            Sustains you in full vacuums; you do not need to
                            breathe air whatsoever.
                        </p>
                    </div>

                    <div className="p-3 bg-white border border-fuchsia-200 rounded-sm">
                        <strong className="font-sans font-bold text-fuchsia-900 block text-[10px] uppercase border-b border-fuchsia-100 pb-0.5 mb-1">
                            * DARK BLUE RHOMBOID (LVL 12)
                        </strong>
                        <p className="text-[11px] text-neutral-600 font-serif leading-relaxed">
                            Heightens cognitive instincts. Grants a +2
                            competence bonus to all Sense Motive and Perception
                            skill checks.
                        </p>
                    </div>

                    <div className="p-3 bg-white border border-fuchsia-200 rounded-sm">
                        <strong className="font-sans font-bold text-fuchsia-900 block text-[10px] uppercase border-b border-fuchsia-100 pb-0.5 mb-1">
                            * PEARLY WHITE SPINDLE (LVL 7)
                        </strong>
                        <p className="text-[11px] text-neutral-600 font-serif leading-relaxed">
                            Stimulates cellular repair. Regenerate 1 hit point
                            per hour. Does not replace normal rest, but helps
                            close minor cuts.
                        </p>
                    </div>
                </div>

                {/* OTHER MAGICAL DIRECTIVES */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 font-serif text-xs text-neutral-700 leading-snug mt-1">
                    <div className="p-2 border border-dashed border-fuchsia-300 rounded-sm">
                        <strong className="font-sans text-[10px] font-bold text-fuchsia-950 uppercase block">
                            * AMULET OF CAMOUFLAGE (LVL 3)
                        </strong>
                        Surfaces shimmer, mirroring patterns of background
                        debris or plants. Grants +4 competence bonus to Stealth
                        checks.
                    </div>
                    <div className="p-2 border border-dashed border-fuchsia-300 rounded-sm">
                        <strong className="font-sans text-[10px] font-bold text-fuchsia-950 uppercase block">
                            * GLOVE OF STORING (LVL 12)
                        </strong>
                        Store 1 item up to 1 Bulk in pocket dimension within
                        glove. Draw item instantly as swift action, preventing
                        drops or disarms.
                    </div>
                    <div className="p-2 border border-dashed border-fuchsia-300 rounded-sm">
                        <strong className="font-sans text-[10px] font-bold text-fuchsia-950 uppercase block">
                            * RING OF COSMIC ALIGNMENT (LVL 20)
                        </strong>
                        Fuses to Solarian stellar arrays. Restores 1 attuned
                        Solarian Point, or spend 1 Resolve Point to adjust
                        Solarian alignments instantly.
                    </div>
                    <div className="p-2 border border-dashed border-fuchsia-300 rounded-sm">
                        <strong className="font-sans text-[10px] font-bold text-fuchsia-950 uppercase block">
                            * RING OF RESISTANCE (MK 1 - 5)
                        </strong>
                        Increases resilience to environmental checks. Grants +1
                        to +5 resistance bonus to all saving throws (Fortitude,
                        Reflex, Will).
                    </div>
                    <div className="p-2 border border-dashed border-fuchsia-300 rounded-sm">
                        <strong className="font-sans text-[10px] font-bold text-fuchsia-950 uppercase block">
                            * RING OF SUSTENANCE (LVL 7)
                        </strong>
                        Reduces daily sleeping required to 2 hours with full
                        benefit. Completely nourishes biological host without
                        food/hydration.
                    </div>
                    <div className="p-2 border border-dashed border-fuchsia-300 rounded-sm">
                        <strong className="font-sans text-[10px] font-bold text-fuchsia-950 uppercase block">
                            * RING OF WHISPERS (LVL 9)
                        </strong>
                        Picks up mental communications and whispers within 60
                        ft. Enables sending silent, encrypted psychic messages
                        in reply.
                    </div>
                    <div className="p-2 border border-dashed border-fuchsia-300 rounded-sm">
                        <strong className="font-sans text-[10px] font-bold text-fuchsia-950 uppercase block">
                            * ROD OF CANCELLATION (LVL 13)
                        </strong>
                        De-energizes technological and magical objects. Touching
                        an active item drains its charges or breaks its magical
                        anchors.
                    </div>
                    <div className="p-2 border border-dashed border-fuchsia-300 rounded-sm">
                        <strong className="font-sans text-[10px] font-bold text-fuchsia-950 uppercase block">
                            * SHADOW ORB (LVL 14)
                        </strong>
                        Pocket-sized darkness anchor. Expels an active 20 ft
                        radius layer of dim shadows, blocking standard vision
                        and giving concealment.
                    </div>
                    <div className="p-2 border border-dashed border-fuchsia-300 rounded-sm">
                        <strong className="font-sans text-[10px] font-bold text-fuchsia-950 uppercase block">
                            * TIARA OF TRANSLOCATION (MK 1 - 3)
                        </strong>
                        Mk 1 gives Dimension Door (1/day); Mk 2 gives Dimension
                        Door (3/day); Mk 3 gives Interplanetary Teleport
                        (1/day).
                    </div>
                </div>
            </div>

            {/* SERUMS, ELIXIRS & CONSUMABLES (SLIDE 19) */}
            <div className="border-2 border-black p-4 bg-fuchsia-50/20 rounded-xs flex flex-col gap-3 mt-1">
                <h4 className="font-mono text-xs font-black text-fuchsia-950 uppercase tracking-widest border-b border-black pb-1.5 flex items-center gap-2">
                    <Activity className="w-4 h-4 text-fuchsia-700" /> ALCHEMICAL
                    SERUMS & CLINICAL DOSAGES
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs font-serif text-neutral-750">
                    {/* Serum of Healing */}
                    <div className="p-3 bg-white border border-fuchsia-200 rounded-sm flex flex-col gap-1.5">
                        <strong className="font-sans font-black text-fuchsia-900 block text-[9.5px] uppercase border-b border-fuchsia-100 pb-0.5">
                            SERUM OF HEALING // MK 1 TO MK 3
                        </strong>
                        <p className="font-serif text-[11px] leading-relaxed text-neutral-600">
                            Restores biological vitality on ingestion.
                            <strong> Mk 1</strong> heals <strong>1d8 HP</strong>
                            ;<strong> Mk 2</strong> heals{' '}
                            <strong>3d8 HP</strong>;<strong> Mk 3</strong> heals{' '}
                            <strong>6d8 HP</strong>. Does not restore stamina
                            points. Taking a serum is a standard action that
                            provokes attacks of opportunity.
                        </p>
                    </div>

                    {/* Serum of Enhancement */}
                    <div className="p-3 bg-white border border-fuchsia-200 rounded-sm flex flex-col gap-1.5">
                        <strong className="font-sans font-black text-fuchsia-900 block text-[9.5px] uppercase border-b border-fuchsia-100 pb-0.5">
                            SERUM OF ENHANCEMENT // 450 C // LVL 5
                        </strong>
                        <p className="font-serif text-[11px] leading-relaxed text-neutral-600">
                            Grants biological boosts for 1 hour. Models:
                            <br />* <strong>Commando:</strong> +2 Fort saves, +5
                            ft movement.
                            <br />* <strong>Diplomat:</strong> +2 Diplomacy &
                            Bluff checks.
                            <br />* <strong>Scientist:</strong> +2 Computers &
                            Physical Science.
                            <br />* <strong>Sensate:</strong> +2 Perception
                            checks.
                            <br />* <strong>Sneak:</strong> +2 Stealth checks,
                            +5 ft movement.
                            <br />* <strong>Warrior:</strong> +2 Reflex saves,
                            +1 AC.
                        </p>
                    </div>

                    {/* Serum of Appearance & Sex Shift */}
                    <div className="p-3 bg-white border border-fuchsia-200 rounded-sm flex flex-col gap-1.5 md:col-span-2 lg:col-span-1">
                        <strong className="font-sans font-black text-fuchsia-900 block text-[9.5px] uppercase border-b border-fuchsia-100 pb-0.5">
                            CHROMOSOME & ANATOMICAL SHIFTERS
                        </strong>
                        <p className="font-serif text-[11px] leading-relaxed text-neutral-600">
                            *{' '}
                            <strong>Serum of Appearance Change (75 C):</strong>{' '}
                            Permanently reconstructs facial cartilage, heights,
                            colors, tones, or voice configurations.
                            <br className="mb-1" />*{' '}
                            <strong>Serum of Sex Shift (150 C):</strong>{' '}
                            Permanently adjusts physical sex chromosomes,
                            reproduction organs, and hormonal glands. Shifts
                            happen seamlessly over 1d4 days.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
