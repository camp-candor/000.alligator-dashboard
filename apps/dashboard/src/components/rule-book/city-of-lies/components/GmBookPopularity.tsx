import React from 'react'
import {
    ShieldAlert,
    Users,
    Flame,
    Star,
    Compass,
    AlertOctagon,
} from 'lucide-react'

export default function GmBookPopularity() {
    const attitudeRows = [
        {
            level: 'Close Ally',
            shosuro:
                'Will directly cover up major political scandals; provides elite guard squads; reveals top-tier Soshi secrets.',
            bayushi:
                'Supplements military raids; uses massive mercantile networks to shield magistrates; covers up heavy scandals.',
            unicorn:
                'Fully integrates scout networks; grants unlimited horses/provisions; applies high pressure to Emerald Champion to aid.',
            precious:
                "Aura of supreme cool; complete social immunity from major scandals as Korechika's anger is completely pacified.",
            magda: "Directly gifts Ashidaka Naritoki's private journal; provides absolute truth behind Soshi/Bayushi cartel operations.",
            leatherworkers:
                'Eta network reports everything; complete layout of city movements; guards the gates of the Outer Quarter.',
        },
        {
            level: 'Ally',
            shosuro:
                'Offers invaluable secret dossiers; lends Thunder Guards; offers public praise (gaining major Glory).',
            bayushi:
                'Provides accurate intelligence on Soshi and Shosuro rivals; grants massive bribes and valuable trade exemptions.',
            unicorn:
                'Provides accurate movement trackers on city roads; offers valuable gifts; defends trade interests.',
            precious:
                'Allows magistrates to use geishas as gossip hubs; calms down patron families; buffers social falls.',
            magda: 'Gives massive hints regarding opium cartel hierarchies; identifies rogue ronin and geisha/sybarite networks.',
            leatherworkers:
                'Provides detailed movements of city targets; sanitization workers alert magistrates of secret shipments.',
        },
        {
            level: 'Friendly',
            shosuro:
                'Begins with moderate support; willing to overlook minor investigations; accepts polite interactions.',
            bayushi:
                'Prefers to stay friendly as long as trade is profitable; handles disputes through polite negotiations.',
            unicorn:
                'Shares reports on caravan routes; provides basic support against local Scorpion corruptions.',
            precious:
                'Grants access to exclusive chambers of the Morning Star; geishas speak warmly of the magistrates.',
            magda: 'Willing to chat in the House of Foreign Stories; warns about extremely dangerous streets or cartels.',
            leatherworkers:
                'Eta treat magistrates with quiet respect; do not hide street rumors from their investigators.',
        },
        {
            level: 'Neutral',
            shosuro:
                'Default starting position. Evaluates actions based on profit and city stability. Watching closely.',
            bayushi:
                "Default starting position. Maintains merchant courtesies while measuring the magistrates' corruptibility.",
            unicorn:
                'Default starting position. Hopes for fair laws but suspects Scorpions are pullings strings. Skeptical.',
            precious:
                'Default starting position. Geishas remain polite but guarded. Normal courtesies apply.',
            magda: 'Default starting position. Business is business. Keeps secrets safe unless she has a reason to speak.',
            leatherworkers:
                'Default starting position. Keeps heads down, sweeps streets, does sanitation work. Avoids samurai.',
        },
        {
            level: 'Mild Dislike',
            shosuro:
                'Withdraws social favors; minor harassments by lower deputies; polite gardens grow noticeably colder.',
            bayushi:
                'Does not act openly at this level; prefers to wait until things become completely intolerable.',
            unicorn:
                'Refuses to share scout reports; demands strict accounting of tariff and tax exemptions.',
            precious:
                'Whispers of social awkwardness; minor social doors start to quietly close in the Licensed Quarter.',
            magda: 'Geishas refuse to gossip; sybarites and gamblers stay quiet; prices in her establishment double.',
            leatherworkers:
                'Quietly coordinates passive resistance; streets outside the residence remain dirty.',
        },
        {
            level: 'Dislike',
            shosuro:
                'Withdraws physical protections; frames magistrates for minor corruptions; restricts gatehouse access.',
            bayushi:
                'Initiates passive-aggressive blockades; restricts credit in merchant houses; slanders in court.',
            unicorn:
                "Files formal complaints to the Emerald Champion; demands audit of the magistrates' travel papers.",
            precious:
                'Geishas actively mock magistrates through court poems; local reputation takes a serious hit.',
            magda: 'Turns Teardrop Island completely hostile; local geishas and sybarites actively feed false information.',
            leatherworkers:
                'Refuses any communication; streets outside the residence are piled with filth; eta vanish.',
        },
        {
            level: 'Hate',
            shosuro:
                'Active political framing to force seppuku; arranges lethal strikes; slanders directly to the Governor.',
            bayushi:
                "Attempts to arrange assassinations; corrupts magistrates' personal retainers; destroys business.",
            unicorn:
                'Exerts maximum pressure on Emerald Champion to have magistrates humiliated and yanked from office.',
            precious:
                'Social death; magistrates become pariahs; no high-ranking noble will be seen near them.',
            magda: 'Actively shields major cartel targets; feeds coordinates to local ninja/bandits; Teardrop Island is a trap.',
            leatherworkers:
                'Complete informational blackout; eta coordinate with firemen gangs to orchestrate riots.',
        },
    ]

    return (
        <div className="space-y-16">
            {/* PAGE 63: IT'S A POPULARITY CONTEST & SHOSURO FAMILY */}
            <div
                id="gm-page-63"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    GM BOOK * PAGE 63
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-3">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            It's A Popularity Contest
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase tracking-wider">
                            Tracking political and social alignments in the City
                            of Lies
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                        {/* ADVENTURE HOOK LEFT PANEL */}
                        <div className="md:col-span-4 space-y-4">
                            <div className="p-4 bg-stone-200/60 border-2 border-dashed border-stone-600 rounded-sm space-y-3">
                                <h4 className="font-serif font-bold text-stone-950 uppercase tracking-wider text-sm flex items-center gap-1.5">
                                    <ShieldAlert className="w-4 h-4 text-red-700" />{' '}
                                    ADVENTURE HOOK (CONT.)
                                </h4>
                                <div className="space-y-2 text-[11px] leading-relaxed text-stone-850">
                                    <p>
                                        <strong className="text-red-900 uppercase block font-mono">
                                            Strike (Continued from Page 62):
                                        </strong>
                                        If the Emerald Magistrates can clear the
                                        heimin's name, they'll have his
                                        gratitude (big deal) along with
                                        Jotomon's and her school. On the other
                                        hand, they'll have made enemies among
                                        the city magistrates (although a few
                                        will be accused and convicted of
                                        corruption - serving as "little sisters"
                                        (G1) to protect the real crooks).
                                    </p>
                                    <p>
                                        However, if they don't clear him, the
                                        heimin commits <em>seppuku</em> to spare
                                        Jotomon from having to share his
                                        punishment (P28). In actual fact, it was
                                        a highly placed magistrate (maybe Osako
                                        (P10), maybe not) who framed the heimin,
                                        in order to discredit Jotomon.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* MAIN TEXT RIGHT PANEL */}
                        <div className="md:col-span-8 text-xs leading-relaxed text-stone-850 space-y-4 text-justify">
                            <p>
                                One important thing for every magistrate is
                                popularity. It doesn't matter how honorable a
                                magistrate is, or how skilled with the arts of
                                blade or scroll; if people don't like him or
                                trust him, he's going to have a hell of a time
                                getting anything done.
                            </p>
                            <p>
                                To help the GM track who's in favor with whom
                                when, a handy chart has been included after this
                                section (pp. 66-67). You should photocopy one of
                                these for each of your magistrates and use it to
                                keep track of whose asses they've kicked (or
                                kissed).
                            </p>
                            <p>
                                Here's how it works; across the top you've got
                                the different power groups in Ryoko Owari: the
                                Shosuros, the Bayushis, the Unicorn Clan,
                                Precious, Magda, the Leatherworkers, and a
                                couple blank spots for various other groups of
                                your convenience (firemen, criminal
                                associations, the Monks of Daikoku, etc.) Down
                                the side, you have rating for their attitude;
                                hate, dislike, mild dislike, neutral, friendly,
                                ally and close ally. New magistrates will be
                                regarded Neutrally by everyone, except as noted
                                in the section on clan effects (pages 68 to 70).
                            </p>
                            <p>
                                Moving up and down is a simple matter; who
                                benefits from the Magistrate's actions, and who
                                suffers? Whenever a magistrate does something
                                that earns or costs him Glory, look at that
                                magistrate's chart and consider how the deed
                                affected various segments of society. A
                                magistrate who immediately tracks down Fade can
                                expect to jump up a notch in the Scorpion clan's
                                estimation - but may earn the enmity of the
                                Unicorns if Fade's former clan affiliation is
                                revealed.
                            </p>
                            <p>
                                Note that this is highly dependent on how a deed
                                is presented. An action that cripples a Soshi
                                cartel opium processing station may earn the
                                magistrate the favor of the Bayushis and
                                Shosuros (if they think he did it to help their
                                cartels) or their dislike (if they think he's
                                lashing out at the opium trade in general).
                            </p>

                            <div className="border-t border-stone-300 pt-4">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wider text-stone-950 flex items-center gap-1.5 mb-2">
                                    <Users className="w-4 h-4 text-stone-700" />{' '}
                                    SHOSURO FAMILY
                                </h4>
                                <p>
                                    Hyobu wants her city to continue to run in a
                                    profitable, orderly fashion. She does not
                                    want her opium cartel disturbed, nor her
                                    city endangered. Anything that causes a fuss
                                    has a chance to upset her, though she
                                    understands that sometimes a few eggs must
                                    be broken. She'd be very pleased to see Fade
                                    (T2) or The Wind (T4) apprehended, or the
                                    Ryoko Ninja (T3) destroyed. If she's
                                    pleased, she can offer the magistrates
                                    valuable information, military muscle (in
                                    the form of Thunder Guards), public respect,
                                    gifts (which increase Glory) and bribes. If
                                    displeased, she can withdraw her support and
                                    protection (leaving the magistrates
                                    vulnerable to physical attacks), have the
                                    Emerald Magistrates harassed, or even frame
                                    them for corruption.
                                </p>
                                <p className="mt-2">
                                    More subtly, she has a tremendous amount of
                                    influence with all levels of society.
                                    Whenever Hyobu changes her opinion of
                                    someone (for good or bad) change someone
                                    else's opinion of the same person one notch
                                    in the same direction. So, if Hyobu likes a
                                    magistrate, she may mention it in passing to
                                    Magda, who will figure the magistrate must
                                    be doing something right if Hyobu admires
                                    her. If Hyobu dislikes a magistrate, a
                                    carefully crafted slander can make the
                                    magistrate look bad to almost anyone. When
                                    Hyobu talks, people listen...
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* PAGE FOOTER */}
                <div className="border-t border-stone-400 mt-8 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>GM BOOK</span>
                    <span>PAGE 63</span>
                    <span>RYOKO OWARI - CITY OF LIES</span>
                </div>
            </div>

            {/* PAGE 64: BAYUSHI FAMILY, UNICORN CLAN, MAGDA, PRECIOUS */}
            <div
                id="gm-page-64"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    GM BOOK * PAGE 64
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-3">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            The Popularity Game (Cont.)
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase tracking-wider">
                            Aesthetic and commercial factions: Bayushis,
                            Unicorns, Magda, and Precious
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
                                        A beautiful noblewoman shows up in town
                                        looking for her lost brother, who came
                                        to Ryoko Owari three months earlier and
                                        hasn't sent a letter in weeks. (If you
                                        feel like it, you can set her up as a
                                        love interest for one of the PCs.)
                                    </p>
                                    <p>
                                        <strong className="text-red-900 uppercase block font-mono">
                                            Focus:
                                        </strong>
                                        She's got a strange karmic link with her
                                        brother; whenever he's in serious pain,
                                        she feels the same thing. That's what
                                        got her worried; she felt a terrible
                                        pain in the back of her head a week ago.
                                        Investigation reveals that her brother
                                        was getting sucked into Ryoko Owari's
                                        demimonde, but even his sybarite friends
                                        haven't seen him for a week or so.
                                    </p>
                                    <p>
                                        <strong className="text-red-900 uppercase block font-mono">
                                            Strike:
                                        </strong>
                                        He's been kidnapped by the Moon Cult.
                                        They're planning to use him in a
                                        ceremony that honors Lord Moon by
                                        recreating the fall of the Kami.
                                        Unfortunately for their victim, the
                                        ceremony involves cutting off his hand
                                        and then disemboweling him. Can the
                                        magistrates find and foil the cult's
                                        plans before he dies - taking his sister
                                        with him?
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* MAIN TEXT RIGHT PANEL */}
                        <div className="md:col-span-8 text-xs leading-relaxed text-stone-850 space-y-4 text-justify">
                            <div className="space-y-3">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wider text-stone-950 flex items-center gap-1.5">
                                    <Flame className="w-4 h-4 text-red-700" />{' '}
                                    BAYUSHI FAMILY
                                </h4>
                                <p>
                                    Korechika and his family want their cartel
                                    to expand without problems from the
                                    magistrates - with their help, if possible.
                                    He also wants to keep his daughter's secret
                                    (P8) and to achieve success as a legitimate
                                    merchant patron. What he doesn't want is for
                                    his plans to be delayed or derailed.
                                </p>
                                <p>
                                    If Korechika ever reaches the level of
                                    "Hate" for a magistrate, he might consider
                                    arranging an assassination. He'll certainly
                                    try to corrupt the magistrate's retainers,
                                    disturb the magistrate's business and poison
                                    his reputation. However, Korechika does tend
                                    to have a one-track mind - meaning he'll
                                    tend to blame a single enemy for the actions
                                    of a group. Therefore, only one magistrate
                                    at a time will ever be in the Bayushi
                                    family's "Hate" category.
                                </p>
                                <p>
                                    The Bayushis generally prefer to behave in a
                                    friendly manner until things become
                                    completely intolerable - in other words,
                                    they won't do anything at the "Dislike" or
                                    "Mild Dislike" levels. If aided, the
                                    Bayushis can provide accurate information -
                                    usually about their rivals (the Shosuro and
                                    Soshi cartels) and enemies (the Shinjo
                                    businesses).
                                </p>
                            </div>

                            <div className="border-t border-stone-300 pt-4 space-y-3">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wider text-stone-950 flex items-center gap-1.5">
                                    <Compass className="w-4 h-4 text-emerald-800" />{' '}
                                    UNICORN CLAN
                                </h4>
                                <p>
                                    The Unicorn would like to see the opium
                                    business squashed; anyone who did that (or
                                    appeared to) would gain their favor. They'd
                                    also like to see an increase in law and
                                    order - anything from stopping the Ryoko
                                    Ninja (T3) to catching The Wind (T4) to
                                    curbing the corruption of the firemen (G12)
                                    and the Thunder Guard (G10). What they don't
                                    want to see is open complicity with the
                                    Scorpions, inefficient law enforcement, or
                                    (even worse) selective application of the
                                    laws to punish or suppress their trade
                                    interests.
                                </p>
                                <p>
                                    The Unicorn clan can offer a surprising
                                    amount of information and influence outside
                                    the city (after all, no one travels faster).
                                    They are also quite wealthy and can put in a
                                    good word with Magda. If upset, they can put
                                    pressure on the Emerald Champion - possibly
                                    enough to get a magistrate yanked from
                                    office (a terrible humiliation) if they're
                                    given enough reason.
                                </p>
                            </div>

                            <div className="border-t border-stone-300 pt-4 space-y-3">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wider text-stone-950 flex items-center gap-1.5">
                                    <Star className="w-4 h-4 text-purple-700" />{' '}
                                    MAGDA
                                </h4>
                                <p>
                                    Magda's long term goal is to get out of
                                    Ryoko Owari with a ton of money and see the
                                    rest of Rokugan. Immediately, her goal is to
                                    continue to operate in peace without too
                                    many magistrates hassling her customers for
                                    getting drunk, paying prostitutes or hearing
                                    the dragons sing (G1). She'd also like
                                    respect - she knows a lot of people consider
                                    her a freak or a criminal (or both), and it
                                    bothers her, even though she never lets on.
                                </p>
                                <p>
                                    Magda has an incredible ear for gossip,
                                    rumor and bad news. If she gets to the point
                                    of being an Ally for the magistrates, she
                                    can give them hints about the structure of
                                    the opium cartels (though she'd never come
                                    right out and tell all she knows - she
                                    values her life too highly), tell them how
                                    far certain ronin will go for money, and
                                    tell them who's sleeping with whom. If Magda
                                    becomes their close ally, she'll up and give
                                    them Naritoki's journal as a "thank you"
                                    gift. Magistrates who get her mad, however,
                                    can expect her to make their job a lot
                                    harder by turning the geishas, sybarites and
                                    petty gamblers of Teardrop Island against
                                    them.
                                </p>
                            </div>

                            <div className="border-t border-stone-300 pt-4 space-y-3">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wider text-stone-950 flex items-center gap-1.5">
                                    <Star className="w-4 h-4 text-amber-600" />{' '}
                                    PRECIOUS
                                </h4>
                                <p>
                                    Precious (and Jewel) don't quite have the
                                    extensive gossip network that Magda has, but
                                    they still overhear a great many things in
                                    the Morning Sun. They'd love to get rid of
                                    Magda, but failing that they just want to be
                                    left in peace to continue plying their
                                    trade. They are also quite arrogant about
                                    their place in the social order; anyone who
                                    says or implies that the House of Foreign
                                    Stories is superior to the Morning Star in
                                    any respect will get on their bad side.
                                </p>
                                <p>
                                    In addition to the simple pleasure of her
                                    presence, Precious has decisive influence on
                                    the fashion of Ryoko Owari. If she likes
                                    someone, it's "cool" to have that person
                                    around (even if you personally can't stand
                                    her.) If a magistrate has Precious as an
                                    Ally, any time that magistrate is about to
                                    fall a notch in someone's estimation,
                                    there's a chance that they'll be given the
                                    benefit of the doubt. (This depends on the
                                    situation, of course; a magistrate who kills
                                    Ide Asamitsu isn't going to remain in Ide
                                    Baranato's good graces just because she's
                                    friends with some pretty geisha.)
                                </p>
                                <p>
                                    For example, if the magistrates arrest one
                                    of Bayushi Korechika's vassals for
                                    smuggling, Korechika would usually be pretty
                                    upset. However, if Precious calms him down,
                                    he's more likely to figure the magistrates
                                    didn't know that he was the merchant's
                                    patron, and that the merchant wasn't that
                                    important anyhow.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* PAGE FOOTER */}
                <div className="border-t border-stone-400 mt-8 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>GM BOOK</span>
                    <span>PAGE 64</span>
                    <span>RYOKO OWARI - CITY OF LIES</span>
                </div>
            </div>

            {/* PAGE 65: LEATHERWORKERS */}
            <div
                id="gm-page-65"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    GM BOOK * PAGE 65
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-3">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            The Leatherworkers
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase tracking-wider">
                            The eta class: subtle eyes, massive leverage, and
                            silent power
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-justify text-stone-850">
                        {/* COLUMN 1 */}
                        <div className="space-y-4">
                            <p>
                                The Leatherworkers want an end to the opium
                                trade; any magistrate who strikes a blow against
                                it can expect their esteem. Conversely, any
                                magistrate who goes along to get along will earn
                                their dislike. They also want to have their
                                (largely unwritten) rights to be left alone and
                                to govern themselves respected. Magistrates
                                prying into their business will annoy them.
                            </p>
                            <p>
                                The Leatherworkers have a surprising amount of
                                indirect value to offer. One thing they offer is
                                information; you'd be surprised what people let
                                slip in front of <em>eta</em>, because they
                                don't consider the <em>eta</em> to be (1) smart
                                enough to understand or (2) human enough to
                                care. You don't watch your mouth around a piece
                                of furniture, do you?
                            </p>
                            <p>
                                They see a lot, too. Almost every other segment
                                of society is chained to a single area.
                                Merchants rarely go to the Noble Quarter.
                                Fishermen stay in the Fisherman Quarter. Monks
                                rarely visit the Licensed Quarter. Only the{' '}
                                <em>eta</em> go everywhere, every single day -
                                because they're the city's sanitation workers.
                            </p>
                        </div>

                        {/* COLUMN 2 */}
                        <div className="space-y-4">
                            <p>
                                This (coupled with their remarkably close-knit
                                society) means that they have a pretty good idea
                                of the Big Picture in Ryoko Owari - a big
                                picture usually available only to Jocho and
                                Hyobu through the Thunder Guard. (They get a
                                different Big Picture, to be sure; people behave
                                much differently around a dangerous armed man
                                than they do around a peasant with a wagon full
                                of crap.)
                            </p>
                            <p>
                                That's the subtle advantage the <em>eta</em> can
                                offer. If the magistrates annoy them? Well, so
                                what, right? These are the abused, downtrodden
                                and discarded of society. They can be annoyed
                                with relative impunity.
                            </p>

                            {/* ILLUSTRATION CARD */}
                            <div className="p-4 bg-stone-200 border border-stone-400 rounded-sm mt-4 text-[11px] leading-relaxed text-stone-700">
                                <span className="font-bold uppercase text-stone-950 block mb-1">
                                    Illustration Note * Face-Off in the Ghetto:
                                </span>
                                Two heavily armored Scorpion magistrates with
                                katanas drawn confront a defiant, rugged ronin
                                who is kneeling, ready to strike, as a stout
                                peasant observer watches nervously from behind.
                            </div>
                        </div>
                    </div>
                </div>

                {/* PAGE FOOTER */}
                <div className="border-t border-stone-400 mt-8 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>GM BOOK</span>
                    <span>PAGE 65</span>
                    <span>RYOKO OWARI - CITY OF LIES</span>
                </div>
            </div>

            {/* PAGES 66 & 67: THE ATTITUDE CHART */}
            <div
                id="gm-pages-66-67"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-5xl mx-auto flex flex-col justify-between">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    GM BOOK * PAGES 66 - 67 (SPREAD)
                </div>

                <div className="space-y-6">
                    <div className="border-b-2 border-stone-800 pb-3 text-center">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            Ryoko Owari, City of Lies * Attitude Chart
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase tracking-wider">
                            The Master Matrix of Alignments, Benefits, Actions,
                            and Backlashes
                        </p>
                    </div>

                    {/* TABLE CONTAINER - SCROLLBAR FORCED OFF */}
                    <div className="overflow-x-visible w-full">
                        <table className="w-full border-collapse border-2 border-stone-950 text-[10px] leading-tight">
                            <thead>
                                <tr className="bg-stone-900 text-[#F5F2E9] font-serif uppercase tracking-wider text-center">
                                    <th className="border-2 border-stone-950 p-2 font-black w-20">
                                        Attitude
                                    </th>
                                    <th className="border-2 border-stone-950 p-2 w-36">
                                        Shosuro Family
                                    </th>
                                    <th className="border-2 border-stone-950 p-2 w-36">
                                        Bayushi Family
                                    </th>
                                    <th className="border-2 border-stone-950 p-2 w-36">
                                        Unicorn Clan
                                    </th>
                                    <th className="border-2 border-stone-950 p-2 w-32">
                                        Precious
                                    </th>
                                    <th className="border-2 border-stone-950 p-2 w-32">
                                        Magda
                                    </th>
                                    <th className="border-2 border-stone-950 p-2 w-36">
                                        Leatherworkers
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y-2 divide-stone-950 font-sans">
                                {attitudeRows.map((row, idx) => (
                                    <tr
                                        key={idx}
                                        className={
                                            row.level === 'Neutral'
                                                ? 'bg-amber-100 font-medium'
                                                : idx % 2 === 0
                                                  ? 'bg-stone-50'
                                                  : 'bg-white'
                                        }>
                                        <td className="border-2 border-stone-950 p-2 font-serif font-bold text-center bg-stone-100 uppercase tracking-wider text-stone-950">
                                            {row.level}
                                            {row.level === 'Neutral' && (
                                                <span className="block text-[8px] font-mono text-amber-700">
                                                    (START)
                                                </span>
                                            )}
                                        </td>
                                        <td className="border-2 border-stone-950 p-2 text-stone-800 text-justify">
                                            {row.shosuro}
                                        </td>
                                        <td className="border-2 border-stone-950 p-2 text-stone-800 text-justify">
                                            {row.bayushi}
                                        </td>
                                        <td className="border-2 border-stone-950 p-2 text-stone-800 text-justify">
                                            {row.unicorn}
                                        </td>
                                        <td className="border-2 border-stone-950 p-2 text-stone-800 text-justify">
                                            {row.precious}
                                        </td>
                                        <td className="border-2 border-stone-950 p-2 text-stone-800 text-justify">
                                            {row.magda}
                                        </td>
                                        <td className="border-2 border-stone-950 p-2 text-stone-800 text-justify">
                                            {row.leatherworkers}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="p-3 bg-stone-100 border border-stone-400 rounded-sm text-[10px] italic leading-relaxed text-stone-700">
                        <strong>GM Note on Matrix tracking:</strong> Photocopy
                        or map each player's standing on this table. Actions
                        affecting Soshi, Shosuro, or Bayushi opium syndicates
                        directly shift standings. Any changes in Hyobu's
                        sentiment should shift adjacent factions by one step in
                        the same direction.
                    </div>
                </div>

                {/* PAGE FOOTER */}
                <div className="border-t border-stone-400 mt-8 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>GM BOOK</span>
                    <span>PAGES 66-67 SPREAD</span>
                    <span>RYOKO OWARI - CITY OF LIES</span>
                </div>
            </div>
        </div>
    )
}
