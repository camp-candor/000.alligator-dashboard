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

export default function AssumptionAscensionView() {
    return (
        <div
            id="ua-assumption-ascension-chapter"
            className="space-y-16 mt-24 border-t-8 border-black pt-20 bg-[#FAF8F5] p-6 md:p-12 relative select-text">
            {/* ========================================================== */}
            {/* CHAPTER HEADER */}
            {/* ========================================================== */}
            <div
                id="ua-assumption-cover"
                className="border-4 border-double border-black p-8 text-center bg-[#FCFBF8] space-y-6 select-text">
                <div className="flex justify-center space-x-6 opacity-75">
                    <SigilTriangleNodes />
                    <SigilCentralCrescent />
                    <SigilCrescentsStack />
                </div>

                <div className="space-y-3 py-4">
                    <span className="font-mono text-sm font-black tracking-[0.2em] text-stone-500 uppercase block">
                        CHAPTER FOURTEEN
                    </span>
                    <h1 className="font-serif text-4xl md:text-6xl font-black text-black uppercase tracking-tight leading-none">
                        ASSUMPTION AND ASCENSION
                    </h1>
                    <p className="font-mono text-[10px] uppercase text-stone-500 tracking-widest mt-2">
                        THE CHANNELS OF POWER // DEPOSING GODWALKERS // REACHING
                        THE CLERGY
                    </p>
                </div>
            </div>

            {/* ========================================================== */}
            {/* CHAPTER OVERVIEW */}
            {/* ========================================================== */}
            <div className="space-y-6 max-w-4xl mx-auto font-serif text-sm text-stone-900 leading-relaxed text-justify">
                <p className="first-letter:float-left first-letter:text-5xl first-letter:font-black first-letter:mr-2 first-letter:font-serif first-letter:text-black">
                    The big secret of the avatar underground is known to most
                    lords but few dukes: a dedicated avatar can pursue
                    assumption and become a godwalker, the mortal incarnation of
                    an archetype, and a godwalker (among others) can attempt
                    ascension, joining the invisible clergy and shaping the next
                    world from the Statosphere. These pursuits are fraught with
                    danger and complexity, but for those whose eyes are on the
                    prize, they're the only game in town.
                </p>
            </div>

            {/* ========================================================== */}
            {/* SECTION: ASSUMPTION */}
            {/* ========================================================== */}
            <div className="space-y-8 max-w-4xl mx-auto border-t border-stone-300 pt-8">
                <div>
                    <span className="font-mono text-xs font-bold text-stone-500 block uppercase">
                        SECTION 14.1 // THE DYNAMICS OF ASSUMPTION
                    </span>
                    <h2 className="font-serif text-2xl font-black text-black uppercase mt-1">
                        ASSUMPTION
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-serif text-xs text-stone-800 leading-relaxed text-justify">
                    <div className="space-y-4">
                        <p>
                            Assumption is the process of deposing an existing
                            godwalker and taking his or her place. A godwalker
                            has an avatar skill of 99%, and at any time there
                            can only be one per archetype. They defend
                            themselves against assumption attempts with all the
                            powers at their command.
                        </p>
                        <p>
                            To even think about assuming a godwalker's place,
                            you've got to have already pushed yourself to the
                            limit; in other words, you need an avatar skill of
                            98%. Once that's done, you either kill the existing
                            godwalker or ensure he or she (or it) breaks taboo.
                        </p>
                        <p>
                            This isn't an easy process. Godwalkers are almost
                            certain to be more powerful than you, and
                            ultra-paranoid about keeping taboo. Many godwalkers,
                            especially ones for hotly contested roles such as
                            the Executioner and Merchant, surround themselves
                            with mystical and mundane defenses. You might go up
                            against guard dogs, voodoo strings that cripple your
                            feet as you step over them, a homegrown cult, or a
                            ritually consecrated castle that blinds rival
                            avatars. You need smarts and allies to take one
                            down, lest you assume too much.
                        </p>
                    </div>
                    <div className="space-y-4 bg-stone-100 p-5 border border-stone-300">
                        <p>
                            Even knocking them off their pedestal doesn't
                            necessarily put you there. If you shoot the Outsider
                            in the back, or trick the Scholar into burning a
                            book, you don't just become the godwalker in their
                            place. You must ritually assume their position first
                            by accomplishing some significant symbolic act that
                            marks you as a suitable candidate to represent the
                            archetype on earth. Assumption is referred to by a
                            number of terms among those in the know: "putting on
                            the Purple," "being crowned," and "taking the pot,"
                            for instance.
                        </p>
                        <p>
                            There are two types of assumption: closed and open.
                            The first only involves you and the godwalker you're
                            challenging, while the second opens the playing
                            field to your rivals.
                        </p>
                    </div>
                </div>
            </div>

            {/* CLOSED VS OPEN ASSUMPTION */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto border-t border-stone-200 pt-8">
                <div className="space-y-4">
                    <h3 className="font-mono text-xs font-black text-black uppercase tracking-wider border-b border-black pb-1">
                        CLOSED ASSUMPTION
                    </h3>
                    <p className="font-serif text-xs text-stone-800 leading-relaxed text-justify">
                        A closed assumption is where you oust the existing
                        godwalker in such a way that the act itself causes you
                        to assume his position. In other words, the removal
                        incorporates the significant symbolic act of assumption.
                    </p>
                    <p className="font-serif text-xs text-stone-800 leading-relaxed text-justify">
                        The most common method of this is a sacred killing, done
                        under conditions blessed by the archetype. For example,
                        you must kill the Executioner while he's helpless and
                        awaiting death, either with an axe or a bullet in the
                        back of the head. You must best the Masterless Man in a
                        fair fight, and to assume the Savage you beat him to
                        death with your bare hands and eat his body raw.
                    </p>
                    <p className="font-serif text-xs text-stone-800 leading-relaxed text-justify">
                        Although a closed-assumption killing is a direct and
                        simple method, it just doesn't work with many
                        archetypes. Stabbing the Chronicler in the neck with a
                        pen doesn't have the right ironic symbology,
                        unfortunately, and doing it to become the Peacemaker is
                        right out.
                    </p>
                    <p className="font-serif text-xs text-stone-800 leading-relaxed text-justify">
                        But there are other methods of mystically charging a
                        confrontation. The best-known example in the avatar
                        underground is getting the better of the godwalker
                        Merchant in a deal; this immediately causes you to
                        assume his position, as long as you're already at 98%.
                        Fooling the Trickster is another way to make yourself an
                        instant godwalker. Neither method requires killing
                        anyone, and indeed no method does. You can always just
                        trick the godwalker into breaking taboo, and then dance
                        a suitable jig to take his place. It's like putting a
                        banana peel in front of him and taking his wallet when
                        he falls.
                    </p>
                </div>

                <div className="space-y-4 md:border-l border-stone-200 md:pl-8">
                    <h3 className="font-mono text-xs font-black text-black uppercase tracking-wider border-b border-black pb-1">
                        OPEN ASSUMPTION
                    </h3>
                    <p className="font-serif text-xs text-stone-800 leading-relaxed text-justify">
                        Much of the time, however, the direct confrontation of a
                        closed assumption simply doesn't happen or isn't
                        suitable. When a godwalker breaks taboo or dies in a
                        non-ritual fashion--and some of them do just get hit by
                        cars or have a coronary--an open assumption takes place.
                        All the existing avatars of the archetype who have a
                        skill of 98% become contenders for assumption, also
                        known as heirs. They get a tickly feeling of urgency and
                        a vague understanding that something big is going down,
                        but they don't instantly know what's up. Still, if
                        they're at 98% they should already be keeping tabs on
                        who the godwalker is and whether she's still drawing
                        breath.
                    </p>
                    <p className="font-serif text-xs text-stone-800 leading-relaxed text-justify">
                        One way to win the open assumption and become the
                        godwalker is simply to eliminate all your competitors.
                        Like knocking out the godwalker in the first place, this
                        can be done by good old-fashioned murder, or by causing
                        them to break taboo and drop below 98%. There are often
                        two to ten possible heirs, and the competition gets
                        very, very hot. If there is only one heir, he or she
                        automatically fills the godwalker slot.
                    </p>
                    <p className="font-serif text-xs text-stone-800 leading-relaxed text-justify">
                        You're also all symbolically linked to each other during
                        this period, and it becomes much easier for you to
                        divine the others via magick--though you still wouldn't
                        recognize them if you just saw them on the street unless
                        you'd already been introduced. For all magick divination
                        attempts you make where a rival avatar is your primary
                        target, you gain a +30 shift when you're both heirs.
                    </p>
                    <p className="font-serif text-xs text-stone-800 leading-relaxed text-justify">
                        To complicate things, the ex-godwalker may still be
                        around to interfere in the competition. If he's still
                        alive, he's probably lost several Avatar points for
                        violating taboo or being ritually hosed--but he won't
                        take long to catch up to the 98% level, and then look
                        out.
                    </p>
                    <p className="font-serif text-[11px] text-stone-700 bg-stone-100 p-4 border border-stone-300">
                        <strong>The Symbolic Contest:</strong> To assume the
                        Chronicler, you have to witness and record an act of
                        immense historical importance--someone pulling the first
                        stone from the Berlin Wall, perhaps. To become the
                        Executioner, you could assassinate a President. To
                        become the Fool, be blithely carefree in the face of
                        immense danger. The Chronicler could write his record
                        with the quill that Shakespeare wrote <em>Hamlet</em>{' '}
                        with and then publish with Element or Rider. The Fool
                        could laugh at a firing squad surrounded by butterflies
                        on April 1st. The Executioner might kill with the Magic
                        Bullet, on the anniversary of Lincoln's death, in a
                        theater playing <em>The Executioner's Song</em>.
                        Astrological alignment, geomancy, and checking Powers
                        and Hite are vital. Sounding mystically significant is
                        far more important than having any basis in fact.
                    </p>
                    <p className="font-serif text-xs text-stone-800 leading-relaxed text-justify mt-2">
                        Look to history for successful assumptions. Rasputin's
                        staunching of Aleksei's bleeding allowed him to assume
                        the Healer--giving him his remarkable resilience. St.
                        Thomas a Becket's murder was a failed attempt to assume
                        the Executioner. Brutus and Antony competing speeches
                        were part of a competition to become the Demagogue,
                        vacant after Caesar's death. Assume the worst.
                    </p>
                </div>
            </div>

            {/* ========================================================== */}
            {/* SECTION: LIFE AS A GODWALKER */}
            {/* ========================================================== */}
            <div className="space-y-8 max-w-4xl mx-auto border-t border-black pt-12">
                <div className="text-center space-y-2">
                    <span className="font-mono text-[10px] font-bold text-stone-500 uppercase tracking-widest">
                        SECTION 14.2 * THE PARADIGM SHIFT CHANNELS
                    </span>
                    <h2 className="font-serif text-3xl font-black text-black uppercase">
                        LIFE AS A GODWALKER
                    </h2>
                    <p className="font-serif text-xs text-stone-700 max-w-xl mx-auto leading-relaxed text-justify">
                        When an avatar becomes a godwalker, she briefly becomes
                        one with the archetype and receives a terrifyingly
                        beautiful vision of the Statosphere. The cosmos opens up
                        before her like a map, and she knows she is suddenly a
                        significant player in it. It's in this moment, normally,
                        that godwalkers shape their new channel.
                    </p>
                </div>

                {/* Channels Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="bg-white border border-stone-300 p-5 space-y-3">
                        <span className="font-mono text-[10px] text-stone-500 font-bold block uppercase">
                            THORVALD DRAKE // THE MERCHANT
                        </span>
                        <p className="font-serif text-xs text-stone-800 leading-relaxed text-justify">
                            Has given himself the ability to deal in events that
                            took place in the past. If the price is right, he
                            can rewrite history so you not only don't have
                            cancer, you never got it in the first place.
                        </p>
                    </div>

                    <div className="bg-white border border-stone-300 p-5 space-y-3">
                        <span className="font-mono text-[10px] text-stone-500 font-bold block uppercase">
                            IBRAHIM AL MASRAH // THE EXECUTIONER
                        </span>
                        <p className="font-serif text-xs text-stone-800 leading-relaxed text-justify">
                            No Israeli can kill Ibrahim al Masrah, godwalker of
                            the Executioner.
                        </p>
                    </div>

                    <div className="bg-white border border-stone-300 p-5 space-y-3">
                        <span className="font-mono text-[10px] text-stone-500 font-bold block uppercase">
                            LUCY WATKINS // THE FLYING WOMAN
                        </span>
                        <p className="font-serif text-xs text-stone-800 leading-relaxed text-justify">
                            Can free any willing female from an unwanted
                            emotional entanglement. Tired of pining after your
                            ex-boyfriend? Lucy can fix it.
                        </p>
                    </div>

                    <div className="bg-white border border-stone-300 p-5 space-y-3">
                        <span className="font-mono text-[10px] text-stone-500 font-bold block uppercase">
                            DMITRI CARNOVSKI // THE FOOL
                        </span>
                        <p className="font-serif text-xs text-stone-800 leading-relaxed text-justify">
                            Everyone feels compelled to dance and drink when
                            they hear Dmitri Carnovski, godwalker of the Fool,
                            play a musical instrument.
                        </p>
                    </div>

                    <div className="bg-white border border-stone-300 p-5 space-y-3">
                        <span className="font-mono text-[10px] text-stone-500 font-bold block uppercase">
                            TOSHIHIRO YAMAMURA // THE MASTERLESS MAN
                        </span>
                        <p className="font-serif text-xs text-stone-800 leading-relaxed text-justify">
                            Has blessed himself for battle against other ronin.
                            No other Masterless Man can channel the archetype
                            when fighting against him.
                        </p>
                    </div>

                    <div className="bg-white border border-stone-300 p-5 space-y-3">
                        <span className="font-mono text-[10px] text-stone-500 font-bold block uppercase">
                            DONALD RAMSES // THE SAVAGE
                        </span>
                        <p className="font-serif text-xs text-stone-800 leading-relaxed text-justify">
                            Prows the Australian outback. No machine can operate
                            within a mile of his presence. Yes, that includes
                            guns.
                        </p>
                    </div>

                    <div className="bg-white border border-stone-300 p-5 space-y-3 md:col-span-3">
                        <span className="font-mono text-[10px] text-stone-500 font-bold block uppercase">
                            THE FREAK // THE MYSTIC HERMAPHRODITE
                        </span>
                        <p className="font-serif text-xs text-stone-800 leading-relaxed text-justify">
                            Has not yet chosen its channel.
                        </p>
                    </div>
                </div>
            </div>

            {/* ========================================================== */}
            {/* SOUL SKILL: SYMBOLSIGHT */}
            {/* ========================================================== */}
            <div className="bg-stone-100 border-2 border-black p-6 md:p-8 max-w-4xl mx-auto space-y-4">
                <div className="border-b border-stone-400 pb-2 flex justify-between items-center font-mono">
                    <span className="text-xs font-black text-black">
                        SOUL SKILL: SYMBOLSIGHT // START 15%
                    </span>
                    <span className="text-[10px] text-stone-500">
                        [COSMIC SENSE DEPOSIT]
                    </span>
                </div>

                <p className="font-serif text-xs text-stone-800 leading-relaxed text-justify">
                    Once new godwalkers come down from their vision, the whole
                    world seems to be a different place. They have a mystical
                    conduit into the Statosphere, and the veils that conceal
                    magick from us are lessened for them. It's as though a whole
                    new sense opens up to them. Suddenly they can taste magick
                    being used nearby, smell the spoor of the scuttling
                    tenebrae, hear reality rip itself asunder. They are much
                    more keyed to the manipulations of the Clergy than most, and
                    have an inkling of the subtle patterns of probability
                    alteration. Specifically, they gain a new Soul skill called
                    Symbolsight at 15%. It is a skill like any other, not an
                    avatar channel, and they retain this skill even if they
                    leave the avatar path. (Anyone can have this skill, not just
                    godwalkers, as long as you give the GM a cool explanation
                    for how you got it.)
                </p>

                <p className="font-serif text-xs text-stone-800 leading-relaxed text-justify italic border-l-2 border-stone-400 pl-4 bg-white p-3">
                    "Symbolsight: This odd skill gives you an insight into
                    abstract, symbolic connections that some people, places, and
                    things have with the larger occult world. It's a sense that
                    lets you see permanent enchantments. Some people appear to
                    be partaking of roles from myths and stories--kings,
                    jesters, headsmen, even angels--while others have more
                    confusing symbols surrounding them. (What does it mean when
                    someone always has a hallucinated basketball orbiting his
                    head? You may not necessarily know.) Objects and places
                    usually turn out to have a historical connection. Charles
                    Lindbergh's Spirit of St. Louis, for example, shows blue sky
                    and the Eiffel Tower--while at the same time looking exactly
                    like itself. Michelangelo's Pieta is suffused with the light
                    of the faithful's regard. The images of symbolsight cannot
                    be mistaken for reality unless you're drugged. You see the
                    actual, visual image of the person or thing with its
                    symbolic content overlapping it in a way you can easily
                    distinguish."
                </p>

                <p className="font-serif text-xs text-stone-800 leading-relaxed text-justify">
                    Some people trigger symbolsight because they seem to be
                    partaking in patterns of meaning larger than themselves.
                    Such individuals are always perceptible with a successful
                    symbolsight roll, even if they are magickally disguised;
                    proxies circumvent this, however. Other people take specific
                    actions which set themselves against such larger meanings.
                    The symbolic allegiance of these transgressors is visible
                    only when they are taking specifically magickal or
                    transgressive actions.
                </p>
                <p className="font-serif text-xs text-stone-800 leading-relaxed text-justify">
                    To people with Symbolsight, godwalkers take on some of the
                    aspects of their archetypes. The Working Man's fists look
                    like great iron hammers, the Dark Stalker is a barely
                    visible flitting shadow, and the Savage's hands have visible
                    claws.
                </p>
            </div>

            {/* INTERACTING WITH GODWALKERS */}
            <div className="space-y-6 max-w-4xl mx-auto border-t border-stone-200 pt-8 font-serif text-xs text-stone-800 leading-relaxed text-justify">
                <h3 className="font-mono text-xs font-black text-black uppercase tracking-wider border-b border-black pb-1">
                    INTERACTING WITH GODWALKERS
                </h3>
                <p>
                    Godwalkers make much better friends and foes for dukes and
                    lords than the clergy do. They're powerful, but not
                    overwhelming, and they're reassuringly human at heart.
                    Godwalkers make friends and allies for all the normal
                    reasons anyone does. But they also need more protection than
                    most people, and they find it useful to have comrades--or
                    acolytes, or worshippers, or slaves--around to break taboo
                    for them, as in the Ascension group structure.
                </p>
                <p>
                    Godwalkers can also act as the wise mentor type, or they can
                    be the ambiguous, distant contact who is never fully
                    trusted. The Merchant makes a particularly good choice for
                    the second type. He might be dealing with you now, but
                    tomorrow he could sell your location to your worst foe. The
                    Savage, too, has a double-edged nature that means you might
                    seek him out for aid, only to find he demands more than you
                    can cope with.
                </p>
                <p>
                    On the other hand, godwalkers also often have Grand Plans:
                    dominating society, ousting clergy, the kinds of schemes
                    dukes and lords frequently frustrate. Godwalkers make
                    perfect enemies. They're frightening and more powerful than
                    you, but they've also got crucial weaknesses you can
                    exploit. If nothing else, they're still mortal humans, and
                    they always have rivals.
                </p>
                <p>
                    Assumption is also an interesting situation. What happens if
                    you meet the godwalker you're trying to assume and find you
                    like him? After all, you both may share a similar ideology.
                </p>
                <p className="italic text-stone-500">
                    Godwalkers are both rare and awe-inspiring. They tend to
                    have ripple motifs: minor events you notice whenever the
                    godwalker is around, Statospheric signs of their passing
                    noticed by the alert. The Two-Faced Man godwalker might be
                    associated with the scent of roses. When you first meet him,
                    posing as a friend, the smell is pleasant--but when his
                    plans come to fruition and you find yourself standing over
                    the dead body of your lover, the cloying scent of rotting
                    roses hangs heavy in the air.
                </p>
            </div>

            {/* ========================================================== */}
            {/* SECTION: ASCENSION */}
            {/* ========================================================== */}
            <div className="space-y-12 max-w-4xl mx-auto border-t border-black pt-12">
                <div className="border-l-4 border-black pl-4">
                    <span className="font-mono text-xs font-bold text-stone-500 uppercase tracking-wider block">
                        SECTION 14.3 // THE HEAVENLY LADDERS
                    </span>
                    <h2 className="font-serif text-2xl font-black text-black uppercase tracking-tight">
                        ASCENSION
                    </h2>
                    <p className="font-mono text-xs text-stone-600 uppercase">
                        THREE ROADS TO THE INVISIBLE CLERGY.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-serif text-xs">
                    <div className="bg-stone-50 p-5 border border-stone-200 space-y-3 text-justify">
                        <span className="font-mono text-[10px] text-stone-500 font-bold block uppercase">
                            [ ROAD 01 ] UNCONSCIOUS ASCENSION
                        </span>
                        <p className="leading-relaxed">
                            Happens when someone with no knowledge of the clergy
                            ascends. The lords of the occult underground believe
                            the Naked Goddess was an unconscious ascension--she
                            wasn't trying to do anything but live her life, and
                            yet up she went. Historically, this is by far the
                            most common method.
                        </p>
                        <p className="leading-relaxed">
                            Sometimes an archetype becomes so strong in the
                            collective unconscious that the Statosphere demands
                            a mortal soul to represent it, and the new clergy
                            member happens to best represent this at critical
                            mass. Or a clergy member no longer fulfills the
                            needs of his or her archetype and the cosmos boots
                            the old one to the House of Renunciation.
                        </p>
                        <p className="leading-relaxed">
                            The replacement is chosen based on a mixture of
                            life, personality, and exposure. The starving child
                            on a Red Cross poster is likely to ascend as the
                            Victim, as is the Mother who appeared on Oprah.
                            Repeated events include: the first human to kill
                            another becoming War, and the first woman to give
                            birth becoming the Mother. Cowboys and early silent
                            movie actors are also rumored. Today's
                            fifteen-minute celebrities slip off the public radar
                            quickly, severing ties to the public.
                        </p>
                    </div>

                    <div className="bg-stone-50 p-5 border border-stone-200 space-y-3 text-justify">
                        <span className="font-mono text-[10px] text-stone-500 font-bold block uppercase">
                            [ ROAD 02 ] CONSCIOUS ASCENSION
                        </span>
                        <p className="leading-relaxed">
                            Works only for unascended archetypes--human concepts
                            that have never before been widespread enough to
                            bring about an ascension. If the archetype already
                            exists, you must try godwalker ascension.
                        </p>
                        <p className="leading-relaxed">
                            Conscious ascension requires serious dedication.
                            Shape your life to fit that archetype (e.g. Girl
                            Next Door) without gaining magickal power. Spend
                            experience points on a Soul-based skill in "Avatar:
                            (your chosen role)." It sits there sucking points
                            until 99%. Put yourself over the edge to 100% with a
                            major symbolic action with the world's attention on
                            you.
                        </p>
                        <p className="leading-relaxed">
                            Example: A would-be Cyborg archetype might decide to
                            use bionic limbs of his own design to kill Lindsay
                            Wagner and Lee Majors, TV's "Six Million Dollar Man"
                            and "Bionic Woman", or win a gold medal.
                        </p>
                        <p className="leading-relaxed">
                            Supernatural events accompany ascension. The body
                            illuminates with bright white fire, and they vanish.
                            Environment is transformed: the Mystic Hermaphrodite
                            caused nearby objects to fuse and two nearby people
                            swapped gender.
                        </p>
                    </div>

                    <div className="bg-stone-50 p-5 border border-stone-200 space-y-3 text-justify">
                        <span className="font-mono text-[10px] text-stone-500 font-bold block uppercase">
                            [ ROAD 03 ] GODWALKER ASCENSION
                        </span>
                        <p className="leading-relaxed">
                            When being a godwalker isn't enough, you declare war
                            to join the clergy. Dermott Arkane, godwalker of the
                            Messenger, did this.
                        </p>
                        <p className="leading-relaxed">
                            Oust a clergy member with a symbolic act that goes
                            against the existing notion and establishes your
                            intended reinterpretation. For Arkane, this was
                            speaking to Alex Abel, causing him to fail
                            unconscious ascension, and empowering Arkane's role
                            as the Heisenberg Messenger of mass media
                            uncertainty and quicksilver rumors in the internet
                            age.
                        </p>
                        <p className="leading-relaxed">
                            Once you perform this, a long, drawn-out battle
                            begins. The clergy member cannot stomp you outright
                            because of your close link to the archetype.
                            Instead, it manipulates mortal agents into attacking
                            you.
                        </p>
                    </div>
                </div>
            </div>

            {/* GODWALKER DEFENSES, ATTACKS, FINAL BATTLE */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto border-t border-stone-200 pt-8 font-serif text-xs text-stone-800 leading-relaxed text-justify">
                <div className="space-y-3">
                    <h4 className="font-mono text-[10px] font-bold text-black uppercase tracking-wider border-b border-stone-300 pb-1">
                        GODWALKER DEFENSES
                    </h4>
                    <p>
                        Archetype-godwalker battles begin by preparing defenses.
                        Construct a mystical sanctum in a site of strength or a
                        site inimical to your archetype. A hacker Trickster
                        might construct a maze that is one huge computer. A
                        Pilgrim might build a floating fortress mid-ocean that
                        never stops moving. In your sanctum, magick and avatar
                        channels used against you suffer a shift of -5 to -30,
                        and physical attacks suffer half that shift.
                    </p>
                    <p>
                        A hacker Trickster could make the entrance to his maze a
                        single large door with a big sign that says "I'm In
                        Here" to symbolically baffle the archetype expecting a
                        trick. An urban Savage might establish a territory in
                        D.C. next to a high-tech area, marking the area with the
                        blood of other Savage avatars and burying the Strength
                        Tarot card under the sidewalk. Burying a victim alive
                        can provide a demon to animate your sanctum. Construct
                        dummy false images with blood and hair to redirect
                        scrying. Street gangs (Wolves or Ringtails) can help.
                    </p>
                </div>

                <div className="space-y-3">
                    <h4 className="font-mono text-[10px] font-bold text-black uppercase tracking-wider border-b border-stone-300 pb-1">
                        ARCHETYPE ATTACKS
                    </h4>
                    <p>
                        The archetype can send other avatars after you, shifting
                        probabilities to send troublesome dukes, cabals,
                        muggers, or IRS auditors. The clergy member's methods
                        often involve turning your own tools against you, or
                        getting you shot in the back.
                    </p>
                    <p>
                        Dermott Arkane suffered a barrage of messages from
                        personal columns, TV flickers, and graffiti detailing
                        his failings. An 18th century Executioner who keyed the
                        archetype to judicial murder became a victim of the
                        Terror. A Mother in the 1920s was blown up by a bomb in
                        an Easter egg. City beasts and beggars turn against the
                        Savage.
                    </p>
                    <p>
                        In response, establish your take in the popular mind via
                        mass media (supernatural teen-girl shows like{' '}
                        <em>Buffy</em>, <em>Sabrina</em>, <em>Charmed</em> might
                        be attempts to seize the Magus). Obtain items associated
                        with the archetype in mortal life to remind him of
                        mortality, weakening his ties. Living family and
                        descendants are effective weapons. Wear symbolic modern
                        gear: Arkane wears Nike sneakers to mirror the winged
                        sandals of Hermes, asserting Winged Victory and the
                        "JUST DO IT" slogan.
                    </p>
                </div>

                <div className="space-y-3">
                    <h4 className="font-mono text-[10px] font-bold text-black uppercase tracking-wider border-b border-stone-300 pb-1">
                        THE FINAL BATTLE
                    </h4>
                    <p>
                        The battle can last a week to twenty years. There's no
                        backing down. Then, the Statosphere bends itself to test
                        your total dedication. This is a matter of pure will.
                    </p>
                    <p>
                        If you fail, your Avatar skill drops to 98%, you lose
                        your Godwalker channel, and your archetype hates you.
                        Every avatar has a reason to take you down. You are
                        zealot and pariah, lucky to see your next birthday.
                    </p>
                    <p>
                        If you pass, you ascend--and a poor terrified soul falls
                        from the Statosphere into the House of Renunciation,
                        waking up cold and battered in a world that no longer
                        needs him. Someday, that might happen to you.
                    </p>
                </div>
            </div>

            {/* ========================================================== */}
            {/* PAGE FOOTER MARKER */}
            {/* ========================================================== */}
            <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-6">
                ASSUMPTION & ASCENSION REFERENCE DEPOSIT * CHAPTER FOURTEEN
                REPRODUCED VERBATIM
            </div>
        </div>
    )
}
