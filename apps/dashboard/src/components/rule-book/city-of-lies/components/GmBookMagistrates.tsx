import React from 'react'
import { BookOpen, ShieldAlert, Award, FileText, Anchor } from 'lucide-react'

export default function GmBookMagistrates() {
    return (
        <div className="space-y-16">
            {/* SECTION DIVIDER COVER */}
            <div className="border-y-4 border-stone-900 py-6 text-center my-8 bg-stone-100 shadow-sm">
                <h2 className="font-serif text-3xl md:text-4xl font-black tracking-widest uppercase text-stone-950">
                    GM BOOK * SECTION THREE & THE CAMPAIGN GUIDES
                </h2>
                <p className="font-mono text-xs text-stone-500 uppercase tracking-widest mt-2">
                    Verbatim Reference Archive * Comprehensive Pages 60 - 77
                </p>
            </div>

            {/* CHAPTER TITLE COVER PAGE */}
            <div
                id="things-to-do-title-page"
                className="bg-[#1c1917] text-[#F5F2E9] border-8 border-stone-950 p-12 md:p-24 relative shadow-2xl max-w-4xl mx-auto flex flex-col justify-between items-center text-center min-h-[500px] font-serif">
                <div className="border border-stone-800 w-full h-full absolute inset-0 m-2 pointer-events-none"></div>
                <div className="font-mono text-xs tracking-widest text-stone-400 uppercase">
                    Ryoko Owari Box Set * GM Guide Supplement
                </div>

                <div className="space-y-6 my-auto">
                    <div className="w-16 h-16 border-2 border-amber-500/50 rounded-full flex items-center justify-center mx-auto mb-4 bg-stone-900">
                        <BookOpen className="w-8 h-8 text-amber-500" />
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black tracking-widest uppercase text-amber-400">
                        Things To Do In Ryoko Owari
                    </h1>
                    <div className="h-1 w-24 bg-amber-500 mx-auto"></div>
                    <p className="text-xl md:text-2xl font-bold italic tracking-wide text-stone-300">
                        Running the City of Lies Campaign
                    </p>
                    <p className="font-mono text-xs text-stone-400 max-w-md mx-auto leading-relaxed uppercase tracking-wider">
                        Verbatim transcription of the master GM guides,
                        popularity matrices, faction attitudes, and adventure
                        seeds.
                    </p>
                </div>

                <div className="font-mono text-xs text-stone-500 tracking-wider">
                    RYOKO OWARI * GM REFERENCE RECORD
                </div>
            </div>

            {/* PAGE 60: WELCOME, NEW MAGISTRATES */}
            <div
                id="gm-page-60"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    GM BOOK * PAGE 60
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-3">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            Welcome, New Magistrates!
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase tracking-wider">
                            Premises and setup of the Imperial Magistrates'
                            tenure
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                        {/* ADVENTURE HOOK LEFT PANEL */}
                        <div className="md:col-span-4 space-y-4">
                            <div className="p-4 bg-stone-200/60 border-2 border-dashed border-stone-600 rounded-sm space-y-3">
                                <h4 className="font-serif font-bold text-stone-950 uppercase tracking-wider text-sm flex items-center gap-1">
                                    <ShieldAlert className="w-4 h-4 text-red-700" />{' '}
                                    ADVENTURE HOOK
                                </h4>
                                <div className="space-y-2 text-[11px] leading-relaxed text-stone-850">
                                    <p>
                                        <strong className="text-red-900 uppercase block font-mono">
                                            Challenge:
                                        </strong>
                                        Bayushi Otado (P7) is kidnapped by a
                                        large group of peasants. He and his
                                        guards kill six of them, but Otado is
                                        taken alive.
                                    </p>
                                    <p>
                                        <strong className="text-red-900 uppercase block font-mono">
                                            Focus:
                                        </strong>
                                        Eyebrows (P53) says that his fellow eta
                                        seem to know something, but they're more
                                        frightened of the kidnappers than they
                                        are of him. The magistrates will have to
                                        come personally to interview the eta who
                                        knew the dead kidnappers - causing all
                                        kinds of tension as they enter the
                                        Leatherworkers' Quarter.
                                    </p>
                                    <p>
                                        <strong className="text-red-900 uppercase block font-mono">
                                            Strike:
                                        </strong>
                                        Otado was kidnapped by the Moon Cult,
                                        who have spent the last seven years
                                        methodically kidnapping children from
                                        the Hida, Akodo, Shiba, Doji, Shinjo and
                                        Togashi families. (Well, the Togashi
                                        aren't a "family," but they got someone
                                        with "Togashi blood.") They've even been
                                        keeping a goblin child alive. Their ages
                                        put the children in the right age order,
                                        and they're the right genders; the Moon
                                        Cult plans to sacrifice and eat them in
                                        order to recreate the fall of the Kami.
                                        They believe that when they do this, the
                                        youngest Hantei will be compelled to
                                        come face their champion in personal
                                        combat. If their champion wins, (they
                                        think) then Lord Moon will become
                                        incarnate on earth to subjugate Hantei
                                        and all the children of Amaterasu.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* MAIN TEXT RIGHT PANEL */}
                        <div className="md:col-span-8 text-xs leading-relaxed text-stone-850 space-y-4 text-justify">
                            <p>
                                All the material in this book is based on the
                                premise that your players are the new
                                magistrates for Ryoko Owari. This is a position
                                of great power and equally great responsibility.
                                Not everyone's characters are going to seem
                                tailor-made for this job, but there are any
                                number of ways you can remedy this situation.
                            </p>

                            <div>
                                <h4 className="font-serif font-black text-sm uppercase tracking-wider text-stone-900 mt-4 mb-2">
                                    Remember, It's Not NYPD Blue
                                </h4>
                                <p>
                                    The position of Emerald Magistrate is handed
                                    out by the Emperor and the Emerald Champion,
                                    and it need not have <em>anything</em> to do
                                    with the proven ability to solve crimes.
                                    It's a political appointment; it could be
                                    the result of political favors, it can be
                                    given out if the PCs have distinguished
                                    themselves in battle, it could be seen as a
                                    cushy reward for some other service. If the
                                    players seem completely inadequate, they
                                    probably got the job because some sneaky
                                    Scorpion decided that a bunch of bunglers
                                    would protect the opium trade.
                                </p>
                            </div>

                            <div>
                                <h4 className="font-serif font-black text-sm uppercase tracking-wider text-stone-900 mt-4 mb-2">
                                    Boot Camp
                                </h4>
                                <p>
                                    If your characters don't seem to be adequate
                                    as magistrates, run them through a few
                                    adventures that whip them into shape. Even
                                    better, handcraft a mystery that plays to
                                    their strengths, so that they look{' '}
                                    <em>really</em> smart when they solve it.
                                    (It may sound like pitching them a puffball
                                    adventure, but it makes it a lot more
                                    plausible for them to get this important
                                    appointment.)
                                </p>
                            </div>

                            <div>
                                <h4 className="font-serif font-black text-sm uppercase tracking-wider text-stone-900 mt-4 mb-2">
                                    Familiarity
                                </h4>
                                <p>
                                    There's no reason their magisterial
                                    appointment should be their first time in
                                    the city. If you have them travel through
                                    Ryoko Owari a few times - or even make it
                                    their base of operations before they're
                                    magistrates - then the Emerald Champion's
                                    decision suddenly makes a lot more sense.
                                    The last two magistrates were from outside
                                    the city, and they came to bad ends. This
                                    time, he wants someone on the inside.
                                </p>
                                <p className="mt-2">
                                    All you have to do if you're pre-using the
                                    setting is develop your own, non-magistrate
                                    adventures set in the city (many of the
                                    Challenge/Focus/Strike seeds in this book
                                    can be modified for non-magistrates) and run
                                    those. Don't give them the PC book until
                                    Naritoki (P25) is dead and they've been
                                    appointed. As a bonus, this lets you
                                    introduce the players to Naritoki, Shonagon
                                    and maybe even Michikane (P15) before they
                                    die - meaning their deaths become more
                                    personal to the magistrates.
                                </p>
                                <p className="mt-2">
                                    Once they've been appointed magistrates,
                                    they get called to Otosan Uchi by the
                                    Emperor himself! They're told that due to
                                    their expertise (or familiarity, or whatever
                                    reason the Emperor has to make them
                                    magistrates) they're being given the task of
                                    policing Ryoko Owari. They're warned that
                                    the city is an unruly one, where the
                                    previous magistrate was assassinated.
                                    (That's why multiple magistrates are being
                                    assigned this time.) Then there's an
                                    elaborate ceremony in which they're given
                                    batons of office, along with the jade seals
                                    used to stamp official documents. (It's a
                                    good idea to play up the ceremony, to
                                    impress upon them what big shots they've
                                    suddenly become.)
                                </p>
                                <p className="mt-2">
                                    Furthermore, each of them is given their
                                    first yearly stipend. (This can be spent as
                                    they see fit - see "Rank Has Its Privileges"
                                    on page 72.) They're sent off to Ryoko
                                    Owari, where they can expect to be greeted
                                    with an official parade. (Again, this should
                                    impress on the characters their new status.)
                                    Then it's off to the Magistrate's Residence
                                    (L6) and the war on crime.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* PAGE FOOTER */}
                <div className="border-t border-stone-400 mt-8 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>GM BOOK</span>
                    <span>PAGE 60</span>
                    <span>RYOKO OWARI - CITY OF LIES</span>
                </div>
            </div>

            {/* PAGE 61: THE CHARTER OF THE EMERALD MAGISTRATE - PART ONE & TWO */}
            <div
                id="gm-page-61"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    GM BOOK * PAGE 61
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-3">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            The Charter of the Emerald Magistrate
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase tracking-wider">
                            An exhaustive breakdown of sections for GMs only *
                            Part One & Part Two
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-justify text-stone-850">
                        {/* COLUMN 1: INTRO & PART ONE */}
                        <div className="space-y-4">
                            <p className="italic text-stone-700">
                                Gosh, this is an impressive sounding document
                                (pages 4-9 of the Player's Guide); but what does
                                it mean? Here's a breakdown, section by section,
                                for you GMs only. You can tell this stuff to
                                your PCs if you want (either straightforward or
                                by requiring various Law rolls to decode it),
                                but it may be more fun to let them figure it out
                                by roleplaying.
                            </p>

                            <div className="border-t border-stone-300 pt-4">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wider text-stone-950 flex items-center gap-1.5 mb-2">
                                    <FileText className="w-4 h-4 text-stone-700" />{' '}
                                    PART ONE: Jurisdiction and Scope
                                </h4>
                                <div className="space-y-3">
                                    <p>
                                        <strong>Section One:</strong> This
                                        basically lists the crimes they're
                                        supposed to fight. Section one covers
                                        your basic (and advanced) treason. Since
                                        everyone is technically a "servant of
                                        the Emperor" it's necessary to explain
                                        that they only have jurisdiction in
                                        crimes committed against direct servants
                                        of the Emperor, his court or his family.
                                    </p>
                                    <p>
                                        <strong>Section Two:</strong> This is
                                        fairly self-explanatory; if a crime has
                                        far-reaching effects (like the opium
                                        trade, for example) it makes sense for
                                        it to be handled by one national
                                        organization (the Emerald Magistrates)
                                        rather than a group of individual
                                        magistrates.
                                    </p>
                                    <p>
                                        <strong>Section Three:</strong> Not only
                                        covers Shadowlands creatures and{' '}
                                        <em>maho-tsukai</em>, it covers anyone
                                        who made any sort of deal with them.
                                        Note that it also means that if a{' '}
                                        <em>maho-tsukai</em> steals a loaf of
                                        bread, that theft becomes a national
                                        crime...
                                    </p>
                                    <p>
                                        <strong>Section Four:</strong> Is,
                                        again, one of those things better
                                        handled on a national level.
                                    </p>
                                    <p>
                                        <strong>Section Five:</strong> Is
                                        intended for use against organized
                                        cults, but could equally apply to
                                        foreign religions who are acting in a
                                        peaceful fashion. (This one could
                                        justify all kinds of foolishness after
                                        the rise of the Naga...)
                                    </p>
                                    <p>
                                        <strong>Section Six:</strong> Is a
                                        catchall - and a loophole big enough to
                                        drive a caravan through. Who decides
                                        when "general lawlessness" is threatened
                                        by a crime? Why, the Emerald
                                        Magistrates. This is definitely one you
                                        don't want to point out to the players.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* COLUMN 2: PART TWO */}
                        <div className="space-y-4">
                            <h4 className="font-serif font-black text-sm uppercase tracking-wider text-stone-950 flex items-center gap-1.5 mb-2">
                                <Award className="w-4 h-4 text-stone-700" />{' '}
                                PART TWO: Mandates and Reporting
                            </h4>
                            <div className="space-y-3">
                                <p>
                                    <strong>Section One:</strong> Yawn. Tax
                                    collection is boring, which is why there are
                                    special NPCs licensed to take care of it.
                                    The magistrates should only care about it if
                                    (1) someone steals the money that's been
                                    gathered, (2) someone threatens the tax
                                    collectors (not entirely impossible) or (3)
                                    they get a report (or better, conflicting
                                    reports) about corruption among the tax
                                    collectors.
                                </p>
                                <p>
                                    <strong>Section Two:</strong> Can get the
                                    magistrates in big trouble if they authorize
                                    travel by someone (or something) that
                                    shouldn't be running around the country.
                                    After all, their names are right on the
                                    papers. Note that a passport that lets you
                                    go anywhere in the country for{' '}
                                    <em>five years</em> is a hot item. People
                                    would kill for one. In fact, they'd kill for
                                    a lot less. This is also a good way to
                                    introduce interesting foreign characters.
                                </p>
                                <p>
                                    <strong>Section Three:</strong> Is your
                                    excuse to do a personalized remake of "The
                                    Bodyguard" or "In the Line of Fire,"
                                    depending on your tastes.
                                </p>
                                <p>
                                    <strong>Section Four:</strong> Just means
                                    that someone has to take the trip in once a
                                    month. It's 240 miles to Otosan Uchi, but
                                    about four times a year the Emerald Champion
                                    travels up to Mamoru Kyotei Toshi (89 on the
                                    map), then over to Kyuden Ikoma (68 on the
                                    map), then down to Kosaten Shiro (51 on the
                                    map) then home. He usually takes about 20
                                    days to make this 350 mile trip, and it
                                    makes it a lot easier for magistrates in
                                    outlying regions to get in and report. (For
                                    magistrates in Ryoko Owari, it means a jaunt
                                    upriver to Kyuden Ikoma - about 80 miles.)
                                </p>
                                <p>
                                    <strong>Section Five:</strong> Should be
                                    obvious; it can be interesting for a
                                    magistrate to report a crime and watch the
                                    local authorities stubbornly refuse to do
                                    anything about it.
                                </p>
                                <p>
                                    <strong>Section Six:</strong> Can get sticky
                                    if Hyobu (G9, P1) decides the magistrates
                                    are her enemies. If they're planning actions
                                    against her interests, a complete account
                                    can alert her; but if they don't alert her,
                                    she can accuse them of failing an element of
                                    the charter. (This could be grounds for
                                    dismissal from office.)
                                </p>
                                <p>
                                    <strong>Section Seven:</strong> Provides
                                    some of the same problems, though (in Ryoko
                                    Owari at least) it's less of a problem than
                                    the Governor.
                                </p>
                            </div>

                            {/* ILLUSTRATION CARD */}
                            <div className="p-4 bg-stone-200 border border-stone-400 rounded-sm mt-4 text-[11px] leading-relaxed text-stone-700">
                                <span className="font-bold uppercase text-stone-950 block mb-1">
                                    Illustration Note * Under Crescent Moon:
                                </span>
                                Two heavily armed city guards corner a
                                terrified, kneeling peasant in a pitch-black
                                alleyway, showing the brutal realities of urban
                                policing under the Magistracy.
                            </div>
                        </div>
                    </div>
                </div>

                {/* PAGE FOOTER */}
                <div className="border-t border-stone-400 mt-8 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>GM BOOK</span>
                    <span>PAGE 61</span>
                    <span>RYOKO OWARI - CITY OF LIES</span>
                </div>
            </div>

            {/* PAGE 62: THE CHARTER OF THE EMERALD MAGISTRATE - PART THREE & FOUR */}
            <div
                id="gm-page-62"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    GM BOOK * PAGE 62
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-3">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            The Charter of the Emerald Magistrate
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase tracking-wider">
                            An exhaustive breakdown of sections for GMs only *
                            Part Three & Part Four
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                        {/* ADVENTURE HOOK LEFT PANEL */}
                        <div className="md:col-span-4 space-y-4">
                            <div className="p-4 bg-stone-200/60 border-2 border-dashed border-stone-600 rounded-sm space-y-3">
                                <h4 className="font-serif font-bold text-stone-950 uppercase tracking-wider text-sm flex items-center gap-1.5">
                                    <ShieldAlert className="w-4 h-4 text-red-700" />{' '}
                                    ADVENTURE HOOK
                                </h4>
                                <div className="space-y-2 text-[11px] leading-relaxed text-stone-850">
                                    <p>
                                        <strong className="text-red-900 uppercase block font-mono">
                                            Challenge:
                                        </strong>
                                        One of Kitsuki Jotomon's (P28) heimin
                                        students is accused of selling opium.
                                        Jotomon asks the Emerald Magistrates to
                                        investigate because she fears that her
                                        student has been framed by one of the
                                        city magistrates' deputies.
                                    </p>
                                    <p>
                                        <strong className="text-red-900 uppercase block font-mono">
                                            Focus:
                                        </strong>
                                        Jotomon's suspicions are well-founded -
                                        but are the characters willing to ram
                                        heads with the local authorities over
                                        one heimin? After all, the deputies say
                                        they found drugs in the heimin's shop,
                                        and their word carries much more weight.
                                        However, there are discrepancies - the
                                        accused hardly has the money to obtain
                                        that much liquid void (G1). If the
                                        Emerald Magistrate tortures him, he
                                        maintains his innocence enough to
                                        satisfy Pitiful (P55). If the local
                                        magistrates get him, a "signed
                                        confession" turns up - even though the
                                        merchant can't write.
                                    </p>
                                    <p>
                                        <strong className="text-[#a16207] uppercase block font-mono">
                                            Strike (Continued on Page 63):
                                        </strong>
                                        If the Emerald Magistrates can clear the
                                        heimin's name, they'll have his
                                        gratitude (big deal) along with
                                        Jotomon's and her school. On the other
                                        hand, they'll have made enemies among
                                        the city magistrates (although a few
                                        will be accused and convicted of
                                        corruption - serving as "little sisters"
                                        to protect the real crooks). However, if
                                        they don't clear him, the heimin commits{' '}
                                        <em>seppuku</em> to spare Jotomon from
                                        having to share his punishment.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* MAIN TEXT RIGHT PANEL */}
                        <div className="md:col-span-8 text-xs leading-relaxed text-stone-850 space-y-4 text-justify">
                            <div>
                                <h4 className="font-serif font-black text-sm uppercase tracking-wider text-stone-900 flex items-center gap-1 mb-2">
                                    <Anchor className="w-4 h-4 text-stone-700" />{' '}
                                    PART THREE: Restrictions and Limits
                                </h4>
                                <p>
                                    <strong>Section One</strong> just absolves
                                    the Emerald Magistrates of beat cop duties.{' '}
                                    <strong>Section Two</strong> means they
                                    don't have to worry about petty theft,
                                    shoplifting and other piddly stuff.{' '}
                                    <strong>Section Three</strong> means they
                                    can't interfere with blood feuds one way or
                                    the other. <strong>Section Four</strong>{' '}
                                    means they can't build their own version of
                                    the Thunder Guard, while{' '}
                                    <strong>section five</strong> means they're
                                    not supposed to be corrupt. (This one is
                                    really hard to enforce, of course; who's to
                                    say a gift was given in exchange for duties,
                                    instead of as a sincere expression of
                                    gratitude?)
                                </p>
                            </div>

                            <div className="border-t border-stone-300 pt-4">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wider text-stone-900 flex items-center gap-1 mb-2">
                                    <FileText className="w-4 h-4 text-stone-700" />{' '}
                                    PART FOUR: Enforcement Powers
                                </h4>
                                <p className="italic mb-3">
                                    Here's the good stuff; permission to use all
                                    those Eliot Ness/Hat Squad/jackbooted
                                    storm-trooper tactics dear to the heart of
                                    every authoritarian cop.
                                </p>
                                <div className="space-y-3">
                                    <p>
                                        <strong>Section One:</strong> Means they
                                        can pretty much haul in anyone they want
                                        and have them tortured into confessing -
                                        as long as the victim is of lower social
                                        station. (You and I see the vast
                                        potential for crypto-fascist abuse here;
                                        let's hope your players decide not to
                                        see it that way.) It also means they can
                                        grab <em>anyone</em> - if they're caught
                                        red-handed or if they get one of those
                                        tricky Orders of Appearance.
                                    </p>
                                    <p>
                                        <strong>Section Two:</strong> May be
                                        even scarier. Once a confession's been
                                        signed, the magistrates have a great
                                        deal of discretion when it comes to
                                        deciding punishments. The only real
                                        restriction is that they can't pocket
                                        fines.
                                    </p>
                                    <p>
                                        <strong>Section Three:</strong> Orders
                                        of Appearance, described in section
                                        three, are basically subpoenas. Remember
                                        that the magistrates can't just write
                                        one of these out; it has to be backed up
                                        by Hyobu (G9, P1), Osako (P10) or the
                                        Emerald Champion. If they decide to bug
                                        Doji Sukemara for one of these, there's
                                        considerable turnaround time (it's a 480
                                        mile round trip to Otosan Uchi) and no
                                        guarantee he'll sign it. (Use your
                                        discretion; he won't sign one for small
                                        stuff, but he'll also know that it's
                                        serious if the magistrates are calling
                                        him in personally.) Note that the order
                                        must be used within one month of its
                                        final signature - meaning that with some
                                        stretching, you can set up an exciting
                                        chase scene with a magistrate riding
                                        hell for leather to get an Order of
                                        Appearance delivered before it goes
                                        "stale."
                                    </p>
                                    <p>
                                        <strong>Section Four:</strong> Means
                                        that the Emerald Magistrates are
                                        supposed to get warned before anything
                                        big goes down. Hyobu will generally be
                                        very good about this - unless she thinks
                                        that the information isn't secure.
                                    </p>
                                    <p>
                                        <strong>Section Five:</strong> Means
                                        that magistrates can "borrow" troops if
                                        needed, but not keep them in a state of
                                        constant readiness. (For the prices on
                                        this, look on page 72 - "Rank Has Its
                                        Privileges".)
                                    </p>
                                    <p>
                                        <strong>Section Six:</strong> Is a big
                                        one; Emerald Magistrates can call in
                                        crack soldiers with broad powers of
                                        enforcement and jurisdiction over the
                                        whole country. Just remember that it's
                                        another long round trip to Otosan Uchi -
                                        and that they'd better have a damn good
                                        reason for calling out the National
                                        Guard.
                                    </p>
                                    <p>
                                        <strong>Section Seven:</strong> Means
                                        that if there's a crime both the Emerald
                                        Magistrates and Hyobu's magistrates are
                                        investigating, the Emerald Magistrates
                                        can make them back off - at least
                                        officially, and at least for a little
                                        while.
                                    </p>
                                    <p>
                                        <strong>Section Eight:</strong> Gives
                                        the magistrates the right to write
                                        travel papers. Note that if they're not
                                        picky about who they write papers for,
                                        and if they're willing to let Part
                                        Three, Section Five slide a bit, they
                                        can make a ton of dough off this.
                                    </p>
                                </div>
                            </div>

                            {/* ILLUSTRATION CARD */}
                            <div className="p-4 bg-[#ECE8DC] border border-stone-400 rounded-sm mt-4 text-[11px] leading-relaxed text-stone-700">
                                <span className="font-bold uppercase text-stone-950 block mb-1">
                                    Illustration Note * The Great Stone Arch
                                    Bridge:
                                </span>
                                A sprawling, magnificent arched covered bridge
                                spans the Ryoko Owari river, teeming with
                                flat-bottomed boats, heavy merchant barges, and
                                fishermen tending to their nets under the
                                looming silhouette of the city walls.
                            </div>
                        </div>
                    </div>
                </div>

                {/* PAGE FOOTER */}
                <div className="border-t border-stone-400 mt-8 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>GM BOOK</span>
                    <span>PAGE 62</span>
                    <span>RYOKO OWARI - CITY OF LIES</span>
                </div>
            </div>
        </div>
    )
}
