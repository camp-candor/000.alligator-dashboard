import React from 'react'

export default function ScenarioPinfeathersPartTwoView() {
    return (
        <div
            id="ua-scenario-pinfeathers-pt2"
            className="space-y-16 border-t-8 border-stone-800 pt-20 bg-[#FAF8F5] p-6 md:p-12 relative select-text">
            {/* ================= PAGE 328 ================= */}
            <div className="border border-stone-300 bg-white p-8 md:p-12 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 bottom-0 left-0 w-2 bg-gradient-to-r from-stone-200 to-transparent pointer-events-none" />
                <div className="absolute top-4 left-6 font-mono text-xs text-stone-400 font-bold">
                    328
                </div>
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 font-bold tracking-wider">
                    BOOK FOUR: FOR THE GAMEMASTER
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                    {/* Column 1: Morris Beecher continuation and Sid Anderson profile */}
                    <div className="space-y-6">
                        <div className="space-y-4 font-serif text-xs leading-relaxed text-stone-800 text-justify">
                            <p className="italic text-stone-600 bg-stone-50 p-2.5 border-l-2 border-stone-500">
                                ...and pornographers. Wiping the floor with some
                                dirtbag makes him feel superior.
                            </p>
                        </div>

                        {/* Morris Stats & Gauge */}
                        <div className="bg-stone-50 border border-stone-200 p-4 rounded-sm font-mono text-[10px] space-y-2 text-stone-800">
                            <div className="border-b border-stone-300 pb-1 font-bold text-black flex justify-between">
                                <span>STAT &amp; SKILL RATINGS</span>
                                <span className="text-stone-500">[MORRIS]</span>
                            </div>
                            <div>
                                <strong>Body:</strong> 60 (Tough little guy)
                                <div className="pl-4 text-stone-600">
                                    Endurance 28%, My Body Is A Lethal Weapon
                                    69%
                                </div>
                            </div>
                            <div>
                                <strong>Speed:</strong> 85 (Skilled killer)
                                <div className="pl-4 text-stone-600">
                                    Dodge 47%, Driving 44%, Guns 48%, Initiative
                                    50%
                                </div>
                            </div>
                            <div>
                                <strong>Mind:</strong> 45 (Unimaginative)
                                <div className="pl-4 text-stone-600">
                                    General Education 23%, Notice 36%
                                </div>
                            </div>
                            <div>
                                <strong>Soul:</strong> 30 (Self-absorbed)
                                <div className="pl-4 text-stone-600">
                                    Act Sincere 24%, Lying 30%
                                </div>
                            </div>
                        </div>

                        <div className="bg-stone-50 border border-stone-200 p-4 rounded-sm font-mono text-[9px] text-stone-800 space-y-1">
                            <div className="font-bold border-b border-stone-300 pb-1 text-black flex justify-between">
                                <span>SHOCK GAUGE METER</span>
                                <span className="text-stone-500">
                                    EXPERIENCES
                                </span>
                            </div>
                            <div className="grid grid-cols-3 gap-1">
                                <div>
                                    <strong>Violence:</strong> 5 Hardened / 0
                                    Failed
                                </div>
                                <div>
                                    <strong>Unnatural:</strong> 0 Hardened / 0
                                    Failed
                                </div>
                                <div>
                                    <strong>Helplessness:</strong> 0 Hardened /
                                    2 Failed
                                </div>
                            </div>
                            <div className="grid grid-cols-3 gap-1">
                                <div>
                                    <strong>Isolation:</strong> 0 Hardened / 1
                                    Failed
                                </div>
                                <div>
                                    <strong>Self:</strong> 0 Hardened / 2 Failed
                                </div>
                            </div>
                        </div>

                        {/* Morris Checklist */}
                        <div className="border border-stone-400 p-4 bg-stone-100 rounded-sm space-y-3">
                            <h3 className="font-sans text-xs font-black text-black uppercase tracking-wider flex items-center gap-1.5 border-b border-stone-300 pb-1.5">
                                <span className="inline-block w-2.5 h-2.5 bg-black"></span>
                                CHECK ONE: MORRIS&rsquo; MORAL ALIGNMENT
                            </h3>
                            <div className="space-y-2.5 font-serif text-[10px] leading-relaxed text-stone-800">
                                <div className="flex gap-2">
                                    <div className="border border-black w-4 h-4 shrink-0 flex items-center justify-center font-mono text-xs text-stone-400 bg-white font-bold select-none">
                                        [x]
                                    </div>
                                    <div>
                                        <strong>A) High Road.</strong> Morris
                                        only kills scum. He uses his martial
                                        arts abilities to disable anyone else,
                                        and makes sure they get medical
                                        attention after the fact.
                                        &ldquo;Scum&rdquo; means criminals and
                                        other low-lifes, and those are the only
                                        kinds of murder contracts he accepts. If
                                        he learns that his target isn&rsquo;t
                                        scum, he tracks down whoever hired him
                                        and makes them pay for deceiving him.
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <div className="border border-black w-4 h-4 shrink-0 flex items-center justify-center font-mono text-xs text-stone-400 bg-white font-bold select-none">
                                        [ ]
                                    </div>
                                    <div>
                                        <strong>B) Middle Road.</strong> Morris
                                        is just a hired professional. He kills
                                        whomever he&rsquo;s paid to kill. He is
                                        sympathetic to people who are being
                                        victimized or who were just in the wrong
                                        place at the wrong time, however, and
                                        can be persuaded to abandon a hit if the
                                        circumstances warrant. He hates doing
                                        this, though, so he usually avoids
                                        learning too much about his targets.
                                        When he gets drunk he confesses how much
                                        he loathes his life.
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <div className="border border-black w-4 h-4 shrink-0 flex items-center justify-center font-mono text-xs text-stone-400 bg-white font-bold select-none">
                                        [ ]
                                    </div>
                                    <div>
                                        <strong>C) Low Road.</strong> Morris is
                                        a cold-blooded bastard. He&rsquo;ll
                                        never find his beloved paradise;
                                        it&rsquo;s just the excuse he gives
                                        himself to justify a relentless life of
                                        dispassionate violence. Though not cruel
                                        or sadistic, he doesn&rsquo;t care about
                                        anyone but himself.
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Sid Anderson Section */}
                        <div className="pt-6 border-t border-stone-300 space-y-4">
                            <div className="border-b-2 border-stone-900 pb-2">
                                <h2 className="font-sans text-2xl font-black text-black uppercase tracking-tight">
                                    SID ANDERSON
                                </h2>
                                <div className="text-[10px] font-mono text-stone-600 leading-snug uppercase mt-1">
                                    <strong>Summary:</strong> Leader of the
                                    Flock, blood relative of Amelia Earhart
                                    <br />
                                    <strong>Personality:</strong> New-age
                                    politician; gregarious, coalition-building,
                                    glad-handing, compassionate
                                </div>
                            </div>
                            <div className="space-y-2 font-serif text-xs leading-relaxed text-justify text-stone-800">
                                <p>
                                    <strong>Obsession:</strong> Legitimacy. He
                                    wants today&rsquo;s religious fringe to be
                                    tomorrow&rsquo;s mainstream. He wants to
                                    wear a pentagram to work and not get stared
                                    at.
                                </p>
                                <p>
                                    <strong>Wound Points:</strong> 35
                                </p>
                                <p>
                                    <strong>Rage Stimulus:</strong> Religious
                                    prejudice. Talking trash about new
                                    age/wiccan/pagan-style beliefs is sure to
                                    make his blood boil.
                                </p>
                                <p>
                                    <strong>Fear Stimulus:</strong>{' '}
                                    (Helplessness) Cars. Sid has a life-long
                                    irrational fear of cars. He walks or bikes
                                    everywhere, and if he has to enter a car or
                                    other motor vehicle then he gets jumpy and
                                    scared.
                                </p>
                                <p>
                                    <strong>Noble Stimulus:</strong> Solidarity.
                                    When he has a bunch of people working
                                    together on something, he&rsquo;s on top of
                                    the world.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Column 2: Sid Stats, Shock Gauge, Checklist, The Flock background */}
                    <div className="space-y-6 md:border-l md:border-stone-200 md:pl-8">
                        {/* Sid Stats & Gauge */}
                        <div className="bg-stone-50 border border-stone-200 p-4 rounded-sm font-mono text-[10px] space-y-2 text-stone-800">
                            <div className="border-b border-stone-300 pb-1 font-bold text-black flex justify-between">
                                <span>STAT &amp; SKILL RATINGS</span>
                                <span className="text-stone-500">[SID]</span>
                            </div>
                            <div>
                                <strong>Body:</strong> 35 (Scrawny but handsome)
                                <div className="pl-4 text-stone-600">
                                    General Athletics 16%, Look Good 38%,
                                    Struggle 18%
                                </div>
                            </div>
                            <div>
                                <strong>Speed:</strong> 45 (Sure of himself)
                                <div className="pl-4 text-stone-600">
                                    Dodge 32%, Bicycling 45%, Initiative 23%
                                </div>
                            </div>
                            <div>
                                <strong>Mind:</strong> 65 (College boy)
                                <div className="pl-4 text-stone-600">
                                    General Education 57%, Notice 26%
                                </div>
                            </div>
                            <div>
                                <strong>Soul:</strong> 75 (Spiritual)
                                <div className="pl-4 text-stone-600">
                                    Lying 19%, Mysticism 53%, Persuade 51%
                                </div>
                            </div>
                        </div>

                        <div className="bg-stone-50 border border-stone-200 p-4 rounded-sm font-mono text-[9px] text-stone-800 space-y-1">
                            <div className="font-bold border-b border-stone-300 pb-1 text-black flex justify-between">
                                <span>SHOCK GAUGE METER</span>
                                <span className="text-stone-500">
                                    EXPERIENCES
                                </span>
                            </div>
                            <div className="grid grid-cols-3 gap-1">
                                <div>
                                    <strong>Violence:</strong> 0 Hardened / 0
                                    Failed
                                </div>
                                <div>
                                    <strong>Unnatural:</strong> 0 Hardened / 0
                                    Failed
                                </div>
                                <div>
                                    <strong>Helplessness:</strong> 0 Hardened /
                                    1 Failed
                                </div>
                            </div>
                            <div className="grid grid-cols-3 gap-1">
                                <div>
                                    <strong>Isolation:</strong> 0 Hardened / 1
                                    Failed
                                </div>
                                <div>
                                    <strong>Self:</strong> 1 Hardened / 0 Failed
                                </div>
                            </div>
                        </div>

                        {/* Sid Checklist */}
                        <div className="border border-stone-400 p-4 bg-stone-100 rounded-sm space-y-3">
                            <h3 className="font-sans text-xs font-black text-black uppercase tracking-wider flex items-center gap-1.5 border-b border-stone-300 pb-1.5">
                                <span className="inline-block w-2.5 h-2.5 bg-black"></span>
                                CHECK ONE: SID&rsquo;S MORAL ALIGNMENT
                            </h3>
                            <div className="space-y-2.5 font-serif text-[10px] leading-relaxed text-stone-800">
                                <div className="flex gap-2">
                                    <div className="border border-black w-4 h-4 shrink-0 flex items-center justify-center font-mono text-xs text-stone-400 bg-white font-bold select-none">
                                        [x]
                                    </div>
                                    <div>
                                        <strong>A) High Road.</strong> Sid is
                                        just what he seems&mdash;the earnest
                                        leader of a neo-pagan sect. He wants
                                        people to get along, be happy, and not
                                        eat meat. He truly cares about those
                                        around him, and is always willing to
                                        help someone out when they&rsquo;re in
                                        trouble.
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <div className="border border-black w-4 h-4 shrink-0 flex items-center justify-center font-mono text-xs text-stone-400 bg-white font-bold select-none">
                                        [ ]
                                    </div>
                                    <div>
                                        <strong>B) Middle Road.</strong> Sid is
                                        ambitious. He&rsquo;d like to be the Pat
                                        Robertson of the new age: a charismatic
                                        political/religious leader who can
                                        represent the eclectic liberal politics
                                        of the religious fringe. He is sincere,
                                        but his ambition makes him a little too
                                        eager to please. He can come across as
                                        phony, and occasionally he is.
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <div className="border border-black w-4 h-4 shrink-0 flex items-center justify-center font-mono text-xs text-stone-400 bg-white font-bold select-none">
                                        [ ]
                                    </div>
                                    <div>
                                        <strong>C) Low Road.</strong> Sid wants
                                        power. He preys on weak people, turning
                                        them into sycophants and clingers. He is
                                        sincere in his religious beliefs, but
                                        has secret yearnings to be
                                        somebody&rsquo;s messiah. He&rsquo;s
                                        like a cross between Donald Trump and
                                        John the Baptist.
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* The Flock text */}
                        <div className="bg-[#FAF9F6] border border-stone-300 p-4 rounded-sm space-y-2">
                            <h3 className="font-sans text-xs font-black text-black uppercase border-b border-black pb-1">
                                THE FLOCK
                            </h3>
                            <p className="font-serif text-[10.5px] leading-relaxed text-stone-800 text-justify">
                                Founded by Sid Anderson three years ago, the
                                Flock began as a loose-knit circle of friends
                                who shared a common interest in neo-paganism and
                                the politics of organized religion. Sid proposed
                                that they formalize their association into a
                                sect of sorts, and take an activist role in
                                making the new age accepted by the mainstream.
                                Now numbering fifty active members, the Flock
                                mixes politics and religion in a heady but
                                sincere brew. Their pagan-activist newsletter,{' '}
                                <span className="italic">Soar</span>, goes to
                                fifteen hundred subscribers across the region,
                                and they have meaningfully endorsed a couple of
                                local candidates in city elections. Last
                                summer&rsquo;s{' '}
                                <span className="italic">Soar Festival</span> at
                                the fairgrounds had five thousand attendees who
                                shared a weekend of music, rituals, panels, and
                                speeches. Members of the Flock take active roles
                                in many other volunteer organizations, mostly on
                                the liberal-environmental axis of local
                                politics. The headquarters of the Flock is at
                                Circle&rsquo;s Edge Bookstore, a non-profit
                                new-age shop managed by the sect.
                            </p>
                        </div>

                        {/* Step Two Intro */}
                        <div className="border-t border-stone-300 pt-4 space-y-2">
                            <h3 className="font-sans text-xs font-black text-black uppercase">
                                STEP TWO: THE PCS
                            </h3>
                            <p className="font-serif text-[10.5px] leading-relaxed text-stone-800 text-justify">
                                Now that we&rsquo;ve got the main characters in
                                the scenario covered and you&rsquo;ve decided
                                what kinds of people each of them are,
                                it&rsquo;s time to figure out how the PCs get
                                involved. This section presents several ways to
                                start the scenario, using a few of the suggested
                                groups and cabals from the various Campaign
                                chapters. Use the following examples as a guide
                                to making your own.
                            </p>
                            <h4 className="font-sans text-[11px] font-bold text-black uppercase pt-2">
                                THE NEW INQUISITION
                            </h4>
                            <p className="font-serif text-[10px] text-stone-600 italic">
                                Alex Abel has assigned the PCs&rsquo; team to
                                one or more of the following tasks:
                            </p>
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-200 mt-8 pt-4 flex justify-between font-mono text-[9px] text-stone-400">
                    <span>SCENARIO: PINFEATHERS</span>
                    <span>PAGE 328</span>
                </div>
            </div>

            {/* ================= PAGE 329 ================= */}
            <div className="border border-stone-300 bg-white p-8 md:p-12 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 bottom-0 left-0 w-2 bg-gradient-to-r from-stone-200 to-transparent pointer-events-none" />
                <div className="absolute top-4 left-6 font-mono text-xs text-stone-500 font-bold tracking-wider">
                    SCENARIO: PINFEATHERS
                </div>
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-400 font-bold">
                    329
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                    {/* Column 1: PC entries, Step Three Intro, Angela vs Maggie */}
                    <div className="space-y-6">
                        {/* Checklist of assignments */}
                        <div className="border border-stone-300 bg-stone-50 p-4 rounded-sm space-y-2 font-serif text-[10.5px] leading-relaxed text-stone-800">
                            <div className="flex gap-2">
                                <div className="border border-black w-3.5 h-3.5 shrink-0 flex items-center justify-center font-mono text-[10px] bg-white">
                                    [ ]
                                </div>
                                <div>
                                    <strong>A)</strong> Infiltrate the Flock and
                                    assess how powerful they are.
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <div className="border border-black w-3.5 h-3.5 shrink-0 flex items-center justify-center font-mono text-[10px] bg-white">
                                    [x]
                                </div>
                                <div>
                                    <strong>B)</strong> Recover Amelia
                                    Earhart&rsquo;s Compass.
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <div className="border border-black w-3.5 h-3.5 shrink-0 flex items-center justify-center font-mono text-[10px] bg-white">
                                    [ ]
                                </div>
                                <div>
                                    <strong>C)</strong> Prevent Morris Beecher
                                    from killing Angela Osborne.
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <div className="border border-black w-3.5 h-3.5 shrink-0 flex items-center justify-center font-mono text-[10px] bg-white">
                                    [ ]
                                </div>
                                <div>
                                    <strong>D)</strong> Kill Angela Osborne.
                                </div>
                            </div>
                        </div>

                        {/* Other Cabal Hooks */}
                        <div className="space-y-4 font-serif text-xs leading-relaxed text-stone-800 text-justify">
                            <div>
                                <h3 className="font-sans text-[11px] font-black text-black uppercase border-b border-stone-200 pb-0.5">
                                    MAGICK CABAL
                                </h3>
                                <p className="mt-1">
                                    The PCs are joining the Flock at their
                                    upcoming ritual in a show of fringe
                                    camaraderie. In the days beforehand, they
                                    meet with Sid to talk about the
                                    Flock&rsquo;s goals and whether or not the
                                    PCs&rsquo; cabal might want to form an
                                    alliance with the Flock.
                                </p>
                            </div>

                            <div>
                                <h3 className="font-sans text-[11px] font-black text-black uppercase border-b border-stone-200 pb-0.5">
                                    CIRCLE OF FRIENDS
                                </h3>
                                <p className="mt-1">
                                    Sid asks for the PCs&rsquo; help because he
                                    thinks someone is after him. He figures the
                                    Flock are too visible to sneak around and
                                    figure things out, so he&rsquo;s calling in
                                    a favor from outside his sect.
                                </p>
                            </div>

                            <div>
                                <h3 className="font-sans text-[11px] font-black text-black uppercase border-b border-stone-200 pb-0.5">
                                    VIGILANTES
                                </h3>
                                <p className="mt-1">
                                    The PCs get wind of two trouble-making
                                    occultists who have arrived in
                                    town&mdash;Angela Osborne and Maggie
                                    LeTourneau&mdash;and want to find out what
                                    they&rsquo;re up to.
                                </p>
                            </div>

                            <div>
                                <h3 className="font-sans text-[11px] font-black text-black uppercase border-b border-stone-200 pb-0.5">
                                    OCCULT INVESTIGATORS
                                </h3>
                                <p className="mt-1">
                                    This &ldquo;Flock&rdquo; group is getting a
                                    lot of press. Are they for real, or do they
                                    have a hidden agenda? Time to infiltrate
                                    this cult and find out. This upcoming
                                    &ldquo;ritual&rdquo; certainly sounds
                                    suspicious.
                                </p>
                            </div>
                        </div>

                        {/* Step Three Plot Points */}
                        <div className="border-t-2 border-stone-900 pt-4 space-y-3">
                            <h3 className="font-sans text-xs font-black text-stone-900 uppercase tracking-wider">
                                STEP THREE: PLOT POINTS
                            </h3>
                            <p className="font-serif text-[11px] leading-relaxed text-stone-800 text-justify">
                                You need to examine several important plot
                                points. For each one, take into account your
                                choices about the GMCs&rsquo; personality types
                                and the kind of narrative structure you&rsquo;re
                                using, then make notes in the text as to
                                what&rsquo;s going on in your version of this
                                scenario.
                            </p>

                            <div className="space-y-2 pt-2">
                                <h4 className="font-sans text-[11px] font-bold text-black uppercase border-b border-black pb-0.5">
                                    ANGELA VS. MAGGIE
                                </h4>
                                <p className="font-serif text-[11px] leading-relaxed text-stone-800 text-justify">
                                    Angela Osborne and Maggie LeTourneau met in
                                    college a few years ago. Both were willful
                                    free spirits. Angela was an avatar of the
                                    Flying Woman and knew it, being fairly
                                    clued-in about the occult underground.
                                    Maggie was an unconscious avatar, following
                                    the Flying Woman&rsquo;s path without even
                                    knowing it. They fell in love, and Angela
                                    opened Maggie&rsquo;s eyes to the mystical
                                    journey they were both on. Once Maggie
                                    embraced her role as an avatar, though, the
                                    relationship went sour. Since then,
                                    they&rsquo;ve been in competition to achieve
                                    the status of godwalker. The level and
                                    nature of their competition and their goals
                                    are dependent on the personalities you chose
                                    for each woman.
                                </p>
                            </div>

                            {/* Static Note Field for Angela vs Maggie */}
                            <div className="space-y-1 bg-stone-50 border border-stone-200 p-3 rounded-sm font-mono text-[9px] text-stone-500">
                                <div className="font-bold text-stone-700 uppercase tracking-wider mb-1">
                                    ANGELA VS. MAGGIE NOTES
                                </div>
                                <div className="border-b border-stone-300 h-5" />
                                <div className="border-b border-stone-300 h-5" />
                                <div className="border-b border-stone-300 h-5" />
                            </div>
                        </div>
                    </div>

                    {/* Column 2: Morris on Hunt, Amelia's Legacy, Amelia's Compass */}
                    <div className="space-y-6 md:border-l md:border-stone-200 md:pl-8">
                        <div className="space-y-4">
                            <h3 className="font-sans text-[11px] font-bold text-black uppercase border-b border-black pb-0.5">
                                MORRIS ON THE HUNT
                            </h3>
                            <p className="font-serif text-[11px] leading-relaxed text-stone-800 text-justify">
                                Morris Beecher is here to kill Angela Osborne.
                                Why? He might be a member of the New
                                Inquisition, assigned to a hit. Maggie
                                LeTourneau might have hired him (if she&rsquo;s
                                on the low road) to find Angela, summon Maggie,
                                and then kill Angela when Maggie gives the
                                order. He might serve someone else important to
                                your campaign. Depending on the personalities
                                you chose for Angela and Morris, he might not
                                want to kill her if he learns too much about
                                her.
                            </p>

                            {/* Static Note Field for Morris on the Hunt */}
                            <div className="space-y-1 bg-stone-50 border border-stone-200 p-3 rounded-sm font-mono text-[9px] text-stone-500">
                                <div className="font-bold text-stone-700 uppercase tracking-wider mb-1">
                                    MORRIS ON THE HUNT NOTES
                                </div>
                                <div className="border-b border-stone-300 h-5" />
                                <div className="border-b border-stone-300 h-5" />
                                <div className="border-b border-stone-300 h-5" />
                            </div>
                        </div>

                        <div className="space-y-4 border-t border-stone-300 pt-4">
                            <h3 className="font-sans text-[11px] font-bold text-black uppercase border-b border-black pb-0.5">
                                AMELIA&rsquo;S LEGACY
                            </h3>
                            <p className="font-serif text-[11px] leading-relaxed text-stone-800 text-justify">
                                We&rsquo;re assuming that Amelia Earhart was
                                indeed an avatar of the Flying Woman, but
                                whether or not she ascended to fill that
                                archetype isn&rsquo;t important to this
                                scenario. This means that the upcoming phoenix
                                ritual has some real potency behind it. Sid
                                Anderson may not be an avatar of the Flying
                                Woman (no man can be) but with Earhart&rsquo;s
                                blood in his veins, something&rsquo;s bound to
                                happen. We cover the ritual later, but for now,
                                you should decide whether or not Sid&rsquo;s
                                compass&mdash;which passed through the family
                                and down to him&mdash;is presently a functional
                                magick artifact or simply an historical item
                                prime for enchantment. An example of the compass
                                as an artifact appears below, or you could make
                                up your own in the space for notes provided. You
                                might also want to make a note as to where Sid
                                keeps the compass. In the text, we&rsquo;ve
                                assumed that it&rsquo;s in his apartment, but
                                you can change this.
                            </p>

                            {/* Amelia's Compass Artifact Box */}
                            <div className="border-4 border-double border-stone-800 p-4 bg-amber-50 rounded-sm space-y-2 relative">
                                {/* Decorative small compass icon in absolute top-right */}
                                <div className="absolute top-2 right-2 text-stone-600">
                                    <svg
                                        className="w-5 h-5 stroke-current fill-none stroke-2 animate-pulse"
                                        viewBox="0 0 24 24">
                                        <circle cx="12" cy="12" r="10" />
                                        <polygon points="12,4 15,12 12,20 9,12" />
                                    </svg>
                                </div>
                                <h4 className="font-sans text-xs font-black text-amber-950 uppercase tracking-wider border-b border-stone-400 pb-1 flex items-center gap-1.5">
                                    <span className="inline-block w-2 h-2 bg-amber-900 rounded-full" />
                                    MINOR ARTIFACT: AMELIA&rsquo;S COMPASS
                                </h4>
                                <p className="font-serif text-[10px] leading-relaxed text-amber-900 text-justify">
                                    This minor artifact was once a cheap pocket
                                    compass owned by aviatrix Amelia Earhart.
                                    Anyone who possesses it gets several
                                    benefits, but only while the compass is
                                    carried on the owner&rsquo;s person. First,
                                    no plane the owner is on crashes (unless the
                                    pilot deliberately does so, or unless
                                    it&rsquo;s shot down); it&rsquo;s just
                                    smooth flying the whole way. Second, the
                                    owner can use the{' '}
                                    <span className="font-bold">
                                        Avatar: Flying Woman
                                    </span>{' '}
                                    skill at 50%. This skill can never be
                                    lowered or raised. (The owner isn&rsquo;t
                                    really an avatar; the magickal effect is
                                    just the same.) Finally, if the owner can
                                    make a Soul check then he always knows which
                                    direction to go to reach a specific
                                    location. Such locations have to be physical
                                    landmarks, such as houses, streets,
                                    mountains, and so forth; they can&rsquo;t be
                                    impermanent locations such as
                                    &ldquo;wherever Fred is&rdquo; or
                                    &ldquo;wherever the cult is meeting.&rdquo;
                                    The compass points in the right direction
                                    until the destination is reached. This power
                                    can only be attempted once per day.
                                </p>
                            </div>

                            {/* Static Note Field for Amelia's Legacy */}
                            <div className="space-y-1 bg-stone-50 border border-stone-200 p-3 rounded-sm font-mono text-[9px] text-stone-500">
                                <div className="font-bold text-stone-700 uppercase tracking-wider mb-1">
                                    AMELIA&rsquo;S LEGACY NOTES
                                </div>
                                <div className="border-b border-stone-300 h-5" />
                                <div className="border-b border-stone-300 h-5" />
                                <div className="border-b border-stone-300 h-5" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-200 mt-8 pt-4 flex justify-between font-mono text-[9px] text-stone-400">
                    <span>SCENARIO: PINFEATHERS</span>
                    <span>PAGE 329</span>
                </div>
            </div>
        </div>
    )
}
