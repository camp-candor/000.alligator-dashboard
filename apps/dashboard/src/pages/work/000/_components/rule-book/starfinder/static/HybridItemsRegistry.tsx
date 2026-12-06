import React from 'react'
import {
    Sparkles,
    Compass,
    Zap,
    Cpu,
    Bookmark,
    Shuffle,
    Shield,
    Dna,
} from 'lucide-react'

// Table 7-31: Hybrid Items Database
const HYBRID_ITEMS_DATABASE = [
    { name: 'Efficient bandolier', level: 1, price: 150, bulk: 'L' },
    {
        name: 'Null-space chamber, mk 1 (10 Bulk)',
        level: 1,
        price: 125,
        bulk: 'L',
    },
    { name: 'Starstone compass', level: 1, price: 3, bulk: 'L' },
    { name: 'Mindlink circlet', level: 2, price: 1450, bulk: 'L' },
    { name: 'Mnemonic editor, mk 1', level: 4, price: 1925, bulk: '10' },
    {
        name: 'Null-space chamber, mk 2 (25 Bulk)',
        level: 5,
        price: 3125,
        bulk: 'L',
    },
    { name: 'Psychic booster', level: 6, price: 4100, bulk: '--' },
    { name: 'Mnemonic editor, mk 2', level: 8, price: 9625, bulk: '10' },
    {
        name: 'Null-space chamber, mk 3 (50 Bulk)',
        level: 9,
        price: 14250,
        bulk: 'L',
    },
    { name: 'Mnemonic editor, mk 3', level: 12, price: 39100, bulk: '10' },
    {
        name: 'Null-space chamber, mk 4 (100 Bulk)',
        level: 13,
        price: 71000,
        bulk: 'L',
    },
]

