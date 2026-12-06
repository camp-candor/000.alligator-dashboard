import React from 'react'
import {
    Users,
    ShieldAlert,
    Eye,
    HelpCircle,
    Compass,
    Skull,
    Sparkles,
    BookOpen,
    TrendingDown,
    Activity,
} from 'lucide-react'

interface InhabitantRow {
    rollRange: string
    category: string
    mechanic: string
    vibe: string
}

const INHABITANT_ROWS: InhabitantRow[] = [
    {
        rollRange: '4-10',
        category: 'Zero-Contact Threshold (Safe Vector)',
        mechanic:
            'No Encounter occurs. Dynamic buffer to keep pacing immersive rather than exhausting.',
        vibe: 'Tense silence, distant echoes, old tracks, empty chambers.',
    },
    {
        rollRange: '11',
        category: 'Civilized Variant (Kin / Factions)',
        mechanic:
            "Standard Humanoids/Sentient Kin. Cross-reference with Fortune Chart's Demeanor column.",
        vibe: 'Sentient travelers or localized wanderers open to trade or parley.',
    },
    {
        rollRange: '12',
        category: 'Nightkin Ecosystem (Attrition Threat)',
        mechanic:
            'Goblins, Hobgoblins, Orcs, or Ogres. Tactical squads that flank and outsize standard characters.',
        vibe: 'Organized raiding parties with shields, armor, and pack coordination.',
    },
    {
        rollRange: '13-14',
        category: 'Supernatural & Sylvan Matrix',
        mechanic:
            'Treekin, Fey, Faerie Entities (Satyrs, Naiads, Centaurs). Drains cognitive WIL resources.',
        vibe: 'Nature guardians triggering Willpower checks to avoid curses or charm loops.',
    },
    {
        rollRange: '15',
        category: 'Dwarven Adventurer Band',
        mechanic:
            'Sentient Miners/Scouts. Offers a factional anchor point or temporary mercenary hire opportunity.',
        vibe: 'Heavily armored explorers probing subterranean veins.',
    },
    {
        rollRange: '16',
        category: 'Anomalies & Horrors',
        mechanic:
            'A Karkion. Special biology throwing highly erratic mutations onto the layout coordinates.',
        vibe: 'Aberrant or corrupted biological entity native to deep trenches.',
    },
    {
        rollRange: '17-18',
        category: 'Savage Monsters / Beasts',
        mechanic:
            'Enters the Apex Threshold. Standard weapons struggle; beast tactics apply.',
        vibe: 'Territorial predators with thick hides and wild feral reflexes.',
    },
    {
        rollRange: '19-24',
        category: 'Apex Behemoth (Dragon / Demon)',
        mechanic:
            'Forces immediate check on unblockable Monster Attack Tables. Multi-action draft via high Ferocity.',
        vibe: 'Legendary cataclysmic threats capable of vaporizing party assets instantly.',
    },
]

