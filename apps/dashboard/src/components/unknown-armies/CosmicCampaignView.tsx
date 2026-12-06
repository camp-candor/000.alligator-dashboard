import React from 'react'

// Reuse and define custom High-Quality SVG Sigils for visual polish
const SigilTriangleNodes = () => (
    <svg
        className="w-10 h-10 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <circle cx="20" cy="12" r="3" />
        <circle cx="10" cy="28" r="3" />
        <circle cx="30" cy="28" r="3" />
        <line x1="20" y1="15" x2="10" y2="25" />
        <line x1="30" y1="25" x2="20" y2="15" />
        <line x1="13" y1="28" x2="27" y2="28" />
    </svg>
)

const SigilCentralCrescent = () => (
    <svg
        className="w-10 h-10 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <circle cx="20" cy="20" r="6" />
        <path d="M12,20 C12,12 28,12 28,20" />
        <path d="M12,20 C12,28 28,28 28,20" />
        <circle cx="20" cy="8" r="1.5" fill="currentColor" />
        <circle cx="20" cy="32" r="1.5" fill="currentColor" />
    </svg>
)

const SigilCrescentsStack = () => (
    <svg
        className="w-10 h-10 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <path d="M20,6 C26,6 26,14 20,14 C14,14 14,6 20,6" />
        <path d="M20,16 C26,16 26,24 20,24 C14,24 14,16 20,16" />
        <path
            d="M20,26 C26,26 26,34 20,34 C14,34 14,26 20,26"
            strokeDasharray="2,2"
        />
    </svg>
)

const SigilVenusDots = () => (
    <svg
        className="w-10 h-10 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <circle cx="20" cy="16" r="6" />
        <line x1="20" y1="22" x2="20" y2="30" />
        <line x1="16" y1="26" x2="24" y2="26" />
        <circle cx="16" cy="32" r="1" fill="currentColor" />
        <circle cx="20" cy="34" r="1" fill="currentColor" />
        <circle cx="24" cy="32" r="1" fill="currentColor" />
    </svg>
)

const SigilStickFigure = () => (
    <svg
        className="w-10 h-10 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <line x1="20" y1="10" x2="20" y2="28" />
        <line x1="12" y1="16" x2="28" y2="22" />
        <path d="M14,28 L20,20 L26,28" />
        <circle cx="20" cy="8" r="1.5" fill="currentColor" />
    </svg>
)

