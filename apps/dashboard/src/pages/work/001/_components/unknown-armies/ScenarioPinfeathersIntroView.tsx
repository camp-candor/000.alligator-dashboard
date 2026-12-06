import React from 'react'

export default function ScenarioPinfeathersIntroView() {
    return (
        <div
            id="ua-scenario-pinfeathers-intro"
            className="space-y-16 border-t-8 border-stone-800 pt-20 bg-[#FAF8F5] p-6 md:p-12 relative select-text">
            {/* ================= PAGE 326 ================= */}
            <div className="border border-stone-300 bg-white p-8 md:p-12 shadow-sm relative overflow-hidden">
                {/* Page Shadow overlay mimicking photocopy fold */}
                <div className="absolute top-0 bottom-0 left-0 w-2 bg-gradient-to-r from-stone-200 to-transparent pointer-events-none" />
                <div className="absolute top-4 left-6 font-mono text-xs text-stone-400 font-bold">
                    326
                </div>
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 font-bold tracking-wider">
                    BOOK FOUR: FOR THE GAMEMASTER
                </div>

                {/* Header Occult Art panel */}
                <div className="bg-stone-900 p-8 my-6 flex justify-around items-center rounded-sm text-stone-300 border-b-4 border-stone-950">
                    {/* Symbol 1: Connected circles */}
                    <svg
                        className="w-16 h-16 stroke-current fill-none stroke-2 opacity-80"
                        viewBox="0 0 100 100">
                        <circle cx="20" cy="50" r="6" />
                        <circle cx="80" cy="30" r="6" />
                        <circle cx="70" cy="80" r="6" />
                        <line x1="26" y1="48" x2="74" y2="32" />
                        <line x1="25" y1="53" x2="65" y2="77" />
                        <line x1="78" y1="36" x2="72" y2="74" />
                        <circle
                            cx="50"
                            cy="45"
                            r="3"
                            className="fill-current"
                        />
                    </svg>

                    {/* Symbol 2: Celestial alignment */}
                    <svg
                        className="w-16 h-16 stroke-current fill-none stroke-2 opacity-80"
                        viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="18" />
                        <path d="M15,50 C30,20 70,20 85,50" />
                        <path d="M15,50 C30,80 70,80 85,50" />
                        <circle
                            cx="50"
                            cy="20"
                            r="3"
                            className="fill-current"
                        />
                        <circle
                            cx="50"
                            cy="80"
                            r="3"
                            className="fill-current"
                        />
                        <circle
                            cx="42"
                            cy="88"
                            r="2"
                            className="fill-current"
                        />
                        <circle
                            cx="58"
                            cy="88"
                            r="2"
                            className="fill-current"
                        />
                    </svg>

                    {/* Symbol 3: Crescent moons overlapping */}
                    <svg
                        className="w-16 h-16 stroke-current fill-none stroke-2 opacity-80"
                        viewBox="0 0 100 100">
                        <path d="M40,25 A20,20 0 1,0 75,55 A15,15 0 1,1 40,25 Z" />
                        <path d="M50,45 A15,15 0 1,0 75,70 A11,11 0 1,1 50,45 Z" />
                        <path
                            d="M30,55 A15,15 0 1,0 55,80 A11,11 0 1,1 30,55 Z"
                            strokeDasharray="3,3"
                        />
                    </svg>

                    {/* Symbol 4: 101 sigil */}
                    <svg
                        className="w-16 h-16 stroke-current fill-none stroke-2 opacity-80"
                        viewBox="0 0 100 100">
                        <path d="M20,40 L50,80 L80,40 M35,60 L50,30 L65,60" />
                        <text
                            x="50"
                            y="25"
                            textAnchor="middle"
                            className="font-mono text-[10px] stroke-none fill-current font-bold">
                            101
                        </text>
                        <text
                            x="20"
                            y="60"
                            textAnchor="middle"
                            className="font-mono text-[8px] stroke-none fill-current font-bold">
                            101
                        </text>
                        <text
                            x="80"
                            y="60"
                            textAnchor="middle"
                            className="font-mono text-[8px] stroke-none fill-current font-bold">
                            101
                        </text>
                    </svg>
                </div>

                {/* Title area */}
                <div className="text-center my-8 space-y-1">
                    <span className="font-mono text-xs uppercase tracking-[0.4em] text-stone-500 block">
                        SCENARIO
                    </span>
                    <h1 className="font-sans text-5xl font-black uppercase tracking-tight text-stone-900 border-y-4 border-double border-stone-800 py-3 inline-block px-12">
                        PINFEATHERS
                    </h1>
                </div>

                {/* Lower Occult Art Row */}
                <div className="flex justify-center space-x-12 my-6 opacity-60">
                    {/* Winged Venus */}
                    <svg
                        className="w-12 h-12 stroke-black fill-none stroke-2"
                        viewBox="0 0 100 100">
                        <circle cx="50" cy="40" r="15" />
                        <line x1="50" y1="55" x2="50" y2="85" />
                        <line x1="35" y1="70" x2="65" y2="70" />
                        <circle cx="50" cy="85" r="4" className="fill-black" />
                        <path d="M35,40 C15,30 35,60 50,55" />
                        <path d="M65,40 C85,30 65,60 50,55" />
                    </svg>
                    {/* Arrow Bowman */}
                    <svg
                        className="w-12 h-12 stroke-black fill-none stroke-2"
                        viewBox="0 0 100 100">
                        <line x1="20" y1="80" x2="80" y2="20" />
                        <path d="M35,30 L80,20 L70,65" />
                        <path d="M40,60 C20,50 30,80 50,75" />
                    </svg>
                    {/* Core cluster */}
                    <svg
                        className="w-12 h-12 stroke-black fill-none stroke-2"
                        viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="10" />
                        <circle cx="25" cy="30" r="6" />
                        <circle cx="75" cy="30" r="6" />
                        <circle cx="75" cy="70" r="6" />
                        <circle cx="25" cy="70" r="6" />
                        <line
                            x1="31"
                            y1="34"
                            x2="43"
                            y2="44"
                            strokeDasharray="2,2"
                        />
                        <line
                            x1="69"
                            y1="34"
                            x2="57"
                            y2="44"
                            strokeDasharray="2,2"
                        />
                        <line
                            x1="69"
                            y1="66"
                            x2="57"
                            y2="56"
                            strokeDasharray="2,2"
                        />
                        <line
                            x1="31"
                            y1="66"
                            x2="43"
                            y2="56"
                            strokeDasharray="2,2"
                        />
                    </svg>
                    {/* Abstract column glyph */}
                    <svg
                        className="w-12 h-12 stroke-black fill-none stroke-2"
                        viewBox="0 0 100 100">
                        <path d="M40,20 L60,20 L60,80 L40,80 Z" />
                        <line x1="35" y1="35" x2="65" y2="35" />
                        <line x1="35" y1="65" x2="65" y2="65" />
                        <path d="M40,20 L50,10 L60,20 M40,80 L50,90 L60,80" />
                    </svg>
                </div>

                {/* Content columns */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
                    {/* Intro Story column */}
                    <div className="space-y-4 font-serif text-xs leading-relaxed text-justify text-stone-800">
                        <p className="first-letter:text-4xl first-letter:font-bold first-letter:font-sans first-letter:mr-2 first-letter:float-left first-letter:text-stone-900">
                            Angela Osborne is an avatar of the Flying Woman, and
                            she&rsquo;s in town to stir up some trouble.
                            She&rsquo;s seeking a clueless magick cabal known as
                            the Flock, a group of neo-pagans preparing to host a
                            ritual to the Phoenix, a symbol of rebirth and
                            transformation. Normally, this wouldn&rsquo;t
                            interest her in the slightest. But a member of the
                            Flock is a blood relative of famed aviatrix Amelia
                            Earhart, and owns a compass that once belonged to
                            Earhart. Earhart was likely an avatar of the Flying
                            Woman (p. 173), and may even have been the human who
                            ascended to embody the archetype itself. A
                            bird-oriented ritual involving a blood relative of
                            Earhart who has a symbolic item once owned by her
                            could be a very potent ritual indeed. An avatar of
                            the Flying Woman present at such a ritual could gain
                            a substantial increase in power. Maybe. Angela sure
                            thinks so, anyhow.
                        </p>
                        <p>
                            Angela wants two things. First, she wants to find
                            the Flock and gain admittance to their ritual so she
                            can participate in it and gain the benefits thereof.
                            Second, she wants to gain possession of
                            Earhart&rsquo;s compass, which she suspects of
                            either being a magick artifact or the perfect vessel
                            to become a magick artifact tied to her archetype.
                        </p>
                        <p>
                            Normally, this wouldn&rsquo;t be a problem. But
                            there&rsquo;s an enforcer on Angela&rsquo;s trail
                            who wants to put a bullet in her head. Her
                            ex-lover&mdash;now a rival avatar&mdash;is also in
                            town and she wants the compass, too. Finally there
                            are the player characters, the wild cards in this
                            particular round of cosmic poker. Raise, call, or
                            fold?
                        </p>
                    </div>

                    {/* GM Prep column */}
                    <div className="space-y-4 md:border-l md:border-stone-200 md:pl-8 font-serif text-xs leading-relaxed text-justify text-stone-800">
                        <h2 className="font-sans text-lg font-black text-black uppercase tracking-tight border-b border-black pb-1">
                            GM PREP
                        </h2>
                        <p>
                            Because it&rsquo;s impossible to know just what sort
                            of player characters and campaign the GM is running,
                            an <span className="italic">Unknown Armies</span>{' '}
                            scenario requires some preparation. As you may have
                            noticed from the preceding description, nothing
                            states clearly just who is on the side of right and
                            wrong. Is Angela an ambitious but sympathetic woman?
                            Or is she cruel and ruthless? Is the enforcer on her
                            trail a scumbag, or a hero? Either way, is he
                            justified in his mission of murder? And what about
                            her ex-lover&mdash;is she to be aided or opposed by
                            the player characters?
                        </p>
                        <p>
                            We can&rsquo;t answer these questions for you. But
                            we can help you make these decisions for yourself
                            and your campaign in a clear and orderly fashion.
                            The following steps guide you through the process.
                            (Note that the scenario is set in whatever city you
                            want.)
                        </p>

                        <h3 className="font-sans text-sm font-bold text-black uppercase pt-2">
                            STEP ONE: MAJOR GMCS
                        </h3>
                        <p className="text-stone-600 italic">
                            This section profiles the major GMCs involved in the
                            scenario. Each GMC includes a section called
                            &ldquo;Check One&rdquo; in which three options for
                            the GMC&rsquo;s personality are presented. Once
                            you&rsquo;ve read through all the GMCs, go back and
                            look over those checkable options. Decide how
                            you&rsquo;d like to customize each GMC, and check
                            off the appropriate boxes.
                        </p>
                    </div>
                </div>

                <div className="border-t border-stone-200 mt-8 pt-4 flex justify-between font-mono text-[9px] text-stone-400">
                    <span>SCENARIO: PINFEATHERS</span>
                    <span>PAGE 326</span>
                </div>
            </div>

            {/* ================= PAGE 327 ================= */}
            <div className="border border-stone-300 bg-white p-8 md:p-12 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 bottom-0 left-0 w-2 bg-gradient-to-r from-stone-200 to-transparent pointer-events-none" />
                <div className="absolute top-4 left-6 font-mono text-xs text-stone-500 font-bold tracking-wider">
                    SCENARIO: PINFEATHERS
                </div>
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-400 font-bold">
                    327
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                    {/* Column 1: Angela Osborne profile */}
                    <div className="space-y-6">
                        <div className="border-b-2 border-stone-900 pb-2">
                            <h2 className="font-sans text-2xl font-black text-black uppercase tracking-tight">
                                ANGELA OSBORNE
                            </h2>
                            <div className="text-[10px] font-mono text-stone-600 leading-snug uppercase mt-1">
                                <strong>Summary:</strong> Driven avatar of the
                                Flying Woman
                                <br />
                                <strong>Personality:</strong>{' '}
                                Scorpio&mdash;obsessive, demanding, a
                                perfectionist
                            </div>
                        </div>

                        <div className="space-y-2 font-serif text-xs leading-relaxed text-justify text-stone-800">
                            <p>
                                <strong>Obsession:</strong> Orderly life. She
                                hates surprises, loathes uncertainty, and always
                                seeks total power over everything that happens
                                to her. She does anything to ensure that no one
                                else can tell her what to do.
                            </p>
                            <p>
                                <strong>Wound Points:</strong> 40
                            </p>
                            <p>
                                <strong>Rage Stimulus:</strong> Self-appointed
                                authority. Anyone who tries to tell her what to
                                do&mdash;even when they mean the
                                best&mdash;makes her madder than hell.
                            </p>
                            <p>
                                <strong>Fear Stimulus:</strong> (Helplessness)
                                Reaching out. She hates to ask for help, or to
                                accept it. If someone offers her help then she
                                can grant her permission, but otherwise,
                                it&rsquo;s a problem.
                            </p>
                            <p>
                                <strong>Noble Stimulus:</strong> Tough women.
                                She has sympathy for women doing their best to
                                make their way in the world, and seeing a strong
                                sister fighting the fight for independence makes
                                her proud.
                            </p>
                        </div>

                        {/* Stats block */}
                        <div className="bg-stone-50 border border-stone-200 p-4 rounded-sm font-mono text-[10px] space-y-2 text-stone-800">
                            <div className="border-b border-stone-300 pb-1 font-bold text-black flex justify-between">
                                <span>STAT &amp; SKILL RATINGS</span>
                                <span className="text-stone-500">[ANGELA]</span>
                            </div>
                            <div>
                                <strong>Body:</strong> 40 (short and stocky)
                                <div className="pl-4 text-stone-600">
                                    General Athletics 18%, Fight Like a Hellcat
                                    62%
                                </div>
                            </div>
                            <div>
                                <strong>Speed:</strong> 55 (moves like a snake)
                                <div className="pl-4 text-stone-600">
                                    Dodge 57%, Driving 32%, Initiative 40%
                                </div>
                            </div>
                            <div>
                                <strong>Mind:</strong> 65 (analytical)
                                <div className="pl-4 text-stone-600">
                                    Authority 43%, Human Behavior 34%, Notice
                                    26%
                                </div>
                            </div>
                            <div>
                                <strong>Soul:</strong> 60 (perceptive)
                                <div className="pl-4 text-stone-600">
                                    Avatar: Flying Woman 73%, Charm 16%, Lying
                                    19%
                                </div>
                            </div>
                        </div>

                        {/* Shock Gauge block */}
                        <div className="bg-stone-50 border border-stone-200 p-4 rounded-sm font-mono text-[9px] text-stone-800 space-y-1">
                            <div className="font-bold border-b border-stone-300 pb-1 text-black flex justify-between">
                                <span>SHOCK GAUGE METER</span>
                                <span className="text-stone-500">
                                    EXPERIENCES
                                </span>
                            </div>
                            <div className="grid grid-cols-3 gap-1">
                                <div>
                                    <strong>Violence:</strong> 1 Hardened / 0
                                    Failed
                                </div>
                                <div>
                                    <strong>Unnatural:</strong> 3 Hardened / 0
                                    Failed
                                </div>
                                <div>
                                    <strong>Helplessness:</strong> 0 Hardened /
                                    2 Failed
                                </div>
                            </div>
                            <div className="grid grid-cols-3 gap-1">
                                <div>
                                    <strong>Isolation:</strong> 1 Hardened / 1
                                    Failed
                                </div>
                                <div>
                                    <strong>Self:</strong> 0 Hardened / 1 Failed
                                </div>
                            </div>
                        </div>

                        {/* Check One Checklist */}
                        <div className="border border-stone-400 p-4 bg-stone-100 rounded-sm space-y-3">
                            <h3 className="font-sans text-xs font-black text-black uppercase tracking-wider flex items-center gap-1.5 border-b border-stone-300 pb-1.5">
                                <span className="inline-block w-2.5 h-2.5 bg-black"></span>
                                CHECK ONE: ANGELA&rsquo;S MORAL ALIGNMENT
                            </h3>
                            <div className="space-y-2.5 font-serif text-[10px] leading-relaxed text-stone-800">
                                <div className="flex gap-2">
                                    <div className="border border-black w-4 h-4 shrink-0 flex items-center justify-center font-mono text-xs text-stone-400 bg-white font-bold select-none">
                                        [x]
                                    </div>
                                    <div>
                                        <strong>A) High Road.</strong> Angela is
                                        a noble, free-willed follower of the
                                        Flying Woman and is seeking to grow as
                                        an avatar through peaceful means. She
                                        may lie about her plans and intentions,
                                        but she won&rsquo;t hurt anyone except
                                        in self-defense. If trouble arises from
                                        another source, she steps in to save the
                                        day, even if she isn&rsquo;t the one
                                        threatened.
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <div className="border border-black w-4 h-4 shrink-0 flex items-center justify-center font-mono text-xs text-stone-400 bg-white font-bold select-none">
                                        [ ]
                                    </div>
                                    <div>
                                        <strong>B) Middle Road.</strong> Angela
                                        is so blinded by her ambition to become
                                        a godwalker that she&rsquo;ll hurt
                                        others to do it. She could still come
                                        back to the side of the angels, however,
                                        especially if she fails a Self check
                                        during a tense situation; the
                                        realization of what she&rsquo;s becoming
                                        could save her from her fate.
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <div className="border border-black w-4 h-4 shrink-0 flex items-center justify-center font-mono text-xs text-stone-400 bg-white font-bold select-none">
                                        [ ]
                                    </div>
                                    <div>
                                        <strong>C) Low Road.</strong> Angela is
                                        merciless. For her, anything is worth
                                        the price of personal freedom, to the
                                        point that she places her own choices
                                        and priorities above anything.
                                        She&rsquo;ll kill for a cup of coffee,
                                        if that&rsquo;s what she chooses to do.
                                        She cares nothing for the consequences
                                        of her actions.
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Column 2: Maggie LeTourneau profile & Morris Beecher Intro */}
                    <div className="space-y-6 md:border-l md:border-stone-200 md:pl-8">
                        <div className="border-b-2 border-stone-900 pb-2">
                            <h2 className="font-sans text-2xl font-black text-black uppercase tracking-tight">
                                MAGGIE LETOURNEAU
                            </h2>
                            <div className="text-[10px] font-mono text-stone-600 leading-snug uppercase mt-1">
                                <strong>Summary:</strong> Cunning avatar of the
                                Flying Woman
                                <br />
                                <strong>Personality:</strong>{' '}
                                Leo&mdash;competitive, doesn&rsquo;t share the
                                spotlight
                            </div>
                        </div>

                        <div className="space-y-2 font-serif text-xs leading-relaxed text-justify text-stone-800">
                            <p>
                                <strong>Obsession:</strong> I&rsquo;m Number
                                One. If anyone close to her seems to be pulling
                                ahead in some area, she has to leapfrog them and
                                prove her own superiority.
                            </p>
                            <p>
                                <strong>Wound Points:</strong> 55
                            </p>
                            <p>
                                <strong>Rage Stimulus:</strong> Defeat. If the
                                chips are down and she&rsquo;s going to lose,
                                she goes ballistic&mdash;and maybe pulls success
                                from the jaws of defeat.
                            </p>
                            <p>
                                <strong>Fear Stimulus:</strong> (Isolation)
                                Affection. She tolerates partners as long as
                                they&rsquo;re as tough as she is, but if they
                                display too much affection then she&rsquo;s
                                outta there.
                            </p>
                            <p>
                                <strong>Noble Stimulus:</strong> Challenge. When
                                someone offers legitimate, open competition to
                                her, she gets excited, but not vindictive.
                            </p>
                        </div>

                        {/* Stats block */}
                        <div className="bg-stone-50 border border-stone-200 p-4 rounded-sm font-mono text-[10px] space-y-2 text-stone-800">
                            <div className="border-b border-stone-300 pb-1 font-bold text-black flex justify-between">
                                <span>STAT &amp; SKILL RATINGS</span>
                                <span className="text-stone-500">[MAGGIE]</span>
                            </div>
                            <div>
                                <strong>Body:</strong> 55 (Tall, athletic)
                                <div className="pl-4 text-stone-600">
                                    General Athletics 47%, Holds Her Liquor 28%,
                                    Struggle 23%
                                </div>
                            </div>
                            <div>
                                <strong>Speed:</strong> 40 (Trips a lot)
                                <div className="pl-4 text-stone-600">
                                    Dodge 27%, Driving 48%, Initiative 20%
                                </div>
                            </div>
                            <div>
                                <strong>Mind:</strong> 70 (Sharp)
                                <div className="pl-4 text-stone-600">
                                    Know-it-All 69%, Notice 18%
                                </div>
                            </div>
                            <div>
                                <strong>Soul:</strong> 55 (Deep but vulnerable)
                                <div className="pl-4 text-stone-600">
                                    Avatar: Flying Woman 46%, Charm 28%, Lying
                                    15%
                                </div>
                            </div>
                        </div>

                        {/* Shock Gauge block */}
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
                                    <strong>Unnatural:</strong> 1 Hardened / 0
                                    Failed
                                </div>
                                <div>
                                    <strong>Helplessness:</strong> 0 Hardened /
                                    0 Failed
                                </div>
                            </div>
                            <div className="grid grid-cols-3 gap-1">
                                <div>
                                    <strong>Isolation:</strong> 0 Hardened / 0
                                    Failed
                                </div>
                                <div>
                                    <strong>Self:</strong> 0 Hardened / 1 Failed
                                </div>
                            </div>
                        </div>

                        {/* Check One Checklist */}
                        <div className="border border-stone-400 p-4 bg-stone-100 rounded-sm space-y-3">
                            <h3 className="font-sans text-xs font-black text-black uppercase tracking-wider flex items-center gap-1.5 border-b border-stone-300 pb-1.5">
                                <span className="inline-block w-2.5 h-2.5 bg-black"></span>
                                CHECK ONE: MAGGIE&rsquo;S MORAL ALIGNMENT
                            </h3>
                            <div className="space-y-2.5 font-serif text-[10px] leading-relaxed text-stone-800">
                                <div className="flex gap-2">
                                    <div className="border border-black w-4 h-4 shrink-0 flex items-center justify-center font-mono text-xs text-stone-400 bg-white font-bold select-none">
                                        [ ]
                                    </div>
                                    <div>
                                        <strong>A) High Road.</strong> Maggie
                                        may be competitive, but it&rsquo;s for a
                                        good cause. She&rsquo;s become a rival
                                        to her ex-lover, Angela, only because
                                        she&rsquo;s convinced that Angela
                                        doesn&rsquo;t have the right stuff to be
                                        a godwalker. She truly believes that
                                        she&rsquo;s the best candidate, and is
                                        trying to edge Angela out of the way
                                        just so she can make the world a better
                                        place.
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <div className="border border-black w-4 h-4 shrink-0 flex items-center justify-center font-mono text-xs text-stone-400 bg-white font-bold select-none">
                                        [x]
                                    </div>
                                    <div>
                                        <strong>B) Middle Road.</strong> Maggie
                                        is jealous of Angela&rsquo;s progress as
                                        an avatar. She won&rsquo;t hurt Angela,
                                        but her arrogance is too great to let
                                        anyone else win the prize. Nonetheless,
                                        if Angela gets in trouble, Maggie comes
                                        to her aid.
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <div className="border border-black w-4 h-4 shrink-0 flex items-center justify-center font-mono text-xs text-stone-400 bg-white font-bold select-none">
                                        [ ]
                                    </div>
                                    <div>
                                        <strong>C) Low Road.</strong> Maggie
                                        wants to kill Angela and take her out of
                                        the running altogether. However, first
                                        she wants to best her in the current
                                        challenge to prove her superiority. Once
                                        she&rsquo;s beaten Angela, she kills her
                                        in cold blood.
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Morris Beecher Section Intro */}
                        <div className="pt-6 border-t border-stone-300 space-y-4">
                            <div className="border-b-2 border-stone-900 pb-2">
                                <h2 className="font-sans text-2xl font-black text-black uppercase tracking-tight">
                                    MORRIS BEECHER
                                </h2>
                                <div className="text-[10px] font-mono text-stone-600 leading-snug uppercase mt-1">
                                    <strong>Summary:</strong> Overworked
                                    enforcer
                                    <br />
                                    <strong>Personality:</strong> Dustin Hoffman
                                    as an assassin&mdash;short, grumpy, tired
                                </div>
                            </div>
                            <div className="space-y-2 font-serif text-xs leading-relaxed text-justify text-stone-800">
                                <p>
                                    <strong>Obsession:</strong> Paradise. Morris
                                    just wants to retire to some tropical island
                                    and spend the rest of his life sipping
                                    coconut drinks and being fanned by beautiful
                                    island women. But his mother instilled a
                                    strong work ethic he can&rsquo;t escape, so
                                    he keeps working, telling himself the next
                                    job is his last and he&rsquo;ll have enough
                                    money to retire.
                                </p>
                                <p>
                                    <strong>Wound Points:</strong> 60
                                </p>
                                <p>
                                    <strong>Rage Stimulus:</strong> Frustration.
                                    He just wants everything to go smoothly and
                                    when obstacles arise, he loses his temper.
                                </p>
                                <p>
                                    <strong>Fear Stimulus:</strong>{' '}
                                    (Helplessness) Death. Morris is scared of
                                    his own mortality and if presented with
                                    superior force, he caves and cuts a deal.
                                </p>
                                <p>
                                    <strong>Noble Stimulus:</strong> Killing
                                    scum. He really hates the people he
                                    considers &ldquo;real&rdquo;
                                    criminals&mdash;people like drug dealers,
                                    pimps,
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-200 mt-8 pt-4 flex justify-between font-mono text-[9px] text-stone-400">
                    <span>SCENARIO: PINFEATHERS</span>
                    <span>PAGE 327</span>
                </div>
            </div>
        </div>
    )
}