export function DragonbaneInhabitantsTable() {
    return (
        <section
            id="section-inhabitants-static"
            className="border-4 border-double border-black p-6 rounded bg-stone-50/15 flex flex-col gap-6 selection:bg-neutral-800 selection:text-white">
            {/* SECTION HEADER */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-black pb-4">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-black text-amber-50 rounded">
                        <Users className="w-5 h-5 text-[#2563eb]" />
                    </div>
                    <div>
                        <h2 className="font-serif text-2xl font-black uppercase tracking-tight text-neutral-900">
                            Being Table
                        </h2>
                    </div>
                </div>
            </div>

            {/* STRUCTURED BAND TAXONOMY (FULL-WIDTH GRID) */}
            <div className="border border-black bg-white rounded p-4 flex flex-col gap-3.5 shadow-2xs">
                <div className="flex items-center gap-1.5 border-b border-neutral-200 pb-2">
                    <BookOpen className="w-4 h-4 text-[#2563eb]" />
                    <h4 className="font-serif font-black text-xs text-neutral-900 uppercase">
                        The Taxonomy Bands of Deepfall
                    </h4>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 font-serif text-[12px] leading-relaxed text-neutral-700">
                    <div className="bg-neutral-50/40 p-3 rounded border border-neutral-100 flex flex-col gap-1">
                        <span className="font-mono font-bold text-[9px] text-[#4b5563] uppercase block mb-0.5">
                            1. Zero-Contact (4-10)
                        </span>
                        <p className="text-xs">
                            A spacing buffer preventing back-to-back combat
                            stamina fatigue. Serves as tense silent gaps where
                            only cold tracks or ambient draft can be felt.
                        </p>
                    </div>
                    <div className="bg-neutral-50/40 p-3 rounded border border-neutral-100 flex flex-col gap-1">
                        <span className="font-mono font-bold text-[9px] text-[#2563eb] uppercase block mb-0.5">
                            2. Civilized Variant (11, 15)
                        </span>
                        <p className="text-xs">
                            Mundane humanoids or Dwarven miners. Focuses
                            immediately on social parley, trading, or
                            investigating what drove them from deeper sectors.
                        </p>
                    </div>
                    <div className="bg-neutral-50/40 p-3 rounded border border-neutral-100 flex flex-col gap-1">
                        <span className="font-mono font-bold text-[9px] text-[#b45309] uppercase block mb-0.5">
                            3. Nightkin Ecosystem (12)
                        </span>
                        <p className="text-xs">
                            Goblins, Orcs, or Hobgoblins. Represents smart
                            adversaries that work together to flank, surround,
                            or out-range physical layouts.
                        </p>
                    </div>
                    <div className="bg-neutral-50/40 p-3 rounded border border-neutral-100 flex flex-col gap-1">
                        <span className="font-mono font-bold text-[9px] text-[#7c3aed] uppercase block mb-0.5">
                            4. Sylvan, Horrors & Apex (13-14, 16-24)
                        </span>
                        <p className="text-xs">
                            Fey tricksters, anomalous Karkions, or heavy Apex
                            Behemoths wielding strange magical mutations and
                            high-threat abilities.
                        </p>
                    </div>
                </div>
            </div>

            {/* RANGES MATRIX TABLE (FULL WIDTH) */}
            <div className="flex flex-col gap-3">
                <span className="font-mono text-[9px] font-bold text-neutral-400 uppercase tracking-wider block">
                    Master Probability Distribution Matrix (4 x D6 Roll)
                </span>

                <div className="border border-black rounded overflow-hidden shadow bg-white">
                    <div className="grid grid-cols-12 bg-neutral-900 text-white font-mono text-[9.5px] uppercase font-bold py-2.5 px-3 text-center border-b border-black">
                        <div className="col-span-2 text-left text-amber-400">
                            4 x D6 Range
                        </div>
                        <div className="col-span-3 text-left">
                            Ecological Classification
                        </div>
                        <div className="col-span-4 text-left">
                            Mechanical Consequence & Rules Vector
                        </div>
                        <div className="col-span-3 text-left">
                            Ambient Sensory Flavor (Vibe)
                        </div>
                    </div>

                    <div className="flex flex-col divide-y divide-neutral-100">
                        {INHABITANT_ROWS.map((row) => (
                            <div
                                key={row.rollRange}
                                className="grid grid-cols-12 text-[11px] font-mono py-3 px-3 items-center hover:bg-neutral-50/50">
                                {/* Roll Index */}
                                <div className="col-span-2 text-left">
                                    <span
                                        className={`px-2 py-0.5 rounded text-[10px] font-black inline-block ${
                                            row.rollRange === '4-10'
                                                ? 'bg-emerald-50 text-emerald-800 border border-emerald-150'
                                                : row.rollRange.startsWith('19')
                                                  ? 'bg-red-50 text-red-800 border border-red-200'
                                                  : 'bg-neutral-100 text-neutral-700 border border-neutral-200'
                                        }`}>
                                        {row.rollRange}
                                    </span>
                                </div>

                                {/* Classification Category */}
                                <div className="col-span-3 text-left font-serif text-neutral-900 font-bold leading-tight">
                                    {row.category}
                                </div>

                                {/* Mechanical Consequence */}
                                <div className="col-span-4 text-left font-sans text-neutral-600 text-xs leading-normal pr-4">
                                    {row.mechanic}
                                </div>

                                {/* Ambient Vibe */}
                                <div className="col-span-3 text-left font-serif italic text-neutral-500 text-xs">
                                    {row.vibe}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* OPERATIONAL SOLO NUANCES (BOTTOM BANNER WITH 2 COLUMNS) */}
            <div className="border border-black bg-stone-100/50 rounded p-5 flex flex-col gap-3">
                <span className="font-mono text-[9px] font-bold text-neutral-500 uppercase tracking-widest flex items-center gap-1.5 border-b border-neutral-300 pb-1.5">
                    <Compass className="w-4 h-4 text-neutral-700" />
                    II. Standalone Operational Solo Nuances
                </span>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-serif text-xs text-neutral-700 leading-relaxed">
                    <div>
                        <b className="text-neutral-950 font-bold block mb-1">
                            A. The Quantitative Scale
                        </b>
                        <p className="text-[12px] text-neutral-600">
                            When an encounter result like "Nightkin" is rolled,
                            the chart does not hardcode are fixed head count of
                            enemies. Instead, the Solo Arbiter must immediately
                            cast a <b>D6</b> on the Fortune Chart's{' '}
                            <i>Quantity (How Many?)</i> column to translate
                            physical quantities dynamically--ranging from a
                            single wandering scout to a numerous warhost.
                        </p>
                    </div>
                    <div>
                        <b className="text-neutral-950 font-bold block mb-1">
                            B. The Asymmetry of Vigilance
                        </b>
                        <p className="text-[12px] text-neutral-600">
                            Generated spawns do not exist in constant static
                            awareness. If the character moved using covert
                            actions (via a successful Stealth skill test), you
                            gain high-precision options: execute a surprise
                            skirmish strike or bypass coordinates entirely.
                            Conversely, moving loudly or with active torches
                            allows spawning denizens to automatically ambush
                            you.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}
