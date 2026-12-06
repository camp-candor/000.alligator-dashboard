import React from 'react'

const SigilHandOfGlory = () => (
    <svg
        className="w-10 h-10 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <path d="M12,24 C10,18 14,14 14,14 L16,8 L18,14 L20,6 L22,14 L24,8 L26,14 L28,18 C28,18 30,24 26,30 L20,34 L14,30 Z" />
        <circle cx="16" cy="6" r="1" fill="currentColor" />
        <circle cx="20" cy="4" r="1" fill="currentColor" />
        <circle cx="24" cy="6" r="1" fill="currentColor" />
    </svg>
)

const SigilGhostCamera = () => (
    <svg
        className="w-10 h-10 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <rect x="8" y="12" width="24" height="18" rx="2" />
        <circle cx="20" cy="21" r="6" />
        <circle cx="20" cy="21" r="2.5" fill="currentColor" />
        <rect x="12" y="8" width="6" height="4" />
    </svg>
)

const SigilSkeletonKey = () => (
    <svg
        className="w-10 h-10 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <circle cx="20" cy="12" r="6" />
        <circle cx="20" cy="12" r="2" />
        <line x1="20" y1="18" x2="20" y2="32" />
        <path d="M20,24 L26,24 M20,28 L24,28 M20,32 L26,32" />
    </svg>
)

