import React from 'react'

const SigilDemonSpirals = () => (
    <svg
        className="w-10 h-10 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <path d="M20,20 C24,14 30,12 30,16 C30,22 10,18 10,24 C10,28 16,30 20,20 Z" />
        <circle cx="20" cy="20" r="1.5" fill="currentColor" />
        <path d="M6,6 L12,12 M34,34 L28,28" strokeDasharray="1,1" />
    </svg>
)

const SigilEntropicVoid = () => (
    <svg
        className="w-10 h-10 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <circle cx="20" cy="20" r="10" strokeDasharray="3,3" />
        <path d="M12,20 L28,20 M20,12 L20,28" />
        <circle cx="20" cy="20" r="4" fill="currentColor" />
    </svg>
)

const SigilRevenantBones = () => (
    <svg
        className="w-10 h-10 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <line x1="20" y1="6" x2="20" y2="34" />
        <path d="M14,12 L26,12 M12,18 L28,18 M14,24 L26,24 M16,30 L24,30" />
        <circle cx="20" cy="6" r="2.5" fill="currentColor" />
    </svg>
)

export default function TheUnnaturalView() {
    return (
        <div
            id="ua-unnatural-chapter"
            className="space-y-16 mt-24 border-t-8 border-black pt-20 bg-[#FAF8F5] p-6 md:p-12 relative select-text">
            {/* CHAPTER HEADER */}
            <div
                id="ua-unnatural-cover"
                className="border-4 border-double border-black p-8 text-center bg-[#FCFBF8] space-y-6 select-text">
                <div className="flex justify-center space-x-6 opacity-75">
                    <SigilDemonSpirals />
                    <SigilEntropicVoid />
                    <SigilRevenantBones />
                </div>

                <div className="space-y-3 py-4">
                    <span className="font-mono text-sm font-black tracking-[0.2em] text-stone-500 uppercase block">
                        CHAPTER TWENTY-ONE
                    </span>
                    <h1 className="font-serif text-4xl md:text-5xl font-black text-black uppercase tracking-tight leading-none">
                        THE UNNATURAL
                    </h1>
                    <p className="font-mono text-[10px] uppercase text-stone-500 tracking-widest mt-2">
                        PHENOMENA, BEINGS, AND THE ENTITIES OF ENTROPY *
                        VERBATIM SCRIPTS
                    </p>
                </div>
            </div>

            <div className="space-y-16 select-text">
                {/* ================= PAGE 298 ================= */}
                <div className="border border-stone-300 bg-white p-8 md:p-12 shadow-sm relative">
                    <div className="absolute top-4 left-6 font-mono text-xs text-stone-400 font-bold">
                        298
                    </div>
                    <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 font-bold tracking-wider">
                        BOOK FOUR: FOR THE GAMEMASTER
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                        <div className="space-y-4 font-serif text-xs leading-relaxed text-justify text-stone-800">
                            <p className="first-letter:float-left first-letter:text-5xl first-letter:font-black first-letter:mr-2 first-letter:font-serif first-letter:text-black">
                                The unnatural is what you get when the conflict
                                between entropy and order is infused with
                                magickal energy. Magick is naturally drawn
                                towards this cosmic conflict and inflames it,
                                but also modulates it in strange ways. Sometimes
                                magick favors order--but usually, it sides with
                                entropy. What it does not do is respect the{' '}
                                <em>status quo</em>. The unnatural is usually
                                entropic because human societies have long held
                                magick to be a destructive, evil force. So, it
                                tends towards that direction when left to its
                                own devices.
                            </p>
                            <p>
                                Manifestations of the unnatural vary wildly.
                                Adept magick is a manifestation of the
                                unnatural, as is discussed in the magick
                                chapter. This chapter concerns other
                                manifestations, divided into two broad
                                categories: phenomena and beings.
                            </p>
                            <p>
                                In brief, <strong>unnatural phenomena</strong>{' '}
                                are incidents or periods of time in which
                                natural laws are altered or circumvented in some
                                fashion but which are not the direct, intended
                                result of an individual person. In other words,
                                they don't happen because someone specifically
                                wants or desires them to; like the weather, they
                                just happen, often as a side-effect to
                                deliberate unnatural activities such as adept
                                magick. <strong>Unnatural beings</strong> are
                                beings whose very existence is reliant on the
                                unnatural--beings who could commonly be called
                                ghosts or monsters, for example.
                            </p>
                        </div>

                        <div className="space-y-4 md:border-l md:border-stone-200 md:pl-8 font-serif text-xs leading-relaxed text-justify text-stone-800">
                            <h2 className="font-serif text-xl font-black text-black uppercase border-b border-black pb-1">
                                UNNATURAL PHENOMENA
                            </h2>
                            <p>
                                The range of unnatural phenomena can encompass
                                most any unnatural event that is not the
                                intended result of the conscious choice of a
                                being. (An adept's magick-working is not an
                                unnatural phenomenon in this sense because it is
                                a specific, controllable, repeatable result.)
                                Unnatural phenomena usually <em>indirectly</em>{' '}
                                occur in the vicinity of unnatural beings or
                                people affected by them--or just people who use
                                magick, for that matter--but they're like
                                ripples in a pond. No matter what or who the
                                person or being indirectly responsible for the
                                phenomena might be, they generally can't control
                                whether or not unnatural phenomena result or
                                what form they take. (The GM does.)
                            </p>
                            <p>
                                Three levels of unnatural phenomena exist, just
                                as in schools of magick: minor, significant, and
                                major. Examples of five phenomena for each level
                                are given in the following sections, but the GM
                                is welcome to create more for future use or
                                improvise tailor-made phenomena on the spot.
                            </p>
                            <p>
                                There are few rules governing whether or not
                                unnatural phenomena occur as a result of a given
                                action or situation. They are dramatic devices
                                for storytelling, to add color and drama to the
                                plot and in some cases to serve as clues for the
                                PCs to follow. They also provide repercussions
                                to the use of magick--every time an adept does a
                                magick-working, there's a chance that some
                                unnatural phenomenon occurs, drawing attention
                                and making things difficult.
                            </p>

                            <h3 className="font-sans font-bold text-stone-900 uppercase tracking-wider text-[10px] pt-2">
                                CAUSES OF UNNATURAL PHENOMENA
                            </h3>
                            <p>
                                The following are suggested causes of unnatural
                                phenomena. These triggers should be used by the
                                GM to serve the narrative--to make the story
                                more exciting, or strange, or whatever is
                                needed. None of these triggers cause an
                                unnatural phenomenon automatically, every time
                                the trigger occurs. They are entirely at the
                                GM's discretion to use or ignore on a
                                case-by-case basis.
                            </p>
                        </div>
                    </div>

                    <div className="border-t border-stone-200 mt-8 pt-4 flex justify-between font-mono text-[9px] text-stone-400">
                        <span>CHAPTER TWENTY-ONE: THE UNNATURAL</span>
                        <span>PAGE 298</span>
                    </div>
                </div>

                {/* ================= PAGE 299 ================= */}
                <div className="border border-stone-300 bg-white p-8 md:p-12 shadow-sm relative">
                    <div className="absolute top-4 left-6 font-mono text-xs text-stone-500 font-bold tracking-wider">
                        CHAPTER TWENTY-ONE: THE UNNATURAL
                    </div>
                    <div className="absolute top-4 right-6 font-mono text-xs text-stone-400 font-bold">
                        299
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                        <div className="space-y-4 font-serif text-xs leading-relaxed text-justify text-stone-800">
                            <p className="italic text-stone-600 bg-stone-50 p-3 border border-stone-200">
                                If the GM believes such a decision should be
                                left to the dice, here's a quick rule of thumb.
                                In the following descriptions, the unnatural
                                phenomena resulting from these triggers are
                                described as being things that{' '}
                                <strong>either could occur</strong>,{' '}
                                <strong>are likely to occur</strong>, or that{' '}
                                <strong>are very likely to occur</strong>. You
                                can make a roll on percentile dice each time one
                                of these triggers pops up, with the chance of
                                occurrence either 25%, 50%, or 75%, depending on
                                which stage of probability is noted.{' '}
                                <em>
                                    Could is 25%, likely is 50%, very likely is
                                    75%.
                                </em>{' '}
                                If you feel you should roll this, you don't have
                                to roll it every time--maybe just when you feel
                                like a surprise. After all, if you have these
                                phenomena popping up all the time, they cease to
                                seem unnatural; they're just annoying.
                            </p>

                            <h4 className="font-sans font-bold text-black uppercase tracking-wider text-[10px] border-b border-stone-200 pb-1">
                                ADEPT MAGICK-WORKING
                            </h4>
                            <ul className="list-disc pl-4 space-y-1.5">
                                <li>
                                    If an adept spends a minor charge in a
                                    magick-working, a minor unnatural phenomenon{' '}
                                    <strong>could occur</strong> within a radius
                                    of a number of feet equal to the adept's
                                    Soul stat.
                                </li>
                                <li>
                                    If an adept spends a significant charge in a
                                    magick-working, a significant unnatural
                                    phenomenon is{' '}
                                    <strong>likely to occur</strong> within a
                                    radius of a number of yards equal to the
                                    adept's Soul stat. (Alternately, up to 10
                                    minor unnatural phenomena could occur
                                    instead.)
                                </li>
                                <li>
                                    If an adept spends a major charge in a
                                    magick-working, a major unnatural phenomenon
                                    is <strong>very likely to occur</strong>{' '}
                                    within a radius of a number of miles equal
                                    to the tens digit of an adept's Soul stat.
                                    (Alternately, up to 10 significant phenomena
                                    or up to 100 minor unnatural phenomena could
                                    occur instead, or some mixture of the two.)
                                </li>
                            </ul>

                            <h4 className="font-sans font-bold text-black uppercase tracking-wider text-[10px] border-b border-stone-200 pb-1">
                                ARTIFACTS
                            </h4>
                            <ul className="list-disc pl-4 space-y-1.5">
                                <li>
                                    Minor unnatural phenomena{' '}
                                    <strong>could occur</strong> as often as
                                    once every couple weeks in the immediate
                                    vicinity of a minor artifact.
                                </li>
                                <li>
                                    Significant unnatural phenomena are{' '}
                                    <strong>likely to occur</strong> as often as
                                    once a season in the immediate vicinity of a
                                    significant artifact.
                                </li>
                                <li>
                                    Major unnatural phenomena are{' '}
                                    <strong>very likely to occur</strong> as
                                    often as once every two to three years in
                                    the immediate vicinity of a major artifact.
                                </li>
                            </ul>

                            <h4 className="font-sans font-bold text-black uppercase tracking-wider text-[10px] border-b border-stone-200 pb-1">
                                UNNATURAL BEINGS
                            </h4>
                            <ul className="list-disc pl-4 space-y-1.5">
                                <li>
                                    Minor unnatural phenomena{' '}
                                    <strong>could occur</strong> as often as
                                    once every few hours in the immediate
                                    vicinity of a minor unnatural being.
                                </li>
                                <li>
                                    Significant unnatural phenomena are{' '}
                                    <strong>likely to occur</strong> as often as
                                    once a week in the immediate vicinity of a
                                    significant unnatural being.
                                </li>
                                <li>
                                    Major unnatural phenomena are{' '}
                                    <strong>very likely to occur</strong> as
                                    often as once a season in the immediate
                                    vicinity of a major unnatural being.
                                </li>
                            </ul>
                        </div>

                        <div className="space-y-4 md:border-l md:border-stone-200 md:pl-8 font-serif text-xs leading-relaxed text-justify text-stone-800">
                            <h3 className="font-serif text-lg font-black text-stone-900 uppercase tracking-tight border-b-2 border-black pb-1">
                                MINOR UNNATURAL PHENOMENA
                            </h3>
                            <p>
                                These are phenomena that are purely
                                environmental, and that do not in themselves
                                affect humans. They can be perceived or
                                experienced by humans, but they do not work
                                directly on the human body and they occur
                                whether anyone is around to perceive them or
                                not. They rarely last more than a few seconds or
                                minutes.
                            </p>
                            <div className="space-y-3">
                                <p>
                                    <strong>Cold Spot.</strong> A cold spot is a
                                    stable, three-dimensional area of air that
                                    is noticeably colder than its
                                    surroundings--perhaps 10 deg-20 deg colder
                                    or more. Cold spots typically exist in a
                                    single contiguous area, and are roughly a
                                    few feet in diameter. Thermometers placed
                                    within them register the difference in
                                    temperature, as does thermal imaging
                                    equipment. They rarely persist for more than
                                    a few minutes or hours, but if their trigger
                                    remains in or returns to the vicinity, cold
                                    spots tend to recur in the exact same
                                    location as before.
                                </p>
                                <p>
                                    <strong>Sensory Stimuli, Minor.</strong>{' '}
                                    This can be any of a variety of seeming
                                    hallucinations: strange rappings or
                                    footsteps, blurry suggestions of a presence,
                                    unpleasant smells, footprints appearing in
                                    carpet, and so on. Often these come in
                                    cycles, with different stimuli occurring in
                                    a random, sporadic sequence.
                                </p>
                                <p>
                                    <strong>Spontaneous Moisture.</strong> A
                                    patch or rivulet of damp wetness appears on
                                    a surface with no explanation. Maybe it's
                                    just water--or perhaps musty/moldy/smelly
                                    water--or it could be blood, milk, seawater,
                                    or something else altogether. In some cases,
                                    the location of the moisture might be
                                    relevant to the nature of the location--such
                                    as tears or blood from a statue or
                                    painting's eyes, or seawater footprints on a
                                    boat.
                                </p>
                                <p>
                                    <strong>Technological Malfunction.</strong>{' '}
                                    Something goes wrong with a piece of
                                    technological equipment. It could be static
                                    on a telephone call, a car that won't start,
                                    a cordless drill that starts by itself,
                                    lights that turn themselves on and off, or
                                    weird voices on the radio.
                                </p>
                                <p>
                                    <strong>Telekinesis, Minor.</strong> Some
                                    small object inexplicably moves or is
                                    damaged, either in front of witnesses or
                                    while no one is looking. A plate falls from
                                    a shelf, a ball bounces down the stairs, or
                                    a mirror cracks down the middle.
                                </p>
                            </div>

                            <h3 className="font-serif text-lg font-black text-stone-900 uppercase tracking-tight border-b-2 border-black pb-1 pt-2">
                                SIGNIFICANT UNNATURAL PHENOMENA
                            </h3>
                            <p>
                                These are phenomena directed very specifically
                                at human beings--the magick behind them is
                                naturally drawn to the human body and mind.
                                Though most are brief, some could persist or
                                recur for hours or days.
                            </p>
                        </div>
                    </div>

                    <div className="border-t border-stone-200 mt-8 pt-4 flex justify-between font-mono text-[9px] text-stone-400">
                        <span>CHAPTER TWENTY-ONE: THE UNNATURAL</span>
                        <span>PAGE 299</span>
                    </div>
                </div>

                {/* ================= PAGE 300 ================= */}
                <div className="border border-stone-300 bg-white p-8 md:p-12 shadow-sm relative">
                    <div className="absolute top-4 left-6 font-mono text-xs text-stone-400 font-bold">
                        300
                    </div>
                    <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 font-bold tracking-wider">
                        BOOK FOUR: FOR THE GAMEMASTER
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                        <div className="space-y-4 font-serif text-xs leading-relaxed text-justify text-stone-800">
                            <div className="space-y-3">
                                <p>
                                    <strong>Missing Time.</strong> A person or
                                    group of people disappear from reality for a
                                    GM-determined period of minutes or hours,
                                    then return. They recall nothing of the
                                    period in which they were missing, and only
                                    realize that something has occurred when
                                    they notice the amount of time that has
                                    passed inexplicably. These people cannot be
                                    in the presence of others who do not
                                    experience the missing time phenomenon when
                                    it kicks in--they must be off on their own
                                    somewhere.
                                </p>
                                <p>
                                    <strong>
                                        Sensory Stimuli, Significant.
                                    </strong>{' '}
                                    Similar to the minor variety, but the
                                    stimuli are stronger and are for the benefit
                                    of witnesses. Full-body apparitions,
                                    tremendous booming sounds, coherent
                                    disembodied speech, being grappled or shoved
                                    by an invisible force, nausea-inducing
                                    odors, and other similar effects are all
                                    possible, and they are much more likely to
                                    occur in combination or consecutively for a
                                    somewhat longer period.
                                </p>
                                <p>
                                    <strong>Spontaneous Wounds.</strong> These
                                    are inexplicable but non-life-threatening
                                    injuries that occur to people in the
                                    vicinity. Examples range from scratches or
                                    cuts and slight bruising to broken bones and
                                    even stab wounds. In some cases, the wounds
                                    may be tied to the source of the phenomena,
                                    perhaps spelling out relevant words with
                                    cuts on someone's arm or leaving a
                                    distinctive wound of some sort.
                                </p>
                                <p>
                                    <strong>Telekinesis, Significant.</strong>{' '}
                                    Similar to the minor variety, but can affect
                                    more objects, larger objects, or result in
                                    more dramatic movement or damage. Examples
                                    could include stacking chairs on a table,
                                    sending a car off the road, destroying every
                                    plate in a kitchen, making a doll walk,
                                    lifting people off the ground and shaking
                                    them, altered weather effects--generally,
                                    very visible movement with no discernible
                                    cause.
                                </p>
                                <p>
                                    <strong>Visions.</strong> At the GM's
                                    discretion, one person in range of the
                                    trigger could have a vision of the
                                    triggering event. Someone in range of an
                                    adept casting a significant magick, for
                                    example, could suddenly witness the
                                    magick-working remotely, or perhaps see its
                                    effect on its target. The vision could be
                                    crystal-clear, or might manifest in some
                                    strange symbolic way. Visions do not predict
                                    the future--they are remote viewings of
                                    concurrent events.
                                </p>
                            </div>

                            <h3 className="font-serif text-lg font-black text-stone-900 uppercase tracking-tight border-b-2 border-black pb-1 pt-2">
                                MAJOR UNNATURAL PHENOMENA
                            </h3>
                            <p>
                                These phenomena are both rare and potent. They
                                result in severe effects on the people and the
                                environment in the vicinity of the trigger, and
                                should be used very sparingly. Unless stopped or
                                reversed through magickal means, they last
                                indefinitely. (The exception being major
                                telekinesis, which does something specific for a
                                certain period of time and then stops.)
                            </p>
                            <div className="space-y-3 text-stone-700">
                                <p>
                                    <strong>Death.</strong> Someone dies. The
                                    cause might be a heart attack, a coronary,
                                    or a stroke, or could be an inexplicable
                                    suicide or murder.
                                </p>
                                <p>
                                    <strong>Haunting.</strong> The soul of a
                                    dead person is seized from beyond the veil
                                    and attached against its will to a static
                                    location--preferably the soul of someone
                                    relevant now or in the past to that location
                                    or to the triggering event. If the trigger
                                    event involved someone's death, the haunting
                                    is almost certainly by the soul of the dead
                                    victim.
                                </p>
                                <p>
                                    <strong>Reality Erase.</strong> A person,
                                    event, item, or some other singularity
                                    relevant to the trigger event is erased from
                                    reality. Only people present at the trigger
                                    event for this phenomenon retain their
                                    memories of what was erased. Reality
                                    retroactively reforms itself around the
                                    absence, taking the path of least
                                    resistance. If your husband was erased, you
                                    married someone else instead and the man you
                                    originally married was never even born. If a
                                    sailing ship disappears, there is no record
                                    of its existence. Possessions on the bodies
                                    of those few people who still remember the
                                    old reality are likewise not revised even if
                                    they support the old reality--if your
                                    husband was erased but you still remember
                                    him, the photograph of him in your wallet is
                                    still there. His parents, who were not
                                    present at the trigger event, had another
                                    child altogether and have never met you
                                    before.
                                </p>
                                <p>
                                    <strong>Sensory Stimuli, Major.</strong>{' '}
                                    This is a completely immersive, credible
                                    hallucination indistinguishable from
                                    reality. Those affected might find
                                    themselves in the same location but a
                                    century earlier in time, or in the flaming
                                    pits of hell surrounded by the torment of
                                    the damned, or put through a surreal trial
                                    and terrifying (but illusory) execution by
                                    silent masked figures, or have a
                                    conversation with a mocking, impossibly
                                    knowledgeable double of themselves, or
                                    whatever bizarre situation seems
                                    appropriate. The experience should be
                                    relevant to the trigger event or the present
                                    circumstances in some way. At the GM's
                                    discretion, there could be permanent effects
                                    caused by the stimuli, such as injury or
                                    madness checks or new knowledge or even
                                    death.
                                </p>
                                <p>
                                    <strong>Telekinesis, Major.</strong>{' '}
                                    Anything physical goes. An earthquake, the
                                    collapse of a building, tornado, boiler
                                    explosion, a person torn apart by invisible
                                    claws, you name it.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4 md:border-l md:border-stone-200 md:pl-8 font-serif text-xs leading-relaxed text-justify text-stone-800">
                            <h2 className="font-serif text-xl font-black text-black uppercase border-b border-black pb-1">
                                UNNATURAL BEINGS
                            </h2>
                            <p>
                                Unnatural beings are entities whose entire
                                existence is due to the unnatural--they are not
                                the product of our planet's natural processes.
                                They are inherently magickal. There are many
                                different types of unnatural beings, with many
                                different goals and powers. Most of them have
                                little or no agenda besides self-preservation
                                and basic instinct. A sampling are profiled
                                here.
                            </p>
                            <p>
                                Note that, even more so than with unnatural
                                phenomena, most people never notice unnatural
                                beings, even if exposed to them. Some of these
                                beings are incorporeal and can't be seen; some
                                look human and blend in; and some are just
                                inherently skilled at avoiding detection. Those
                                that have corporeal bodies and are obviously
                                unnatural are also the rarest encountered.
                                Consequently, the people who see them usually
                                have two options: tell what they saw and be
                                relegated to the lunatic fringe, or keep quiet.
                            </p>

                            <h3 className="font-sans font-bold text-stone-950 uppercase tracking-wider text-[10px] border-b border-stone-200 pb-0.5">
                                ENTRY FORMAT
                            </h3>
                            <p>
                                Each unnatural being has its own entry. Entries
                                begin with a general description of the being
                                and what it does, followed by any special rules
                                or procedures governing their use in play, and
                                conclude with the being's game attributes in
                                this format:
                            </p>

                            <div className="bg-stone-50 p-3 border border-stone-200 space-y-1.5 font-mono text-[9px] text-stone-700">
                                <p className="font-bold text-black uppercase">
                                    NAME [POWER LEVEL]
                                </p>
                                <p className="italic">Pithy Summary</p>
                                <p>
                                    <strong>Points:</strong> (for the GM to
                                    divide among the being's stats)
                                </p>
                                <p>
                                    <strong>Body:</strong> (a range of minimum &
                                    maximum scores for that stat)
                                </p>
                                <p>
                                    <strong>Speed:</strong> (a range of minimum
                                    & maximum scores for that stat)
                                </p>
                                <p>
                                    <strong>Mind:</strong> (a range of minimum &
                                    maximum scores for that stat)
                                </p>
                                <p>
                                    <strong>Soul:</strong> (a range of minimum &
                                    maximum scores for that stat)
                                </p>
                            </div>

                            <h3 className="font-serif text-lg font-black text-stone-900 uppercase tracking-tight border-b-2 border-black pb-1 pt-2">
                                ASTRAL PARASITES
                            </h3>
                            <p>
                                These annoyances are psychic predators. They
                                have no corporeal form, dwelling entirely on the
                                astral plane which is their native home. From
                                there, however, they can latch onto living
                                humans and feed on them. Normally astral
                                parasites cannot perceive humans, but any human
                                who works magick is visible on the astral plane
                                every time he uses a magick charge. (Other
                                conditions can make this possible, too, such as
                                being in a magick-rich environment, using a
                                magick artifact, etc.) There aren't so many
                                astral parasites around that they latch onto you
                                whenever you cast a spell, but it can happen.
                                They can also be controlled by an adept and made
                                to latch onto a specific target.
                            </p>
                            <p>
                                If an astral parasite latches onto you, you lose
                                6 points of Soul every 24 hours thereafter. An
                                astral parasite leeches a number of Soul points
                                from its victim equal to the parasite's Body, at
                                which point it detaches and wanders off. (The
                                parasite's Soul does not increase; it converts
                                the energy into nourishment.) The Soul-based
                                skills of victims (including magick) are reduced
                                if necessary, to make sure they aren't higher
                                than the Soul stat.
                            </p>
                            <p>
                                If your Soul hits 10 or less, you go into a
                                coma. The parasite detaches and wanders off
                                looking for more food.
                            </p>
                        </div>
                    </div>

                    <div className="border-t border-stone-200 mt-8 pt-4 flex justify-between font-mono text-[9px] text-stone-400">
                        <span>CHAPTER TWENTY-ONE: THE UNNATURAL</span>
                        <span>PAGE 300</span>
                    </div>
                </div>

                {/* ================= PAGE 301 ================= */}
                <div className="border border-stone-300 bg-white p-8 md:p-12 shadow-sm relative">
                    <div className="absolute top-4 left-6 font-mono text-xs text-stone-500 font-bold tracking-wider">
                        CHAPTER TWENTY-ONE: THE UNNATURAL
                    </div>
                    <div className="absolute top-4 right-6 font-mono text-xs text-stone-400 font-bold">
                        301
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                        <div className="space-y-4 font-serif text-xs leading-relaxed text-justify text-stone-800">
                            <p>
                                Once you're free of an astral parasite, you
                                regain Soul back at a rate of one point per day.
                                If you went into a coma, you regain
                                consciousness when your Soul stat is back to 20
                                or higher. (Should you have less than 20
                                normally, the GM picks a level to reach.)
                            </p>
                            <p>
                                On the astral plane, parasites take any of a
                                variety of unpleasant forms. They are about the
                                size of a small dog, and usually have some
                                hideous combination of legs, wings, tendrils,
                                mouths, and so forth. They are not very
                                intelligent, but if confronted on the astral
                                plane they are vicious hand-to-hand or
                                (hand-to-tentacle) fighters.
                            </p>

                            <div className="bg-stone-50 p-4 border border-stone-200 font-mono text-[9px] text-stone-800 space-y-1">
                                <p className="font-bold text-red-800 uppercase">
                                    ASTRAL PARASITES [MINOR]
                                </p>
                                <p className="italic">
                                    Soul-Sucking Annoyances
                                </p>
                                <p>
                                    <strong>Points:</strong> 100 + a percentile
                                    roll (1-100)
                                </p>
                                <p>
                                    <strong>Body:</strong> 30-60
                                </p>
                                <p>
                                    <strong>Speed:</strong> 20-50
                                </p>
                                <p>
                                    <strong>Mind:</strong> 10-30
                                </p>
                                <p>
                                    <strong>Soul:</strong> 30-60
                                </p>
                            </div>

                            <h3 className="font-serif text-lg font-black text-stone-900 uppercase tracking-tight border-b-2 border-black pb-1 pt-2">
                                DEMONS
                            </h3>
                            <p>
                                Demons and their dealings are given their own
                                chapter, beginning on p. 220.
                            </p>

                            <div className="bg-stone-50 p-4 border border-stone-200 font-mono text-[9px] text-stone-800 space-y-1">
                                <p className="font-bold text-red-800 uppercase">
                                    DEMONS [MINOR]
                                </p>
                                <p className="italic">Desperate Souls</p>
                                <p>
                                    <strong>Points:</strong> 100 + a percentile
                                    roll (1-100)
                                </p>
                                <p>
                                    <strong>Body:</strong> 0
                                </p>
                                <p>
                                    <strong>Speed:</strong> 30-70
                                </p>
                                <p>
                                    <strong>Mind:</strong> 30-80
                                </p>
                                <p>
                                    <strong>Soul:</strong> 30-80
                                </p>
                                <p className="pt-2 font-sans font-black text-[8px] text-black uppercase">
                                    Notes:
                                </p>
                                <p className="text-stone-700 leading-snug">
                                    When a demon has possessed a host body, it
                                    has the host's Body and Speed scores but its
                                    own Mind and Soul scores. The demon can use
                                    the host's skills, but only at half their
                                    normal level. The demon also has the Body
                                    skill <em>Get Back Up</em> (described below)
                                    at a level equal to its host's Body score
                                    and can perform one random minor unnatural
                                    phenomenon per hour and one random
                                    significant unnatural phenomenon per day.
                                    The demon does not pick the phenomenon, it
                                    just forces some phenomenon to occur. Some
                                    demons may know a school of magick and/or
                                    one or more rituals.
                                </p>
                                <p className="pt-1 text-stone-700 leading-snug">
                                    <strong>Get Back Up:</strong> This gives you
                                    a chance to shrug off the debilitating
                                    effects of injury, poison, sickness, or what
                                    have you. You're still wounded, but instead
                                    of lying in bed moaning or lying on the
                                    ground bleeding, you're up and active with a
                                    pained look on your face. This is subject to
                                    the GM's discretion--if your back is broken
                                    in a car wreck, forget about it.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4 md:border-l md:border-stone-200 md:pl-8 font-serif text-xs leading-relaxed text-justify text-stone-800">
                            <h3 className="font-serif text-lg font-black text-stone-900 uppercase tracking-tight border-b-2 border-black pb-1">
                                ENTROPICS
                            </h3>
                            <p>
                                It's hard to explain Entropics. They have no
                                body. No one's determined that they're actually
                                intelligent. They can't physically harm you.
                                But, as one of their victims put it,{' '}
                                <em>
                                    "They try to kill you with your own hands."
                                </em>
                            </p>
                            <p>
                                Maybe it's simpler to explain what they do to
                                you. Suppose you came home one day and found
                                your beloved husband screwing your sister--right
                                there on the kitchen table. You turned and ran,
                                screaming, or maybe you fainted.
                            </p>
                            <p>
                                You confront him about it later, and he's
                                nervous and defensive and clearly upset--but he
                                denies it. He can offer proof that he was in the
                                office when it happened. (Though how did he know
                                when it was supposed to have happened when you
                                didn't tell him?) He's got witnesses. Besides,
                                your sister lives in Pasadena, a long plane
                                flight away.
                            </p>
                            <p>
                                Maybe you call your sister. She denies it
                                convincingly. How could you even think such a
                                thing? Have you been having marital problems?
                                Maybe your husband was with someone who just
                                looks like her. (Did she sound a little smug
                                saying that? She always was the pretty one.)
                            </p>
                            <p>
                                Slowly, you realize that it doesn't add up. You
                                know where you were at the time you "remember"
                                seeing them: you were actually dropping your
                                daughter off at soccer practice. Besides, the
                                suit he was wearing? That suit's at the
                                cleaners. You know this. You know it's
                                impossible to have seen what you saw. But the
                                memory of him... of her... his look of
                                ecstasy... her look of vindictive greed...
                                they're crystal clear in your mind. They're your
                                memories.
                            </p>
                            <p>
                                And they're false. (Your husband and sister have
                                the same false memories of the encounter as you,
                                so you're all wigging out.) They were planted by
                                an entropic, an incorporeal being of entropy.
                                Its nature is to unmake promises, to tear people
                                apart, to isolate and corrupt even the sense of
                                reality surrounding its victims. They retain
                                only enough order to stick to one unfortunate
                                target and those surrounding her.
                            </p>
                            <p>
                                Entropics are not intelligent, and they are not
                                subtle. They have an instinctive knowledge of
                                the fears and beliefs of their victim, and they
                                can create scenarios based on those fears and
                                plant them deep into both your memory and the
                                memories of those involved. While it seems to be
                                within their power to set up truly dangerous
                                false memories (for instance, confusing you
                                about which medicine to take or how much), they
                                concentrate instead on producing the greatest
                                amount of emotional misery and the quickest
                                payoff. They don't want you dead. They want you
                                to suffer--to the extent that they want
                                anything.
                            </p>
                        </div>
                    </div>

                    <div className="border-t border-stone-200 mt-8 pt-4 flex justify-between font-mono text-[9px] text-stone-400">
                        <span>CHAPTER TWENTY-ONE: THE UNNATURAL</span>
                        <span>PAGE 301</span>
                    </div>
                </div>

                {/* ================= PAGE 302 ================= */}
                <div className="border border-stone-300 bg-white p-8 md:p-12 shadow-sm relative">
                    <div className="absolute top-4 left-6 font-mono text-xs text-stone-400 font-bold">
                        302
                    </div>
                    <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 font-bold tracking-wider">
                        BOOK FOUR: FOR THE GAMEMASTER
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                        <div className="space-y-4 font-serif text-xs leading-relaxed text-justify text-stone-800">
                            <p>
                                Some theorists believe every human personality
                                has a self-destructive impulse, an "imp of the
                                perverse" that makes us walk dangerously close
                                to the edges of cliffs. It may simply be that
                                entropics serve as mirrors of that urge,
                                reflecting our darkest fears back at us in the
                                most convincing fashion. After all, if you can't
                                trust your own memories, what can you trust?
                            </p>
                            <p>
                                No one's sure how an entropic gets attached to
                                an individual life. Certainly exposure to the
                                supernatural makes one more vulnerable, but they
                                seem mostly attracted to people who are building
                                something. If you're the center of a cult, a
                                religion, or a philosophy, they see a big pile
                                of order that they can unmake into chaos.
                            </p>
                            <p>
                                It's also possible to use magick to sic one of
                                these on an enemy. If you can find the books
                                that describe the ritual (or a demon or fellow
                                adept who'll tell you), all it takes is a couple
                                of hours, some colored chalk, peyote, a cracked
                                mirror, a couple prisms, and the blood of a
                                freshly slaughtered black cat. (More
                                specifically, you need the type of peyote called{' '}
                                <em>Ariocarpus retusus</em>, known as{' '}
                                <em>tsuwiri</em> to the Huichol Indians of
                                Mexico. This is the "bad peyote" which brings
                                out bad thoughts and evil intentions. It's very
                                distinct from <em>hikuri</em> [
                                <em>Lophophora williamsii</em>], the good peyote
                                which gives pleasurable visions. The two types
                                appear almost identical, and the Huichol--who
                                are experts on the subject--are unlikely to give{' '}
                                <em>tsuwiri</em> to strangers. Or anyone, for
                                that matter.) Spend a significant charge (and
                                endure one hell of a bad trip yourself from the
                                peyote), make a successful roll against your
                                magick skill, and you can stick an entropic on
                                your enemy. If the roll fails, nothing happens
                                and you've wasted the components; but if you
                                roll a matched failure, the entropic latches
                                onto you instead.
                            </p>
                            <p>
                                It should be noted that putting an entropic on
                                someone in the occult underground is tantamount
                                to an open declaration of war. It's a risky
                                move, because entropics cause suffering, but no
                                physical or spiritual degradation (unlike the
                                less annoying astral parasites). As Dirk Allen
                                put it,{' '}
                                <em>
                                    "If someone comes after me with a knife, I'm
                                    going to throw a drink in his face and then
                                    do something else. If I just throw the
                                    drink, all I've done is ticked him off, see?
                                    Using an entropic is like throwing that
                                    drink."
                                </em>
                            </p>
                            <p>
                                Getting rid of an entropic is tricky. You can't
                                just blow them away, for one thing, because
                                they're incorporeal. An adept who spends a minor
                                charge and rolls a success can attach it to
                                herself instead of its current victim, but
                                that's a pretty big favor to ask. Alternately,
                                the adept can spend two significant charges,
                                roll a success, and make the entropic go away
                                entirely. (A failure means it stays stuck on the
                                target. A matched failure means it switches
                                focus to the adept trying to banish it. A
                                matched success means the adept can destroy it
                                permanently or stick it on anyone he wants. A
                                critical success means you can either kill it or
                                send it back to the person who sent it in the
                                first place, even if you don't know who that
                                is.)
                            </p>
                        </div>

                        <div className="space-y-4 md:border-l md:border-stone-200 md:pl-8 font-serif text-xs leading-relaxed text-justify text-stone-800">
                            <p>
                                There's also a special ritual for banishing
                                entropics, and anyone can perform it. However,
                                it's not quite as easy as spending a charge and
                                rolling the dice. For one thing, you have to
                                learn the ritual, and you can't just download
                                that sort of thing off the internet. You have to
                                get a silver mirror, colored chalk, peyote, a
                                flawless convex lens, and all the hair off a
                                live white cat. (You guessed it--for this you
                                need the <em>good</em> peyote. Luckily, it's
                                easier to get than the bad kind. At least, it's
                                easier to talk the Huichol into giving it to
                                you.) After about an hour-long ritual, even the
                                most mundane entropic victim appears in the
                                astral plane to confront his nemesis--who
                                appears, appropriately, as a mocking mirror
                                image of the victim. The entropic won't answer
                                questions. It just sends the worst experience it
                                can find at you, only this time it's a perfect
                                illusion in the present instead of in the
                                past--you face it in real time instead of
                                recalling it from earlier. If you can work your
                                way through it successfully and assimilate it
                                into your world-view, the entropic shrivels up
                                before your eyes. This is, of course, easier
                                said than done; the simplest way to pull this
                                feat off is to make a Soul check, rolling at
                                least as high as the entropic's Soul stat. If it
                                has a higher Soul than you do, you're pretty
                                much at its mercy.
                            </p>
                            <p>
                                Furthermore, even if you do ditch an entropic,
                                that doesn't mean the memories vanish. There's
                                no cure for those except the old standards
                                (time, booze, electroshock, concussions, and so
                                forth). Sure, you know the memories are fake.
                                But that may not offer a whole lot of comfort
                                when you're lying down next to your wife and can
                                clearly remember every second of her cutting
                                your eyelids off with a kitchen knife, laughing
                                all the while.
                            </p>

                            <div className="bg-stone-50 p-4 border border-stone-200 font-mono text-[9px] text-stone-800 space-y-1">
                                <p className="font-bold text-red-800 uppercase">
                                    ENTROPICS [SIGNIFICANT]
                                </p>
                                <p className="italic">
                                    Your worst fear recycled into memory
                                </p>
                                <p>
                                    <em>All entropics have the same stats.</em>
                                </p>
                                <p>
                                    <strong>Body:</strong> 0
                                </p>
                                <p>
                                    <strong>Speed:</strong> 0
                                </p>
                                <p>
                                    <strong>Mind:</strong> 0
                                </p>
                                <p>
                                    <strong>Soul:</strong> 70
                                </p>
                            </div>

                            <h3 className="font-serif text-lg font-black text-stone-900 uppercase tracking-tight border-b-2 border-black pb-1 pt-2">
                                GOLEMS
                            </h3>
                            <p>
                                First conceived by the Rabbi Akiba in the third
                                century A.D. and recorded in his book{' '}
                                <em>Sefer Yetzirah</em> ("The Book of
                                Creation"), the Golem is an independent
                                automaton constructed of clay and other inert
                                materials. It is brought to life by writing a
                                magickal word on a small slip of paper, which is
                                placed in its mouth. Golems may be of any form,
                                but the art to making them has been lost--except
                                by the golems themselves.
                            </p>
                            <p>
                                Golems have long been made in the guise of
                                humans as guardians and tireless servants, then
                                later as lovers and companions. The art of their
                                creation reached its height in the 1500s in
                                Spain. There, golems were created by the Zohar
                                sect, which soon came under the fires of the
                                Holy Inquisition.
                            </p>
                        </div>
                    </div>

                    <div className="border-t border-stone-200 mt-8 pt-4 flex justify-between font-mono text-[9px] text-stone-400">
                        <span>CHAPTER TWENTY-ONE: THE UNNATURAL</span>
                        <span>PAGE 302</span>
                    </div>
                </div>

                {/* ================= PAGE 303 ================= */}
                <div className="border border-stone-300 bg-white p-8 md:p-12 shadow-sm relative">
                    <div className="absolute top-4 left-6 font-mono text-xs text-stone-500 font-bold tracking-wider">
                        CHAPTER TWENTY-ONE: THE UNNATURAL
                    </div>
                    <div className="absolute top-4 right-6 font-mono text-xs text-stone-400 font-bold">
                        303
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                        <div className="space-y-4 font-serif text-xs leading-relaxed text-justify text-stone-800">
                            <p>
                                As far as is known, only one golem survived the
                                purge in Spain. Named Ein-Sof ("Without End"),
                                his last command from his creator was to
                                reproduce himself and when done, to defend his
                                master. Ein-Sof did what it was told by ripping
                                portions of his body away; through a primitive
                                parthenogenesis it was able to make a near-exact
                                duplicate of itself. This process took many
                                months and by the time Ein-Sof had completed it,
                                his master was long dead at the hands of the
                                Inquisition. Later, Ein-Sof and his twin were
                                discovered on their late masters' estate, which
                                was to be sold. Thought to be squatters, they
                                were told: "You can't stay here, go away."
                                Masterless, they did as they were told.
                            </p>
                            <p>
                                And so they have continued to this day,
                                following their remaining commands: "Duplicate.
                                Go away." One begets a second and they separate,
                                again and again. They follow those two commands
                                only as long as they aren't following any other
                                commands--and it's very easy to command a golem.
                                Anyone who addresses a golem with something
                                resembling an authoritative manner can control
                                them, even someone who doesn't know what the
                                golem really is. If a golem falls under some
                                sort of ongoing authority, the two primal
                                commands are likewise ignored. It is only when a
                                golem is fully emancipated that it returns to
                                the two original commands. Each golem can only
                                duplicate itself once, a months-long process
                                requiring peculiar clays, chemicals, and so
                                forth.
                            </p>
                            <p>
                                The golems created by the Zohar sect appear
                                completely human in all respects. They are
                                tireless, they do not have to eat (although they
                                can for the sake of appearances), they have no
                                need of air or water, and they are inhumanly
                                strong. The one thing they lack is a soul.
                            </p>
                            <p>
                                Each golem is different, owing to its
                                experiences and long lifespan (which technically
                                is infinite). Many live openly in human society,
                                working menial jobs tirelessly, repeating
                                pointless tasks for minimum wage because some
                                random human asked them to do something and it
                                turned into a job. Innocent comments like, "You
                                need work? I'll get you a job at the factory!"
                                are followed as if they were the sternest
                                commands--the golem takes the job and works it
                                forever. Many Golems mistaken for humans have
                                been unwittingly adopted by strong-willed
                                individuals whom they now consider their master.
                                Golems are overlooked in human society due to
                                their natural tendency to do what they are told
                                to do, especially by those with a strong force
                                of will.
                            </p>
                            <p>
                                Today, a typical golem holds a menial job and
                                lives in an apartment. He comes home from work
                                each day and stands inside the door until it's
                                time to go to work again. Some golems have even
                                gotten married, having met someone who
                                appreciates their complacency and willingness to
                                do as they're told. They are the silent bus
                                drivers, the expressionless grocery clerks, the
                                dull movie-ticket takers. They understand human
                                society well enough to get along, and they don't
                                volunteer their nature. They just try to fit in
                                and do what they're told.
                            </p>
                        </div>

                        <div className="space-y-4 md:border-l md:border-stone-200 md:pl-8 font-serif text-xs leading-relaxed text-justify text-stone-800">
                            <p>
                                Every golem is physically identical to Ein-Sof,
                                and so once seen they are very easy to spot.
                                Each golem appears to be a mildly ugly
                                Mediterranean man of large build with big liquid
                                eyes and a bow mouth. Their hair--which is
                                always worn slicked back--is black, and their
                                hands are huge and seem somewhat artificial
                                (like those of a burn victim after
                                reconstructive surgery). Their skin is extremely
                                smooth, and when wet takes on a waxy sheen. They
                                are good mimics, and if they are very old have
                                mastered the whole gamut of human facial
                                expressions, although their real understanding
                                of the emotions these expressions reflect is
                                limited. They learn the rules of interaction
                                invariably to obey and please the humans around
                                them, because to a golem, there is no other
                                motivation.
                            </p>
                            <p>
                                Most adepts love having golems around, for
                                obvious reasons. They tend to keep their golems
                                hidden away, though, so that no one else takes
                                control of them. Once a master-golem
                                relationship is formed, the golem is loyal to
                                his master unless someone with a higher Soul
                                score steps in. The "virgin" golem--that is, the
                                sole golem who has not yet reproduced
                                himself--is especially valuable, if it still
                                exists at all. An adept with the virgin golem
                                can, over time, gain as many golems as he likes
                                by taking control of each newly made golem and
                                having it create another virgin golem in turn.
                                (If a golem takes about four months to
                                reproduce, you could gain three new golems a
                                year. You never get the benefits of exponential
                                growth, only serial, but it's still not a bad
                                deal.)
                            </p>
                            <p>
                                How many golems are there in the world today?
                                Maybe just a few hundred, scattered hither and
                                yon. Many Golems die in the secret conflicts of
                                the Occult Underground--or die in more visible
                                wars, since they're such obedient soldiers.
                                Potentially, though, there could be millions of
                                golems. Somewhere out there.
                            </p>

                            <div className="bg-stone-50 p-4 border border-stone-200 font-mono text-[9px] text-stone-800 space-y-1">
                                <p className="font-bold text-red-800 uppercase">
                                    GOLEMS [SIGNIFICANT]
                                </p>
                                <p className="italic">
                                    Would you like fries with that?
                                </p>
                                <p>
                                    <em>All golems have the same stats.</em>
                                </p>
                                <p>
                                    <strong>Body:</strong> 150{' '}
                                    <span className="text-stone-500">
                                        (see p. 280, "Exceptional Skills")
                                    </span>
                                </p>
                                <p>
                                    <strong>Speed:</strong> 50
                                </p>
                                <p>
                                    <strong>Mind:</strong> 40
                                </p>
                                <p>
                                    <strong>Soul:</strong> 0
                                </p>
                            </div>

                            <h3 className="font-serif text-lg font-black text-stone-900 uppercase tracking-tight border-b-2 border-black pb-1 pt-2">
                                LYCANTHROPES
                            </h3>
                            <p>
                                Lycanthropes--such as werewolves--are a bizarre
                                by-product of demonic possession. The process by
                                which a lycanthrope is created is Byzantine and,
                                frankly, random. No one sets out deliberately to
                                become a lycanthrope, because no sane person
                                would want to be one. Their existence is a slap
                                in the face to reality itself, which does its
                                level best to make things right whenever one of
                                these cosmic aberrations comes along. The
                                process of becoming a lycanthrope begins with
                                demons.
                            </p>
                        </div>
                    </div>

                    <div className="border-t border-stone-200 mt-8 pt-4 flex justify-between font-mono text-[9px] text-stone-400">
                        <span>CHAPTER TWENTY-ONE: THE UNNATURAL</span>
                        <span>PAGE 303</span>
                    </div>
                </div>

                {/* ================= PAGE 304 ================= */}
                <div className="border border-stone-300 bg-white p-8 md:p-12 shadow-sm relative">
                    <div className="absolute top-4 left-6 font-mono text-xs text-stone-400 font-bold">
                        304
                    </div>
                    <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 font-bold tracking-wider">
                        BOOK FOUR: FOR THE GAMEMASTER
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                        <div className="space-y-4 font-serif text-xs leading-relaxed text-justify text-stone-800">
                            <p>
                                Demons are reality-junkie ghosts who want to
                                possess human beings, as explained in the Demons
                                chapter. Sometimes a demon has an urge that can
                                be gratified by creatures lower on the
                                evolutionary scale such as wolves, dogs,
                                pigeons, etc. Possessing an animal is
                                considerably easier than getting hold of a human
                                host, certainly, and some demons figure out how
                                to do it.
                            </p>
                            <p>
                                There are risks. If you possess a housecat,
                                you're trying to wedge a whole human mind into a
                                brain the size of a walnut. Extended animal
                                possession almost always results in the demon
                                losing large parts of its identity--skills,
                                memories, personality traits--to the point that
                                sometimes only the fleshy addiction that led
                                them to take the animal remains. These creatures
                                aren't lycanthropes. They're just possessed
                                animals.
                            </p>
                            <p>
                                Since possessed animals are often nasty, or just
                                weird, people sometimes hunt them down, or they
                                get sick, or they get preyed upon by something
                                farther up the food chain. When that happens,
                                sometimes the demon finally goes to its eternal
                                reward (or punishment). But not always.
                            </p>
                            <p>
                                Sometimes when a possessed animal dies, the
                                demon spirit and the animal spirit become
                                mated--intertwined. Animals don't have souls
                                (which is why the world doesn't look like a
                                giant pile of meat) but they do have spirits
                                (which is why they can still be influenced by
                                mental and emotional magick). Demons that
                                possess animals get dumber, but if they end up
                                merging with the animal's spirit, they can also
                                get a lot stronger.
                            </p>
                            <p>
                                When a hybrid spirit possesses a human host,
                                it's a lycanthrope--and this kicks off an
                                ungainly three-way struggle. The combatants are
                                the human, the demon, and the animal. A given
                                combatant controls the body for a number of
                                hours equal to the combatant's Soul score--with
                                the exception that the human combatant gets
                                control for days rather than hours. When that
                                comes to an end, all three combatants make a
                                Soul check; the one who rolls highest without
                                failing wins, and takes control of the body for
                                the next interval. (Matched successes trump
                                regular successes, and critical successes trump
                                all.)
                            </p>
                            <p>
                                When the human's in control, he's in human form
                                and he can't recall what went on while the demon
                                or the animal were in control--though he knows
                                he's been possessed. When the demon's in
                                control, he's in human form too, and he gets his
                                ya-yas out the way demons usually do. It's when
                                the animal takes over that things get really
                                weird.
                            </p>
                            <p>
                                When the animal spirit takes over, the
                                lycanthrope turns into an animal of whatever
                                type the animal spirit was when living. The host
                                body changes mass, organs, and so forth; a
                                300-pound man can turn into a chipmunk. Clothes
                                and other possessions simply disappear, and
                                reappear in place when the human or demon seizes
                                control. This may sound odd, but here's the rub:
                                the change is not a physical transformation with
                                bones snapping, muscles stretching, and so
                                forth. Instead, reality is rewritten to state
                                that there never was a human--just an animal.
                                Retroactively, there was no transformation at
                                all. The lycanthrope has always been an animal,
                                period. (By the way, significant unnatural
                                phenomena are likely to accompany
                                transformations to and from animal form.)
                            </p>
                        </div>

                        <div className="space-y-4 md:border-l md:border-stone-200 md:pl-8 font-serif text-xs leading-relaxed text-justify text-stone-800">
                            <p>
                                You see, animals have no concept of linear time.
                                Everything is "now" to them, even things they
                                remember in the past. Therefore, when a
                                lycanthrope changes into animal form, his past
                                changes as well. It's not just that he's a wolf
                                (or a raven or whatever): he always was a wolf.
                                The human body's parents don't remember him
                                being born; they remember there being a wolf, or
                                a really big dog, running around the
                                neighborhood instead. His wife doesn't remember
                                him saying "I do" because she never married him.
                                (If it helps you grasp the concept, this works
                                like the Entropomancer spell Edit the World,
                                only on a much larger scale.) Sometimes the
                                beast stays in control forever; such casualties
                                literally cannot be counted because no one ever
                                realizes that they even existed as human beings.
                            </p>
                            <p>
                                More frequently, the human (or even the demon)
                                regains control and turns the lycanthrope back
                                into human form. Now the universe snaps back to
                                its natural course. The human's parents remember
                                him, he reappears in photographs, and things are
                                back to normal. Except for this: anyone who saw
                                him in animal form now remembers seeing the man
                                instead. If the man was a were-raven, people
                                remember seeing him flying. If the man attacked
                                someone in wolf form then once he transforms
                                back, witnesses remember the man and the wounds
                                are those of a human attack. Reality always
                                snaps back along the path of least resistance,
                                so events change as little as
                                possible--resulting in some incongruous events.
                                For example, people who saw the raven
                                lycanthrope flying don't find it strange to have
                                seen a man fly until the next time they think
                                about it after the human has regained control.
                                If they had thought it really strange at the
                                moment they saw it, they might have done
                                something different than they did, and reality
                                would have had to work harder to rewrite itself.
                                Reality is fond of ungainly cop-outs. (At the
                                GM's discretion, this reality-snapping may be
                                intriguingly patchy.)
                            </p>
                            <p>
                                What do animal-form lycanthropes do with their
                                time? Whatever they want. Typically, they just
                                act like a normal animal. This could be a
                                problem, of course, if they're at work or
                                driving their car or what have you when the
                                change comes.
                            </p>
                            <p>
                                Much like clothing and possessions, injuries
                                also warp around transformations. Short of
                                death, the human and the animal form each retain
                                separate wound points and injuries. A woman with
                                a broken arm would transform into an uninjured
                                crow. If the crow lost an eye and then
                                transformed back into a woman, the woman still
                                has her broken arm but her eye is fine. Should
                                the woman die in either form, she's just
                                dead--and her corpse stays in whatever form it
                                was in when it died. (And no, silver bullets
                                don't have any special effect on lycanthropes.
                                They can be hurt by normal bullets, broken
                                bottles, car wrecks, and the flu just like
                                anyone else.)
                            </p>

                            <div className="bg-stone-50 p-4 border border-stone-200 font-mono text-[9px] text-stone-800 space-y-1">
                                <p className="font-bold text-red-800 uppercase">
                                    LYCANTHROPES [SIGNIFICANT]
                                </p>
                                <p className="italic">
                                    Trouble wears three faces.
                                </p>
                                <p>
                                    <strong>Points:</strong> 100 + a percentile
                                    roll (1-100)
                                </p>
                                <p>
                                    <strong>Body:</strong> 10-120{' '}
                                    <span className="text-stone-500">
                                        (see p. 280, "Exceptional Skills")
                                    </span>
                                </p>
                                <p>
                                    <strong>Speed:</strong> 10-120{' '}
                                    <span className="text-stone-500">
                                        (see p. 280, "Exceptional Skills")
                                    </span>
                                </p>
                                <p>
                                    <strong>Mind:</strong> 5
                                </p>
                                <p>
                                    <strong>Soul:</strong> 10-70
                                </p>
                                <p className="pt-2 font-sans font-black text-[8px] text-black uppercase">
                                    Note:
                                </p>
                                <p className="text-stone-700 leading-snug">
                                    You'll need to make a set of demon stats as
                                    well. The stats here are for the animal
                                    spirit and animal form.
                                </p>
                            </div>

                            <h3 className="font-serif text-lg font-black text-stone-900 uppercase tracking-tight border-b-2 border-black pb-1 pt-2">
                                NONENTITIES
                            </h3>
                            <p>
                                At one time or another, most people have
                                succumbed to solipsistic musings. "What if I'm
                                the only real person," they think, "and everyone
                                else is just a soulless android? How would I
                                ever know?" This feeling is especially acute in
                                cities, where you can pass by a hundred people
                                every day and never see any of them again.
                                People ride their buses in silence, walk
                                hurriedly down the street and never, ever make
                                eye contact. ("You'll just provoke them.") In a
                                society based on ignoring each other, it's no
                                wonder that we start to feel that the people
                                around us are unreal--phantoms, hollow men,
                                mindless, soulless, puppets.
                            </p>
                        </div>
                    </div>

                    <div className="border-t border-stone-200 mt-8 pt-4 flex justify-between font-mono text-[9px] text-stone-400">
                        <span>CHAPTER TWENTY-ONE: THE UNNATURAL</span>
                        <span>PAGE 304</span>
                    </div>
                </div>

                {/* ================= PAGE 305 ================= */}
                <div className="border border-stone-300 bg-white p-8 md:p-12 shadow-sm relative">
                    <div className="absolute top-4 left-6 font-mono text-xs text-stone-500 font-bold tracking-wider">
                        CHAPTER TWENTY-ONE: THE UNNATURAL
                    </div>
                    <div className="absolute top-4 right-6 font-mono text-xs text-stone-400 font-bold">
                        305
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                        <div className="space-y-4 font-serif text-xs leading-relaxed text-justify text-stone-800">
                            <p>Very rarely is this feeling accurate.</p>
                            <p>
                                Nonetheless, there are soulless people out
                                there. Every big city has perhaps a dozen: they
                                seem to worm their way out of the cracks in the
                                universe and make themselves at
                                home--reflections forced into being by the
                                unreality we project onto each other each time
                                we pass on the street and look away. They're
                                called "nonentities," and they're mostly
                                harmless.
                            </p>
                            <p>
                                Nonentities have no memories of childhood, and
                                they don't reproduce. They just coalesce from
                                nothing, wearing cheap suits and carrying
                                unremarkable resumes. They have no memorable
                                features, by definition: your eyes just seem to
                                slide right off them. They can be of either
                                gender, but are usually male. They get office
                                jobs and work quietly at them, surprising no
                                one, until one day they get picked off by a
                                reckless driver who didn't notice them in time.
                                Or sometimes they just disappear into the same
                                oblivion from which they arose: the universe
                                notices their anomalous existence and simply
                                eradicates them.
                            </p>
                            <p>
                                They aren't stupid or passive. They're just
                                soulless. They can feel physical pain and
                                pleasure, but they have no emotions of their
                                own. They can fake interest and sympathy about
                                as well as most people, but usually they live
                                and die (or perhaps it's more accurate to say
                                they exist) without experiencing a single
                                feeling.
                            </p>
                            <p>
                                Usually, but not always. If a nonentity just
                                happens to be within ten feet when someone
                                experiences a truly intense emotion, that
                                emotion impacts on the nonentity. A rank-10
                                stress check, for example, or the dizzying
                                ecstasy two people feel the first time they
                                realize they're in love, or the vertiginous
                                elation of a million-dollar lottery winner--any
                                of these could "awaken" a nonentity. That's when
                                they become dangerous.
                            </p>
                            <p>
                                Awakened nonentities have felt something, and
                                they want to feel it again. They try to get the
                                original people to re-experience the feeling. If
                                that doesn't work, they try to find someone else
                                to have the feeling for them. Sometimes this can
                                be comic: imagine a young couple with a
                                nonentity fixated on them, trying to keep the
                                bloom of first love in their relationship by
                                sending roses in each other's names. When that
                                fails, though (as it inevitably does), the
                                joke's over. Nonentities don't really understand
                                emotions. To them, it seems perfectly reasonable
                                to kidnap the young couple and say "I'm going to
                                keep pushing these needles into your eyes until
                                you love each other again."
                            </p>
                            <p>
                                Of course, that's just when they get obsessed
                                with a good feeling. More often than not, they
                                become awakened to fear, pain, or misery
                                instead, since we're more likely to have our
                                ecstasies private and our terrors out in public.
                                Then nonentities go from peculiar to monstrous.
                            </p>
                            <p>
                                Nonentities are a difficult prey to catch.
                                They're hard to follow simply because they are
                                completely nondescript. A nonentity could
                                torture you for days to feed off your fear, but
                                you still wouldn't be able to pick him out of a
                                police lineup.
                            </p>
                            <p>
                                Once you catch them, it's hard to do anything
                                with them. If you can prove they committed
                                crimes, you can get them sent to jail, where
                                they usually evaporate. (Anything that gives
                                them an identity to a large number of
                                people--anything that makes them stand out--is
                                likely to make the universe erase them.) If you
                                fail to publicize them to death, you can try to
                                kill them, but it's hard--they're
                                preternaturally resilient. Even gunshots only do
                                damage equal to the sum of the dice instead of
                                the result. (Hand-to-hand damage is handled
                                normally.)
                            </p>
                            <p>
                                Incidentally, nonentities don't bleed. They
                                don't have bones or internal organs. Their flesh
                                seems to be the same consistency throughout, as
                                if they were poured into a mold and cast. This
                                makes shooting or cutting one a rank 7 Unnatural
                                challenge the first time you see it happen. Fire
                                is painful to entropics but doesn't really
                                injure them, and they can shrug off electrical
                                shocks with equal ease. They don't even breathe.
                            </p>
                            <p>
                                Scariest of all, they're immune to magick
                                because they have no souls, nor even any
                                existence in the eyes of the universe. Blast
                                spells don't damage them at all. (The exception
                                is the Dipsomancy blast. That magick doesn't
                                really target the victim, only the makeshift
                                weapons the spell utilizes.) If you use magick
                                to drop an anvil on their heads or something,
                                that works, but any spell focused on them in
                                particular is doomed to fail.
                            </p>
                            <p>
                                Their soulless nature does offer one way to
                                identify them, though: nonentities have no
                                auras, making them easy to pick out with the
                                Aura Sight skill.
                            </p>

                            <div className="bg-stone-50 p-4 border border-stone-200 font-mono text-[9px] text-stone-800 space-y-1">
                                <p className="font-bold text-red-800 uppercase">
                                    NONENTITIES [MINOR]
                                </p>
                                <p className="italic">
                                    Soulless Office Workers
                                </p>
                                <p>
                                    <em>
                                        All nonentities have the same stats.
                                    </em>
                                </p>
                                <p>
                                    <strong>Body:</strong> 50{' '}
                                    <span className="text-stone-500">
                                        (100 wound points)
                                    </span>
                                </p>
                                <p>
                                    <strong>Speed:</strong> 50
                                </p>
                                <p>
                                    <strong>Mind:</strong> 50
                                </p>
                                <p>
                                    <strong>Soul:</strong> 0
                                </p>
                                <p className="pt-2 font-sans font-black text-[8px] text-black uppercase">
                                    Note:
                                </p>
                                <p className="text-stone-700 leading-snug">
                                    Nonentities typically start out without any
                                    combat skills except the default 15% in
                                    Struggle and Dodge. Those who get fixated on
                                    pain or fear tend to pick up skills like
                                    "Slice" or "Blow You Away" pretty quick,
                                    though. On the plus side, they can never
                                    increase their skills or stats past 50%:
                                    they just don't have the drive and passion
                                    that excellence requires.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4 md:border-l md:border-stone-200 md:pl-8 font-serif text-xs leading-relaxed text-justify text-stone-800">
                            <h2 className="font-serif text-xl font-black text-black uppercase border-b border-black pb-1">
                                REVENANTS
                            </h2>
                            <p>
                                A revenant is a demon who has no desire to
                                return to the world of the living. Instead,
                                their obsession traps them in a pattern of
                                behavior they cannot break. Where demons are all
                                ego, revenants have no ego. They are stuck
                                acting out their obsession for all time,
                                imprisoned in their own essence. Very few are
                                able to resolve their obsession and escape
                                beyond the veil.
                            </p>
                            <p>
                                Unlike demons, they can carry out their work in
                                our world without being summoned. They can cause
                                six minor unnatural phenomena and two
                                significant unnatural phenomena per week. Such
                                behavior defines a classic haunting.
                            </p>
                            <p>
                                Some examples of specific categories of
                                revenants follow, but there are many others,
                                which may be devised by the GM. Revenants
                                generally only make visual appearances (such as
                                apparitions) before those with a Soul stat of 60
                                or higher. Those with a lower Soul stat rarely
                                see a revenant, though they may experience its
                                influence in non-visual ways.
                            </p>
                            <p>
                                Revenants can take a wide variety of forms,
                                ranging from traditional house-haunters and
                                poltergeists to unusual classifications such as
                                the Ghouls and the Snowfallen. No revenant is
                                capable of possession unless specifically
                                summoned by name and placed in a body, in which
                                case they act as demons do but with less
                                intelligence--they remain raw obsession and have
                                little in the way of coherent personality.
                                Possessed humans who try to throw the revenant
                                out in a Soul contest get a +20% shift to each
                                attempt.
                            </p>
                            <p>
                                All revenants have the same basic set of stats.
                                Different examples of revenants follow.
                            </p>

                            <div className="bg-stone-50 p-4 border border-stone-200 font-mono text-[9px] text-stone-800 space-y-1">
                                <p className="font-bold text-red-800 uppercase">
                                    REVENANTS [MINOR]
                                </p>
                                <p className="italic">The Obsessed Dead</p>
                                <p>
                                    <strong>Points:</strong> 20 + a percentile
                                    roll (1-100)
                                </p>
                                <p>
                                    <strong>Body:</strong> 0
                                </p>
                                <p>
                                    <strong>Speed:</strong> 10-40
                                </p>
                                <p>
                                    <strong>Mind:</strong> 10-40
                                </p>
                                <p>
                                    <strong>Soul:</strong> 40-80
                                </p>
                            </div>

                            <h3 className="font-serif text-base font-black text-stone-900 uppercase tracking-tight border-b-2 border-black pb-0.5 pt-2">
                                REVENANT: GHOULS
                            </h3>
                            <p>
                                Ghouls are professional mourners. Obsessed with
                                death and the circumstances of dying, ghouls are
                                the vultures of the afterlife. When someone
                                dies, ghouls are naturally drawn to the scene
                                and materialize as normal-looking humans in
                                grim, funereal clothing who drift out of alleys
                                to congregate around the newly dead. They simply
                                gather around a fresh corpse and stare down at
                                it, forming a crowd that disperses once official
                                help arrives. Ghouls exist in large numbers in
                                major metropolitan areas, but rarely appear in
                                rural ones. If you spot someone who appears to
                                be a ghoul, it's a good sign that your life is
                                in immediate danger. (In rare circumstances, a
                                summoned ghoul could provide details on how
                                someone recently died--a useful, if bizarre,
                                investigative technique. Some experienced adepts
                                in large cities are on a first-name basis with
                                multiple ghouls and routinely tap them for
                                information.) Ghouls are usually the revenants
                                of people obsessed with death who themselves
                                died unmourned.
                            </p>

                            <h3 className="font-serif text-base font-black text-stone-900 uppercase tracking-tight border-b-2 border-black pb-0.5 pt-2">
                                REVENANT: SNOWFALLEN
                            </h3>
                            <p>
                                The Snowfallen are revenants of mothers who died
                                violently while seeking or mourning a lost
                                child. Only able to appear while snow is
                                falling, they drift from place to place,
                                following the course of winter across the
                                surface of the Earth. Everywhere they appear,
                                they either ask desperate questions about their
                                lost child (who may well be long since dead or
                                grown to adulthood) or make strange prophesies
                                in verse to help those in immediate danger
                                survive the threats that lie before them. They
                                are sympathetic, but cannot answer questions or
                                respond to conscious stimuli. Snowfallen are
                                more likely to manifest in a neighborhood where
                                a child is in peril, or where magick has been
                                recently worked.
                            </p>
                        </div>
                    </div>

                    <div className="border-t border-stone-200 mt-8 pt-4 flex justify-between font-mono text-[9px] text-stone-400">
                        <span>CHAPTER TWENTY-ONE: THE UNNATURAL</span>
                        <span>PAGE 305</span>
                    </div>
                </div>

                {/* ================= PAGE 306 ================= */}
                <div className="border border-stone-300 bg-white p-8 md:p-12 shadow-sm relative">
                    <div className="absolute top-4 left-6 font-mono text-xs text-stone-400 font-bold">
                        306
                    </div>
                    <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 font-bold tracking-wider">
                        BOOK FOUR: FOR THE GAMEMASTER
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                        <div className="space-y-4 font-serif text-xs leading-relaxed text-justify text-stone-800">
                            <h3 className="font-serif text-base font-black text-stone-900 uppercase tracking-tight border-b-2 border-black pb-0.5">
                                REVENANT: SPLITS
                            </h3>
                            <p>
                                Particularly tortured humans--usually those who
                                have at least three failed notches in the Self
                                madness meter--may attract the attention of
                                splits. These are revenants who were so insecure
                                in life that they obsessed on the well-being of
                                other people to the exclusion of their own
                                happiness. When a split latches on to an unhappy
                                human target, it waits for the target to be
                                alone and then materializes as an identical
                                double. Initially, the double can only act as a
                                mirror image: its actions are only the
                                left-right opposites of the target. But after a
                                minute or two, the split gains the ability of
                                independent action and can actually interact
                                with its human double.
                            </p>
                            <p>
                                The split remains a double of the human target,
                                and has full access to the target's
                                consciousness. In its role as a mystical double,
                                the split can knowledgeably converse with the
                                target about the target's life and may attempt
                                to exert either a positive or negative
                                influence, depending on the temperament of the
                                split (flip a coin). The split may even know
                                more than its human target knows, such as what
                                other people are up to. In this case, the split
                                might help the target by giving it useful advice
                                or betray the target by leading it into a trap,
                                always doing so in the target's own voice and
                                mannerisms and insisting that it is, somehow,
                                just as much the target as the target is.
                            </p>
                            <p>
                                Dealing with a split, no matter what its intent,
                                requires a rank-6 Unnatural check on the madness
                                meter. If the split leads you astray because it
                                is malignant, realizing this causes a rank-5
                                Self check.
                            </p>

                            <h3 className="font-serif text-base font-black text-stone-900 uppercase tracking-tight border-b-2 border-black pb-0.5 pt-2">
                                REVENANT: SUICIDE STALKERS
                            </h3>
                            <p>
                                In life, those revenants known as "Suicide
                                Stalkers" were deeply romantic, impractical
                                sorts, the kind who conceive grand, mad,
                                unhinging passions they can never express.
                                They're more in love with the idea of their
                                ideal other than with the actual person. The
                                necessary combination of shyness, depth of
                                feeling, and impracticality is thankfully rare,
                                because these revenants don't just spring up
                                every time there's a suicide of unrequited love.
                                They are only possible when the will is strong,
                                the passion is maddening, and the beloved never
                                even suspects his or her role in the death.
                            </p>
                            <p>
                                It's galling to be in love. It's worse when
                                you're sick enough to kill yourself for it. But
                                it's worst of all when you die for love and your
                                "lover" doesn't know it. That's intolerable.
                            </p>
                            <p>That can bring someone back from the grave.</p>
                            <p>
                                Suicide Stalkers have a tough row to hoe. Their
                                task is to force acknowledgement from the
                                beloved: only when that is achieved can they
                                rest. However, they are completely mute, and do
                                not even retain their pre-mortem faces. Instead,
                                they are anonymous and faceless in the same way
                                Nonentities are. The only way they can
                                communicate with their chosen one is by dying.
                                And they do it over, and over, and over.
                            </p>
                            <p>
                                This little passion play is hardly easy for the
                                object of their obsession, either. If a Suicide
                                Stalker latches onto you, strangers suddenly
                                start dying all around: jumping in front of your
                                car, hanging themselves in the tree outside your
                                apartment, and leaping off the roof so they fall
                                in front of your office window. They're not real
                                people, just manifestations of the Stalker, and
                                the corpses fade away the moment they are
                                unobserved--often as soon as the cops zip up
                                their body bag. Many targets of a Stalker lose
                                their minds, battered and numbed by a hideous
                                succession of random, pointless, gruesome
                                deaths.
                            </p>
                        </div>

                        <div className="space-y-4 md:border-l md:border-stone-200 md:pl-8 font-serif text-xs leading-relaxed text-justify text-stone-800">
                            <p>
                                Suicide Stalkers aren't malevolent. They just
                                want to be acknowledged. If their beloved is in
                                danger, the Stalker throws itself in front of
                                the peril. This usually kills it, but unlike the
                                beloved, the Stalker comes back.
                            </p>
                            <p>
                                If the beloved dies before acknowledging the
                                Stalker, the obsession is broken and the Stalker
                                passes beyond the veil. The only way to get rid
                                of one and live is by saving its life. If the
                                beloved can successfully spare the Suicide
                                Stalker--by cutting the noose, or catching it as
                                it falls, or jumping in front of that train to
                                drag it off the tracks--then the Stalker is
                                given a moment with its old face and its true
                                voice. It has this last chance to say, "I loved
                                you, and you never knew," before it turns to
                                dust and leaves this world behind.
                            </p>

                            <h3 className="font-serif text-lg font-black text-stone-900 uppercase tracking-tight border-b-2 border-black pb-1 pt-2">
                                TENEBRAE
                            </h3>
                            <p>
                                No one has ever gotten a clear look at one of
                                the Tenebrae--by definition. The name means
                                "shadows" or "the darkness" in Latin. They
                                cannot exist in bright light: hit one with a
                                spotlight and it either scuttles out of the beam
                                or simply vanishes until you turn the light out.
                                To put it another way, trapping one in a bright
                                beam of light temporarily removes it from
                                reality (similar to the phenomenon of "missing
                                time" explained on p. 299). As soon as the light
                                is removed or dimmed, they can return. Tenebrae
                                are at their most fully real in utter darkness,
                                and that is their preferred hunting condition.
                                They can exist in dim light as well, but it
                                weakens them.
                            </p>
                            <p>
                                The tenebrae are the mystical scavengers of the
                                unloved dead. They guard the corpses of people
                                whom no one misses, the nameless John and Jane
                                Does that O.D. in alleys, drown in rivers,
                                starve in deserts, and who leave no one behind
                                that cares a whit for their fate. When such a
                                person dies, the tenebrae come scuttling from
                                the shadows and feast on the psychic misery of
                                loneliness that leeches out of the corpse. A
                                dead nobody can feed a pack of tenebrae for up
                                to a week, as long as the corpse is not
                                disturbed, so they loiter about the scene and
                                may choose to attack anyone who comes near.
                                Needless to say, the more obscure the place of
                                death, the more likely the tenebrae are to show
                                up.
                            </p>
                            <p>
                                From what some adepts have been able to
                                determine, tenebrae weigh about ten to fifteen
                                pounds and are shaped like a centipede or spider
                                (different ones have different appearances).
                                Their legs are about twelve to fifteen inches
                                long, and each is tipped by a sharp claw about
                                the size of a human thumb. They have a chitinous
                                exoskeleton, and even in dim light they are
                                completely matte black in color: they seem to
                                absorb any stray beams of light that fall on
                                them. They do not vocalize; the only sounds they
                                make are the rustling, skittering sound of their
                                claws as they move. No one is sure how they
                                navigate, but complete darkness is (naturally)
                                no problem to them. They can jump up to five
                                feet straight up, and up to ten feet
                                horizontally. There are reports of them being
                                found underwater; apparently, they don't
                                breathe.
                            </p>
                            <p>
                                Tenebrae are pack animals, living in groups of
                                six to twelve. They are about as smart as an
                                average dog. In complete darkness, they attack
                                anything they think they can take down. They're
                                reluctant to prey on groups of humans, having
                                learned that people make light. Some have
                                learned enough to attack a victim's flashlight
                                arm, however. Generally they attack with a mass
                                ambush, usually from behind or above. No one is
                                sure how they communicate with each other, but
                                they are able to coordinate their actions in a
                                rudimentary fashion.
                            </p>
                        </div>
                    </div>

                    <div className="border-t border-stone-200 mt-8 pt-4 flex justify-between font-mono text-[9px] text-stone-400">
                        <span>CHAPTER TWENTY-ONE: THE UNNATURAL</span>
                        <span>PAGE 306</span>
                    </div>
                </div>

                {/* ================= PAGE 307 ================= */}
                <div className="border border-stone-300 bg-white p-8 md:p-12 shadow-sm relative">
                    <div className="absolute top-4 left-6 font-mono text-xs text-stone-500 font-bold tracking-wider">
                        CHAPTER TWENTY-ONE: THE UNNATURAL
                    </div>
                    <div className="absolute top-4 right-6 font-mono text-xs text-stone-400 font-bold">
                        307
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                        <div className="space-y-4 font-serif text-xs leading-relaxed text-justify text-stone-800">
                            <p>
                                Some people claim to have trained and
                                domesticated tenebrae, but these claims have
                                never been proven. There are also rumors about a
                                ritual that summons or commands them--but then
                                again, there are a <em>lot</em> of rumors in the
                                occult underground.
                            </p>
                            <p>
                                Their semi-real nature makes the existence of
                                tenebrae very difficult to prove: when killed,
                                they simply fade away like shadows. The only
                                thing they leave behind for the light is the
                                corpses of their prey.
                            </p>

                            <div className="bg-stone-50 p-4 border border-stone-200 font-mono text-[9px] text-stone-800 space-y-1">
                                <p className="font-bold text-red-800 uppercase">
                                    TENEBRAE [MINOR]
                                </p>
                                <p className="italic">
                                    The Darkness with Teeth
                                </p>
                                <p>
                                    <strong>Points:</strong> a percentile roll
                                    (1-100)
                                </p>
                                <p>
                                    <strong>Body:</strong> 20-30 / 30-40
                                </p>
                                <p>
                                    <strong>Speed:</strong> 70-80 / 80-90
                                </p>
                                <p>
                                    <strong>Mind:</strong> 10
                                </p>
                                <p>
                                    <strong>Soul:</strong> 10
                                </p>
                                <p className="pt-2 font-sans font-black text-[8px] text-black uppercase">
                                    Note:
                                </p>
                                <p className="text-stone-700 leading-snug">
                                    The left-hand, lower set of stats is for
                                    Tenebrae in dim light. In full darkness
                                    their Body and Speed increase by 10 points,
                                    as do their wound points. All Tenebrae have
                                    the skills Dodge and Claw at 60%. Their
                                    claws do damage equal to the sum of their
                                    roll +6.
                                </p>
                            </div>

                            <h3 className="font-serif text-lg font-black text-stone-900 uppercase tracking-tight border-b-2 border-black pb-1 pt-2">
                                UNSPEAKABLE SERVANTS
                            </h3>
                            <p>
                                Like golems, unspeakable servants are leftovers
                                from the great age of hermeticism. Unlike
                                golems, unspeakable servants cannot reproduce
                                and they are not easily dominated.
                            </p>
                            <p>
                                Unspeakable servants are created by a special
                                magick ritual (see p. 100) that builds them from
                                moonlight, the flesh of sacrificed animals, and
                                one of their creator's eyes. The servants
                                fulfill the functions of familiar spirits in
                                traditional witch mythology: they help their
                                master cast spells, they run errands, and they
                                protect the master and harass (or kill) the
                                master's enemies.
                            </p>
                            <p>
                                In their "natural" form, servants are loathsome
                                monstrosities--ungainly masses of tentacles,
                                slime, suckered tongues and pseudopods. They are
                                very elastic and stretchy; even the largest of
                                them can ooze through a space as small as three
                                inches across. Their skin can exude a sticky
                                resin to enable them to move and climb, or a
                                foul-smelling oil that lubricates them when they
                                pass through a tight aperture. Their one common
                                feature is a single, unblinking eye--the same
                                eye the master plucked out as part of their
                                creation ritual.
                            </p>
                        </div>

                        <div className="space-y-4 md:border-l md:border-stone-200 md:pl-8 font-serif text-xs leading-relaxed text-justify text-stone-800">
                            <p>
                                Unspeakable servants can be disguised. If an
                                animal larger than the servant is killed and
                                hollowed out, the servant can crawl into the
                                body and animate it by gradually flowing into
                                the animal's blood vessels. These host bodies
                                function as they normally would, except that
                                they move with the speed and strength of the
                                servant instead of their native qualities. An
                                inhabited body decays at a normal rate. Without
                                the Aura Sight skill, it can be difficult to
                                identify an inhabited body (if it's fresh).
                                There are subtle clues, however: instead of the
                                normal red and blue tones of arteries and veins
                                in the body, the blood vessels visible beneath
                                the skin are black. (This is generally most
                                visible around the tongue and lips.)
                                Furthermore, unspeakable servants can only see
                                through their one eye. When they possess a body,
                                they generally remove one eye to leave a socket
                                for their own visual organ. In smaller animals
                                this creates an ungainly bulge, while in larger
                                ones it can result in a swollen, puffy socket.
                                In human bodies, the fit is perfect, of course,
                                but the eye may no longer match its mate or move
                                in perfect synchronization.
                            </p>
                            <p>
                                Unspeakable servants were rare even during the
                                height of old-school mystic studies. Having an
                                unnatural slave is attractive, but removing
                                one's own eye to cast a spell struck many as a
                                rather high price, especially since there was no
                                guarantee of success. However, the creatures are
                                immortal unless killed, so there are still some
                                around. The ritual survived as well, and there
                                are some adepts desperate or crazy enough to
                                create them.
                            </p>
                            <p>
                                Servants with living masters do the will of
                                their master, plain and simple. They are strong,
                                swift, remorseless, and disgusting. Furthermore,
                                the master can see through the servant's eye at
                                any time, and by spending a significant charge
                                can communicate with it telepathically for a
                                minute or two, no matter where the servant is.
                                This makes them powerful and versatile tools. At
                                any time, the master can command the servant to
                                cease to exist; if it hears this command from
                                its master, the servant dissolves into nothing.
                            </p>
                            <p>
                                When the master dies, some servants become
                                autonomous. Their motives are very different
                                from humankind, and they may act in ways that
                                seem odd or unwholesome even by the jaded
                                standards of modern occultists. Some unspeakable
                                servants, unchained by a master's death, simply
                                dissolve themselves. Others have been found
                                forming cults around themselves, trying to learn
                                magick (usually without success, though there
                                have been terrifying exceptions), and even
                                attempting to be accepted as human by those
                                around them. More commonly, a dying master
                                bequeaths an unspeakable servant to a child,
                                friend, or minion, who then becomes the
                                servant's new master (and doesn't need to give
                                up an eye). Some families in Europe are known to
                                have passed servants from father to son for up
                                to eight generations. Indeed, some may still do
                                so.
                            </p>
                        </div>
                    </div>

                    <div className="border-t border-stone-200 mt-8 pt-4 flex justify-between font-mono text-[9px] text-stone-400">
                        <span>CHAPTER TWENTY-ONE: THE UNNATURAL</span>
                        <span>PAGE 307</span>
                    </div>
                </div>

                {/* ================= PAGE 308 ================= */}
                <div className="border border-stone-300 bg-white p-8 md:p-12 shadow-sm relative">
                    <div className="absolute top-4 left-6 font-mono text-xs text-stone-400 font-bold">
                        308
                    </div>
                    <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 font-bold tracking-wider">
                        BOOK FOUR: FOR THE GAMEMASTER
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                        <div className="space-y-4 font-serif text-xs leading-relaxed text-justify text-stone-800">
                            <h3 className="font-serif text-lg font-black text-stone-900 uppercase tracking-tight border-b-2 border-black pb-1">
                                UNSPEAKABLE SERVANT, GREATER (MINOR)
                            </h3>
                            <p className="font-sans text-[10px] tracking-wide text-stone-600 uppercase font-black">
                                Loathsome Slave of Sorcery
                            </p>
                            <div className="bg-stone-50 p-4 border border-stone-200 font-mono text-[9px] text-stone-800 space-y-1">
                                <p>
                                    <strong>Body:</strong> 70{' '}
                                    <span className="text-stone-500">
                                        (140 wound points)
                                    </span>
                                </p>
                                <p>
                                    <strong>Speed:</strong> 60
                                </p>
                                <p>
                                    <strong>Mind:</strong> 50
                                </p>
                                <p>
                                    <strong>Soul:</strong> 50
                                </p>
                            </div>
                            <p>
                                These unspeakable servants are the size of a
                                sheep or a large dog. They can speak in
                                guttural, barking tones, and they are capable of
                                as much learning as a human being. If placed
                                within a human body, they are difficult to
                                distinguish from human beings, except for their
                                speech.
                            </p>
                            <p>
                                While greater servants are intelligent and
                                capable of some independent reasoning, they are
                                generally not very creative and show little
                                initiative. They follow their instructions to
                                the letter and can understand metaphors and
                                other figures of speech. If they do not feel
                                that they perfectly understand their master's
                                wishes, they can and do ask for clarification.
                            </p>
                            <p>
                                Greater servants can cause any minor unnatural
                                phenomenon to manifest in their presence at
                                will, but only one at a time. They can cause one
                                significant unnatural phenomenon to happen near
                                them once per day. In both cases, the servant
                                can pick the phenomenon it wants.
                            </p>
                        </div>

                        <div className="space-y-4 md:border-l md:border-stone-200 md:pl-8 font-serif text-xs leading-relaxed text-justify text-stone-800">
                            <h3 className="font-serif text-lg font-black text-stone-900 uppercase tracking-tight border-b-2 border-black pb-1">
                                UNSPEAKABLE SERVANT, ABOMINABLE (SIGNIFICANT)
                            </h3>
                            <p className="font-sans text-[10px] tracking-wide text-stone-600 uppercase font-black">
                                Loathsome Slave of Sorcery
                            </p>
                            <div className="bg-stone-50 p-4 border border-stone-200 font-mono text-[9px] text-stone-800 space-y-1">
                                <p>
                                    <strong>Body:</strong> 100{' '}
                                    <span className="text-stone-500">
                                        (150 wound points)
                                    </span>
                                </p>
                                <p>
                                    <strong>Speed:</strong> 70
                                </p>
                                <p>
                                    <strong>Mind:</strong> 70
                                </p>
                                <p>
                                    <strong>Soul:</strong> 50
                                </p>
                            </div>
                            <p>
                                The largest and rarest of the unspeakable
                                servants are too big to fit inside a human body
                                and require a larger vessel such as a bull,
                                horse, or some other large animal. In their
                                "natural" form they are five to seven feet tall,
                                two to three feet in diameter, and their
                                tentacles can reach up to ten feet.
                            </p>
                            <p>
                                Abominable servants are fully as intelligent and
                                intuitive as human beings--in fact, their
                                intelligence is often above average. They are
                                capable of independent thought and reasoning,
                                and are therefore able to follow the spirit of
                                an order and not just its strict wording. They
                                can not only speak, they can flawlessly imitate
                                any human voice they have heard--or indeed,
                                almost any simple sound at all.
                            </p>
                            <p>
                                These creatures are the most dangerous of a
                                dangerous breed, and not only because of their
                                greater size, endurance, and intelligence.
                                Abominable servants are nigh-invulnerable to
                                anything except damage from their master. Any
                                damage done to an abominable servant is reduced
                                to one point, unless the damage comes from the
                                servant's master. This is especially troublesome
                                if the master is already dead. In that case, the
                                options are: to find and dig up the master's
                                grave, using its earthly remains as weapons
                                against the creature; to summon the master's
                                departed spirit and force it to deactivate the
                                creature; or to find someone who can mystically
                                and symbolically become the dead master. (This
                                is possible in theory, probably by using a proxy
                                ritual. Still, no one's managed to do it yet.)
                            </p>
                            <p>
                                Abominable servants can cause as many minor
                                unnatural phenomena to occur in their presence
                                as they desire, whenever they wish. They can
                                cause one significant unnatural phenomenon to
                                happen near them once per hour. They can cause a
                                major unnatural phenomenon to happen near them
                                once per year with a successful Soul roll.
                            </p>
                        </div>
                    </div>

                    <div className="border-t border-stone-200 mt-8 pt-4 flex justify-between font-mono text-[9px] text-stone-400">
                        <span>CHAPTER TWENTY-ONE: THE UNNATURAL</span>
                        <span>PAGE 308</span>
                    </div>
                </div>
            </div>

            {/* PAGE FOOTER MARKER */}
            <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-6">
                CHAPTER TWENTY-ONE * BOOK FOUR FOR THE GAMEMASTER VERBATIM COPY
                * END OF THE UNNATURAL
            </div>
        </div>
    )
}
