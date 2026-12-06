import React from 'react'
import {
    ShieldAlert,
    Compass,
    Sword,
    ShieldCheck,
    UserCheck,
} from 'lucide-react'

export default function GmBookLoyalties() {
    return (
        <div className="space-y-16">
            {/* PAGE 68: CLAN LOYALTIES - SCORPION, UNICORN, CRAB, CRANE */}
            <div
                id="gm-page-68"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    GM BOOK * PAGE 68
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-3">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            Clan Loyalties
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase tracking-wider">
                            How the clans of Rokugan perceive and react to new
                            magistrates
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
                                        Once the characters realize that Kaiu
                                        Shinya is actually a Shadowlands
                                        creature... what about all the weapons
                                        he's made? Are they tainted too?
                                    </p>
                                    <p>
                                        <strong className="text-red-900 uppercase block font-mono">
                                            Focus:
                                        </strong>
                                        Not everyone with a Shinya blade is
                                        willing to admit it, for fear that
                                        either (1) it will turn out to be
                                        tainted and they'll lose face for not
                                        realizing it or (2) it will turn out to
                                        be OK and they'll have to give up a nice
                                        weapon.
                                    </p>
                                    <p>
                                        <strong className="text-red-900 uppercase block font-mono">
                                            Strike:
                                        </strong>
                                        It turns out that Shinya made at least
                                        one cursed blade; it's a naginata in the
                                        possession of Yogo Osako. It's a 3k4
                                        weapon, it's 4k5 against people with
                                        Honor 3 or above. When Osako hears that
                                        Shinya's weapons may be evil, she freely
                                        surrenders hers for examination and
                                        begins ruthlessly looking for others.
                                        Certain people within the city now
                                        realize they can cause plenty of trouble
                                        for their rivals by accusing them of
                                        hiding Shinya's weapons. Can the
                                        magistrates tell real accusations from
                                        false - and cursed weapons from normal
                                        ones?
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* MAIN TEXT RIGHT PANEL */}
                        <div className="md:col-span-8 text-xs leading-relaxed text-stone-850 space-y-4 text-justify">
                            <p className="italic text-stone-700">
                                Naturally, the reaction that the shiny new
                                magistrates can expect in Ryoko Owari depends on
                                their clan.
                            </p>

                            <div>
                                <h4 className="font-serif font-black text-sm uppercase tracking-wider text-[#7f1d1d] mt-4 mb-2 flex items-center gap-1">
                                    <ShieldCheck className="w-4 h-4 text-[#7f1d1d]" />{' '}
                                    Scorpion Clan
                                </h4>
                                <p>
                                    A Scorpion magistrate is not going to be a
                                    big shock to anyone, since this is a
                                    Scorpion-held city. The Scorpions in the
                                    city are overjoyed that someone "who
                                    understands how the world works" is finally
                                    in charge. They expect a Scorpion magistrate
                                    to be corruptible and biased - in other
                                    words, a real team player. On the popularity
                                    chart, the Bayushis and Shosuros will
                                    initially be "friendly."
                                </p>
                                <p className="mt-1">
                                    The Unicorns are as dismayed as the
                                    Scorpions are pleased. To them, it appears
                                    that the Emerald Magistrate is giving up on
                                    Ryoko Owari and condemning it to be an
                                    opium-soaked hellhole forever. It takes a
                                    lot of convincing to win them over -
                                    especially since they interpret any friendly
                                    gesture as a plot or a trick. On the chart,
                                    the Unicorn clan will have a Dislike of
                                    Scorpion magistrates. Everyone else figures
                                    that the magistrate means "business as
                                    usual." There's speculation on whether this
                                    means that the Imperial Taxes will be
                                    lowered, or whether the Scorpion magistrates
                                    are a concession to keep taxes high.
                                </p>
                            </div>

                            <div className="border-t border-stone-300 pt-4">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wider text-emerald-800 mt-2 mb-2 flex items-center gap-1">
                                    <Compass className="w-4 h-4 text-emerald-800" />{' '}
                                    Unicorn Clan
                                </h4>
                                <p>
                                    The Scorpion clan has long suspected that
                                    the Emerald Champion would like to take
                                    Ryoko Owari away from them and give it to
                                    his Unicorn Clan buddies. (Incidentally,
                                    they're right - that's why the Imperial
                                    taxes have been so high for so long.) A
                                    Unicorn Magistrate is going to be regarded
                                    as an enemy by the Scorpions until proven
                                    otherwise (though of course it would be a
                                    shabby sort of Scorpion who would make their
                                    venom obvious). On the popularity chart,
                                    this translates to Dislike from the Bayushis
                                    and Mild Dislike from the Shosuros.
                                </p>
                                <p className="mt-1">
                                    The Unicorn clan welcome the magistrate with
                                    open arms, many gifts, and countless stories
                                    about those bad, nasty Scorpions. They won't
                                    come out and say they expect a break on
                                    their taxes and tariffs, but Shinjo Sanefusa
                                    (P12) may imply that only a Unicorn knows
                                    the real value of imported goods and that
                                    other clan magistrates always evaluate them
                                    as having greater prices... They'll be
                                    Friendly on the popularity chart. Those
                                    outside the two major clans perceive a
                                    Unicorn magistrate to be a little naive and
                                    unsophisticated - in many cases the worst
                                    interpretation is put on every action.
                                    However, he is also considered moderately
                                    honest, but not too honest to be effective.
                                </p>
                            </div>

                            <div className="border-t border-stone-300 pt-4">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wider text-stone-900 mt-2 mb-2 flex items-center gap-1">
                                    <Sword className="w-4 h-4 text-stone-700" />{' '}
                                    Crab Clan
                                </h4>
                                <p>
                                    Thanks to the ancient efforts of Shosuro
                                    Sanekata (immortalized in the annual
                                    Liberation Day celebration (G4)), Crabs are
                                    widely regarded as buffoons in Ryoko Owari -
                                    ham-fisted warriors who can be distracted by
                                    a cup of sake and bought off with a geisha
                                    in a tight kimono. The Scorpions are openly
                                    very friendly, while laughing behind their
                                    masks. Criminals breathe sighs of relief and
                                    other citizens shrug their shoulders.
                                </p>
                                <p className="mt-1">
                                    Only the Unicorn clan evaluates a Crab
                                    magistrate with objectivity - for once,
                                    their general ignorance of custom and
                                    tradition works in their favor. On the
                                    popularity chart, the Unicorn are Neutral,
                                    while the Shosuros and Bayushis have a Mild
                                    Dislike (but act like they're Friendly).
                                </p>
                                <p className="mt-1">
                                    Kaiu Shinya (P23) is a bit nervous, unless
                                    the magistrate is a shugenja - then he's{' '}
                                    <em>very</em> nervous. He acts friendly and
                                    welcoming, but privately he's plotting his
                                    escape - or trying to figure a way to remove
                                    or discredit the magistrate. Yasuki Nobuko
                                    (P24), on the other hand, is delighted and
                                    quickly attaches herself to the Crab
                                    magistrate(s) as a general lapdog, toady and
                                    pest.
                                </p>
                            </div>

                            <div className="border-t border-stone-300 pt-4">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wider text-sky-800 mt-2 mb-2 flex items-center gap-1">
                                    <UserCheck className="w-4 h-4 text-sky-800" />{' '}
                                    Crane Clan
                                </h4>
                                <p>
                                    The last Crane magistrate was a pleasant
                                    surprise for everyone involved. The Unicorn
                                    were impressed with his aggressive pursuit
                                    of the Ryoko "ninja" (T3), while the
                                    Scorpion were pleased that he spoke the
                                    language of bribery and corruption. Both
                                    clans hope that a new Crane means things
                                    will stay the same - the Unicorn thinking
                                    that this means decent policing, and the
                                    Scorpion thinking it means indecent
                                    policing.
                                </p>
                                <p className="mt-1">
                                    Once again, we see a Crane who gave everyone
                                    what they wanted, even when they wanted
                                    different things. Can the magistrates step
                                    into Naritoki's (P25) shoes? Even if they
                                    do, can they conceal their corruption from
                                    the Unicorn with the confidence that the
                                    crimes they do pursue don't have Scorpions
                                    behind them?
                                </p>
                                <p className="mt-1">
                                    These high expectations extend beyond the
                                    two major clans. Everyone has high
                                    expectations of a Crane - except possibly
                                    the Lion clan (who have more experience with
                                    Cranes than most). The popularity chart of a
                                    Crane magistrate will start at the Friendly
                                    level with the Bayushis, Shosuros and
                                    Unicorns, and both the geishas. The Lions
                                    and Leatherworkers, however, will start at
                                    the level of Mild Dislike.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* PAGE FOOTER */}
                <div className="border-t border-stone-400 mt-8 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>GM BOOK</span>
                    <span>PAGE 68</span>
                    <span>RYOKO OWARI - CITY OF LIES</span>
                </div>
            </div>

            {/* PAGE 69: CLAN LOYALTIES - CRANE CONT. & DRAGON */}
            <div
                id="gm-page-69"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    GM BOOK * PAGE 69
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-3">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            Clan Loyalties (Cont.)
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase tracking-wider">
                            The delicate Crane alignments & the mysterious
                            Dragon Clan approaches
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-justify text-stone-850">
                        {/* COLUMN 1 */}
                        <div className="space-y-4">
                            <h4 className="font-serif font-bold text-sm text-stone-950 uppercase tracking-wider border-b border-stone-300 pb-1">
                                Crane Clan (Continued)
                            </h4>
                            <p>
                                Any Crane magistrates can expect substantial
                                aid, advice and information from Doji Sukemara
                                (P27) - if they ask for it. (Offering help
                                unasked would indicate that he thought them
                                incapable of their task.) They won't have to ask
                                for help from Michitaka (P26) - he's eager to
                                find his cousin's assassins, but has no idea how
                                to go about it. S/he is almost pathetically
                                pleased that there are more Cranes around to
                                help him against those sneaky Scorpions and
                                oafish Unicorns.
                            </p>

                            {/* ILLUSTRATION CARD */}
                            <div className="p-4 bg-stone-200 border border-stone-400 rounded-sm mt-4 text-[11px] leading-relaxed text-stone-700">
                                <span className="font-bold uppercase text-stone-950 block mb-1">
                                    Illustration Note * The Kimono Presentation:
                                </span>
                                A high-ranking noblewoman stands proudly
                                presenting an incredibly detailed, silk floral
                                kimono to a kneeling Crane woman, who looks up
                                with profound reverence, capturing the aesthetic
                                court culture of the city.
                            </div>
                        </div>

                        {/* COLUMN 2 */}
                        <div className="space-y-4">
                            <h4 className="font-serif font-black text-sm uppercase tracking-wider text-emerald-950 flex items-center gap-1.5 mb-2">
                                <UserCheck className="w-4 h-4 text-emerald-900" />{' '}
                                Dragon Clan
                            </h4>
                            <p>
                                No one knows what to make of a Dragon
                                magistrate. Both the Scorpion and the Unicorn
                                are tentative in their approaches and pause
                                often to scratch their heads and ask themselves
                                "what did she <em>mean</em> by that?"
                            </p>
                            <p>
                                A Dragon who is outgoing and friendly appears to
                                the Scorpion as someone who is naive and easy to
                                trick, while the Unicorn respond with friendship
                                in return. A Dragon who acts mysterious and
                                forbidding scares the Scorpion, who will waste
                                plenty of time chasing their own tails and
                                trying to figure out what the Dragon is really
                                up to. However, a mysterious Dragon also seems
                                very off-putting to the Unicorn.
                            </p>
                            <p>
                                To the surprise of everyone in Ryoko Owari,
                                Kitsuki Jotomon (P28) neither asks for nor
                                offers special treatment to Dragon magistrates.
                            </p>
                            <p className="bg-[#ECE8DC]/50 p-3 border-l-4 border-stone-700 text-stone-800">
                                <strong>Attitude Chart Modifier:</strong> On the
                                popularity chart, a Dragon starts universally{' '}
                                <strong>Neutral</strong> with all factions,
                                geishas, and cartels.
                            </p>
                        </div>
                    </div>
                </div>

                {/* PAGE FOOTER */}
                <div className="border-t border-stone-400 mt-8 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>GM BOOK</span>
                    <span>PAGE 69</span>
                    <span>RYOKO OWARI - CITY OF LIES</span>
                </div>
            </div>

            {/* PAGE 70: CLAN LOYALTIES - LION & PHOENIX */}
            <div
                id="gm-page-70"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    GM BOOK * PAGE 70
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-3">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            Clan Loyalties (Cont.)
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase tracking-wider">
                            The steel honor of the Lion Clan & the intellectual
                            Phoenix Clan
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
                                        Iuchi Sadako approaches the magistrates.
                                        She claims she's deciphered the "Memoirs
                                        of an Opium Eater" that have so
                                        scandalized Ryoko Owari. She not only
                                        knows who wrote it, she knows who all
                                        the people in it are - the people who
                                        are often referred to only by letters.
                                        She is (of course) unaware that the
                                        magistrates have a decoded copy.
                                    </p>
                                    <p>
                                        <strong className="text-red-900 uppercase block font-mono">
                                            Focus:
                                        </strong>
                                        Can the magistrates shut her up? Do they
                                        even want to? Is she even right about
                                        who the people in the book are? Can they
                                        protect her from reprisals (of whatever
                                        sort) if she reveals what she's figured
                                        out?
                                    </p>
                                    <p>
                                        <strong className="text-red-900 uppercase block font-mono">
                                            Strike:
                                        </strong>
                                        She definitely figured out that the
                                        "Memoirs" were written by Shiba Shonagon
                                        - and now she suspects that Shonagon was
                                        killed by Yogo Osako. What if she's
                                        right?
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* MAIN TEXT RIGHT PANEL */}
                        <div className="md:col-span-8 text-xs leading-relaxed text-stone-850 space-y-4 text-justify">
                            <div>
                                <h4 className="font-serif font-black text-sm uppercase tracking-wider text-amber-900 flex items-center gap-1.5 mb-2">
                                    <Sword className="w-4 h-4 text-amber-800" />{' '}
                                    Lion Clan
                                </h4>
                                <p>
                                    No one is pleased to see another Lion
                                    magistrate. Matsu Shigeko's steely honor and
                                    unwillingness to bend the rules annoyed the
                                    Scorpions. The Unicorns admired her
                                    principles, but were very aware that she was
                                    completely unable to cope with even the
                                    normal "background" corruption of Ryoko
                                    Owari - let alone the vileness of its master
                                    criminals.
                                </p>
                                <p className="mt-1">
                                    In short, Lions are expected to be
                                    completely honorable and completely
                                    ineffectual - both in the most inconvenient
                                    ways possible. Everyone on the popularity
                                    chart will start at{' '}
                                    <strong>Mild Dislike</strong>, except
                                    possibly the Leatherworkers.
                                </p>
                                <p className="mt-1">
                                    Kitsu Senshi (P30) is happy to see new Lions
                                    in the city. She thinks Ryoko Owari needs a
                                    good spanking, and the Lion clan is the one
                                    for the job. Ikoma Yoriko (P29) is also
                                    pleased, because she's found that her
                                    clansmen are the easiest to jerk around.
                                </p>
                            </div>

                            <div className="border-t border-stone-300 pt-4">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wider text-red-950 flex items-center gap-1.5 mb-2">
                                    <UserCheck className="w-4 h-4 text-red-900" />{' '}
                                    Phoenix Clan
                                </h4>
                                <p>
                                    Given the less-than-sterling examples of
                                    Shonagon and Kinto (P31), people are likely
                                    to dismiss Phoenix magistrates out of hand,
                                    regarding them as helpless intellectuals
                                    unable to cope with the real world. If
                                    they're shugenja, their power is respected -
                                    but no one has any confidence in their
                                    ability to find the proper targets for their
                                    power. If they're samurai, they're regarded
                                    as pretty much useless.
                                </p>
                                <p className="mt-1">
                                    The Scorpion hold a Phoenix in such contempt
                                    that he will largely be ignored until s/he
                                    proves either irritating or useful. The
                                    Unicorn treat him with respect and courtesy,
                                    but make no exceptional efforts to be
                                    sociable.
                                </p>
                                <p className="mt-1">
                                    The Phoenix magistrate's popularity chart
                                    starts with <strong>Mild Dislike</strong>{' '}
                                    from the Scorpions and Unicorns, and{' '}
                                    <strong>Neutrality</strong> from everyone
                                    else - unless you expect the Monks of
                                    Daikoku (or any other religious figures) to
                                    be prominent. Any religious person or group
                                    starts out Friendly towards the Phoenix.
                                </p>
                                <p className="mt-1">
                                    One friendly face a Phoenix finds in Ryoko
                                    Owari is Kinto, who may even try to interest
                                    them in joining his cult. The other is Iuchi
                                    Sadako (P21). Sadako hopes that the Phoenix
                                    clan, more than any other, are willing to
                                    give her investigations a fair hearing.
                                </p>
                            </div>

                            {/* ILLUSTRATION CARD */}
                            <div className="p-4 bg-[#ECE8DC] border border-stone-400 rounded-sm mt-4 text-[11px] leading-relaxed text-stone-700">
                                <span className="font-bold uppercase text-stone-950 block mb-1">
                                    Illustration Note * Sumo Grappling Match:
                                </span>
                                Two massive sumo wrestlers clash with raw power
                                in the center of a circular sandy ring,
                                surrounded by a roaring crowd of colorful
                                peasants, traveling merchants, and critical
                                samurai spectators.
                            </div>
                        </div>
                    </div>
                </div>

                {/* PAGE FOOTER */}
                <div className="border-t border-stone-400 mt-8 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>GM BOOK</span>
                    <span>PAGE 70</span>
                    <span>RYOKO OWARI - CITY OF LIES</span>
                </div>
            </div>
        </div>
    )
}
