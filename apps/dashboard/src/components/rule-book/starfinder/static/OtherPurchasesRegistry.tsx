import React from 'react'
import {
    ShoppingBag,
    Heart,
    Hammer,
    Utensils,
    Sun,
    Award,
    Zap,
    Globe,
} from 'lucide-react'

// Table 7-33: Personal Items
const PERSONAL_ITEMS_DATABASE = [
    { name: 'Backpack, consumer', level: 1, price: 15, bulk: '1' },
    { name: 'Backpack, industrial', level: 2, price: 75, bulk: '1' },
    { name: 'Bonding epoxy', level: 1, price: 15, bulk: 'L' },
    { name: 'Clothing, everyday', level: 0, price: 2, bulk: 'L' },
    {
        name: 'Clothing, environmental (hazmat/temp)',
        level: 1,
        price: 10,
        bulk: 'L',
    },
    { name: 'Clothing, formal', level: 1, price: 5, bulk: 'L' },
    { name: 'Clothing, professional', level: 1, price: 5, bulk: 'L' },
    { name: 'Clothing, travel', level: 1, price: 10, bulk: 'L' },
    { name: 'Gear clamp', level: 1, price: 50, bulk: 'L' },
    { name: 'Hygiene kit', level: 1, price: 3, bulk: 'L' },
    { name: 'Space suit', level: 1, price: 25, bulk: '1' },
    { name: 'Tent, mass-produced (2-person)', level: 1, price: 2, bulk: '1' },
    {
        name: 'Tent, mobile hotelier (6-person)',
        level: 1,
        price: 50,
        bulk: '1',
    },
]

// Table 7-34: Drugs, Medicinals, and Poisons
const DRUGS_MEDICINALS = [
    {
        name: 'Analgesic, basic',
        level: 1,
        price: 15,
        system: 'Heals minor pain codes',
    },
    {
        name: 'Analgesic, advanced',
        level: 5,
        price: 250,
        system: 'Negates pain status effects',
    },
    {
        name: 'Antitoxin',
        level: 1,
        price: 15,
        system: '+4 bonus to poison saving throws',
    },
    {
        name: 'Sedative, basic',
        level: 1,
        price: 15,
        system: 'Inflicts fatigued/staggered slots',
    },
    {
        name: 'Sedative, advanced',
        level: 5,
        price: 225,
        system: 'Renders target unconscious safely',
    },
    {
        name: 'Poison, varies',
        level: 2,
        price: 'Varies',
        system: 'Fleshy toxin inserts',
    },
]

// Table 7-35: Trade Goods
const TRADE_GOODS = [
    {
        name: 'UPB (Universal Polymer Base, 1 unit)',
        price: '1 Credit',
        bulk: '--',
    },
    { name: 'Fine art', price: 'Varies (100 C+)', bulk: 'Varies' },
    { name: 'Gems & Precious Minerals', price: 'Varies', bulk: '--' },
    { name: 'Grain (1 ton)', price: '10 Credits', bulk: '1' },
    { name: 'Textiles (1 bulk shipping)', price: '10 C to 100 C', bulk: 'L' },
]

// Table 7-36: Food and Drink
const FOOD_DRINK = [
    { name: 'Field rations (1 week)', price: '1 Credit', bulk: '1' },
    { name: 'Intoxicant, minor (beverages)', price: '1 Credit', bulk: 'L' },
    {
        name: 'Intoxicant, major (refined drafts)',
        price: '10 Credits',
        bulk: 'L',
    },
    { name: 'Meal, common (local diner)', price: '4 Credits', bulk: 'L' },
    { name: 'Meal, good (upscale bistro)', price: '10 Credits', bulk: 'L' },
    {
        name: 'Meal, luxurious (gourmet sector)',
        price: '50 Credits',
        bulk: 'L',
    },
    { name: 'R2E (Ready to Eat) (1 meal block)', price: '1 Credit', bulk: 'L' },
]