export default function CosmicCampaignView() {
    return (
        <div
            id="ua-cosmic-campaign-chapter"
            className="space-y-16 mt-24 border-t-8 border-black pt-20 bg-[#FAF8F5] p-6 md:p-12 relative select-text">
            {/* ========================================================== */}
            {/* CHAPTER HEADER */}
            {/* ========================================================== */}
            <div
                id="ua-campaign-cover"
                className="border-4 border-double border-black p-8 text-center bg-[#FCFBF8] space-y-6 select-text">
                <div className="flex justify-center space-x-6 opacity-75">
                    <SigilTriangleNodes />
                    <SigilCentralCrescent />
                    <SigilCrescentsStack />
                </div>

                <div className="space-y-3 py-4">
                    <span className="font-mono text-sm font-black tracking-[0.2em] text-stone-500 uppercase block">
                        CHAPTER THIRTEEN
                    </span>
                    <h1 className="font-serif text-4xl md:text-6xl font-black text-black uppercase tracking-tight leading-none">
                        COSMIC CAMPAIGN
                    </h1>
                    <p className="font-mono text-[10px] uppercase text-stone-500 tracking-widest mt-2">
                        BUILDING THE NEXT UNIVERSE // HIGH LORDS SCHEMATICS
                    </p>
                </div>

                <div className="flex justify-center space-x-6 opacity-75">
                    <SigilVenusDots />
                    <SigilStickFigure />
                </div>
            </div>

            {/* ========================================================== */}
            {/* INTRODUCTORY ESSAY */}
            {/* ========================================================== */}
            <div id="ua-campaign-intro" className="space-y-6 max-w-4xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-serif text-sm text-stone-900 leading-relaxed text-justify">
                    <div className="space-y-4">
                        <p className="first-letter:float-left first-letter:text-5xl first-letter:font-black first-letter:mr-2 first-letter:font-serif first-letter:text-black">
                            In a cosmic campaign, your cabal are players in the
                            biggest game of them all: building the next universe
                            for humanity to explore. You know who the movers and
                            shakers in the occult underground are, and they know
                            you, too. Your cabal has probably been in existence
                            for a few years or even much longer. If it's new,
                            it's because you're all veteran dukes or cabalists
                            who hooked up to start something from scratch.
                        </p>
                        <p>
                            Your trigger event is deep in your past, long
                            superceded by the mystic shit you've cooked up
                            yourself--yet as the man says, you may be done with
                            your past but your past ain't done with you. People
                            like you, the lords of the occult underground, live
                            life on a long arc that bends towards synchronicity.
                        </p>
                    </div>
                    <div className="space-y-4 md:border-l border-stone-300 md:pl-8">
                        <p>
                            The way you began shapes the way you end. Expect
                            trouble from the old days to follow you into the
                            new. Fear death by water. The invisible clergy knows
                            everything you've ever done, after all, and you're
                            battling in their backyard now. Choose your enemies
                            carefully, and your allies even moreso.
                        </p>
                        <div className="border-l-4 border-black pl-4 py-2 bg-stone-100 font-sans text-xs uppercase tracking-wider text-stone-700">
                            <strong>COSMIC LEVEL:</strong> MAXIMUM INFLUENCE
                            OVER PARADIGM REBOOT. ARCHETYPE DEPOSITION ENTACTED.
                        </div>
                    </div>
                </div>
            </div>

            {/* ========================================================== */}
            {/* CREATING YOUR CABAL & ASSETS */}
            {/* ========================================================== */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto border-t border-stone-300 pt-8">
                <div className="space-y-4">
                    <h3 className="font-mono text-xs font-black text-black uppercase tracking-wider border-b border-black pb-1">
                        CREATING YOUR CABAL
                    </h3>
                    <p className="font-serif text-xs text-stone-800 leading-relaxed text-justify">
                        If you're in a cabal, it's in the big leagues. This
                        could mean it's a handful of powerful lords, or you
                        could be the leaders of a cabal with dozens of members.
                        You could even turn things on their head: instead of
                        normal people struggling with the invisible clergy, you
                        could be cosmic envoys meddling in the affairs of
                        humans.
                    </p>
                </div>

                <div className="bg-[#FAF9F5] border border-stone-300 p-5 space-y-4">
                    <h3 className="font-mono text-xs font-black text-stone-900 uppercase tracking-wider border-b border-stone-300 pb-1">
                        COSMIC CABAL ASSETS
                    </h3>
                    <p className="font-serif text-xs text-stone-700 leading-relaxed text-justify">
                        Besides the general assets listed in the cabal types,
                        there are specific assets every cosmic cabal starts
                        with. You may not have them yourself, but someone in
                        your cabal does. These are general assets (She may also
                        decide to limit how many of these assets your cabal has,
                        depending on how the campaign is to begin.):
                    </p>
                    <ul className="font-mono text-[11px] text-stone-900 space-y-1 list-disc list-inside">
                        <li>Two minor rituals.</li>
                        <li>One minor proxy-building ritual.</li>
                        <li>How to Tilt.</li>
                        <li>How to make artifacts.</li>
                        <li>Two minor artifacts.</li>
                        <li>
                            Knowledge of two unnatural creatures (GM's choice).
                        </li>
                    </ul>
                </div>
            </div>

            {/* ========================================================== */}
            {/* FOUR CABAL ROLES SECTION */}
            {/* ========================================================== */}
            <div className="space-y-16 pt-12 border-t border-black">
                {/* SECTION HEADER */}
                <div className="text-center max-w-xl mx-auto space-y-2">
                    <span className="font-mono text-[10px] font-bold text-stone-500 uppercase tracking-widest">
                        PARADIGMATIC FACTIONS * STRUCTURAL GUIDELINES
                    </span>
                    <h2 className="font-serif text-3xl font-black text-black uppercase">
                        THE FOUR CABAL ROLES
                    </h2>
                </div>

                {/* 1. ASCENSION CABAL */}
                <div className="border border-stone-400 bg-white p-6 md:p-8 space-y-6">
                    <div className="border-b border-stone-300 pb-3 flex justify-between items-center">
                        <h3 className="font-mono text-sm font-black text-black uppercase tracking-wider">
                            [ ROLE 01 ] ASCENSION CABAL
                        </h3>
                        <span className="font-mono text-[9px] text-red-700 font-bold uppercase tracking-widest bg-red-50 px-2 py-0.5 border border-red-200">
                            WAR FRONT ACTIVE
                        </span>
                    </div>

                    <p className="font-serif text-xs text-stone-800 leading-relaxed text-justify">
                        This is it: you're on the front lines of the war to
                        birth the next world. Your cabal is involved in an
                        ascension project. Either you're working to get someone
                        ascended into the clergy--possibly deposing a current
                        archetype--or you're working to fight someone else's
                        ascension bid. Eventually, you're almost certainly doing
                        both.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-serif text-xs pt-4 border-t border-stone-200">
                        <div className="space-y-2">
                            <span className="font-mono text-[10px] font-bold text-stone-900 uppercase tracking-wider block">
                                GOALS
                            </span>
                            <p className="text-stone-700 leading-relaxed text-justify">
                                Get your candidate into the clergy to make the
                                next world more to your liking. To do this, he
                                or she needs to become a godwalker--deposing the
                                current one in direct conflict--and then launch
                                a war against the archetype to throw it down
                                from heaven and sit in its place among the
                                clergy.
                            </p>
                            <p className="text-stone-700 leading-relaxed text-justify mt-2">
                                Your job is to defend your avatar, helping him
                                or her avoid taboos and walk the path better
                                than anyone else. As your avatar gets more
                                powerful, rival avatars and the current
                                godwalker get serious about taking you down.
                            </p>
                            <p className="text-stone-700 leading-relaxed text-justify mt-2">
                                Or, do everything in your power to stop someone
                                else's ascension attempt. Direct action is
                                always good, but think big. Find the current
                                godwalker and cut a mutual-aid deal so you can
                                take down the pretender, or hook up with a
                                pretender if it's the godwalker you're trying to
                                stop. Curry the favor of the existing archetype
                                by adopting its symbols and attitudes and
                                launching mystical attacks on the avatars of its
                                opposing archetypes.
                            </p>
                            <p className="italic text-stone-500 mt-2">
                                Chances are excellent you can't pursue one of
                                these goals without the other.
                            </p>
                        </div>

                        <div className="space-y-2 md:border-l border-stone-200 md:pl-6">
                            <span className="font-mono text-[10px] font-bold text-stone-900 uppercase tracking-wider block">
                                ASSETS & LIABILITIES
                            </span>
                            <p className="text-stone-700 leading-relaxed text-justify">
                                <strong>Assets:</strong> A clear agenda and
                                something truly worth fighting for. The power
                                you need to get the job done.
                            </p>
                            <p className="text-stone-700 leading-relaxed text-justify mt-2">
                                <strong>Liabilities:</strong> You're a big fat
                                target. Every ambitious avatar following the
                                same path as your candidate may become your
                                enemy, and the current godwalker and archetype
                                can hand you more trouble than you've ever
                                imagined.
                            </p>
                        </div>

                        <div className="bg-[#FAF9F5] border border-stone-300 p-4 space-y-4 md:col-span-1 text-[11px] leading-relaxed">
                            <span className="font-mono text-[10px] font-bold text-stone-900 uppercase tracking-wider block border-b border-stone-300 pb-1">
                                HISTORIC CASE EXAMPLES
                            </span>

                            <div className="space-y-3 font-serif">
                                <div>
                                    <strong className="block text-stone-900 uppercase font-sans text-[10px] tracking-wider">
                                        The Church of the Alpha-Nerd
                                    </strong>
                                    <p className="text-stone-700 text-justify mt-1">
                                        There are two kinds of people: the kind
                                        who divide people into two kinds and the
                                        kind who don't. Abstract vs concrete. In
                                        the past, concrete thinking was a
                                        wonderful adaptation. But now the
                                        important stuff is national, global, and
                                        universal. Shallow thinkers are out of
                                        their depth. Your goal is to exalt the
                                        theorist, the philosopher, and get him
                                        in the Stratosphere soon enough. The
                                        geek must inherit the Earth.
                                    </p>
                                </div>

                                <div className="border-t border-stone-200 pt-3">
                                    <strong className="block text-stone-900 uppercase font-sans text-[10px] tracking-wider">
                                        Aquatic Ape Womyn
                                    </strong>
                                    <p className="text-stone-700 text-justify mt-1">
                                        The "Aquatic Ape" theory is a variation
                                        on standard evolution emphasizing traits
                                        humans share with water-based breeds of
                                        other mammals. You don't care if the
                                        theory is scientifically true or not.
                                        What matters is that humankind adapting
                                        to water is a critical counter-metaphor
                                        to patriarchal images. The feminine
                                        values of harmony, cooperation, and
                                        nurturing endure, and need a
                                        representative.
                                    </p>
                                    <p className="text-stone-700 text-justify mt-1">
                                        What did womynkind get instead? The
                                        (literally) fucking Naked Goddess. An
                                        image of female subjugation and weakness
                                        so perfect she was plucked from smutty
                                        porn depths. The Flying Woman is a
                                        start, but it's not enough. Your goal is
                                        to drag down the Naked Goddess and
                                        replace her with the Womyn. You are
                                        working to create children who are
                                        genetic hybrids of two womyn. In as
                                        little as nine months, your perfect
                                        womyn could be born. Protect her until
                                        she can Ascend.
                                    </p>
                                </div>

                                <div className="border-t border-stone-200 pt-3">
                                    <strong className="block text-stone-900 uppercase font-sans text-[10px] tracking-wider">
                                        Determined Antideterminists
                                    </strong>
                                    <p className="text-stone-700 text-justify mt-1">
                                        The old Greeks believed gods determined
                                        human actions; we were pawns. The stoics
                                        believed in total predestination, until
                                        Aristotle argued for humanity's free
                                        will. Aristotle founded your cabal, and
                                        you've been freedom fighters against the
                                        very idea that we are nothing but
                                        slaves.
                                    </p>
                                    <p className="text-stone-700 text-justify mt-1">
                                        You fought for the Catholics against
                                        Calvin. You gave Heisenberg the boost he
                                        needed to break cause and effect. You
                                        battled to discredit eugenics. You took
                                        swings at B.F. Skinner. Now geneticists
                                        isolated the genes for everything from
                                        alcoholism to multiple orgasms--"the
                                        devil made me do it" with DNA. People
                                        will grab any excuse to deny their
                                        power, but you know human power is all
                                        too real. That's why you have so much of
                                        it.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 2. ARCHETYPE CABAL */}
                <div className="border border-stone-400 bg-white p-6 md:p-8 space-y-6">
                    <div className="border-b border-stone-300 pb-3 flex justify-between items-center">
                        <h3 className="font-mono text-sm font-black text-black uppercase tracking-wider">
                            [ ROLE 02 ] ARCHETYPE CABAL
                        </h3>
                        <span className="font-mono text-[9px] text-amber-800 font-bold uppercase tracking-widest bg-amber-50 px-2 py-0.5 border border-amber-200">
                            CLERICAL INFLUENCE ONLY
                        </span>
                    </div>

                    <p className="font-serif text-xs text-stone-800 leading-relaxed text-justify">
                        You're not interested in ascension. Your allies and
                        enemies are the archetypes themselves. Maybe you want to
                        strengthen the True King and weaken the Savage in a bid
                        to tilt the next world towards coherent civilization.
                        You can start by helping and hindering the relevant
                        avatars, but you've got to think bigger than that. You
                        need to shift the world's perception of the relative
                        merits of the archetypes you're concerned with, and that
                        means actions on a huge scale. Use Cliomancy to spread
                        rumors that favor your agenda, or unleash unnatural
                        entities on corporations who embody your foe. Want to
                        hurt the Savage? Bring peace to Afghanistan, discredit
                        back-to-nature luddites, and use your magick to increase
                        the power of the federal government. Think big.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-serif text-xs pt-4 border-t border-stone-200">
                        <div className="space-y-2">
                            <span className="font-mono text-[10px] font-bold text-stone-900 uppercase tracking-wider block">
                                GOALS
                            </span>
                            <p className="text-stone-700 leading-relaxed text-justify">
                                Shape the next world by aiding and opposing your
                                chosen archetypes. Throw down the worst ones by
                                making the world forget they ever existed. Hack
                                the mass mind and upload your new global
                                program.
                            </p>
                        </div>

                        <div className="space-y-2 md:border-l border-stone-200 md:pl-6">
                            <span className="font-mono text-[10px] font-bold text-stone-900 uppercase tracking-wider block">
                                ASSETS & LIABILITIES
                            </span>
                            <p className="text-stone-700 leading-relaxed text-justify">
                                <strong>Assets:</strong> The vision to see the
                                big picture, to know it's not about the guy down
                                the street so much as it is about all the guys
                                down all the streets.
                            </p>
                            <p className="text-stone-700 leading-relaxed text-justify mt-2">
                                <strong>Liabilities:</strong> You see the forest
                                instead of the trees. You're pitching yourself
                                as the Death Star, and somewhere out there is a
                                farmboy in a snub fighter who could take you out
                                when you least expect it.
                            </p>
                        </div>

                        <div className="bg-[#FAF9F5] border border-stone-300 p-4 space-y-4 md:col-span-1 text-[11px] leading-relaxed">
                            <span className="font-mono text-[10px] font-bold text-stone-900 uppercase tracking-wider block border-b border-stone-300 pb-1">
                                HISTORIC CASE EXAMPLES
                            </span>

                            <div className="space-y-3 font-serif">
                                <div>
                                    <strong className="block text-stone-900 uppercase font-sans text-[10px] tracking-wider">
                                        The Good Sports
                                    </strong>
                                    <p className="text-stone-700 text-justify mt-1">
                                        Occultists hear about a long, bitter
                                        feud between Dallas, St. Louis, and New
                                        York, muttering about "agonomancers" or
                                        "Gambler avatars" fixing the Super Bowl.
                                        They're blind. You compete under the
                                        same rules, baptized in the Olympic
                                        Flame.
                                    </p>
                                    <p className="text-stone-700 text-justify mt-1">
                                        Militant tyranny, racial injustice,
                                        class warfare are all the children of
                                        one underlying problem: Cheating. People
                                        love to cheat. Cheating is the default
                                        norm. Competition exalts the human
                                        spirit, and the only pure area remains
                                        sport. So your mission is to exalt
                                        sport, purify the athletes and show a
                                        better way. Everyone can excel on a
                                        level playing field.
                                    </p>
                                </div>

                                <div className="border-t border-stone-200 pt-3">
                                    <strong className="block text-stone-900 uppercase font-sans text-[10px] tracking-wider">
                                        The Sole Voice
                                    </strong>
                                    <p className="text-stone-700 text-justify mt-1">
                                        The Messenger is endangered. A slick
                                        popinjay named Dermott Arkane wants to
                                        replace Messenger certainty with
                                        Heisenberg Messenger open
                                        interpretation, forcing Facts into
                                        Opinion's seraglio when their destiny is
                                        to be vestal virgins of Truth. The real
                                        plague is news proliferation.
                                        Superficially hundreds of outlets exist,
                                        but in reality only seven real
                                        organizations produce news. Get it down
                                        to one, and then it can be purified and
                                        sanctified for Truth.
                                    </p>
                                    <p className="text-stone-700 text-justify mt-1">
                                        The consolidation is going smoothly, but
                                        the problem is within your own cabal:
                                        there's a traitor working to seize the
                                        One Voice for lies and slavery. Can you
                                        find the Judas? Can you bring yourself
                                        to destroy the One Voice you spent your
                                        life creating?
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 3. AGENTS OF RENUNCIATION */}
                <div className="border border-stone-400 bg-white p-6 md:p-8 space-y-6">
                    <div className="border-b border-stone-300 pb-3 flex justify-between items-center">
                        <h3 className="font-mono text-sm font-black text-black uppercase tracking-wider">
                            [ ROLE 03 ] AGENTS OF RENUNCIATION
                        </h3>
                        <span className="font-mono text-[9px] text-purple-800 font-bold uppercase tracking-widest bg-purple-50 px-2 py-0.5 border border-purple-200">
                            OTHERSPACE DIVISION
                        </span>
                    </div>

                    <p className="font-serif text-xs text-stone-800 leading-relaxed text-justify">
                        You're not just pursuing an agenda--you <em>are</em> an
                        agenda. You don't know if your desires called it into
                        existence, or maybe vice versa, but you now spend much
                        of your life in a magickal Otherspace known as a Room of
                        Renunciation, a temporary autonomous zone you can enter
                        from any door. From this place you seek out people in
                        the real world who need their heads turned around to
                        match your way of thinking. The Room gives you the
                        magickal power to find such people, but you have to get
                        them inside. Once there you turn the powers of the Room
                        loose on them until they break down and refute their old
                        ways. You're cosmic brainwashers, mystically charged
                        meddlers. Many people fear you, but none understand you.
                        Your only true enemies are rival Agents of other Rooms
                        whose agendas conflict with yours. If they get hold of
                        you, you become the embodiment of what you opposed.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-serif text-xs pt-4 border-t border-stone-200">
                        <div className="space-y-2">
                            <span className="font-mono text-[10px] font-bold text-stone-900 uppercase tracking-wider block">
                                GOALS
                            </span>
                            <p className="text-stone-700 leading-relaxed text-justify">
                                Pick an agenda and pursue it. You want to
                                convert people to your way of thinking by
                                twisting around their belief on your hot-button
                                issue. Maybe you want to end selfishness, or
                                fight technology, or destroy racism. Get your
                                Room, pick your targets, and start
                                metaphysically busting heads.
                            </p>
                        </div>

                        <div className="space-y-2 md:border-l border-stone-200 md:pl-6">
                            <span className="font-mono text-[10px] font-bold text-stone-900 uppercase tracking-wider block">
                                ASSETS & LIABILITIES
                            </span>
                            <p className="text-stone-700 leading-relaxed text-justify">
                                <strong>Assets:</strong> An Otherspace of your
                                very own. Your Room provides you with living
                                quarters, food, money, and a way to act out your
                                obsession in a very real way. It even gives you
                                strange magickal powers that assist you in your
                                goals. You can get into it from any door in the
                                world.
                            </p>
                            <p className="text-stone-700 leading-relaxed text-justify mt-2">
                                <strong>Liabilities:</strong> You're a big
                                freak. You no longer even live on Earth, but in
                                a strange netherworld that distances you from
                                humanity. You leave your old life behind and
                                become an emissary of the cosmos. And what the
                                heck is the House of Renunciation, anyway? Just
                                because you work there doesn't mean you
                                understand it. And while you can enter from
                                anywhere, you can only leave your Room in one
                                place: the place the Room wants you to be.
                            </p>
                        </div>

                        <div className="bg-[#FAF9F5] border border-stone-300 p-4 space-y-4 md:col-span-1 text-[11px] leading-relaxed">
                            <span className="font-mono text-[10px] font-bold text-stone-900 uppercase tracking-wider block border-b border-stone-300 pb-1">
                                HISTORIC CASE EXAMPLES
                            </span>

                            <div className="space-y-3 font-serif">
                                <div>
                                    <strong className="block text-stone-900 uppercase font-sans text-[10px] tracking-wider">
                                        Subdivisions
                                    </strong>
                                    <p className="text-stone-700 text-justify mt-1">
                                        Serving the Middle Room in suburbs and
                                        offices, you use its powers to blend in
                                        and cull from the herd those who
                                        threaten the norm. The ills of humanity
                                        stem from the fallacy of unique value:
                                        master race beliefs, enslavements,
                                        religious fanaticism. All stem from
                                        feeling a unique mandate.
                                    </p>
                                    <p className="text-stone-700 text-justify mt-1">
                                        Our commonalities are far more important
                                        than our differences. By selecting the
                                        best and the worst--the most unique--you
                                        help turn humanity towards the safe
                                        middle. Rock stars, serial killers, and
                                        brilliant artists must sacrifice vanity
                                        for the masses. Adepts are preferred
                                        targets: they seem happier without
                                        power.
                                    </p>
                                </div>

                                <div className="border-t border-stone-200 pt-3">
                                    <strong className="block text-stone-900 uppercase font-sans text-[10px] tracking-wider">
                                        The Human Laboratory
                                    </strong>
                                    <p className="text-stone-700 text-justify mt-1">
                                        You were pathetic before the Lab,
                                        trusting "Allah" or "society" or the
                                        "marketplace". Then you got brain-salad
                                        surgery and the scales fell. New
                                        knowledge is the fuel of progress; you
                                        produce and exploit it. Abduct people
                                        willing to trust impersonal forces
                                        instead of chasing scientific truth.
                                        Test limits: What happens when you
                                        Renounce a newborn? A psychotic? A
                                        catatonic? Experiments range from Jonas
                                        Salk to Dr. Mengele, but research is all
                                        that matters.
                                    </p>
                                </div>

                                <div className="border-t border-stone-200 pt-3">
                                    <strong className="block text-stone-900 uppercase font-sans text-[10px] tracking-wider">
                                        The Penitentiary
                                    </strong>
                                    <p className="text-stone-700 text-justify mt-1">
                                        For everyone needlessly beating
                                        themselves up, there is someone feeling
                                        no guilt whatsoever over a real offense.
                                        Deadbeat dads and neurotic mothers. Your
                                        duty is to bring those two poles
                                        together so they can trade guilt.
                                        Balance the scales in police stations,
                                        dressed as guards or convicts. Some
                                        leave sadder, some happier, but all
                                        wiser. Unburdening is so freeing they
                                        serve from gratitude.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 4. THE SLEEPERS (COSMIC LEVEL) */}
                <div className="border border-stone-400 bg-white p-6 md:p-8 space-y-6">
                    <div className="border-b border-stone-300 pb-3 flex justify-between items-center">
                        <h3 className="font-mono text-sm font-black text-black uppercase tracking-wider">
                            [ ROLE 04 ] THE SLEEPERS (COSMIC LEVEL)
                        </h3>
                        <span className="font-mono text-[9px] text-zinc-800 font-bold uppercase tracking-widest bg-zinc-50 px-2 py-0.5 border border-zinc-200">
                            PRESERVATION OPERATIONAL
                        </span>
                    </div>

                    <p className="font-serif text-xs text-stone-800 leading-relaxed text-justify">
                        When the Sleepers call down the thunder, you're the boom
                        inside. You're the bogeymen, the dogcatchers, the
                        stone-cold killers who lay down the biggest smack on the
                        biggest psychos the world has ever seen. It's your job
                        to keep the occult underground in line lest the normals
                        rise up and the bad old days come back to wreck
                        everything. You have responsibility for life and death,
                        dispensing mercy and justice as you see fit. You owe it
                        to the world to be the scariest motherfuckers around.
                        Get going.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-serif text-xs pt-4 border-t border-stone-200">
                        <div className="space-y-2">
                            <span className="font-mono text-[10px] font-bold text-stone-900 uppercase tracking-wider block">
                                GOALS
                            </span>
                            <p className="text-stone-700 leading-relaxed text-justify">
                                When a duke, cabal, or even a lord gets too
                                noisy and public about the business of magick,
                                you find them and stop them from doing it again.
                                They don't call you out for the stern
                                talking-tos; they've got lower-level Sleeper
                                cells for that. Your job is going up against the
                                worst headcases around, dukes with the power to
                                destroy buildings and no qualms about showing it
                                off. If something gets too loud, use your powers
                                to misdirect the media and the cops. Keep it
                                hush-hush.
                            </p>
                        </div>

                        <div className="space-y-2 md:border-l border-stone-200 md:pl-6">
                            <span className="font-mono text-[10px] font-bold text-stone-900 uppercase tracking-wider block">
                                ASSETS & LIABILITIES
                            </span>
                            <p className="text-stone-700 leading-relaxed text-justify">
                                <strong>Assets:</strong> Some money, some
                                training, some tools, and backup if you need it.
                                The Sleepers are one of the few truly
                                international cabals, so you travel to
                                interesting places, meet interesting people, and
                                rip off their heads.
                            </p>
                            <p className="text-stone-700 leading-relaxed text-justify mt-2">
                                <strong>Liabilities:</strong> Everyone in the
                                occult underground hates and fears you. You must
                                keep your allegiance to the Sleepers a secret or
                                punks take you on to make a rep for themselves.
                                Your normal life and career are fuzzy daydreams
                                you drift through; you live on call, ready for
                                the hard takedowns and the deep investigation
                                only you can pull off.
                            </p>
                        </div>

                        <div className="bg-[#FAF9F5] border border-stone-300 p-4 space-y-4 md:col-span-1 text-[11px] leading-relaxed">
                            <span className="font-mono text-[10px] font-bold text-stone-900 uppercase tracking-wider block border-b border-stone-300 pb-1">
                                HISTORIC CASE EXAMPLES
                            </span>

                            <div className="space-y-3 font-serif">
                                <div>
                                    <strong className="block text-stone-900 uppercase font-sans text-[10px] tracking-wider">
                                        Othernauts
                                    </strong>
                                    <p className="text-stone-700 text-justify mt-1">
                                        Otherspaces have been described for
                                        ages, but with cameras, GPS, and global
                                        news, they are a threat to normalcy.
                                        Cover up proof of Otherspaces--the
                                        "Danielewski Scenario" (stomping down
                                        Rooms of Renunciation or their Agents).
                                        Explore them before others do. Destroy
                                        them, control them, or hide them.
                                    </p>
                                </div>

                                <div className="border-t border-stone-200 pt-3">
                                    <strong className="block text-stone-900 uppercase font-sans text-[10px] tracking-wider">
                                        Diplomats
                                    </strong>
                                    <p className="text-stone-700 text-justify mt-1">
                                        Lords exist who are too tough or insane
                                        for standard Sleeper treatment. You
                                        treat them as equals, trying to persuade
                                        obsessed oddballs with more power than
                                        mortal minds should wield. If persuasion
                                        fails, you must beard these occult lions
                                        in their dens, or break back in when
                                        kicked out.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* ========================================================== */}
            {/* PAGE FOOTER MARKER */}
            {/* ========================================================== */}
            <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-6">
                COSMIC CAMPAIGN REFERENCE DEPOSIT * CHAPTER THIRTEEN REPRODUCED
                VERBATIM
            </div>
        </div>
    )
}