export default function HybridItemsRegistry() {
    return (
        <div className="border-4 border-double border-black p-4 sm:p-6 bg-white shadow-[4px_4px_0px_rgba(0,0,0,1)] flex flex-col gap-6 text-black mt-8">
            {/* HEADER SECTION */}
            <div className="border-b-4 border-black pb-4 flex justify-between items-start">
                <div className="flex flex-col gap-1">
                    <span className="text-[#be123c] text-[10px] font-mono font-black tracking-widest uppercase block">
                        DUAL ARCANOTECH // INTEGRATED PARADIGMS
                    </span>
                    <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight">
                        HYBRID ITEMS & RECONSTRUCTION SYSTEMS
                    </h3>
                </div>
                <div className="bg-rose-50 border border-rose-600 px-3 py-1 text-rose-700 shrink-0 font-mono text-sm font-black shadow-sm">
                    PAGES 226 - 227
                </div>
            </div>

            {/* CORE HYBRID LAWS */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 font-serif text-xs md:text-[13px] leading-relaxed text-neutral-800">
                <div className="lg:col-span-8 flex flex-col gap-3">
                    <h4 className="font-sans font-black text-xs text-rose-950 uppercase tracking-widest border-b border-black pb-1.5 flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-rose-700" /> MAGIC &
                        TECHNOLOGY MELTING POINT
                    </h4>
                    <p>
                        <strong>Hybrid items</strong> seamlessly meld magic and
                        technology together. They occupy a strange intersection
                        of science and mystery. Unlike pure magic items, hybrid
                        items rely heavily on integrated machinery and can often
                        be powered by standard energy cells or batteries.
                        However, unlike pure technological gear, they are also
                        deeply bound by cosmic and metamagical laws.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-1.5 font-serif text-neutral-700">
                        <div className="p-3 bg-rose-50/20 border border-rose-200 rounded-sm">
                            <strong className="font-sans text-[11px] font-bold text-rose-950 uppercase block mb-1">
                                THE TWO-ITEM LIMIT COMPLIANCE
                            </strong>
                            Because they are infused with active magical
                            properties, worn hybrid items{' '}
                            <strong>
                                do count toward your maximum limit of two magic
                                items worn
                            </strong>
                            . If you are already wearing two magic items, you
                            cannot benefit from a worn hybrid item (such as the
                            Mindlink Circlet or Efficient Bandolier) until you
                            un-attune or remove one of the active magic items.
                        </div>
                        <div className="p-3 bg-rose-50/20 border border-rose-200 rounded-sm">
                            <strong className="font-sans text-[11px] font-bold text-rose-950 uppercase block mb-1">
                                VULNERABILITY ALIGNMENTS
                            </strong>
                            Because they containing complex circuits, hybrid
                            items can sometimes be targeted by effects that
                            specifically disable technology. However, their
                            magical core grants them immense physical
                            resiliencies, making them immune to standard
                            electromagnetic pulses (EMPs), unless an effect
                            specifically references hybrid systems.
                        </div>
                    </div>
                </div>

                {/* TABLE 7-31 */}
                <div className="lg:col-span-4 border-2 border-black bg-white rounded-xs self-start">
                    <div className="bg-rose-950 text-white font-mono text-[10.5px] font-black uppercase p-2 border-b-2 border-black flex justify-between items-center">
                        <span>TABLE 7-31: HYBRID ITEMS DATABASE</span>
                    </div>
                    <table className="w-full text-left font-sans text-xs border-collapse">
                        <thead>
                            <tr className="bg-rose-50/50 border-b border-black font-mono text-[9px] font-bold uppercase text-slate-700 text-left">
                                <th className="p-2 border-r border-black/10">
                                    Hybrid Item Name
                                </th>
                                <th className="p-2 border-r border-black/10 text-center">
                                    Lvl
                                </th>
                                <th className="p-2 border-r border-black/10 text-center">
                                    Price
                                </th>
                                <th className="p-2 text-center">Bulk</th>
                            </tr>
                        </thead>
                        <tbody className="font-mono text-[11px] divide-y divide-black/10">
                            {HYBRID_ITEMS_DATABASE.map((item, idx) => (
                                <tr key={idx} className="hover:bg-rose-50/20">
                                    <td className="p-1.5 border-r border-black/10 font-sans font-bold text-[11.5px]">
                                        {item.name}
                                    </td>
                                    <td className="p-1.5 border-r border-black/10 text-center font-bold">
                                        {item.level}
                                    </td>
                                    <td className="p-1.5 border-r border-black/10 text-center font-bold text-rose-950">
                                        {item.price.toLocaleString()} C
                                    </td>
                                    <td className="p-1.5 text-center font-bold text-neutral-500">
                                        {item.bulk}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* CORE HYBRID ITEM LIST (SLIDES 20 & 1) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Starstone Compass */}
                <div className="p-3 bg-white border border-rose-200 rounded-sm flex flex-col gap-1.5">
                    <h5 className="font-mono text-[10px] font-black uppercase text-rose-900 flex justify-between pb-1 border-b border-rose-100 items-center">
                        <span>STARSTONE COMPASS</span>
                        <span className="flex items-center gap-0.5">
                            <Compass className="w-3.5 h-3.5" /> 3 C
                        </span>
                    </h5>
                    <p className="font-serif text-[11.5px] leading-relaxed text-neutral-600">
                        A standard magnetic orientation compass laced with
                        magical dust of the Starstone. No matter where you are
                        in the galaxy--even deep in the dark, uncharted sectors
                        of the Drift--the compass needle always points directly
                        toward the **Starstone** at the center of Absalom
                        Station. It provides a +2 circumstance bonus to
                        Navigation checks.
                    </p>
                </div>

                {/* Mindlink Circlet */}
                <div className="p-3 bg-white border border-rose-200 rounded-sm flex flex-col gap-1.5">
                    <h5 className="font-mono text-[10px] font-black uppercase text-rose-900 flex justify-between pb-1 border-b border-rose-100 items-center">
                        <span>MINDLINK CIRCLET</span>
                        <span className="flex items-center gap-0.5">
                            <Zap className="w-3.5 h-3.5" /> 1,450 C
                        </span>
                    </h5>
                    <p className="font-serif text-[11.5px] leading-relaxed text-neutral-600">
                        A small crown of crystalline wire. Once per day, the
                        wearer can activate the circlet to cast the{' '}
                        <strong>Mindlink</strong>
                        spell as a spell-like ability. This enables you to
                        instantly share 10 minutes of dense memory, text, or
                        visual information to a touched biological creature in 1
                        single second.
                    </p>
                </div>

                {/* Efficient Bandolier */}
                <div className="p-3 bg-white border border-rose-200 rounded-sm flex flex-col gap-1.5">
                    <h5 className="font-mono text-[10px] font-black uppercase text-rose-900 flex justify-between pb-1 border-b border-rose-100 items-center">
                        <span>EFFICIENT BANDOLIER</span>
                        <span className="flex items-center gap-0.5">
                            <Cpu className="w-3.5 h-3.5" /> 150 C
                        </span>
                    </h5>
                    <p className="font-serif text-[11.5px] leading-relaxed text-neutral-600">
                        Molds storage loops with localized dimensional pockets.
                        Keeps up to 8 standard batteries or ammo cartridges. The
                        wearer can draw or reload a single battery or clip as a
                        swift action, or select any of the 8 active clips
                        instantly.
                    </p>
                </div>

                {/* Null-Space Chamber */}
                <div className="p-3 bg-white border border-rose-200 rounded-sm flex flex-col gap-1.5 md:col-span-2 lg:col-span-1">
                    <h5 className="font-mono text-[10px] font-black uppercase text-rose-900 flex justify-between pb-1 border-b border-rose-100 items-center">
                        <span>NULL-SPACE CHAMBER (MK 1 - 4)</span>
                        <span className="flex items-center gap-0.5">
                            <Bookmark className="w-3.5 h-3.5" /> 125 C+
                        </span>
                    </h5>
                    <p className="font-serif text-[11.5px] leading-relaxed text-neutral-600">
                        A small, physical metal disk. Activating it unfolds a
                        dimensional pocket: Mk 1 (10 Bulk), Mk 2 (25 Bulk), Mk 3
                        (50 Bulk), Mk 4 (100 Bulk). Items stored inside lose
                        weight completely, but you cannot store active engines
                        or other nesting dimensional spaces (creates
                        instantaneous implosions!).
                    </p>
                </div>

                {/* Psychic Booster */}
                <div className="p-3 bg-white border border-rose-200 rounded-sm flex flex-col gap-1.5">
                    <h5 className="font-mono text-[10px] font-black uppercase text-rose-900 flex justify-between pb-1 border-b border-rose-100 items-center">
                        <span>PSYCHIC BOOSTER</span>
                        <span className="flex items-center gap-0.5">
                            <Dna className="w-3.5 h-3.5" /> 4,100 C
                        </span>
                    </h5>
                    <p className="font-serif text-[11.5px] leading-relaxed text-neutral-600">
                        Fuses arcanotech amplifiers to cerebral networks. If you
                        possess telepathic communication, increase its range by
                        30 feet. If you do not have telepathy, you gain
                        telepathy up to 30 feet, which works to communicate with
                        any target sharing your language.
                    </p>
                </div>

                {/* Mnemonic Editor */}
                <div className="p-3 bg-white border border-rose-200 rounded-sm flex flex-col gap-1.5">
                    <h5 className="font-mono text-[10px] font-black uppercase text-rose-900 flex justify-between pb-1 border-b border-rose-100 items-center">
                        <span>MNEMONIC EDITOR (MK 1 - 3)</span>
                        <span className="flex items-center gap-0.5">
                            <Shuffle className="w-3.5 h-3.5" /> 1,925 C+
                        </span>
                    </h5>
                    <p className="font-serif text-[11.5px] leading-relaxed text-neutral-600">
                        An advanced chemical-diagnostic bed (Bulk 10) that
                        reorganizes memory blocks. Allows characters to retrain
                        levels and options. Mk 1 re-edits 2 levels; Mk 2
                        re-edits 5 levels; Mk 3 re-edits your entire character
                        configuration. Can be used once per character level.
                    </p>
                </div>
            </div>

            {/* REWORKING YOUR CHARACTER SYSTEM (SLIDE 1 - PAGE 227) */}
            <div className="border-2 border-black p-4 bg-rose-50/10 rounded-xs flex flex-col gap-3 mt-1">
                <h4 className="font-mono text-xs font-black text-rose-950 uppercase tracking-widest border-b border-black pb-1 flex items-center gap-2">
                    <Shuffle className="w-4 h-4 text-rose-700" /> SYSTEM DESIGN
                    // REWORKING YOUR CHARACTER (REBUILD RULES)
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-neutral-800 leading-relaxed font-serif">
                    <div className="flex flex-col gap-2">
                        <p>
                            As your character travels the stars and acquires
                            skills, you might discover that prior choices (such
                            as feats, skills, or class options) no longer fit
                            your playstyle. Rather than forcing you to retire
                            your character, Mythokahn allows reworks through the{' '}
                            <strong>Mnemonic Editor</strong>.
                        </p>
                        <p>
                            Using the editor requires{' '}
                            <strong>
                                24 continuous hours of medical sedation and
                                anesthesia
                            </strong>
                            . During this cycle, the machine isolates synapse
                            memories, allows you to re-allocate selection
                            choices, and burns the new configurations back into
                            your synaptic centers.
                        </p>
                    </div>
                    <div className="flex flex-col gap-2 p-3 bg-rose-100/30 border border-rose-300 rounded-sm">
                        <h5 className="font-sans font-black text-[10px] uppercase text-rose-950">
                            CHARACTER REBUILD LIMITATIONS & MANDATES:
                        </h5>
                        <ul className="list-disc pl-4 text-[11px] text-neutral-700 leading-snug flex flex-col gap-1 mt-1">
                            <li>
                                <strong>Level Limitations:</strong> You can only
                                receive treatment from a mnemonic editor **once
                                per character level**.
                            </li>
                            <li>
                                <strong>Model Scale:</strong> Mk 1 edit is
                                restricted to the last 2 levels gained. Mk 2 can
                                edit up to 5 levels back. Mk 3 can reset the
                                full character back to level 1.
                            </li>
                            <li>
                                <strong>Dependency Integrity:</strong> You
                                cannot retrain choices that serve as
                                prerequisites for active feats or abilities you
                                intend to keep.
                            </li>
                            <li>
                                <strong>Credits & Costs:</strong> Retraining
                                cannot be used to exchange physical equipment or
                                credits. Changing classes recalculates HP, SP,
                                and BAB.
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}