export default function OtherPurchasesRegistry() {
    return (
        <div className="border-4 border-double border-black p-4 sm:p-6 bg-white shadow-[4px_4px_0px_rgba(0,0,0,1)] flex flex-col gap-6 text-black mt-8">
            {/* SECTION HEADER */}
            <div className="border-b-4 border-black pb-4 flex justify-between items-start">
                <div className="flex flex-col gap-1">
                    <span className="text-[#0f766e] text-[10px] font-mono font-black tracking-widest uppercase block">
                        SUNDRY ACQUISITIONS // COMMODITY REGISTER
                    </span>
                    <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight">
                        PERSONAL ITEMS, SERVICES & CRAFTING
                    </h3>
                </div>
                <div className="bg-[#f0fdfa] border border-[#0d9488] px-3 py-1 text-teal-700 shrink-0 font-mono text-sm font-black shadow-sm">
                    PAGES 230 - 235
                </div>
            </div>

            {/* THREE COLUMN DETAILS (PERSONAL ITEMS / DRUGS & MEDICALS / TRADE GOODS) */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 font-serif text-xs md:text-[13px] leading-relaxed text-neutral-800">
                {/* Col 1: Personal Items Table */}
                <div className="flex flex-col gap-3">
                    <h4 className="font-sans font-black text-xs text-teal-950 uppercase tracking-widest border-b border-black pb-1.5 flex items-center gap-1.5">
                        <ShoppingBag className="w-4 h-4 text-teal-700" /> TABLE
                        7-33: PERSONAL ITEMS DATABASE
                    </h4>
                    <div className="border border-black bg-white rounded-xs">
                        <table className="w-full text-left font-sans text-xs border-collapse">
                            <thead>
                                <tr className="bg-[#f0fdf4] border-b border-black font-mono text-[8.5px] font-bold uppercase text-slate-700">
                                    <th className="p-2 border-r border-black/10">
                                        Personal Item
                                    </th>
                                    <th className="p-2 border-r border-black/10 text-center">
                                        Lvl
                                    </th>
                                    <th className="p-2 border-r border-black/10 text-center font-bold text-teal-900">
                                        Price (Cr)
                                    </th>
                                    <th className="p-2 text-center">Bulk</th>
                                </tr>
                            </thead>
                            <tbody className="font-mono text-[11px] divide-y divide-black/10">
                                {PERSONAL_ITEMS_DATABASE.map((item, idx) => (
                                    <tr
                                        key={idx}
                                        className="hover:bg-teal-50/20">
                                        <td className="p-1 border-r border-black/10 font-sans font-bold text-[11.5px]">
                                            {item.name}
                                        </td>
                                        <td className="p-1 border-r border-black/10 text-center">
                                            {item.level}
                                        </td>
                                        <td className="p-1 border-r border-black/10 text-center font-bold text-teal-950">
                                            {item.price.toLocaleString()}
                                        </td>
                                        <td className="p-1 text-center font-bold text-neutral-500">
                                            {item.bulk}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p className="font-serif text-[11px] text-neutral-600 leading-snug">
                        <strong>Space Suits & Environmental Clothing:</strong>{' '}
                        Environmental clothes maintain body temperatures,
                        shielding you from normal freezing conditions for up to
                        24 hours. A standard **Space Suit** provides standalone
                        breathing tanks (1 week) and life-support modules for
                        zero gravity.
                    </p>
                </div>

                {/* Col 2: Drugs & Medicinals Table */}
                <div className="flex flex-col gap-3">
                    <h4 className="font-sans font-black text-xs text-teal-950 uppercase tracking-widest border-b border-black pb-1.5 flex items-center gap-1.5">
                        <Heart className="w-4 h-4 text-teal-700" /> TABLE 7-34:
                        BIOTOXINS & DRUGS
                    </h4>
                    <div className="border border-black bg-white rounded-xs">
                        <table className="w-full text-left font-sans text-xs border-collapse">
                            <thead>
                                <tr className="bg-[#fdf2f2] border-b border-black font-mono text-[8.5px] font-bold uppercase text-slate-700">
                                    <th className="p-2 border-r border-black/10 font-black">
                                        MEDICINAL TYPE
                                    </th>
                                    <th className="p-2 border-r border-black/10 text-center">
                                        LVL
                                    </th>
                                    <th className="p-2 border-r border-black/10 text-center font-bold text-teal-900">
                                        PRICE
                                    </th>
                                    <th className="p-2">SPEC / EFFECT</th>
                                </tr>
                            </thead>
                            <tbody className="font-mono text-[11px] divide-y divide-black/10">
                                {DRUGS_MEDICINALS.map((m, idx) => (
                                    <tr
                                        key={idx}
                                        className="hover:bg-red-50/20">
                                        <td className="p-1 border-r border-black/10 font-sans font-bold text-[11px] pr-2 shrink-0">
                                            {m.name}
                                        </td>
                                        <td className="p-1 border-r border-black/10 text-center">
                                            {m.level}
                                        </td>
                                        <td className="p-1 border-r border-black/10 text-center font-bold text-teal-950">
                                            {m.price.toLocaleString()}
                                        </td>
                                        <td className="p-1 font-sans text-neutral-600 text-[10.5px] leading-tight pr-1.5">
                                            {m.system}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p className="font-serif text-[11px] text-neutral-600 leading-snug">
                        <strong>Poisons and Antidotes:</strong> Poisons deal
                        constitution and sensory track damage on contact,
                        ingestion, or blade coating. Administering **Antitoxin**
                        injects standard chemical neutralizing blocks,
                        protecting against venom scales.
                    </p>
                </div>

                {/* Col 3: Trade Goods & Crafting Ingress */}
                <div className="flex flex-col gap-3">
                    <h4 className="font-sans font-black text-xs text-teal-950 uppercase tracking-widest border-b border-black pb-1.5 flex items-center gap-1.5">
                        <Hammer className="w-4 h-4 text-teal-700" /> TABLE 7-35:
                        TRADE & COMBUSTIBLES
                    </h4>
                    <div className="border border-black bg-white rounded-xs">
                        <table className="w-full text-left font-sans text-xs border-collapse">
                            <thead>
                                <tr className="bg-[#fffbeb] border-b border-black font-mono text-[8.5px] font-bold uppercase text-slate-700">
                                    <th className="p-2 border-r border-black/10">
                                        Commodity
                                    </th>
                                    <th className="p-2 border-r border-black/10 text-right pr-4">
                                        Market Price
                                    </th>
                                    <th className="p-2 text-center">Bulk</th>
                                </tr>
                            </thead>
                            <tbody className="font-mono text-[11px] divide-y divide-black/10">
                                {TRADE_GOODS.map((t, idx) => (
                                    <tr
                                        key={idx}
                                        className="hover:bg-amber-50/10">
                                        <td className="p-1.5 border-r border-black/10 font-sans font-bold text-[11px]">
                                            {t.name}
                                        </td>
                                        <td className="p-1.5 border-r border-black/10 text-right font-bold text-teal-950 pr-4">
                                            {t.price}
                                        </td>
                                        <td className="p-1.5 text-center font-bold text-neutral-500">
                                            {t.bulk}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p className="font-serif text-[11px] text-neutral-600 leading-snug">
                        <strong>Universal Polymer Base (UPB):</strong> UPB chips
                        represent standard molecular elements used in printing
                        terminals. One UPB is valued at exactly 1 credit; they
                        are used directly as industrial currency throughout
                        chartered space.
                    </p>
                </div>
            </div>

            {/* FOOD, DRINK, LODGINGS & SERVICES (SLIDE 27 & 28) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-2">
                {/* Food and Drink */}
                <div className="p-3 bg-white border border-teal-200 rounded-sm">
                    <h5 className="font-mono text-[10px] font-black uppercase text-teal-900 flex justify-between pb-1 border-b border-teal-100 items-center mb-1.5">
                        <span>TABLE 7-36: DIETARY MEALS</span>
                        <Utensils className="w-3.5 h-3.5" />
                    </h5>
                    <div className="flex flex-col gap-1.5 font-mono text-[10.5px] leading-tight text-neutral-700">
                        {FOOD_DRINK.map((f, i) => (
                            <div
                                key={i}
                                className="flex justify-between border-b border-neutral-100 pb-0.5">
                                <span>{f.name}</span>
                                <span className="font-bold text-teal-950">
                                    {f.price}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Lodgings Classes */}
                <div className="p-3 bg-white border border-teal-200 rounded-sm">
                    <h5 className="font-mono text-[10px] font-black uppercase text-teal-900 flex justify-between pb-1 border-b border-teal-100 items-center mb-1.5">
                        <span>TABLE 7-37: LODGINGS REGISTRY</span>
                        <span>1 NIGHT</span>
                    </h5>
                    <ul className="text-[11px] font-serif leading-snug flex flex-col gap-2 text-neutral-600">
                        <li>
                            <strong>Sleep Pod (1/2 C):</strong> Standard stacked
                            casket. Common terminal bath coordinates. Zero
                            amenities.
                        </li>
                        <li>
                            <strong>Efficiency (2 C):</strong> Combined kitchen
                            block and wall bed. Self-cleaning interfaces.
                        </li>
                        <li>
                            <strong>Suite (15 C+):</strong> Interstellar view
                            screens. High-end climate control and customized
                            android servers.
                        </li>
                    </ul>
                </div>

                {/* Professional Services */}
                <div className="p-3 bg-white border border-teal-200 rounded-sm">
                    <h5 className="font-mono text-[10px] font-black uppercase text-teal-900 flex justify-between pb-1 border-b border-teal-100 items-center mb-1.5">
                        <span>TABLE 7-38: PROFESSIONAL CLINICS</span>
                        <span>COMMODITIES</span>
                    </h5>
                    <ul className="text-[11px] font-serif leading-snug flex flex-col gap-2 text-neutral-600 font-sans">
                        <li>
                            <strong>Communications (1 C):</strong> Direct
                            wireless or laser uplink planet-wide. Direct system
                            networks.
                        </li>
                        <li>
                            <strong>Professional Freelancer (10 C/day):</strong>{' '}
                            Hire specialists in engineering, computers, hack, or
                            science fields.
                        </li>
                        <li>
                            <strong>Spellcasting Services:</strong> Mystical
                            services equal to spell level: Lvl 1 (50 C), Lvl 2
                            (150 C), Lvl 3 (450 C), Lvl 4 (1350 C).
                        </li>
                    </ul>
                </div>

                {/* Transportation Net */}
                <div className="p-3 bg-white border border-teal-200 rounded-sm">
                    <h5 className="font-mono text-[10px] font-black uppercase text-teal-900 flex justify-between pb-1 border-b border-teal-100 items-center mb-1.5">
                        <span>TABLE 7-39 & 7-40: METROPOLITAN NET</span>
                        <span>FARES</span>
                    </h5>
                    <ul className="text-[11px] font-serif leading-snug flex flex-col gap-2 text-neutral-600">
                        <li>
                            <strong>Recharging Stations (1 C):</strong> Fully
                            refills 1 single battery or empty ammunition
                            cartridge.
                        </li>
                        <li>
                            <strong>Grav-Train (1 C) / Robo-Taxi (2 C):</strong>{' '}
                            One-way metropolitan transport. Safe, synthetic
                            navigation tracks.
                        </li>
                        <li>
                            <strong>Suborbital Flight (50 C+):</strong>{' '}
                            Hypersonic flight between continent ports of the
                            same planet.
                        </li>
                        <li>
                            <strong>Starship Passage (250 C+):</strong>{' '}
                            Passenger slot inside civilian transports. Cost is
                            calculated per destination system.
                        </li>
                    </ul>
                </div>
            </div>

            {/* MANUFACTURING STATUTES & REPAIR LAWS (SLIDE 21) */}
            <div className="border-2 border-black p-4 bg-teal-50/10 rounded-xs flex flex-col gap-3 mt-1">
                <h4 className="font-mono text-xs font-black text-teal-950 uppercase tracking-widest border-b border-black pb-1 flex items-center gap-2">
                    <Hammer className="w-4 h-4 text-teal-750" /> INDUSTRIAL
                    MANUFACTURING & REPAIR RULES (CRAFTING LAWS)
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-neutral-800 leading-relaxed font-serif">
                    <div className="flex flex-col gap-2">
                        <p>
                            In Starfinder, you can construct custom weapons,
                            armor, computers, and medical gear rather than
                            buying them. Manufacturing requires a skill
                            corresponding to the item type:
                            <strong> Engineering</strong> for tech,{' '}
                            <strong>Mysticism</strong> for magical gear, and{' '}
                            <strong>Chemistry/Life Science</strong>
                            for drugs and potions.
                        </p>
                        <p>
                            <strong>Workshop & Toolkit Requirements:</strong>{' '}
                            Crafting requires an appropriate quiet environment
                            and adequate tools (such as an engineering/mystic
                            tool kit, or a fully equipped professional medical
                            or tech lab).
                        </p>
                        <p>
                            <strong>Repair Protocols:</strong> You can also
                            repair damaged equipment. Using standard tools, a
                            repair attempt takes
                            <strong> 1 hour</strong> and a successful skill
                            check (Engineering/Mysticism DC = 15 + 1-1/2 x item
                            level) restores
                            <strong>
                                {' '}
                                1/10th of the item&apos;s maximum Hit Points
                            </strong>
                            .
                        </p>
                    </div>
                    <div className="flex flex-col gap-2 p-3 bg-teal-100/30 border border-teal-300 rounded-sm">
                        <h5 className="font-sans font-black text-[10px] uppercase text-teal-950">
                            MANUFACTURING FORMULAS & LEVEL SYSTEM:
                        </h5>
                        <ul className="list-disc pl-4 text-[11px] text-neutral-700 leading-snug flex flex-col gap-1.5 font-sans">
                            <li>
                                <strong>Scale Requirements:</strong> You cannot
                                craft an item with a level **exceeding your own
                                character level**.
                            </li>
                            <li>
                                <strong>Manufacturing Costs:</strong> You must
                                purchase raw industrial components and Universal
                                Polymer Base (UPB) chips equal to exactly **100%
                                of the item&apos;s final purchase price**.
                            </li>
                            <li>
                                <strong>Time Limits:</strong> Standard crafting
                                operations take exactly **4 hours** of
                                continuous focus to produce an item of your
                                level or lower.
                            </li>
                            <li>
                                <strong>Failure & Scans:</strong> If you fail
                                the skill check, you do not waste the UPB chips.
                                You can salvage the raw materials and try again.
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}
