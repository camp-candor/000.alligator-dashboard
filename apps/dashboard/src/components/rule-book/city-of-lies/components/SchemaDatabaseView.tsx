import React from 'react'

export default function SchemaDatabaseView() {
    return (
        <div className="space-y-24">
            {/* SECTION BANNER */}
            <div className="border-y-4 border-black py-4 text-center my-8 bg-stone-100">
                <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-widest uppercase">
                    PART V * THE FULL SCHEMA DATABASE
                </h2>
                <p className="font-mono text-xs text-stone-500 uppercase tracking-widest mt-1">
                    Chronos Systems Interface (City of Lies V1.0) * Core DB
                    Specification
                </p>
            </div>

            {/* SCHEMA DATABASE SPECIFICATION SHEET */}
            <div
                id="col-schema-database-view"
                className="border-4 border-double border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-5xl mx-auto flex flex-col justify-between">
                <div className="absolute top-4 right-6 font-mono text-[10px] text-stone-500 tracking-wider">
                    CHRONOS ENGINE // SECURE L5R CAMPAIGN LEDGER
                </div>

                <div className="space-y-8">
                    <div className="border-b border-stone-400 pb-4">
                        <h3 className="font-serif text-3xl font-bold text-stone-950 uppercase tracking-tight">
                            Core Database Ledger Specification
                        </h3>
                        <p className="font-mono text-xs text-stone-600 mt-1">
                            SYSTEM ARCHITECTURE FOR RYOKO OWARI ADVENTURES & L5R
                            CLASS SCHEMA NODES
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm leading-relaxed text-justify">
                        {/* Left Column - Structural Schema overview */}
                        <div className="space-y-6">
                            <p className="first-letter:text-3xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-2 first-letter:text-stone-950">
                                This schema serves as the absolute backbone of
                                the Chronos Systems Interface, codifying Legend
                                of the Five Rings campaign parameters, Ryoko
                                Owari lore dynamics, and narrative triggers. To
                                ensure total alignment, this ledger defines the
                                immutable document schema utilized by the
                                server-side compiler.
                            </p>

                            {/* Schema Node: Meta & Safety */}
                            <div className="border border-stone-400 p-4 bg-stone-100/60 rounded-sm space-y-3 font-mono text-xs">
                                <div className="border-b border-stone-400 pb-1 flex justify-between items-center">
                                    <span className="font-bold text-stone-950 uppercase">
                                        [1.0] METADATA HEADER
                                    </span>
                                    <span className="text-[10px] text-amber-600 uppercase font-bold">
                                        META
                                    </span>
                                </div>
                                <ul className="space-y-1 list-disc pl-4 text-stone-800">
                                    <li>
                                        <strong>adventure_id:</strong> Unique
                                        identifier (e.g. COL-01 for City of Lies
                                        Box Set)
                                    </li>
                                    <li>
                                        <strong>title:</strong> Campaign Title
                                        ("City of Lies - Ryoko Owari")
                                    </li>
                                    <li>
                                        <strong>authors:</strong> ["Greg
                                        Stolze"]
                                    </li>
                                    <li>
                                        <strong>schemaVersion:</strong>{' '}
                                        Immutable compiler version
                                        ("1.0_L5R_CityOfLies_Engine")
                                    </li>
                                    <li>
                                        <strong>system:</strong> Target rules
                                        ("Legend of the Five Rings 1st Edition")
                                    </li>
                                    <li>
                                        <strong>character_levels:</strong>{' '}
                                        Target party tier (Emerald Magistrates
                                        Rank 1-3)
                                    </li>
                                </ul>
                            </div>

                            {/* Schema Node: Safety & Accessibility */}
                            <div className="border border-stone-400 p-4 bg-stone-100/60 rounded-sm space-y-3 font-mono text-xs">
                                <div className="border-b border-stone-400 pb-1 flex justify-between items-center">
                                    <span className="font-bold text-stone-950 uppercase">
                                        [2.0] SAFETY & ACCESSIBILITY
                                    </span>
                                    <span className="text-[10px] text-amber-600 uppercase font-bold">
                                        SAFETY
                                    </span>
                                </div>
                                <ul className="space-y-1 list-disc pl-4 text-stone-800">
                                    <li>
                                        <strong>content_warnings:</strong>{' '}
                                        ["Opium Addiction and Cartels",
                                        "Political Murder and Corruption",
                                        "Blasphemous Rituals / Maho-tsukai",
                                        "Blood Feuds and Assassination"]
                                    </li>
                                    <li>
                                        <strong>dynamic_filters:</strong> Map of
                                        specific filters (e.g., automated slang
                                        and drug references scrub, Soshi/Bayushi
                                        clan honor codes, and occult name
                                        replacements)
                                    </li>
                                </ul>
                            </div>

                            {/* Schema Node: Theme & Narrative */}
                            <div className="border border-stone-400 p-4 bg-stone-100/60 rounded-sm space-y-3 font-mono text-xs">
                                <div className="border-b border-stone-400 pb-1 flex justify-between items-center">
                                    <span className="font-bold text-stone-950 uppercase">
                                        [3.0] THEMATIC PROFILE
                                    </span>
                                    <span className="text-[10px] text-amber-600 uppercase font-bold">
                                        THEME
                                    </span>
                                </div>
                                <ul className="space-y-1 list-disc pl-4 text-stone-800">
                                    <li>
                                        <strong>core_concept:</strong> A
                                        decadent, corrupt city where opium
                                        cartels thrive, law is relative, and
                                        incoming Imperial Magistrates must
                                        maintain order without sparking a clan
                                        war.
                                    </li>
                                    <li>
                                        <strong>moral_question:</strong> Honor
                                        versus Duty (Will you enforce absolute
                                        Imperial law and disrupt the city's
                                        peace, or tolerate corruption to
                                        preserve stability?)
                                    </li>
                                    <li>
                                        <strong>mood:</strong> Conspiratorial,
                                        Decadent, Tense, Tragic, Deceptive
                                    </li>
                                </ul>
                            </div>

                            {/* Schema Node: Party Integration */}
                            <div className="border border-stone-400 p-4 bg-stone-100/60 rounded-sm space-y-3 font-mono text-xs">
                                <div className="border-b border-stone-400 pb-1 flex justify-between items-center">
                                    <span className="font-bold text-stone-950 uppercase">
                                        [4.0] PARTY INTEGRATION
                                    </span>
                                    <span className="text-[10px] text-amber-600 uppercase font-bold">
                                        INTEGRATION
                                    </span>
                                </div>
                                <ul className="space-y-1 list-disc pl-4 text-stone-800">
                                    <li>
                                        <strong>background_hooks:</strong>{' '}
                                        Relates clan backgrounds (Scorpion,
                                        Unicorn, Crab, Lion, Dragon, Phoenix,
                                        Crane) to specific secrets, mechanical
                                        bonuses, and physical locations in Ryoko
                                        Owari (e.g. Shosuro Palace, Ide
                                        Residence, Teardrop Island Licensed
                                        Quarter, Fisherman's Quarter).
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* Right Column - Remaining Nodes & Detailed Layout */}
                        <div className="space-y-6">
                            {/* Schema Node: Narrative beats */}
                            <div className="border border-stone-400 p-4 bg-stone-100/60 rounded-sm space-y-3 font-mono text-xs">
                                <div className="border-b border-stone-400 pb-1 flex justify-between items-center">
                                    <span className="font-bold text-stone-950 uppercase">
                                        [5.0] NARRATIVE SYSTEM
                                    </span>
                                    <span className="text-[10px] text-amber-600 uppercase font-bold">
                                        NARRATIVE
                                    </span>
                                </div>
                                <ul className="space-y-1 list-disc pl-4 text-stone-800">
                                    <li>
                                        <strong>synopsis:</strong> Atmospheric
                                        high-level overview of previous
                                        magistrate Ashidaka Naritoki's murder,
                                        the opium trade conspiracy, and the
                                        five-act Opium War campaign.
                                    </li>
                                    <li>
                                        <strong>dramatis_personae:</strong>{' '}
                                        Shosuro Hyobu, Shosuro Jocho, Bayushi
                                        Korechika, Soshi Seiryoku, Ide Baranato,
                                        Matsu Shigeko, Shiba Shonagon, Kaiu
                                        Joji, Watchful, Otaku Naishi, Bayushi
                                        Otado, Bayushi Saigo, Bayushi Sukemara,
                                        Asako Kinto, Abbot Okawa, Monk Jirohei,
                                        Gate, Magda, Precious, Jewel, Eyebrows,
                                        Raspy, Pitiful.
                                    </li>
                                    <li>
                                        <strong>story_beats:</strong> Paradigm
                                        model structure containing "Yemon's
                                        Legacy" (the ancestor tomb map chase)
                                        and "The Opium War" (Acts I through V,
                                        ending with the confrontation with Ide
                                        Baranato).
                                    </li>
                                </ul>
                            </div>

                            {/* Schema Node: Journal & Chronology */}
                            <div className="border border-stone-400 p-4 bg-stone-100/60 rounded-sm space-y-3 font-mono text-xs">
                                <div className="border-b border-stone-400 pb-1 flex justify-between items-center">
                                    <span className="font-bold text-stone-950 uppercase">
                                        [6.0] CHRONOLOGY & JOURNAL
                                    </span>
                                    <span className="text-[10px] text-amber-600 uppercase font-bold">
                                        TIME
                                    </span>
                                </div>
                                <ul className="space-y-1 list-disc pl-4 text-stone-800">
                                    <li>
                                        <strong>calendar_system:</strong>{' '}
                                        Rokugani Imperial Calendar (Year of the
                                        Boar, Weeks, and lunar cycles)
                                    </li>
                                    <li>
                                        <strong>custom_holidays:</strong> Your
                                        Own Cup, The First Boar, Liberation Day,
                                        Porridge Stick Day, Days of Generosity
                                    </li>
                                    <li>
                                        <strong>daily_cycle:</strong> Dynamic
                                        procedures for dawn/dusk transitions,
                                        opium shipments, geisha house schedules,
                                        and Thunder Guard watches.
                                    </li>
                                    <li>
                                        <strong>main_quest:</strong> Multi-stage
                                        quest outlines with prerequisites and
                                        triggers (The Opium War Campaign,
                                        Yemon's Legacy).
                                    </li>
                                </ul>
                            </div>

                            {/* Schema Node: Lore Web */}
                            <div className="border border-stone-400 p-4 bg-stone-100/60 rounded-sm space-y-3 font-mono text-xs">
                                <div className="border-b border-stone-400 pb-1 flex justify-between items-center">
                                    <span className="font-bold text-stone-950 uppercase">
                                        [7.0] LORE WEB (SECRETS)
                                    </span>
                                    <span className="text-[10px] text-amber-600 uppercase font-bold">
                                        LORE
                                    </span>
                                </div>
                                <ul className="space-y-1 list-disc pl-4 text-stone-800">
                                    <li>
                                        <strong>secrets:</strong> Map of key
                                        campaign secrets: Ashidaka Naritoki's
                                        Journal (local corruption), Hyobu's
                                        status as ultimate Opium Kingpin, the
                                        Unicorn frame-up plot, Kaiu Yemon's
                                        ancestral map, and Shiba Shonagon's real
                                        memoirs index.
                                    </li>
                                </ul>
                            </div>

                            {/* Schema Node: Tension Engine */}
                            <div className="border border-stone-400 p-4 bg-stone-100/60 rounded-sm space-y-3 font-mono text-xs">
                                <div className="border-b border-stone-400 pb-1 flex justify-between items-center">
                                    <span className="font-bold text-stone-950 uppercase">
                                        [8.0] TENSION ENGINE
                                    </span>
                                    <span className="text-[10px] text-amber-600 uppercase font-bold">
                                        TENSION
                                    </span>
                                </div>
                                <ul className="space-y-1 list-disc pl-4 text-stone-800">
                                    <li>
                                        <strong>pool_mechanic:</strong> Max pool
                                        size tracking escalating cartel turf
                                        wars, public opium price spikes, and
                                        Unicorn vs. Scorpion friction.
                                    </li>
                                    <li>
                                        <strong>categories:</strong> Opium Turf
                                        Battles, Civil Unrest (opium riots),
                                        Maho & Oni Threats (Seiryoku's oni,
                                        Senko, Hyakken), and Thunder Guard
                                        Corruption (Red Plumes vs. Lightning
                                        Squad).
                                    </li>
                                </ul>
                            </div>

                            {/* Schema Node: Geographic Index */}
                            <div className="border border-stone-400 p-4 bg-stone-100/60 rounded-sm space-y-3 font-mono text-xs">
                                <div className="border-b border-stone-400 pb-1 flex justify-between items-center">
                                    <span className="font-bold text-stone-950 uppercase">
                                        [9.0] GEOGRAPHIC INDEX
                                    </span>
                                    <span className="text-[10px] text-[#b45309] uppercase font-bold">
                                        LOCATIONS
                                    </span>
                                </div>
                                <div className="space-y-2">
                                    <span className="font-bold text-stone-900 block border-b border-stone-300 pb-0.5">
                                        schema_definition (L1 - L30):
                                    </span>
                                    <ul className="space-y-1 list-disc pl-4 text-stone-800">
                                        <li>
                                            <strong>L1 - L2:</strong> The City
                                            Wall (p30), Bay of Drowned Honor
                                            (p30)
                                        </li>
                                        <li>
                                            <strong>
                                                L3 - L7 (Noble Quarter):
                                            </strong>{' '}
                                            Shosuro Governor's Palace (p31), Ide
                                            Residence (p31), Scorpion Garden &
                                            Bath House (p32), Magistrate
                                            Residence (p32), Civil Hall (p32)
                                        </li>
                                        <li>
                                            <strong>
                                                L8 - L10 (Noble Gates):
                                            </strong>{' '}
                                            Pious Gate (p33), Gate of
                                            Condescension (p33), Dragon's Gate
                                            (p33)
                                        </li>
                                        <li>
                                            <strong>
                                                L11 - L14 (Temple Quarter):
                                            </strong>{' '}
                                            Bridge of the Dragon (p34), Temple
                                            of Daikoku (p34), Temple of the Sun
                                            Goddess (p35), Gate of Oni's Teeth
                                            (p35)
                                        </li>
                                        <li>
                                            <strong>
                                                L15 - L19 (Merchant Quarter):
                                            </strong>{' '}
                                            Little Gate (p36), Bridge of Drunken
                                            Lovers (p37-38), Garden of Daikoku
                                            (p39), Gate of Increasing Fortune
                                            (p39), Unicorn Gate (p39)
                                        </li>
                                        <li>
                                            <strong>
                                                L20 - L23 (Teardrop Island):
                                            </strong>{' '}
                                            Swords Polished (p40), Island Garden
                                            (p40), House of Foreign Stories
                                            (p40), House of the Morning Star
                                            (p41)
                                        </li>
                                        <li>
                                            <strong>
                                                L24 - L27 (Fisherman &
                                                Leatherworker):
                                            </strong>{' '}
                                            Moment's Edge Bridge (p42),
                                            Fisherman's Gate (p42), Peasant's
                                            Gate (p42), Wretched Gate (p42)
                                        </li>
                                        <li>
                                            <strong>
                                                L28 - L30 (Countryside):
                                            </strong>{' '}
                                            Towers of the Eyes (p43), The Forest
                                            (p43), Great Lunar Cave (p43)
                                        </li>
                                    </ul>
                                    <span className="font-bold text-stone-900 block border-b border-stone-300 pb-0.5 mt-2">
                                        location_attributes:
                                    </span>
                                    <p className="text-[11px] text-stone-700 font-mono leading-tight">
                                        Each entity matches: {'{'} id, name,
                                        quarter, page_number, komachi_guide,
                                        morosuke_history, shigeko_dossier,
                                        memoirs_transcripts {'}'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* PAGE FOOTER */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>11 * Schema Database Specification</span>
                    <span>CHRONOS SYSTEM ADMIN</span>
                </div>
            </div>
        </div>
    )
}
