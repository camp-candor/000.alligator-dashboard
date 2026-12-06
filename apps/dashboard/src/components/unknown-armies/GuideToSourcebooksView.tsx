import React from 'react'

export default function GuideToSourcebooksView() {
    return (
        <div
            id="ua-guide-sourcebooks"
            className="space-y-16 border-t-8 border-stone-800 pt-20 bg-[#FAF8F5] p-6 md:p-12 relative select-text">
            {/* ================= PAGE 335 ================= */}
            <div className="border border-stone-300 bg-white p-8 md:p-12 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 bottom-0 left-0 w-2 bg-gradient-to-r from-stone-200 to-transparent pointer-events-none" />
                <div className="absolute top-4 left-6 font-mono text-xs text-stone-400 font-bold">
                    335
                </div>
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 font-bold tracking-wider">
                    GUIDE TO FIRST EDITION SOURCEBOOKS
                </div>

                {/* Title panel */}
                <div className="text-center my-6 space-y-2">
                    <h1 className="font-sans text-3xl font-black uppercase tracking-tight text-stone-900 border-b-4 border-stone-900 pb-2 inline-block px-8">
                        GUIDE TO FIRST EDITION SOURCEBOOKS
                    </h1>
                    <p className="max-w-3xl mx-auto font-serif text-xs leading-relaxed text-stone-600 italic text-center">
                        Six sourcebooks were published for the first edition of
                        Unknown Armies between 1999-2002, containing a wealth of
                        information for players and GMs. Some material from
                        these books has been incorporated into this second
                        edition rulebook. Here are brief notes on the contents
                        of each sourcebook, including items superseded by
                        updated versions in this rulebook.
                    </p>
                </div>

                {/* 2-column or 3-column layout of the 6 books */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
                    {/* 1. ONE SHOTS */}
                    <div className="flex gap-4 items-start bg-stone-50 p-4 border border-stone-200 rounded-sm">
                        {/* High-fidelity retro book-cover icon */}
                        <div className="w-24 h-32 bg-stone-900 text-white flex flex-col justify-between p-2 shrink-0 rounded-sm shadow-md border-r-2 border-stone-700 relative">
                            <div className="absolute inset-0.5 border border-stone-700/50 rounded-sm pointer-events-none" />
                            <div className="font-mono text-[7px] text-stone-400 font-bold">
                                UA-V1-01
                            </div>
                            <div className="font-sans text-[10px] font-black uppercase tracking-wider text-center py-2 leading-none border-y border-stone-800">
                                ONE
                                <br />
                                SHOTS
                            </div>
                            <div className="text-[6px] font-mono text-stone-500 text-center uppercase">
                                Atlas Games
                            </div>
                        </div>

                        <div className="space-y-2 font-serif text-xs text-stone-800">
                            <h2 className="font-sans text-sm font-black text-black uppercase tracking-tight leading-none">
                                ONE SHOTS
                            </h2>
                            <div className="font-mono text-[9px] text-stone-500 uppercase tracking-wider font-bold">
                                FIVE STAND-ALONE SCENARIOS
                            </div>
                            <p className="text-[10.5px] leading-relaxed text-justify">
                                Anthology of scenarios using pre-generated PCs.
                                Includes a new unnatural creature, a new Room of
                                Renunciation, and a new archetype. The scenario
                                &ldquo;Jailbreak&rdquo; is fast becoming a
                                convention standard.
                            </p>
                            <div className="border-t border-stone-300 pt-1 text-[10px] leading-relaxed">
                                <span className="font-mono text-[8.5px] text-red-800 font-bold uppercase block">
                                    SUPERCEDED CONTENT
                                </span>
                                The Mother archetype.
                            </div>
                        </div>
                    </div>

                    {/* 2. STATOSPHERE */}
                    <div className="flex gap-4 items-start bg-stone-50 p-4 border border-stone-200 rounded-sm">
                        <div className="w-24 h-32 bg-stone-850 text-stone-100 flex flex-col justify-between p-2 shrink-0 rounded-sm shadow-md border-r-2 border-stone-750 relative">
                            <div className="absolute inset-0.5 border border-stone-700/50 rounded-sm pointer-events-none" />
                            <div className="font-mono text-[7px] text-stone-400 font-bold">
                                UA-V1-02
                            </div>
                            <div className="font-sans text-[10px] font-black uppercase tracking-wider text-center py-2 leading-none border-y border-stone-800">
                                STATO
                                <br />
                                SPHERE
                            </div>
                            <div className="text-[6px] font-mono text-stone-500 text-center uppercase">
                                Atlas Games
                            </div>
                        </div>

                        <div className="space-y-2 font-serif text-xs text-stone-800">
                            <h2 className="font-sans text-sm font-black text-black uppercase tracking-tight leading-none">
                                STATOSPHERE
                            </h2>
                            <div className="font-mono text-[9px] text-stone-500 uppercase tracking-wider font-bold">
                                THE INVISIBLE CLERGY SOURCEBOOK
                            </div>
                            <p className="text-[10.5px] leading-relaxed text-justify">
                                Like{' '}
                                <span className="italic">
                                    Postmodern Magick
                                </span>
                                , but for avatars. A long look at the clergy and
                                the Statosphere as well as life as an avatar.
                                Sections on the House of Renunciation and the
                                Comte de Saint-Germain, with four Rooms and
                                three versions of the Comte. Gobs of new
                                avatars. Great visionary writing about
                                symbologies and the mysteries of transcendental
                                existence.
                            </p>
                            <div className="border-t border-stone-300 pt-1 text-[10px] leading-relaxed">
                                <span className="font-mono text-[8.5px] text-red-800 font-bold uppercase block">
                                    SUPERCEDED CONTENT
                                </span>
                                Miscellaneous game mechanics: God-walking,
                                Assumption, Ascension, Tilting; Archetypes: The
                                Messenger, The Mystic Hermaphrodite, The True
                                King.
                            </div>
                        </div>
                    </div>

                    {/* 3. LAWYERS, GUNS, AND MONEY */}
                    <div className="flex gap-4 items-start bg-stone-50 p-4 border border-stone-200 rounded-sm">
                        <div className="w-24 h-32 bg-stone-900 text-white flex flex-col justify-between p-2 shrink-0 rounded-sm shadow-md border-r-2 border-stone-700 relative">
                            <div className="absolute inset-0.5 border border-stone-700/50 rounded-sm pointer-events-none" />
                            <div className="font-mono text-[7px] text-stone-400 font-bold">
                                UA-V1-03
                            </div>
                            <div className="font-sans text-[8px] font-black uppercase tracking-wider text-center py-2 leading-none border-y border-stone-800">
                                LAWYERS,
                                <br />
                                GUNS &amp;
                                <br />
                                MONEY
                            </div>
                            <div className="text-[6px] font-mono text-stone-500 text-center uppercase">
                                Atlas Games
                            </div>
                        </div>

                        <div className="space-y-2 font-serif text-xs text-stone-800">
                            <h2 className="font-sans text-sm font-black text-black uppercase tracking-tight leading-none">
                                LAWYERS, GUNS, AND MONEY
                            </h2>
                            <div className="font-mono text-[9px] text-stone-500 uppercase tracking-wider font-bold">
                                THE NEW INQUISITION SOURCEBOOK
                            </div>
                            <p className="text-[10.5px] leading-relaxed text-justify">
                                Indispensable for groups playing TNI teams,
                                though we&rsquo;ve moved basic info on clearance
                                levels and pay into this rulebook to get you
                                started. Loads of equipment (magickal and
                                espionage stuff), GMCs, background, secrets, new
                                skills, and two scenarios. Down and dirty, ready
                                for action and intrigue.
                            </p>
                            <div className="border-t border-stone-300 pt-1 text-[10px] leading-relaxed">
                                <span className="font-mono text-[8.5px] text-red-800 font-bold uppercase block">
                                    SUPERCEDED CONTENT
                                </span>
                                Miscellaneous game mechanics: Car Chases.
                            </div>
                        </div>
                    </div>

                    {/* 4. HUSH HUSH */}
                    <div className="flex gap-4 items-start bg-stone-50 p-4 border border-stone-200 rounded-sm">
                        <div className="w-24 h-32 bg-stone-850 text-stone-100 flex flex-col justify-between p-2 shrink-0 rounded-sm shadow-md border-r-2 border-stone-750 relative">
                            <div className="absolute inset-0.5 border border-stone-700/50 rounded-sm pointer-events-none" />
                            <div className="font-mono text-[7px] text-stone-400 font-bold">
                                UA-V1-04
                            </div>
                            <div className="font-sans text-[9px] font-black uppercase tracking-wider text-center py-2 leading-none border-y border-stone-800">
                                HUSH
                                <br />
                                HUSH
                            </div>
                            <div className="text-[6px] font-mono text-stone-500 text-center uppercase">
                                Atlas Games
                            </div>
                        </div>

                        <div className="space-y-2 font-serif text-xs text-stone-800">
                            <h2 className="font-sans text-sm font-black text-black uppercase tracking-tight leading-none">
                                HUSH HUSH
                            </h2>
                            <div className="font-mono text-[9px] text-stone-500 uppercase tracking-wider font-bold">
                                THE SLEEPERS SOURCEBOOK
                            </div>
                            <p className="text-[10.5px] leading-relaxed text-justify">
                                All about the bogeymen of the occult
                                underground, with lots of info on the Sleepers
                                as enemies, allies, and as PCs. Their secret
                                history&mdash;summarized briefly in this
                                rulebook&mdash;is fantastic reading. New
                                artifacts, unnatural creatures, rituals, and
                                more. A very European setting and feel, great
                                for those of you on the Continent or for
                                Americans looking for some of that classy
                                old-school occult goodness. Great selection of
                                real-world espionage &amp; tactical gear.
                            </p>
                            <div className="border-t border-stone-300 pt-1 text-[10px] leading-relaxed">
                                <span className="font-mono text-[8.5px] text-red-800 font-bold uppercase block">
                                    SUPERCEDED CONTENT
                                </span>
                                Miscellaneous game mechanics: Riots.
                            </div>
                        </div>
                    </div>

                    {/* 5. POSTMODERN MAGICK */}
                    <div className="flex gap-4 items-start bg-stone-50 p-4 border border-stone-200 rounded-sm">
                        <div className="w-24 h-32 bg-stone-900 text-white flex flex-col justify-between p-2 shrink-0 rounded-sm shadow-md border-r-2 border-stone-700 relative">
                            <div className="absolute inset-0.5 border border-stone-700/50 rounded-sm pointer-events-none" />
                            <div className="font-mono text-[7px] text-stone-400 font-bold">
                                UA-V1-05
                            </div>
                            <div className="font-sans text-[8px] font-black uppercase tracking-wider text-center py-2 leading-none border-y border-stone-800">
                                POST
                                <br />
                                MODERN
                                <br />
                                MAGICK
                            </div>
                            <div className="text-[6px] font-mono text-stone-500 text-center uppercase">
                                Atlas Games
                            </div>
                        </div>

                        <div className="space-y-2 font-serif text-xs text-stone-800">
                            <h2 className="font-sans text-sm font-black text-black uppercase tracking-tight leading-none">
                                POSTMODERN MAGICK
                            </h2>
                            <div className="font-mono text-[9px] text-stone-500 uppercase tracking-wider font-bold">
                                THE UNNATURAL SOURCEBOOK
                            </div>
                            <p className="text-[10.5px] leading-relaxed text-justify">
                                Huge grab bag of crunchy bits, including
                                numerous new adept schools, artifacts, unnatural
                                creatures, cabals, dukes, discussions of magick
                                theory, and life as an adept. Our best-selling
                                sourcebook because it&rsquo;s so damn full of
                                stuff. The introductory short story (&ldquo;Two
                                Thousand Zero Zero&rdquo;) gives the scoop about
                                Mak Attax&rsquo;s Y2K program.
                            </p>
                            <div className="border-t border-stone-300 pt-1 text-[10px] leading-relaxed text-stone-750">
                                <span className="font-mono text-[8.5px] text-red-800 font-bold uppercase block">
                                    SUPERCEDED CONTENT
                                </span>
                                Miscellaneous game mechanics: Becoming an Adept,
                                Creating Formula Spells, Getting the Juice,
                                Proxy Rituals; Adept schools: Bibliomancy,
                                Personamancy, Urbanomancy; Artifacts: Skeleton
                                Keys, Wooden Nickels.
                            </div>
                        </div>
                    </div>

                    {/* 6. WEEP */}
                    <div className="flex gap-4 items-start bg-stone-50 p-4 border border-stone-200 rounded-sm">
                        <div className="w-24 h-32 bg-stone-850 text-stone-100 flex flex-col justify-between p-2 shrink-0 rounded-sm shadow-md border-r-2 border-stone-750 relative">
                            <div className="absolute inset-0.5 border border-stone-700/50 rounded-sm pointer-events-none" />
                            <div className="font-mono text-[7px] text-stone-400 font-bold">
                                UA-V1-06
                            </div>
                            <div className="font-sans text-[9px] font-black uppercase tracking-wider text-center py-2 leading-none border-y border-stone-800">
                                WEEP
                            </div>
                            <div className="text-[6px] font-mono text-stone-500 text-center uppercase">
                                Atlas Games
                            </div>
                        </div>

                        <div className="space-y-2 font-serif text-xs text-stone-800">
                            <h2 className="font-sans text-sm font-black text-black uppercase tracking-tight leading-none">
                                WEEP
                            </h2>
                            <div className="font-mono text-[9px] text-stone-500 uppercase tracking-wider font-bold">
                                SIX SCENARIOS OF WOE AND RUIN
                            </div>
                            <p className="text-[10.5px] leading-relaxed text-justify">
                                Chunky scenario anthology intended for campaign
                                use, unlike the ready-to-roll One Shots. If you
                                liked &ldquo;Bill in Three Persons,&rdquo; check
                                out &ldquo;A Few of My Favorite Things&rdquo;
                                and &ldquo;Drink to That.&rdquo; If you liked
                                &ldquo;Pinfeathers,&rdquo; try &ldquo;The Green
                                Glass Grail.&rdquo; If you liked The Unexplained
                                chapter, read &ldquo;Stoon Lake.&rdquo; If
                                you&rsquo;re just starting a campaign, use
                                &ldquo;Swap Meet&rdquo; as an initial plotline.
                                And the epic urban nightmare of &ldquo;Garden
                                Full of Weeds&rdquo; should keep you up nights.
                                Tons of GMCs.
                            </p>
                            <div className="border-t border-stone-300 pt-1 text-[10px] leading-relaxed">
                                <span className="font-mono text-[8.5px] text-red-800 font-bold uppercase block">
                                    SUPERCEDED CONTENT
                                </span>
                                Not a blessed thing.
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-200 mt-8 pt-4 flex justify-between font-mono text-[9px] text-stone-400">
                    <span>GUIDE TO FIRST EDITION SOURCEBOOKS</span>
                    <span>PAGE 335</span>
                </div>
            </div>
        </div>
    )
}