export default function GmArtifactsView() {
    return (
        <div
            id="ua-gmartifacts-chapter"
            className="space-y-16 mt-24 border-t-8 border-black pt-20 bg-[#FAF8F5] p-6 md:p-12 relative select-text">
            {/* CHAPTER HEADER */}
            <div
                id="ua-gmartifacts-cover"
                className="border-4 border-double border-black p-8 text-center bg-[#FCFBF8] space-y-6 select-text">
                <div className="flex justify-center space-x-6 opacity-75">
                    <SigilHandOfGlory />
                    <SigilGhostCamera />
                    <SigilSkeletonKey />
                </div>

                <div className="space-y-3 py-4">
                    <span className="font-mono text-sm font-black tracking-[0.2em] text-stone-500 uppercase block">
                        CHAPTER TWENTY
                    </span>
                    <h1 className="font-serif text-4xl md:text-5xl font-black text-black uppercase tracking-tight leading-none">
                        GM ARTIFACTS
                    </h1>
                    <p className="font-mono text-[10px] uppercase text-stone-500 tracking-widest mt-2">
                        SIGNIFICANT AND MAJOR OBJECTS OF POWER * VERBATIM
                        COMPILATION
                    </p>
                </div>
            </div>

            {/* RENDERED PAGES: 294, 295, 296, 297 */}
            <div className="space-y-16">
                {/* ================= PAGE 294 ================= */}
                <div className="border border-stone-300 bg-white p-8 md:p-12 shadow-sm relative select-text">
                    <div className="absolute top-4 left-6 font-mono text-xs text-stone-400 font-bold">
                        308
                    </div>
                    <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 font-bold tracking-wider">
                        BOOK FOUR: FOR THE GAMEMASTER
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                        <div className="space-y-6">
                            <h2 className="font-serif text-2xl font-black text-black border-b-2 border-black pb-1 uppercase tracking-tight">
                                SIGNIFICANT ARTIFACTS
                            </h2>

                            <div className="space-y-4">
                                <h3 className="font-serif text-lg font-black text-stone-900 uppercase tracking-tight">
                                    HAND OF GLORY
                                </h3>
                                <p className="font-sans text-[10px] tracking-wide text-stone-600 uppercase font-black">
                                    Power: Significant
                                </p>
                                <div className="font-serif text-xs leading-relaxed text-justify text-stone-800 space-y-3">
                                    <p>
                                        <strong>Effect:</strong> Everyone in
                                        direct sight (except for the user) of a
                                        lit and burning Hand of Glory is lulled
                                        into a passive trance. Adepts subjected
                                        to a Hand's power get one chance to roll
                                        their Magick skill or lower to break
                                        free of the spell; everyone else
                                        succumbs automatically. They are unable
                                        to voluntarily move, speak, or even
                                        think, though they can slowly be led
                                        about or pushed around. This lasts as
                                        long as the Hand stays lit, and it stops
                                        if the beguiled viewer is physically
                                        injured. A given Hand is good for about
                                        15-20 minutes total. After the effect
                                        ends, any person so enchanted by the
                                        Hand has no recollection of the event.
                                        Furthermore, the Hand of Glory is only
                                        effective inside a building: its powers
                                        are useless beneath the open sky.
                                    </p>
                                    <p>
                                        <strong>Description:</strong> A Hand of
                                        Glory can only be made from the severed
                                        left hand of a hanged criminal. While
                                        the construction of this gruesome
                                        artifact is a closely guarded secret, it
                                        is known that the "recipe" also includes
                                        the following ingredients: nitre, salt,
                                        long peppers, fern, vervain, virgin wax,
                                        sesame, horse dung, and a mysterious
                                        powder called "zimat." (The dubious
                                        completeness of this list is the topic
                                        of hot debate.) These ingredients are
                                        combined into a hand-shaped candle of
                                        gruesome aspect, with a wick protruding
                                        from each finger. A brand-new Hand of
                                        Glory is good for about fifteen to
                                        twenty total minutes of use.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6 md:border-l md:border-stone-200 md:pl-8">
                            <div className="font-serif text-xs leading-relaxed text-justify text-stone-800 space-y-4">
                                <p className="italic bg-stone-50 p-3 border border-stone-200 text-stone-600 rounded">
                                    Creating a Hand of Glory is a ritual,
                                    meaning you have to find out{' '}
                                    <strong>how</strong> to make one before you
                                    can construct it--but it can be performed by
                                    anyone. In addition to the ingredients
                                    listed above (and any others the GM feels
                                    are appropriate) the spell requires five
                                    uninterrupted hours of attention and four
                                    significant charges.
                                </p>
                            </div>

                            <div className="space-y-4 pt-4 border-t border-stone-200">
                                <h3 className="font-serif text-lg font-black text-stone-900 uppercase tracking-tight">
                                    THE JESUS FISHES
                                </h3>
                                <p className="font-sans text-[10px] tracking-wide text-stone-600 uppercase font-black">
                                    Power: Significant
                                </p>
                                <div className="font-serif text-xs leading-relaxed text-justify text-stone-800 space-y-3">
                                    <p>
                                        <strong>Effect:</strong> A magickal
                                        Jesus Fish sticker protects the car to
                                        which it is attached. Anyone driving a
                                        car with a Jesus Fish on the back bumper
                                        (and it has to be on back, for some
                                        reason) gains a +20% to her Driving
                                        skill when trying to avoid a danger
                                        created by someone else. It won't help
                                        you jump the Snake River gorge, but if
                                        you're trying to stay on the road after
                                        some doofus sideswipes you with his RV,
                                        its power can help out quite a bit.
                                    </p>
                                    <p>
                                        The first occultist to recognize a
                                        magick Jesus Fish thought it was a short
                                        duration talisman because it quit
                                        working after about a week. However, in
                                        the intervening decades it's been
                                        discovered that they can be recharged if
                                        the car is left in any Christian church
                                        parking lot for the duration of an
                                        entire service. The driver doesn't have
                                        to be in the service, or in the car. You
                                        can park your Jesus Fished car, go get
                                        some donuts, or fornicate, or knock over
                                        a liquor store--whatever. As long as the
                                        car was there for the whole ceremony,
                                        it's charged up for the next week and
                                        protects you from bad drivers.
                                    </p>
                                    <p>
                                        <strong>Description:</strong> You know
                                        what a Jesus Fish looks like, right? The
                                        non-magickal kind, anyhow. They're
                                        everywhere, at least in the United
                                        States. They're small fish decals,
                                        usually chrome, that make a simple fish
                                        shape out of two crescents. Some
                                        Christians like to put them on their
                                        cars, to declare their affiliation--sort
                                        of like religious gang tags. Sometimes
                                        the word "Jesus" is contained within,
                                        sometimes not. Certain smartasses have
                                        adopted the design to add legs, often
                                        with the word "Darwin" spelled out on
                                        it.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-stone-200 mt-8 pt-4 flex justify-between font-mono text-[9px] text-stone-400">
                        <span>CHAPTER TWENTY: GM ARTIFACTS</span>
                        <span>PAGE 294</span>
                    </div>
                </div>

                {/* ================= PAGE 295 ================= */}
                <div className="border border-stone-300 bg-white p-8 md:p-12 shadow-sm relative select-text">
                    <div className="absolute top-4 left-6 font-mono text-xs text-stone-500 font-bold tracking-wider">
                        CHAPTER TWENTY: GM ARTIFACTS
                    </div>
                    <div className="absolute top-4 right-6 font-mono text-xs text-stone-400 font-bold">
                        295
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                        <div className="space-y-4 font-serif text-xs leading-relaxed text-justify text-stone-800">
                            <p>
                                No one's quite sure what adept started
                                enchanting them, or what his bag is, but at
                                least three magickal decals have been identified
                                for sure. They've been around since at least
                                1970. Theoretically, there could be thousands of
                                them out there, unidentified, on the cars of
                                unsuspecting Christians.
                            </p>
                            <p className="pl-4 border-l-2 border-stone-300 italic text-stone-600 bg-stone-50 py-2 pr-2">
                                (In fact, in one drunken stupor, Dirk Allen
                                babbled something about "the miracle of the
                                loaves and fishes, updated for the age of the
                                minivan!" He seemed to think that the power of
                                an activated Jesus Fish talisman could, under
                                the right circumstances, spread like a virus to
                                other, non-magickal Jesus Fishes. But then he
                                switched to babbling about Jennifer Lopez and
                                the mystic significance of "P. Diddy's" name
                                change, comparing it to that notorious cocksman
                                from the 1980s, The Artist Formerly Known As
                                Prince. Then he sang "When Doves Cry." When he
                                woke up, he didn't remember any of it.)
                            </p>
                            <p>
                                Ever since a reliable correspondent posted a
                                description of a Jesus Fish on the Mak Attax
                                mailing list, they've become highly sought in
                                both the Adept and Avatar scenes. (The
                                possibilities for counterfeiting have marginally
                                enriched a few dishonest mystical con artists.)
                                Dipsomancers want them to protect them while
                                they drive drunk and Entropomancers want them to
                                improve their odds during stupid driving tricks.
                                (Of course, the Jesus Fish would offer no
                                protection to an Entropomancer who was charging
                                up, and it's debatable whether a drunk driver
                                would be defended from the consequences of what
                                are, after all, his own bad decisions. But
                                people are generally pretty hazy on how the
                                thing works.)
                            </p>
                            <p>
                                The Mak Attax thread about Jesus Fishes went on
                                for quite a while, then died down when the
                                British Enigma machine got stolen. There was one
                                more post about it--a rather odd one. It came
                                from{' '}
                                <span className="underline font-mono">
                                    pinkumbrella@hotmail.com
                                </span>
                                , someone who had never posted before and who
                                has never posted since. It claimed that there
                                were also magickal "Darwin Fish" decorations.
                                Supposedly, the Darwin Fishes are mystically
                                linked to the "Darwin Awards" -- a yearly tongue
                                in cheek award given to someone who has ended
                                his own life through an act of mind-boggling
                                stupidity. (The idea is that the individual has
                                purified the gene pool by removing himself from
                                it.) According to pinkumbrella, the magickal
                                Darwin Fish curses the vehicle it adorns, so
                                that any driver who takes a stupid risk has
                                terrible luck and is likely to get badly injured
                                while driving foolishly.
                            </p>
                        </div>

                        <div className="space-y-6 md:border-l md:border-stone-200 md:pl-8">
                            <div className="space-y-4">
                                <h3 className="font-serif text-lg font-black text-stone-900 uppercase tracking-tight">
                                    DAS GARTEN BY REBEKAH KRZYNSKI
                                </h3>
                                <p className="font-sans text-[10px] tracking-wide text-stone-600 uppercase font-black">
                                    Power: Significant
                                </p>
                                <div className="font-serif text-xs leading-relaxed text-justify text-stone-800 space-y-3">
                                    <p>
                                        <strong>Effect:</strong> Reading this
                                        book is itself a spell, one that is
                                        automatically successful when the last
                                        word is read. When the spell is
                                        complete, the letters and words become
                                        animate and rush off the page. These
                                        letter-animals are immaterial but
                                        visible, and they rapidly skitter up the
                                        arms or legs of the reader, crawling
                                        over his body until they reach an
                                        aperture--mouth, nose, eyes, or ears.
                                        Then they crawl inside. Experiencing
                                        this invasion is a rank-4 Helplessness
                                        challenge.
                                    </p>
                                    <p>
                                        Once all the words have entered, the
                                        victim hears a woman's voice, speaking
                                        in his brain in archaic German or
                                        Polish. The voice is that of the book's
                                        author, Rebekah Krzynski, who has moved
                                        herself from the book into her new human
                                        "host."
                                    </p>
                                    <p>
                                        Krzynski was a powerful magus, and her
                                        long-term goals and plans are up to the
                                        GM. She created eight books of herself,
                                        two of which have been destroyed. Her
                                        plan was for eight people to read the
                                        books and become hosts to her spirit,
                                        which could switch between their bodies
                                        at will, seeing through their eyes and
                                        experiencing their sensations.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-stone-200 mt-8 pt-4 flex justify-between font-mono text-[9px] text-stone-400">
                        <span>CHAPTER TWENTY: GM ARTIFACTS</span>
                        <span>PAGE 295</span>
                    </div>
                </div>

                {/* ================= PAGE 296 ================= */}
                <div className="border border-stone-300 bg-white p-8 md:p-12 shadow-sm relative select-text">
                    <div className="absolute top-4 left-6 font-mono text-xs text-stone-400 font-bold">
                        296
                    </div>
                    <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 font-bold tracking-wider">
                        BOOK FOUR: FOR THE GAMEMASTER
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                        <div className="space-y-4 font-serif text-xs leading-relaxed text-justify text-stone-800">
                            <p>
                                Reading the book and absorbing part of
                                Krzynski's soul does not give her any control
                                over an individual, however: it lets her in, but
                                the reader is not possessed. The dead sorceress
                                can comment, cajole, and suggest courses of
                                actions, but she cannot compel--except with
                                threats. She can take over a body when it's
                                sleeping, but the native spirit awakens and
                                resumes control if Krzynski opens her eyes. She
                                can also create a terrible and distracting
                                psychic din.
                            </p>
                            <p>
                                Those are her threats, but she can also act
                                through magick. Rebekah has a skill of 75% in
                                some form of magick. (Individual GMs should
                                decide what type of magick is most appropriate.)
                                If her host is an adept and builds a charge (of
                                any type, from any school), Rebekah can use
                                those charges to cast spells--and she can steal
                                charges from her host without permission.
                            </p>
                            <p>
                                <strong>Description:</strong> This novel was
                                written in 1412 by a Polish Jewess who had
                                learned German from her father. (She didn't
                                learn it very well; the title should really be{' '}
                                <em>Der Garten</em>.) Rebekah Krzynski was
                                renowned throughout Krakow as a learned woman
                                and possessor of mystic wisdom, and her novel is
                                believed to be an elaborate allegory describing
                                different levels of magickal initiation and
                                comprehension. There has never been a mechanical
                                printing of <em>Das Garten</em>; all known
                                copies are hand-copied. There are rumors that
                                Krzynski wrote the novel in an elaborate code,
                                and that when its true meaning is unraveled, it
                                includes instructions for several powerful
                                rituals.
                            </p>

                            <div className="space-y-3 pt-4 border-t border-stone-200">
                                <h3 className="font-serif text-lg font-black text-stone-900 uppercase tracking-tight">
                                    THE GHOST OF A CAMERA
                                </h3>
                                <p className="font-sans text-[10px] tracking-wide text-stone-600 uppercase font-black">
                                    Power: Significant
                                </p>
                                <p>
                                    <strong>Effect:</strong> The ghost of a
                                    camera is materially imperceptible. It can
                                    only be perceived and manipulated astrally.
                                    If you can see astral objects and monsters
                                    (like thaumophages) you can see the camera
                                    ghost. People capable of astral projection
                                    can pick it up and manipulate it. To such
                                    people, it looks and feels like an old 1945
                                    Mercury II Model CX camera with flash.
                                </p>
                                <p>
                                    The camera serves as a one-way visual rift
                                    between the material and astral planes. An
                                    astral projector who looks through its
                                    viewfinder can see the material world as it
                                    would look from his astral perspective. Or,
                                    to put it another way, if a guy astral
                                    projects and looks at you in the shower with
                                    this gadget, he actually sees your naked
                                    flesh instead of just your aura, as he would
                                    normally. He can see the tiles and the water
                                    and the rest of the setting, which would be
                                    indistinct or completely imperceptible to a
                                    normal astral projector.
                                </p>
                                <p>
                                    Not only does the camera allow for this sort
                                    of voyeurism, it can also take pictures. One
                                    does not need to load it with film, because
                                    there's no such thing as astral film, as far
                                    as anyone knows. The camera ghost takes 36
                                    exposures on 35mm film, and these pictures
                                    can be printed in the physical world. To
                                    make this happen, the ghost camera must be
                                    superimposed on a real, physical camera of
                                    the same year, make and model, which is
                                    loaded with blank film. When these
                                    conditions are met, the images taken on the
                                    astral camera are transferred to the
                                    physical film, where they can be developed
                                    normally.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-6 md:border-l md:border-stone-200 md:pl-8">
                            <div className="font-serif text-xs leading-relaxed text-justify text-stone-800 space-y-3">
                                <p>
                                    (Interestingly, if the flash is used the
                                    picture appears just as it would if a normal
                                    flash photograph was taken from its
                                    perspective. However, no flash of light is
                                    perceived from the physical world.) This
                                    process empties the camera of images, and it
                                    is then ready to be used again.
                                </p>
                                <p>
                                    <strong>Description:</strong> This object is
                                    invisible, intangible and immaterial. There
                                    is some debate (among the two dozen or so
                                    people who know of its existence) as to
                                    whether it can properly be called an
                                    "object" at all. (Its current user, a member
                                    of the Sleepers named Valliyappan
                                    Vairamuthu, calls it a "stable astral
                                    wave-state pattern" and has likened it to a
                                    thought that does not need a mind to think
                                    it.)
                                </p>
                            </div>

                            <div className="space-y-4 pt-4 border-t border-stone-200">
                                <h3 className="font-serif text-lg font-black text-stone-900 uppercase tracking-tight">
                                    SKELETON KEYS
                                </h3>
                                <p className="font-sans text-[10px] tracking-wide text-stone-600 uppercase font-black">
                                    Power: Significant
                                </p>
                                <div className="font-serif text-xs leading-relaxed text-justify text-stone-800 space-y-3">
                                    <p>
                                        <strong>Effect:</strong> Skeleton keys
                                        can open any lock or fastener, be it a
                                        combination lock, gurney restraint,
                                        electronic keypad, Boy Scout knots,
                                        whatever.
                                    </p>
                                    <p>
                                        <strong>Description:</strong> Skeleton
                                        Keys are not rare artifacts by the
                                        standards of the occult underground,
                                        where skullduggery is a way of life.
                                    </p>
                                    <p>
                                        The ritual for creation is somewhat
                                        uncommon, but available for a price. The
                                        adept must begin with a key that he owns
                                        and has had in his possession for at
                                        least a month. He cannot know what the
                                        key is to or for; keys from junk shops
                                        are ideal. Using only his left hand, the
                                        adept must grease the key with the
                                        marrow of a thief, then wrap the key
                                        completely in black thread. It must then
                                        be buried for one month in the grave of
                                        a watchman, security guard, or
                                        policeman. The adept must urinate upon
                                        the buried key four times, once each
                                        week. After digging up the key at the
                                        end of the month, two significant
                                        charges must be expended (only one if
                                        the adept is an Entropomancer) and a
                                        roll made against the adept's Magick
                                        skill. Failure means the charges are
                                        lost and the burial procedure must be
                                        performed again, though the same key,
                                        marrow, and thread may be re-used for
                                        the new attempt.
                                    </p>
                                    <p>
                                        If successful, the threads covering the
                                        key change from black to bone-white. The
                                        Skeleton Key also seems to be cold to
                                        the touch. Skeleton Keys are limited
                                        artifacts, and can be used a number of
                                        times equal to the sum of the dice on
                                        the adept's Magick roll.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-stone-200 mt-8 pt-4 flex justify-between font-mono text-[9px] text-stone-400">
                        <span>CHAPTER TWENTY: GM ARTIFACTS</span>
                        <span>PAGE 296</span>
                    </div>
                </div>

                {/* ================= PAGE 297 ================= */}
                <div className="border border-stone-300 bg-white p-8 md:p-12 shadow-sm relative select-text">
                    <div className="absolute top-4 left-6 font-mono text-xs text-stone-500 font-bold tracking-wider">
                        CHAPTER TWENTY: GM ARTIFACTS
                    </div>
                    <div className="absolute top-4 right-6 font-mono text-xs text-stone-400 font-bold">
                        297
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                        <div className="space-y-4 font-serif text-xs leading-relaxed text-justify text-stone-800">
                            <p>
                                In addition, Skeleton Keys are quirky. When
                                trying to get "into" something--like a safe, a
                                car, or an office--a Skeleton Key does not work
                                if the holder has tried to open or seen another
                                person try to open the lock within the past
                                twelve hours. When trying to get "out of"
                                something--like handcuffs, a jail cell, or an
                                automobile trunk--the Skeleton Key is more
                                forgiving: it does not work if the lock or
                                restraining device has been tested within the
                                last minute. In either case, the Skeleton Key
                                must touch some part of the lock, knot, keyhole,
                                etc. to function. After the last charge on a
                                Skeleton Key is used, the white thread unwinds
                                and falls off the key, which no longer seems
                                cold to the touch.
                            </p>

                            <h2 className="font-serif text-2xl font-black text-black border-b-2 border-black pt-4 pb-1 uppercase tracking-tight">
                                MAJOR ARTIFACTS
                            </h2>

                            <div className="space-y-3">
                                <h3 className="font-serif text-lg font-black text-stone-900 uppercase tracking-tight">
                                    THE MAGIC BULLET
                                </h3>
                                <p className="font-sans text-[10px] tracking-wide text-stone-600 uppercase font-black">
                                    Power: Major
                                </p>
                                <p>
                                    <strong>Effect:</strong> This artifact
                                    contains powerful magick for assassins.
                                    Anyone wearing it who shoots at an
                                    unsuspecting target does so as if his or her
                                    skill was 30% higher.
                                </p>
                                <p>
                                    <strong>Description:</strong> There are
                                    countless theories about shadowy
                                    conspiracies that killed JFK; the theories
                                    proposed in the occult underground tend to
                                    be even more baroque and bizarre than those
                                    joked about in the mainstream. One of the
                                    more popular theories among adepts is that
                                    JFK was assassinated expressly to create an
                                    historic event whose significance could be
                                    manipulated to create a singularly powerful
                                    artifact: the magic bullet.
                                </p>
                                <p>
                                    While it's more likely that some
                                    enterprising adept simply took advantage of
                                    the situation (rather than engineering it),
                                    it's widely accepted that the bullet that
                                    killed JFK was stolen and transformed into a
                                    murderous talisman. It's not impressive to
                                    look at. The spent slug (still reputedly
                                    stained with the great man's blood) is
                                    enclosed in a featureless steel disk on a
                                    chain.
                                </p>
                            </div>

                            <div className="space-y-3 pt-4 border-t border-stone-200">
                                <h3 className="font-serif text-lg font-black text-stone-900 uppercase tracking-tight">
                                    THE WARSTONE
                                </h3>
                                <p className="font-sans text-[10px] tracking-wide text-stone-600 uppercase font-black">
                                    Power: Major
                                </p>
                                <p>
                                    <strong>Effect:</strong> As soon as it's
                                    touched, the warstone begins to exert
                                    influence over its holder. In the first
                                    place, any stress check the holder makes
                                    against Violence automatically succeeds.
                                    Furthermore, the holder gains a Hardened
                                    mark against Violence every day she owns the
                                    warstone, until all ten spots are filled.
                                </p>
                                <p>
                                    The idea of violence is not just becoming
                                    more palatable, however; it is becoming
                                    desperately attractive. The holder's mind is
                                    filled with vivid images of triumph,
                                    conquest, and butchery. (This may require
                                    stress checks against Self or The Unnatural
                                    if the GM thinks it appropriate.) Violence
                                    becomes more seductive and attractive--every
                                    problem appears to be a Gordian knot that
                                    can only be cut by lashing out.
                                </p>
                                <p>
                                    Naturally, the warstone makes this option
                                    tactically easier, just as it becomes
                                    philosophically easier. Any attack made by
                                    the possessor of the warstone has a +10%
                                    skill bonus for each Hardened mark she has
                                    in the Violence category.
                                </p>
                                <p>
                                    <strong>Description:</strong> One of the
                                    first archetypes to ascend to the Invisible
                                    Clergy was the Warrior. Many theorists
                                    believe this happened the first time a human
                                    used a weapon to kill a rival. That weapon
                                    was a rock on a cord. While the cord rotted
                                    away long ago, the rock remains, and it has
                                    power. It's not much to look at--a chunk of
                                    granite about the size of a fist with a dry,
                                    brown stain on one side. Anyone who holds
                                    it, however, has the blessing of the
                                    Warrior.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-6 md:border-l md:border-stone-200 md:pl-8">
                            <div className="space-y-4">
                                <h3 className="font-serif text-lg font-black text-stone-900 uppercase tracking-tight">
                                    THE NAKED GODDESS TAPE
                                </h3>
                                <p className="font-sans text-[10px] tracking-wide text-stone-600 uppercase font-black">
                                    Power: Major
                                </p>
                                <div className="font-serif text-xs leading-relaxed text-justify text-stone-800 space-y-3">
                                    <p>
                                        <strong>Effect:</strong> Any adept who
                                        even hears about the tape's existence
                                        becomes curious. Even the most
                                        intrinsically phlegmatic, blase, and
                                        apathetic adept can't help but be
                                        intrigued.
                                    </p>
                                    <p>
                                        Any adept who just sees the tape--not
                                        who watches it, but who simply glimpses
                                        its plain black plastic shell--wants it.
                                        Badly. In fact, this yearning is so
                                        great that it requires a great deal of
                                        willpower to resist taking it (or trying
                                        to). Any adept who doesn't try to get
                                        the tape after laying eyes upon it has
                                        to make a stress check against a rank-10
                                        Helplessness challenge. ("If only I had
                                        that tape, I'd understand everything!")
                                    </p>
                                    <p>
                                        Anyone who watches the recording on the
                                        tape for the first time permanently gets
                                        +10% in a skill such as Magick Lore or
                                        Invisible Clergy Lore (player's choice),
                                        reflecting a new awareness of the
                                        cosmos. The viewer also gains the skill
                                        Create Desire at 30%. This is a magickal
                                        skill (but not a school; gaining this
                                        ability in addition to a "normal" magick
                                        skill doesn't drive you crazy) that has
                                        only one function: you can make people
                                        want things. When you use the skill, you
                                        can implant the suggestion in someone's
                                        head that they simply must have
                                        something (or somebody). The suggestion
                                        lasts until satisfied or resisted. They
                                        can resist this urge (using that pesky
                                        free will) but it's a rank-10 Isolation
                                        stress test. Once they make that
                                        challenge (pass or fail) the urge is
                                        pretty much mastered--still present, but
                                        gradually fading. On the other hand, if
                                        they obtain the object then they guard
                                        it obsessively. Losing it is a rank-5
                                        Isolation test.
                                    </p>
                                    <p>
                                        Like many magick abilities, this one has
                                        to be charged up before it can be used.
                                        It's charged by watching the master
                                        tape. The skill can be increased, but in
                                        order to spend experience points on it
                                        you have to watch the master tape. So if
                                        someone steals it--not unlikely, given
                                        its power to attract attention--you
                                        won't be able to use or improve your
                                        Create Desire skill any longer.
                                    </p>
                                    <p>
                                        Duplicates of the Naked Goddess tape
                                        have (of course) been made. Just seeing
                                        the duplicate videotape (but not
                                        watching the recording on it) has no
                                        effect. Watching the recording, however,
                                        does two things. First, it makes any
                                        adept watching it desire the master
                                        recording, with a rank-4 Helplessness
                                        check if the urge is resisted. Second,
                                        it works (on anyone) like a low-watt
                                        version of the master tape in that it
                                        grants skill points to Magick Lore or
                                        Invisible Clergy Lore or something
                                        similar. But instead of granting +10% to
                                        such a skill as the master recording
                                        does, duplicates of the Naked Goddess
                                        tape grant no more than +5% and most
                                        grant less, depending on how close to
                                        the original the dub is.
                                        First-generation copies--that is, copies
                                        made directly from the original--grant
                                        +5%. Second-generation copies--a copy
                                        made from a first-generation copy--grant
                                        4%. And so on, with each generation
                                        dropping an additional 1%.
                                        Sixth-generation (and worse) copies are
                                        so lousy that they're worthless to
                                        anyone and won't even trigger the
                                        I-want-the-master-copy effect.
                                    </p>
                                    <p>
                                        Watching multiple copies of the
                                        tape--original or duplicates--does not
                                        grant any cumulative effect, and neither
                                        does watching the same tape multiple
                                        times. You can only gain the bonus to
                                        your Magick Lore/Invisible Clergy
                                        Lore/whatever skill the very first time
                                        you watch the tape, even if you watch a
                                        better copy (or the original) later on.
                                        However, you can still gain the Create
                                        Desire skill by watching the original if
                                        you've seen duplicates before. (No, you
                                        cannot recharge/improve your Create
                                        Desire skill with a duplicate tape.)
                                    </p>
                                    <p>
                                        <strong>Description:</strong> When the
                                        Naked Goddess ascended to the Invisible
                                        Clergy, she was the first to do so in
                                        front of a video camera. Naturally, the
                                        master recording of this event has
                                        created a great deal of interest in the
                                        occult community. Supernaturally, it
                                        does so as well.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-stone-200 mt-8 pt-4 flex justify-between font-mono text-[9px] text-stone-400">
                        <span>CHAPTER TWENTY: GM ARTIFACTS</span>
                        <span>PAGE 297</span>
                    </div>
                </div>
            </div>

            {/* PAGE FOOTER MARKER */}
            <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-6">
                CHAPTER TWENTY * BOOK FOUR FOR THE GAMEMASTER VERBATIM COPY
            </div>
        </div>
    )
}
