import React from 'react'

export default function ScenarioPinfeathersPartThreeView() {
    return (
        <div
            id="ua-scenario-pinfeathers-pt3"
            className="space-y-16 border-t-8 border-stone-800 pt-20 bg-[#FAF8F5] p-6 md:p-12 relative select-text">
            {/* ================= PAGE 330 ================= */}
            <div className="border border-stone-300 bg-white p-8 md:p-12 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 bottom-0 left-0 w-2 bg-gradient-to-r from-stone-200 to-transparent pointer-events-none" />
                <div className="absolute top-4 left-6 font-mono text-xs text-stone-400 font-bold">
                    330
                </div>
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 font-bold tracking-wider">
                    BOOK FOUR: FOR THE GAMEMASTER
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                    {/* Column 1: Step Four: Agendas, Angela & Sid & Maggie part 1 */}
                    <div className="space-y-6">
                        <div className="space-y-2 border-b-2 border-stone-900 pb-2">
                            <h2 className="font-sans text-xl font-black text-black uppercase tracking-tight">
                                STEP FOUR: AGENDAS
                            </h2>
                            <p className="font-serif text-[11px] leading-relaxed text-stone-600 italic">
                                to get specific and settle on the agendas for
                                some of the GMCs&mdash;that is, what their true
                                approaches and goals are in their dealings with
                                the PCs.
                            </p>
                        </div>

                        <div className="space-y-3 font-serif text-xs leading-relaxed text-stone-800 text-justify">
                            <p>
                                The following sections give you the opportunity
                                to select one or more agendas for each GMC. Keep
                                in mind which personality types you&rsquo;ve
                                chosen&mdash;high road, middle road, or low
                                road&mdash;as well as how you chose to approach
                                the major plot points. You can certainly make
                                agenda choices that seem to go against type; if
                                that works for you, it could add flavor and
                                depth to the characters.
                            </p>
                            <p>
                                If you want to choose multiple agendas, you
                                might want to decide which is the main one and
                                then circle that box in addition to checking it.
                            </p>
                        </div>

                        {/* Angela Osborne's Agendas */}
                        <div className="bg-stone-50 border border-stone-200 p-4 rounded-sm space-y-2">
                            <h3 className="font-sans text-[11px] font-black text-stone-900 uppercase tracking-wide border-b border-stone-300 pb-1">
                                ANGELA OSBORNE&rsquo;S AGENDAS
                            </h3>
                            <p className="font-serif text-[10.5px] leading-relaxed text-stone-800 text-justify">
                                Angela doesn&rsquo;t have customized agendas. We
                                already know that she&rsquo;s in town to find
                                the Flock, figure out which one is a relative of
                                Amelia Earhart, get the compass away from him,
                                and then attend the Flock&rsquo;s ritual with
                                the compass in hand in the hopes of getting some
                                more avatar power out of it. (She might wait and
                                take the compass at the ritual or just
                                afterwards.)
                            </p>
                            <p className="font-serif text-[10.5px] leading-relaxed text-stone-800 text-justify">
                                Angela is off-stage for most of the scenario,
                                only turning up when she&rsquo;s going to make a
                                move. When that happens, just use her
                                personality type as a guide for how she acts.
                                She won&rsquo;t have enough direct interaction
                                with the PCs to warrant subtler agendas.
                            </p>
                        </div>

                        {/* Sid Anderson's Agendas */}
                        <div className="border border-stone-400 p-4 bg-stone-100 rounded-sm space-y-3">
                            <h3 className="font-sans text-xs font-black text-black uppercase tracking-wider flex items-center gap-1.5 border-b border-stone-300 pb-1.5">
                                <span className="inline-block w-2.5 h-2.5 bg-black"></span>
                                SID ANDERSON&rsquo;S AGENDAS
                            </h3>
                            <div className="space-y-2.5 font-serif text-[10px] leading-relaxed text-stone-800">
                                <div className="flex gap-2">
                                    <div className="border border-black w-3.5 h-3.5 shrink-0 flex items-center justify-center font-mono text-[9px] bg-white">
                                        [x]
                                    </div>
                                    <div>
                                        <strong>[A]</strong> Sid fears for his
                                        safety and wants to stay with the PCs as
                                        much as possible. He&rsquo;s had
                                        premonitions of impending harm and is
                                        very worried.
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <div className="border border-black w-3.5 h-3.5 shrink-0 flex items-center justify-center font-mono text-[9px] bg-white">
                                        [ ]
                                    </div>
                                    <div>
                                        <strong>[B]</strong> Sid wants to make a
                                        good impression on the PCs, so he acts
                                        strong, capable, and independent. He
                                        encourages them to pursue their
                                        investigation, but dismisses concerns
                                        over his personal safety.
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <div className="border border-black w-3.5 h-3.5 shrink-0 flex items-center justify-center font-mono text-[9px] bg-white">
                                        [ ]
                                    </div>
                                    <div>
                                        <strong>[C]</strong> Sid does not trust
                                        the PCs. He might think they are evil
                                        people, or he might see them as rivals.
                                        Either way, he could be looking for an
                                        opportunity to discredit or even
                                        endanger the PCs. If nothing else, he
                                        keeps them at arm&rsquo;s length and
                                        rats them out to the cops if the
                                        possibility arises.
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <div className="border border-black w-3.5 h-3.5 shrink-0 flex items-center justify-center font-mono text-[9px] bg-white">
                                        [ ]
                                    </div>
                                    <div>
                                        <strong>[D]</strong> Sid is attracted to
                                        one of the PCs and flirts with that
                                        character; Sid&rsquo;s enemies may
                                        exploit this situation.
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <div className="border border-black w-3.5 h-3.5 shrink-0 flex items-center justify-center font-mono text-[9px] bg-white">
                                        [ ]
                                    </div>
                                    <div>
                                        <strong>[E]</strong> Sid wants to make a
                                        hero play, either because he&rsquo;s
                                        conceited and ambitious or because
                                        he&rsquo;s resourceful and heroic. He
                                        knows things are dangerous, but when the
                                        chips are down he jumps into the fray
                                        and tries to grab the glory, possibly
                                        with tragic consequences.
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Maggie LeTourneau's Agendas (First Part) */}
                        <div className="border border-stone-400 p-4 bg-stone-100 rounded-sm space-y-3">
                            <h3 className="font-sans text-xs font-black text-black uppercase tracking-wider flex items-center gap-1.5 border-b border-stone-300 pb-1.5">
                                <span className="inline-block w-2.5 h-2.5 bg-black"></span>
                                MAGGIE LETOURNEAU&rsquo;S AGENDAS
                            </h3>
                            <div className="space-y-2.5 font-serif text-[10px] leading-relaxed text-stone-800">
                                <div className="flex gap-2">
                                    <div className="border border-black w-3.5 h-3.5 shrink-0 flex items-center justify-center font-mono text-[9px] bg-white">
                                        [ ]
                                    </div>
                                    <div>
                                        <strong>[A]</strong> Maggie wants help
                                        because she fears what Angela is
                                        becoming and thinks that taking her on
                                        alone would be dangerous.
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <div className="border border-black w-3.5 h-3.5 shrink-0 flex items-center justify-center font-mono text-[9px] bg-white">
                                        [x]
                                    </div>
                                    <div>
                                        <strong>[B]</strong> Maggie isn&rsquo;t
                                        sure what Angela is like these days.
                                        She&rsquo;s recruiting the PCs and plans
                                        to put them in Angela&rsquo;s path to
                                        see what she does.
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <div className="border border-black w-3.5 h-3.5 shrink-0 flex items-center justify-center font-mono text-[9px] bg-white">
                                        [ ]
                                    </div>
                                    <div>
                                        <strong>[C]</strong> Maggie wants to
                                        make sure that she&rsquo;s the one at
                                        the ritual, not Angela. She tells the
                                        PCs any crazy story she can think of to
                                        ensure that they put Angela out of the
                                        picture when the time comes.
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Column 2: Maggie part 2, Morris Beecher's Agendas, Looking Back, Getting Started, Locations */}
                    <div className="space-y-6 md:border-l md:border-stone-200 md:pl-8">
                        {/* Maggie's Agendas continued */}
                        <div className="border border-stone-400 p-4 bg-stone-100 rounded-sm space-y-3">
                            <div className="space-y-2.5 font-serif text-[10px] leading-relaxed text-stone-800">
                                <div className="flex gap-2">
                                    <div className="border border-black w-3.5 h-3.5 shrink-0 flex items-center justify-center font-mono text-[9px] bg-white">
                                        [ ]
                                    </div>
                                    <div>
                                        <strong>[D]</strong> Maggie has doped
                                        out what&rsquo;s going on and mainly
                                        wants the compass. She uses the PCs to
                                        get Sid Anderson alone and vulnerable.
                                        If she gets the compass, she either
                                        blows town or kills Sid and frames
                                        Angela for the crime.
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <div className="border border-black w-3.5 h-3.5 shrink-0 flex items-center justify-center font-mono text-[9px] bg-white">
                                        [ ]
                                    </div>
                                    <div>
                                        <strong>[E]</strong> Maggie is trying to
                                        work on her competitiveness. She allies
                                        with the PCs in an attempt to cooperate
                                        with someone else. She tries to be a
                                        good ally, but her competitive streak
                                        may still come to the fore, possibly
                                        shattering their alliance or making the
                                        PCs suspect her of duplicity.
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Morris Beecher's Agendas */}
                        <div className="bg-stone-50 border border-stone-200 p-4 rounded-sm space-y-2">
                            <h3 className="font-sans text-[11px] font-black text-stone-900 uppercase tracking-wide border-b border-stone-300 pb-1">
                                MORRIS BEECHER&rsquo;S AGENDAS
                            </h3>
                            <p className="font-serif text-[10.5px] leading-relaxed text-stone-800 text-justify">
                                Like Angela Osborne, Morris doesn&rsquo;t have
                                customized agendas. He&rsquo;s here to kill
                                Angela. In the plot points section, you&rsquo;ve
                                already decided why he&rsquo;s here to kill her.
                                In terms of his dealings with the PCs, just use
                                the personality type you chose for him as a
                                guide to how he behaves.
                            </p>
                        </div>

                        {/* Looking Back section */}
                        <div className="space-y-2">
                            <h3 className="font-sans text-sm font-black text-stone-900 uppercase border-b border-stone-300 pb-1">
                                LOOKING BACK
                            </h3>
                            <p className="font-serif text-[11px] leading-relaxed text-stone-800 text-justify">
                                At this point you should understand the
                                personalities and agendas of the main GMCs and
                                the major plot points of the scenario.
                                (Don&rsquo;t worry about specific plot events
                                yet&mdash;we&rsquo;ll get to that soon.) Look
                                back over the last few pages and examine the
                                choices you&rsquo;ve made. Do you know what each
                                GMC wants? Do you know what each GMC is willing
                                to do to get what he or she wants? If you can
                                answer those two questions, you&rsquo;re in good
                                shape.
                            </p>
                            <p className="font-serif text-[11px] leading-relaxed text-stone-800 text-justify">
                                As we&rsquo;ve discussed in the rulebook, the
                                core of drama is characters in conflict. The
                                GMCs we&rsquo;ve described are certainly in
                                conflict, but there&rsquo;s a sort of dead zone
                                right in the center: just{' '}
                                <span className="italic">how</span> do they come
                                into conflict and what will the nature of their
                                conflict be? That dead zone is where the PCs
                                come in, and it&rsquo;s up to them (and to you)
                                to arbitrate the conflict and attempt to resolve
                                it in a satisfactory fashion.
                            </p>
                            <p className="font-serif text-[11px] leading-relaxed text-stone-800 text-justify">
                                Angela Osborne and Morris Beecher are the
                                simplest characters, since they&rsquo;re mostly
                                acting off-stage. Angela is here to drive the
                                plot and serve as the central mystery&mdash;who
                                is she and what does she want?&mdash;while
                                Morris is here so that you can arbitrarily
                                inject some action into the story whenever you
                                need it. Maggie LeTourneau and Sid Anderson, on
                                the other hand, are more complicated and are
                                largely defined by how they relate to the PCs.
                                Depending on the choices you&rsquo;ve made, it
                                may be that either Maggie or Sid is the real
                                villain of the scenario; Angela may be a good
                                person who&rsquo;s gone a little over the edge,
                                and Morris may be a paper tiger who abandons his
                                contract if he figures out that Angela
                                doesn&rsquo;t deserve to die.
                            </p>
                            <p className="font-serif text-[11px] leading-relaxed text-stone-800 text-justify">
                                Understanding the main GMCs is the key to
                                running this scenario well. There are very few
                                pre-planned events in the rest of the text. But
                                if you understand the GMCs, then you&rsquo;ll be
                                ready to roll with the punches as the PCs feel
                                their way through the story.
                            </p>
                        </div>

                        {/* Getting Started & Locations */}
                        <div className="border-t border-stone-300 pt-4 space-y-2">
                            <h3 className="font-sans text-sm font-black text-black uppercase">
                                GETTING STARTED
                            </h3>
                            <p className="font-serif text-[11px] text-stone-700 italic">
                                Okay, enough preparation. This section presents
                                the elements of the scenario itself, which you
                                use as you run the game.
                            </p>
                            <h4 className="font-sans text-xs font-black text-black uppercase pt-1">
                                LOCATIONS
                            </h4>
                            <p className="font-serif text-[11px] leading-relaxed text-stone-800 text-justify">
                                There are several locations that come into play
                                in the course of the scenario. Each location is
                                described, along with some...
                            </p>
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-200 mt-8 pt-4 flex justify-between font-mono text-[9px] text-stone-400">
                    <span>SCENARIO: PINFEATHERS</span>
                    <span>PAGE 330</span>
                </div>
            </div>

            {/* ================= PAGE 331 ================= */}
            <div className="border border-stone-300 bg-white p-8 md:p-12 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 bottom-0 left-0 w-2 bg-gradient-to-r from-stone-200 to-transparent pointer-events-none" />
                <div className="absolute top-4 left-6 font-mono text-xs text-stone-500 font-bold tracking-wider">
                    SCENARIO: PINFEATHERS
                </div>
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-400 font-bold">
                    331
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                    {/* Column 1: Bookstore details */}
                    <div className="space-y-6">
                        <div className="space-y-2 font-serif text-xs leading-relaxed text-stone-800 text-justify">
                            <p>
                                ...examples of how it could be used. Beneath the
                                title of each location is an address and a blank
                                line. You can either use the address given, or
                                write in your own. If you&rsquo;re setting this
                                scenario in a specific city you and the players
                                know, it&rsquo;s a good idea to customize the
                                addresses so that the locations appear in parts
                                of town appropriate to your locale. You
                                don&rsquo;t have to give the full street address
                                to the players every time, but it&rsquo;s a good
                                detail to throw into conversation.
                                (&ldquo;I&rsquo;ll be at my apartment, over on
                                fourth street.&rdquo;)
                            </p>
                        </div>

                        {/* Circle's Edge Bookstore Card */}
                        <div className="border-2 border-stone-800 p-4 bg-stone-50 rounded-sm space-y-3">
                            <div className="border-b border-stone-300 pb-1">
                                <h3 className="font-sans text-sm font-black text-black uppercase tracking-wider">
                                    CIRCLE&rsquo;S EDGE BOOKSTORE
                                </h3>
                                <div className="font-mono text-[9px] text-stone-500 mt-0.5 leading-relaxed">
                                    <strong>Address:</strong> 1224 Pine St.
                                    &bull; Theatre District &bull; 555-2463
                                    <br />
                                    <strong>Custom Address:</strong>{' '}
                                    <span className="underline decoration-dotted text-stone-400">
                                        __________________________________________
                                    </span>
                                </div>
                            </div>

                            <div className="font-serif text-[10.5px] leading-relaxed text-stone-800 space-y-2 text-justify">
                                <p>
                                    This popular new-age bookstore is frequented
                                    by the city&rsquo;s religious fringe.
                                    It&rsquo;s a storefront operation located in
                                    a block with four other businesses,
                                    including a coffeehouse (Cat&rsquo;s Inn),
                                    an art gallery (Open Space), a used-clothing
                                    store (Trade Ups), and a natural-foods store
                                    (Planet One). The store&rsquo;s hours of
                                    operation are from 10am - 8pm, Monday
                                    through Friday, and 1pm - 6pm on Sunday.
                                </p>
                                <p>
                                    Inside, the store has high ceilings and lots
                                    of bookcases. Subjects include astrology,
                                    the paranormal, UFOs, wicca, and so forth. A
                                    selection of music CDs by local performers
                                    and some jewelry are kept in a glass case.
                                    Candles are everywhere, but due to fire
                                    codes they are kept unlit. On weekends and
                                    Wednesday nights, a professional tarot
                                    reader is present to give readings. The
                                    bookstore schedules special events once or
                                    twice a month, including author appearances,
                                    classes in meditation, and so forth.
                                </p>
                                <p>
                                    An upstairs floor contains the Flock office
                                    as well as meeting space for both the Flock
                                    and for bookstore events and classes. Sid
                                    Anderson often works upstairs during the
                                    daytime, relieving bookstore employees
                                    downstairs when they take their breaks.
                                    Three aging computers are in the office, one
                                    of which is used for producing flyers, the
                                    newsletter, and other printed materials.
                                </p>

                                {/* S&M Dungeon detail - Secret paragraph */}
                                <div className="border-t border-red-200 pt-2 mt-2 bg-red-50/50 p-2.5 rounded-sm border-l-4 border-red-600">
                                    <h4 className="font-sans text-[10px] font-black text-red-900 uppercase mb-1 flex items-center gap-1">
                                        <span className="w-1.5 h-1.5 bg-red-600 rounded-full" />
                                        THE BOOKSTORE&rsquo;S SECRET: THE
                                        BASEMENT DUNGEON
                                    </h4>
                                    <p className="text-[10px] text-red-950 font-serif leading-relaxed text-justify">
                                        Circle&rsquo;s Edge has a secret. The
                                        basement of the store contains a small
                                        storage area for merchandise as well as
                                        an employee restroom, but through an
                                        unmarked door there is an S&amp;M
                                        dungeon. This area is used by the local
                                        sado-masochism community, and is
                                        decorated in black with red accents. A
                                        variety of S&amp;M-related furniture is
                                        present, including manacles, benches,
                                        whipping posts, and so forth. Those
                                        using the room must supply personal
                                        accessories such as whips, masks, and
                                        the like. Circle&rsquo;s Edge rents out
                                        access to the dungeon on a monthly
                                        basis. Members pay $200/month for
                                        access, but must sign up for each
                                        four-hour slot at least two days in
                                        advance. All participants are there
                                        consensually, and nothing illegal
                                        occurs; it&rsquo;s just a private
                                        facility for local S&amp;M fetishists.
                                        The bookstore does no promotion for the
                                        facility, but word circulates among the
                                        city&rsquo;s S&amp;M crowd. If asked
                                        about the dungeon, Circle&rsquo;s Edge
                                        employees freely admit its existence and
                                        explain its rates, but they generally
                                        don&rsquo;t volunteer information about
                                        it to avoid attracting unwanted
                                        publicity. A side benefit of the dungeon
                                        is that some of the city&rsquo;s
                                        political and financial elite are
                                        regular dungeon clients, an arrangement
                                        that helps Sid Anderson in his quest for
                                        new-age legitimacy.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Using Circle's Edge details */}
                        <div className="space-y-2">
                            <h3 className="font-sans text-xs font-bold text-black uppercase">
                                USING CIRCLE&rsquo;S EDGE
                            </h3>
                            <p className="font-serif text-xs leading-relaxed text-stone-800 text-justify">
                                The bookstore is a focus of activity in the
                                scenario, since Sid...
                            </p>
                        </div>
                    </div>

                    {/* Column 2: Bookstore continuation, Sid's Apartment, Using Sid's Apartment */}
                    <div className="space-y-6 md:border-l md:border-stone-200 md:pl-8">
                        <div className="font-serif text-xs leading-relaxed text-stone-800 text-justify space-y-3">
                            <p>
                                ...is there almost every day. The other main
                                GMCs certainly drift through the store at some
                                point during the scenario. You might consider
                                having Angela be in the store the first time the
                                PCs show up to talk to Sid. They won&rsquo;t
                                notice her, since they haven&rsquo;t met her
                                yet, but when she turns up again later on some
                                PCs might recognize her from before. (&ldquo;She
                                was right there at the start!&rdquo;) Bookstore
                                employees can also be a source of clues about
                                the activities of the GMCs; Morris Beecher
                                doesn&rsquo;t look like he belongs in
                                Circle&rsquo;s Edge, for instance, and his
                                presence might be noted by an employee.
                            </p>
                            <p>
                                If possible, try to find a way for the existence
                                of the dungeon to be disclosed, probably when
                                the PCs least expect it. Perhaps they hear
                                screaming from beneath the floor while
                                they&rsquo;re in the shop, or maybe someone is
                                chased into the dungeon, interrupting a member
                                of the city council as he&rsquo;s receiving a
                                spanking. (If some bright spark uses the
                                manacles or other implements in the dungeon to
                                make Angela stay put, remember that
                                Angela&rsquo;s Avatar: Flying Woman skill is
                                high enough that she can escape from bonds.)
                            </p>
                        </div>

                        {/* Sid Anderson's Apartment Card */}
                        <div className="border-2 border-stone-800 p-4 bg-stone-50 rounded-sm space-y-3">
                            <div className="border-b border-stone-300 pb-1">
                                <h3 className="font-sans text-sm font-black text-black uppercase tracking-wider">
                                    SID ANDERSON&rsquo;S APARTMENT
                                </h3>
                                <div className="font-mono text-[9px] text-stone-500 mt-0.5 leading-relaxed">
                                    <strong>Address:</strong> Gull Apartments
                                    &bull; 4533 Third St. #416 &bull; Downtown
                                    &bull; 555-4469
                                    <br />
                                    <strong>Custom Address:</strong>{' '}
                                    <span className="underline decoration-dotted text-stone-400">
                                        __________________________________________
                                    </span>
                                </div>
                            </div>

                            <div className="font-serif text-[10.5px] leading-relaxed text-stone-800 space-y-2 text-justify">
                                <p>
                                    Sid lives in an old but decent apartment
                                    building downtown, on the fourth floor. The
                                    front door is kept locked at all times;
                                    visitors must use the intercom to reach a
                                    resident, who can then press a button to
                                    unlock the front door. There is no front
                                    desk, though the building manager has an
                                    apartment on the first floor and can be
                                    buzzed from the entrance. Despite security,
                                    it&rsquo;s pretty easy to walk in behind
                                    another visitor or resident as they open the
                                    door; it&rsquo;s just a matter of good
                                    timing and looking casual.
                                </p>
                                <p>
                                    A single elevator serves the entire
                                    ten-story building. It&rsquo;s an old
                                    elevator, cramped and slow. A staircase lies
                                    at either end of the small lobby. There is a
                                    large service elevator, but it&rsquo;s
                                    locked and only the manager has the key;
                                    it&rsquo;s used for moving in new tenants
                                    and other large deliveries.
                                </p>
                                <p>
                                    Coming out of the elevator, a visitor
                                    approaches Sid&rsquo;s apartment by turning
                                    right and heading down the hall about eight
                                    doors. His apartment is on the left side of
                                    the hall.
                                </p>
                                <p>
                                    The apartment has a central living room with
                                    an open doorway leading to a small kitchen
                                    on the left and two doors leading to a
                                    bedroom and bathroom on the right. Sid lives
                                    simply. The living room contains a
                                    thrift-store couch, three chairs, and a
                                    dented table, plus a bookcase and some
                                    miscellaneous decorations. His bedroom has a
                                    large futon, with a boom box in one corner
                                    and an unkept pile of compact discs. His
                                    clothes stay in his closet.
                                </p>
                                <p>
                                    Sid doesn&rsquo;t spend a lot of time here.
                                    He&rsquo;s at the bookstore much of the
                                    time, and even uses the upstairs area there
                                    for entertaining, rather than his apartment.
                                    His computer and papers are all at the
                                    office.
                                </p>
                                <p className="font-bold bg-stone-200/50 p-2 text-stone-900 border border-stone-300 rounded-sm">
                                    <strong>COMPASS PLACEMENT:</strong> Unless
                                    you&rsquo;ve decided otherwise in the Plot
                                    Points section, Earhart&rsquo;s Compass is
                                    in Sid&rsquo;s apartment. He keeps it in a
                                    jar in the kitchen, sitting on a windowsill.
                                </p>
                            </div>
                        </div>

                        {/* Using Sid's Apartment */}
                        <div className="border-t border-stone-300 pt-4 space-y-2">
                            <h3 className="font-sans text-xs font-bold text-black uppercase">
                                USING SID&rsquo;S APARTMENT
                            </h3>
                            <p className="font-serif text-xs leading-relaxed text-stone-800 text-justify">
                                Depending on circumstances, Sid may invite the
                                PCs to stay at his apartment if they need a
                                place to crash. He has some...
                            </p>
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-200 mt-8 pt-4 flex justify-between font-mono text-[9px] text-stone-400">
                    <span>SCENARIO: PINFEATHERS</span>
                    <span>PAGE 331</span>
                </div>
            </div>
        </div>
    )
}
