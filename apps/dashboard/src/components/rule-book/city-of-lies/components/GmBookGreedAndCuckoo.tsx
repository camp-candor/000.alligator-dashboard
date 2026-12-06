import React from 'react'
import { ShieldAlert, Sparkles, TrendingUp, Skull, ShieldX } from 'lucide-react'

export default function GmBookGreedAndCuckoo() {
    return (
        <div className="space-y-16">
            {/* PAGE 75: GREED IS GOOD */}
            <div
                id="gm-page-75"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    GM BOOK * PAGE 75
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-3">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            Greed Is Good
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase tracking-wider">
                            The merchant patron angle & Clan motivations for
                            Unicorn, Lion, and Scorpion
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
                                        The first night the new magistrates
                                        arrive, they find two invitations
                                        waiting for them. One is from the Shinjo
                                        family and the other is from the Shosuro
                                        family; both invite all the magistrates
                                        to dinner.
                                    </p>
                                    <p>
                                        <strong className="text-red-900 uppercase block font-mono">
                                            Focus:
                                        </strong>
                                        Both dinners are on the same night.
                                    </p>
                                    <p>
                                        <strong className="text-red-900 uppercase block font-mono">
                                            Strike:
                                        </strong>
                                        The magistrates can choose to either
                                        insult one family and stroke the other,
                                        or they can split up and divide the
                                        perceived loyalties of the party, or
                                        they can decline both invitations and
                                        earn the grudging and resentful respect
                                        of both.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* MAIN TEXT RIGHT PANEL */}
                        <div className="md:col-span-8 text-xs leading-relaxed text-stone-850 space-y-4 text-justify">
                            <p>
                                Ryoko Owari's most obvious face is "major
                                economic hub." There's a reason so many samurai
                                are merchant patrons; it's because there's a lot
                                of money to be made. Maybe your characters don't
                                give a fig for the Emperor's justice; they're
                                going to buy some honor by getting stinkin'
                                rich.
                            </p>
                            <p>
                                Many of the hooks used for criminals (see{' '}
                                <em>Reservoir Dogs</em>, above) can be used for
                                honest businessmen with a little tinkering.
                                After all, is a samurai from outside the city
                                going to understand the working of the{' '}
                                <em>kajinin</em> gangs (G12)? The question of
                                cooperating with the opium cartels is also
                                highly significant; during the Opium War
                                scenario, being their friends can be almost as
                                dangerous as being their enemies.
                            </p>
                            <p>
                                A successful merchant could become a third
                                corner in the rivalry between Korechika (P5) and
                                the Shinjos (P11, P12, P43), and wind up having
                                to use politics, cash and any other strategy to
                                keep merchants as vassals.
                            </p>
                            <p>
                                Here's the important thing to remember when
                                running a group who are focused on merchant
                                endeavors; give them something they don't want
                                to lose. As soon as they've got mental value
                                invested in something (or things) it becomes
                                easy to motivate them by presenting threats or
                                opportunities in financial terms.
                            </p>

                            <div className="border-t border-stone-300 pt-4 space-y-3">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wider text-emerald-900 flex items-center gap-1">
                                    <TrendingUp className="w-4 h-4 text-emerald-800" />{' '}
                                    UNICORN CLAN
                                </h4>
                                <p>
                                    Ryoko Owari is the gateway to trade between
                                    the Crab and Unicorn clans, and is also a
                                    major juncture for getting Unicorn goods to
                                    the Wasp and Fox clans. As such, the
                                    Unicorns want things to go their way in the
                                    city - but there's been a big gap between
                                    what they want and how things actually go.
                                    Their influence in the city is significant,
                                    but they want more - so they'll send more
                                    people, hoping that new blood will not only
                                    give the Ides and Shinjos in the city a new
                                    perspective, but will also serve to remind
                                    them of their heritage in a city full of
                                    temptations.
                                    <span className="block text-[11px] font-mono mt-1 text-stone-500 uppercase">
                                        SEE ALSO: The Truth Is Out There, Greed
                                        is Good
                                    </span>
                                </p>
                            </div>

                            <div className="border-t border-stone-300 pt-4 space-y-3">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wider text-amber-950 flex items-center gap-1">
                                    <Sparkles className="w-4 h-4 text-amber-800" />{' '}
                                    LION CLAN
                                </h4>
                                <p>
                                    The Way of the Lion is the warrior's path;
                                    and a critical step for the wise warrior is
                                    to know thy enemy. Therefore, a Lion (or
                                    group of Lions) can be sent to Ryoko Owari
                                    by their family or clan daimyo with orders
                                    to secretly answer the following questions:
                                </p>
                                <ul className="list-disc list-inside space-y-1 pl-4 font-mono text-[11px] text-stone-750">
                                    <li>
                                        How critical is Ryoko Owari to a
                                        Scorpion military mobilization?
                                    </li>
                                    <li>
                                        What are the tactical assumptions of the
                                        city's defenders? How can these
                                        assumptions be subverted?
                                    </li>
                                    <li>
                                        What are its defensive strengths and how
                                        can they best be countered?
                                    </li>
                                    <li>
                                        What are its weaknesses and how can they
                                        most effectively be exploited?
                                    </li>
                                    <li>
                                        What are the defensive strengths and
                                        weaknesses of the nearby Yogo and Soshi
                                        castles?
                                    </li>
                                    <li>
                                        Develop and discuss three different
                                        invasion plans for the city.
                                    </li>
                                </ul>
                                <p>
                                    The daimyo will stress the need to avoid
                                    entanglements in any Scorpion plot that
                                    could be used to control the character, and
                                    that it's absolutely imperative that the
                                    mission remain utterly secret. After all, if
                                    the Scorpions find out the PCs are spies,
                                    they won't be killed; they'll be fed false
                                    information that could cause incalculable
                                    harm to a Lion clan battle effort. So if the
                                    PCs screw up, it won't be their lives; it'll
                                    be the lives of their brothers. Luckily,
                                    they can count on some help from the locals;
                                    Kitsu Senshi (P30) is wise and
                                    knowledgeable, and the honor of Ikoma Yoriko
                                    (P29) is unquestioned.
                                    <span className="block text-[11px] font-mono mt-1 text-stone-500 uppercase">
                                        SEE ALSO: Path of Blood
                                    </span>
                                </p>
                            </div>

                            <div className="border-t border-stone-300 pt-4 space-y-3">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wider text-red-950 flex items-center gap-1">
                                    <Skull className="w-4 h-4 text-red-800" />{' '}
                                    SCORPION CLAN
                                </h4>
                                <p>
                                    Scorpions (either individually or in a
                                    group) might go to Ryoko Owari to seek their
                                    fortune, because an ally (or enemy) lives
                                    there, or because it's a city where people
                                    commit indiscretions - making it a perfect
                                    place to establish a lucrative blackmail
                                    operation.
                                </p>
                                <p>
                                    If you want to start a party of Scorpions in
                                    Ryoko Owari, you might have them assembled
                                    and sent off to "discover the truth about
                                    the opium situation and report it to me
                                    only." They could be sent by the family
                                    daimyo of the Bayushi, Shosuro or Soshi
                                    families - after all, any inspection
                                    announced beforehand would only show what
                                    the cartels wanted seen. If the PCs find out
                                    a lot, then Shoju (or whoever sent them)
                                    knows that the opium operations are
                                    vulnerable to investigation. If the PCs
                                    learn nothing, then their patron knows
                                    they're expendable and can be sent on more
                                    dangerous missions.
                                    <span className="block text-[11px] font-mono mt-1 text-stone-500 uppercase">
                                        SEE ALSO: Reservoir Dogs
                                    </span>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* PAGE FOOTER */}
                <div className="border-t border-stone-400 mt-8 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>GM BOOK</span>
                    <span>PAGE 75</span>
                    <span>RYOKO OWARI - CITY OF LIES</span>
                </div>
            </div>

            {/* PAGE 76: CLANS PART TWO: CRAB, CRANE, PHOENIX, DRAGON */}
            <div
                id="gm-page-76"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    GM BOOK * PAGE 76
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-3">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            The Warrior, Courtier, and Priest Angles
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase tracking-wider">
                            Specific campaign objectives for Crab, Crane,
                            Phoenix, and Dragon Clans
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
                                        Strictly by chance (or destiny) the
                                        magistrates run into a man walking
                                        through the woods while they're out
                                        hunting.
                                    </p>
                                    <p>
                                        <strong className="text-red-900 uppercase block font-mono">
                                            Focus:
                                        </strong>
                                        He's dead. Keeps walking though.
                                    </p>
                                    <p>
                                        <strong className="text-red-900 uppercase block font-mono">
                                            Strike:
                                        </strong>
                                        This is a guy who tried to work for both
                                        a maho sorcerer and one of the power
                                        groups in the city (the Moon Cult, the
                                        Ryoko Ninja - whoever) and play them off
                                        against each other. The sorcerer and
                                        power group agreed on one thing - this
                                        guy had to suffer. So now, every couple
                                        months or so, the power group slowly
                                        tortures him to death, then sends the
                                        body to the maho to get resurrected so
                                        it can be tortured to death again. If
                                        the PCs kill it, the group will look for
                                        its undead chew toy. If they don't, it
                                        will lead them to their hideout.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* MAIN TEXT RIGHT PANEL */}
                        <div className="md:col-span-8 text-xs leading-relaxed text-stone-850 space-y-4 text-justify">
                            <div>
                                <h4 className="font-serif font-black text-sm uppercase tracking-wider text-stone-950 mb-2">
                                    Crab Clan
                                </h4>
                                <p>
                                    In the past year, two prominent Crabs have
                                    gotten into serious and public trouble with
                                    opium. Specifically, a Crab magistrate was
                                    revealed to be involved in the opium trade
                                    and was killed by Bayushi Saigo (see page
                                    93), and one of the Kaiu family master
                                    engineers was found dead of an overdose
                                    while on duty in the Shadowlands.
                                </p>
                                <p className="mt-1">
                                    Like an iceberg, the visible part of the
                                    Crab clan's opium problem is only a
                                    fraction. For each public humiliation, many
                                    samurai are addicted - and some of the
                                    addicted are being blackmailed as well. No
                                    Crab likes to be weak. Opium makes warriors
                                    weak. Therefore, opium must be stopped. PCs
                                    may be sent to Ryoko Owari with specific
                                    orders to destroy the opium trade - a
                                    daunting task by anyone's standards.
                                    However, on the plus side, they don't have
                                    the complications and responsibilities of an
                                    Emerald Magistrate; beating someone's skull
                                    in with an iron club doesn't require an
                                    Order of Appearance.
                                    <span className="block text-[11px] font-mono mt-1 text-stone-500 uppercase">
                                        SEE ALSO: Greed is Good, Path of Blood
                                    </span>
                                </p>
                            </div>

                            <div className="border-t border-stone-300 pt-4">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wider text-stone-950 mb-2">
                                    Crane Clan
                                </h4>
                                <p>
                                    The Crane clan has a hundred mouths to
                                    whisper in the Emperor's right ear. The
                                    Scorpion has two mouths to whisper in his
                                    left - but those are the mouths of Shoju and
                                    Kachiko, which gives the Scorpions a
                                    powerful voice in determining Imperial
                                    appointments.
                                </p>
                                <p className="mt-1">
                                    The Scorpions like to put a Crane in a
                                    powerful position - as long as it's a Crane
                                    they trust. (Of course, "trust" is a
                                    slippery concept when speaking of Scorpions.
                                    It usually means "can humiliate into seppuku
                                    in a pinch.") Now, the Cranes want to beat
                                    the Scorpions at their own game of
                                    deception. The mission of the PCs is to go
                                    to Ryoko Owari and get blackmailed - or at
                                    least to engineer it so that the Scorpions
                                    believe they're blackmailing the PCs. This
                                    is a difficult, dangerous and humiliating
                                    role - but if the PCs can endure it, the
                                    Crane will propose them for important
                                    government positions, and the Scorpion will
                                    ensure that they get them. Then, when the
                                    Scorpions rely on them to obey at a critical
                                    time, the PCs can betray them, reveal that
                                    the transgression for which they're being
                                    blackmailed is phony, and cause the
                                    Scorpions tremendous loss of face. As a
                                    bonus, any blackmailer who dropped the ball
                                    so obviously would be hard put to survive
                                    the wrath of his clansmen.
                                    <span className="block text-[11px] font-mono mt-1 text-stone-500 uppercase">
                                        SEE ALSO: Greed is Good
                                    </span>
                                </p>
                            </div>

                            <div className="border-t border-stone-300 pt-4">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wider text-stone-950 mb-2">
                                    Phoenix Clan
                                </h4>
                                <p>
                                    The Phoenix clan has its suspicions about
                                    the Scorpion clan. Actually, they have their
                                    suspicions about the Crab, Unicorn and
                                    Dragon clans too, but the characters only
                                    need concern themselves with the Scorpions.
                                </p>
                                <p className="mt-1">
                                    The mission of the PCs, should they choose
                                    to accept it, is to evaluate and report on
                                    the Soshi and Yogo schools, providing
                                    preliminary information about rumors of
                                    corruption and dark magics. Should
                                    sufficient suspicion of wrongdoing emerge,
                                    an Inquisition will be held. Ryoko Owari
                                    will serve as their base of operations;
                                    being a cosmopolitan city, it will be
                                    usefully less likely for suspicious black
                                    sorcerers to strike at them directly. (The
                                    Phoenix are well aware a{' '}
                                    <em>maho-tsukai</em> pays for power with
                                    subtlety.) As an addendum, the Phoenix clan
                                    would be pleased if the PCs could ascertain
                                    the truth behind the publication of the
                                    disturbing "Memoirs of an Opium Eater" - a
                                    book which casts a dark shadow of dishonor
                                    on the Shiba family, despite its dubious
                                    authenticity.
                                    <span className="block text-[11px] font-mono mt-1 text-stone-500 uppercase">
                                        SEE ALSO: The Truth Is Out There
                                    </span>
                                </p>
                            </div>

                            <div className="border-t border-stone-300 pt-4">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wider text-stone-950 mb-2">
                                    Dragon Clan
                                </h4>
                                <p>
                                    Aw, who knows why the Dragon clan does
                                    anything? If you want to have real fun with
                                    them, have Togashi Yokuni send them. Just
                                    say that he's told them "Your destinies lie
                                    at Journey's End." Give a slew of ambiguous
                                    clues about what they're supposed to do (all
                                    planned out in advance to lead them to
                                    maximum trouble) along with some puzzling
                                    stuff that just sounds good.
                                    <span className="block text-[11px] font-mono mt-1 text-stone-500 uppercase">
                                        SEE ALSO: The Truth Is Out There
                                    </span>
                                </p>
                            </div>

                            {/* ILLUSTRATION CARD */}
                            <div className="p-4 bg-[#ECE8DC] border border-stone-400 rounded-sm mt-4 text-[11px] leading-relaxed text-stone-700">
                                <span className="font-bold uppercase text-stone-950 block mb-1">
                                    Illustration Note * Kimono Fitting Detail:
                                </span>
                                A highly descriptive illustration showing a
                                kneeling lady adjusting the lower hem of a
                                lavishly embroidered kimono for her mistress,
                                highlighting the courtliness of the noble
                                quarters.
                            </div>
                        </div>
                    </div>
                </div>

                {/* PAGE FOOTER */}
                <div className="border-t border-stone-400 mt-8 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>GM BOOK</span>
                    <span>PAGE 76</span>
                    <span>RYOKO OWARI - CITY OF LIES</span>
                </div>
            </div>

            {/* PAGE 77: THE CUCKOO'S EGG */}
            <div
                id="gm-page-77"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    GM BOOK * PAGE 77
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-3">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            The Cuckoo's Egg
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase tracking-wider">
                            A plot complication recommended only for sadistic
                            GMs and uncomplaining players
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
                                        A menacing ogre swaggers out of the
                                        forest and starts snacking on fishermen,
                                        farmers, and anyone else who has the
                                        misfortune to run across it.
                                    </p>
                                    <p>
                                        <strong className="text-red-900 uppercase block font-mono">
                                            Focus:
                                        </strong>
                                        Kitsuki Jotomon (P28), Otaku Genshi
                                        (P19), Bayushi Otodo (P7) and Shosuro
                                        Jocho (P2) all want to hunt the critter
                                        down - even though it's (technically)
                                        the job of the magistrates.
                                    </p>
                                    <p>
                                        <strong className="text-red-900 uppercase block font-mono">
                                            Strike:
                                        </strong>
                                        The two Scorpions pay off barge men not
                                        to carry samurai across the river while
                                        they're on the trail, and they arrange
                                        "accidents" that clog the bridges
                                        closest to the ogre sighting. Genshi, in
                                        turn, lets Fade and his bandits know
                                        that the Scorpions are heading to the
                                        woods - resulting in a humiliating
                                        ambush and retreat. Meanwhile, the ogre
                                        continues to rampage.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* MAIN TEXT RIGHT PANEL */}
                        <div className="md:col-span-8 text-xs leading-relaxed text-stone-850 space-y-4 text-justify">
                            <p className="font-bold text-[#7f1d1d] uppercase font-mono tracking-wider text-[10px] flex items-center gap-1">
                                <ShieldX className="w-4 h-4 text-red-700" />{' '}
                                WARNING: SADISTIC GAME MASTERS ONLY
                            </p>
                            <p>
                                Here's how it works; when the PCs come to Ryoko
                                Owari, they'll probably meet Hyobu eventually.
                                When they do, have her pick out one character
                                and favor him (it has to be a him, and one
                                without Benten's Blessing) especially. She won't
                                give any reason for this mysterious "soft spot",
                                but Jocho (P2), Kimi (P3), Gobei (P4), Sukemara
                                (P27), Senshi (P30), Kinto (P31) or any of the
                                local religious honchos (P37, P38, P39) can
                                explain it if they choose. It's simply this; the
                                character bears a resemblance to her late
                                husband, Governor Akitada.
                            </p>
                            <p>
                                This is all very well and good; the PC knows
                                that she's predisposed to like him, and as long
                                as he doesn't push his luck he has some minor
                                protection from her.
                            </p>
                            <p>Then one day, the axe falls.</p>
                            <p>
                                Hyobu's attitude reverses completely - even as
                                Kimi and Jocho seem to become more interested in
                                the character. It takes a bit of stretching and
                                promising, but eventually one of the Shosuros (
                                <em>not</em> Hyobu) can be convinced to reveal
                                the reason Hyobu has become so cold towards the
                                character.
                            </p>
                            <p className="bg-[#ECE8DC]/60 p-3 border-l-4 border-red-700 font-bold text-stone-900">
                                She's got evidence that he doesn't just look
                                like Akitada; there's a real chance that the
                                character is Akitada's illegitimate child.
                            </p>
                            <p>
                                This opens up lots and lots of ugliness for the
                                PC. I'm sure you can think of many problems that
                                could arise, but I'll get you started with a
                                few...
                            </p>

                            <ul className="list-disc list-inside space-y-1.5 pl-4 font-serif text-[11px] text-stone-900">
                                <li>
                                    Loss of prestige if the rumors about his
                                    ancestry get out.
                                </li>
                                <li>Confronting adulterous Mom.</li>
                                <li>Confronting cuckolded Dad.</li>
                                <li>
                                    Confronting confused siblings, who may now
                                    have inheritance issues. (
                                    <em>
                                        "You're carrying the sword of my
                                        grandfather. Your grandfather's sword
                                        rests in Jocho's scabbard."
                                    </em>
                                    )
                                </li>
                                <li>
                                    The suspicion that falls on those with "the
                                    Scorpion taint" - especially a suspected
                                    Scorpion in another clan's livery.
                                </li>
                            </ul>

                            <p className="mt-2">
                                As I said, this brings up all kinds of issues -
                                not only political and dramatic issues, but
                                themes of identity as well. This is a plot line
                                that can hack at the very root of a character's
                                identity - am I who I am, or do I carry the
                                blood of strangers? Do my deeds really matter,
                                or does all my glory accrue only unto a Scorpion
                                I never met?
                            </p>
                            <p>
                                Some players will really dig the conflict and
                                opportunity for introspection and character
                                development. Others want to keep their
                                character's back story sacred and unchanged.
                                It's up to each GM to decide if pulling this
                                trick is going to increase a player's fun or
                                unseat it. Handle with care.
                            </p>

                            {/* ILLUSTRATION CARD */}
                            <div className="p-4 bg-stone-200 border border-stone-400 rounded-sm mt-4 text-[11px] leading-relaxed text-stone-700">
                                <span className="font-bold uppercase text-stone-950 block mb-1">
                                    Illustration Note * The Secret Meeting:
                                </span>
                                Three mysterious samurai with topknots stand
                                together in a courtyard, glancing cautiously
                                around as they converse, perfectly embodying the
                                suspicious and conspiratorial tone of the
                                "Cuckoo's Egg" plot line.
                            </div>
                        </div>
                    </div>
                </div>

                {/* PAGE FOOTER */}
                <div className="border-t border-stone-400 mt-8 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>GM BOOK</span>
                    <span>PAGE 77</span>
                    <span>RYOKO OWARI - CITY OF LIES</span>
                </div>
            </div>
        </div>
    )
}
