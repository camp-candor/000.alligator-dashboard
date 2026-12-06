import React from 'react'
import { ShieldAlert, DollarSign, Target, Ghost, Skull } from 'lucide-react'

export default function GmBookCampaignSystems() {
    const priceList = [
        {
            item: 'Buy the friendship of a Fireman gang for a month',
            price: '5-10 silvers',
        },
        {
            item: 'Host a stylish, intimate gathering (5-10 guests)',
            price: '60 silvers',
        },
        {
            item: 'Host a lavish, massive party (all nobles invited)',
            price: '30 Koku',
        },
        {
            item: 'Hire a dozen peasant thugs for one raid',
            price: '10 silvers',
        },
        {
            item: 'Hire a dozen competent soldiers for a single raid *',
            price: '10 Koku',
        },
        {
            item: 'Hire a dozen elite horsemen for a single raid *',
            price: '20 Koku',
        },
        {
            item: "Buy up 1/6 of Ryoko Owari's opium crop **",
            price: '1000 Koku',
        },
        {
            item: 'Purchase a small skiff (adequate for getting to Teardrop Island)',
            price: '5 Koku',
        },
        {
            item: "Purchase a fast sailboat (faster than any barge; comparable to Fade's pirate ships)",
            price: '15-20 Koku',
        },
        {
            item: 'The average bribe for information, from an eta',
            price: '2 zeni',
        },
        { item: 'Average information bribe, from a heimin', price: '1 silver' },
        { item: 'Average information bribe, from a noble', price: '2 Koku' },
        {
            item: 'Bribing Yogo Osako (P10) to "forget" a crime committed by a magistrate',
            price: '10 Koku',
            note: "The price is what she'll accept; she'll initially ask for three times that much.",
        },
        {
            item: 'Bribing Yogo Osako to forget a crime committed by the friend of a magistrate',
            price: '5-15 Koku',
            note: "Again, she'll ask for three times as much - but she'll also accept payment in kind later on...",
        },
        {
            item: 'Bribing Governor Hyobu to "overlook" a serious indiscretion',
            price: '500 Koku',
            note: 'She won\'t haggle - but might also consider repayment in "favors".',
        },
    ]

    return (
        <div className="space-y-16">
            {/* PAGE 71: NARITOKI'S ASSASSIN */}
            <div
                id="gm-page-71"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    GM BOOK * PAGE 71
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-3">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            Naritoki's Assassin (T1)
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase tracking-wider">
                            Anatomy of a high-profile assassination and suspects
                            list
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
                                        A giant white rabbit, twice as big as a
                                        bull, is sighted in the Hidden Forest -
                                        where, as everyone knows, animals
                                        sometimes grow to monstrous sizes.
                                    </p>
                                    <p>
                                        <strong className="text-red-900 uppercase block font-mono">
                                            Focus:
                                        </strong>
                                        A rumor circulates that Bayushi Kachiko
                                        would pay a great deal, and bestow great
                                        honor, on anyone who could bring her
                                        such a huge rabbit pelt. If the
                                        magistrates have proved themselves
                                        capable, the Unicorn or Scorpion
                                        families (or both) might invite them
                                        along on a friendly hunting party.
                                    </p>
                                    <p>
                                        <strong className="text-red-900 uppercase block font-mono">
                                            Strike:
                                        </strong>
                                        This is actually a ploy by a group of
                                        mujina. They want to get a bunch of
                                        samurai out in the woods where they can
                                        lure them into embarrassing (but
                                        non-fatal) traps and snares. Once
                                        they've humiliated the samurai, they
                                        won't be able to resist revealing
                                        themselves so they can laugh, then run
                                        off to spread the word.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* MAIN TEXT RIGHT PANEL */}
                        <div className="md:col-span-8 text-xs leading-relaxed text-stone-850 space-y-4 text-justify">
                            <p>
                                The assassination of Ashidaka Naritoki (P25, T1)
                                has been given top priority by the Emerald
                                Magistrate for good reasons; striking at an
                                Emerald Magistrate is almost as bad as striking
                                at the Emperor himself.
                            </p>
                            <p>
                                Who would do it? After all, what enemies did
                                Naritoki have? He was protecting the interests
                                of the powerful opium cartels; the Ryoko Ninja
                                knew he could be reasonable if approached with
                                bribes; and the firemen thought he was defending
                                their interests from the Ryoko Ninja. He was
                                politically astute, wealthy, and stable; perhaps
                                the city wasn't measurably safer with him in
                                charge, but it was certainly more orderly, and
                                that was what everyone in power wanted.
                            </p>
                            <p>
                                The main suspects, with their motivations,
                                follow.
                            </p>

                            <div className="space-y-3 pl-4 border-l-2 border-stone-400 mt-4">
                                <p>
                                    <strong>* Ide Baranato (P14):</strong>{' '}
                                    Baranato accused True Word (P33), Naritoki's
                                    most trusted assistant, of complicity in his
                                    son's death (P15). Not long after that, he
                                    had a long talk with Naritoki, trying to
                                    encourage him to pursue the opium trade.
                                    Naritoki refused, saying that opium was the
                                    city's lifeblood; destroying it would hurt
                                    more than it would help. (This conversation
                                    could have taken place at a geisha house and
                                    been overheard, at your discretion.) But
                                    Baranato's a powerful magician; why would he
                                    have needed to risk involving men-at-arms
                                    who might betray him?
                                </p>
                                <p>
                                    <strong>
                                        * An anonymous criminal (T2, T3, T4):
                                    </strong>{' '}
                                    If Naritoki was getting too close to Fade,
                                    or The Wind, it might motivate either to
                                    remove him. This begs the question of how
                                    they knew he would be lightly guarded there
                                    and then, however. Besides, a criminal who
                                    could perform such an assassination would be
                                    well placed to perform much more lucrative
                                    crimes than those of Fade and The Wind. The
                                    Ryoko Ninja are a good possibility - except
                                    that Naritoki seemed to have them on the
                                    defensive.
                                </p>
                                <p>
                                    <strong>
                                        * Precious (P48) and/or Jewel (P49):
                                    </strong>{' '}
                                    They are in direct competition with Magda's
                                    (P47) House of Foreign Stories (L22) and
                                    both stand to gain if she's removed. The
                                    biggest barrier to acting against her
                                    directly was her lover Naritoki. However,
                                    they would know that the death of an Emerald
                                    Magistrate would be investigated far more
                                    thoroughly than the death of even a famous
                                    geisha. Furthermore, if they could arrange
                                    the death of Naritoki, what has kept Magda
                                    alive?
                                </p>
                            </div>

                            <p className="mt-4">
                                Those are suspects with obvious motivations; any
                                character in the city might have personal
                                reasons for wanting Naritoki dead. Perhaps Yogo
                                Osako (P10) knew about his deal with the Ryoko
                                Ninja and was envious of the power he was
                                amassing. Maybe Ample (P32) found out that
                                Naritoki was making fun of him behind his back.
                                Maybe Naritoki's own brother (P26) was tired of
                                playing second fiddle, and his whole mourning
                                and vengeance routine is just a big act. It
                                could be that Korechika (P5) felt that Naritoki
                                was allied with Hyobu (G9, P1) against him.
                                Possibilities abound.
                            </p>
                            <p>
                                If you've read the end of the "Who's Who"
                                chapter, you of course already know who arranged
                                Naritoki's death and who carried out the
                                command. It is a strange coincidence that this
                                assassination would mesh so perfectly with the
                                Baranato's timetable for destroying the opium
                                trade - a timetable that may have been
                                influenced by the diabolical machinations of the
                                Kolat...
                            </p>
                        </div>
                    </div>
                </div>

                {/* PAGE FOOTER */}
                <div className="border-t border-stone-400 mt-8 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>GM BOOK</span>
                    <span>PAGE 71</span>
                    <span>RYOKO OWARI - CITY OF LIES</span>
                </div>
            </div>

            {/* PAGE 72: RANK HAS ITS PRIVILEGES */}
            <div
                id="gm-page-72"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    GM BOOK * PAGE 72
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-3">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            Rank Has Its Privileges
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase tracking-wider">
                            Yearly stipends, services, bribery and retainer
                            market costs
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
                                        A monstrous flying oni with a woman's
                                        face on its gigantic tongue suddenly
                                        arrives in the forest and begins making
                                        a horrendous nuisance of itself. It's
                                        clearly nastier than an ogre.
                                    </p>
                                    <p>
                                        <strong className="text-red-900 uppercase block font-mono">
                                            Focus:
                                        </strong>
                                        This is the oni that Soshi Seiryoku
                                        (P9), under duress, gave her name. She's
                                        called it closer, hoping that someone
                                        will injure it enough that she can get
                                        some relief from it, or power over it.
                                        Seiryoku has made her move because Ikoma
                                        Yoriko (P29) is out of town.
                                    </p>
                                    <p>
                                        <strong className="text-red-900 uppercase block font-mono">
                                            Strike:
                                        </strong>
                                        The oni is tough for the magistrates to
                                        handle while Seiryoku is alive. If they
                                        can find the oni's name giver, they can
                                        kill her to weaken it. If they do that,
                                        though, they won't find out about
                                        Yoriko. (Eventually, Yoriko returns,
                                        uses her own oni to banish the Seiryoku
                                        oni, and punishes Soshi Seiryoku in an
                                        abominable fashion.)
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* PRICE TABLE RIGHT PANEL */}
                        <div className="md:col-span-8 text-xs leading-relaxed space-y-4">
                            <p className="text-justify">
                                As mentioned earlier, each magistrate gets a
                                yearly stipend, which can be spent at her
                                discretion. This raises the question (of course)
                                of what to buy? I mean, you can only purchase so
                                many fine kimonos and fancy horses.
                            </p>
                            <p className="text-justify font-bold bg-stone-100 p-3 border-l-4 border-stone-800">
                                To determine how much each magistrate gets,
                                divide 500 koku evenly among them, OR give them
                                100 a year each - whichever is more.
                            </p>
                            <p className="text-justify">
                                Since this is a game of high mystery and
                                adventure, not double entry accounting, I'm
                                giving you permission to assume that the
                                characters make enough money from their regular
                                holdings to keep them in a fashion befitting
                                their station. The stipend is free to be
                                hoarded, squandered - or used to hire
                                assistants.
                            </p>

                            {/* STYLISH PRICE ARCHIVE */}
                            <div className="border-2 border-stone-900 bg-white p-4 rounded-sm mt-4">
                                <span className="font-serif font-bold text-xs uppercase tracking-wider block border-b-2 border-stone-900 pb-1 mb-3 text-stone-950 flex items-center gap-1">
                                    <DollarSign className="w-4 h-4 text-stone-850" />{' '}
                                    SERVICE/ITEM PRICE ARCHIVE
                                </span>
                                <div className="space-y-2 font-mono text-[10px]">
                                    {priceList.map((row, idx) => (
                                        <div
                                            key={idx}
                                            className="border-b border-stone-200 pb-1">
                                            <div className="flex justify-between items-start gap-4">
                                                <span className="text-stone-800 text-left">
                                                    {row.item}
                                                </span>
                                                <span className="font-bold text-stone-950 shrink-0 text-right uppercase">
                                                    {row.price}
                                                </span>
                                            </div>
                                            {row.note && (
                                                <p className="text-[9px] text-stone-500 font-sans italic mt-0.5">
                                                    {row.note}
                                                </p>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* FOOTNOTES BOX */}
                            <div className="p-3 bg-stone-100 border border-stone-400 rounded-sm text-[10px] leading-relaxed text-stone-700 space-y-1 mt-4">
                                <p>
                                    <strong>* Note:</strong> these would
                                    probably be Thunder Guards, meaning
                                    magistrates would need permission from Hyobu
                                    (G9, P1) and Jocho (G10, P2). Or they could
                                    hire mercenaries at triple the price.
                                </p>
                                <p>
                                    <strong>** Note:</strong> If this were
                                    resold over the course of a year in Ryoko
                                    Owari, it would yield back 2500 koku - after
                                    the expenses of hiring distributors and
                                    processors. If distributed throughout the
                                    country, the profit would rise to 3000-3600
                                    koku, depending on distribution, demand,
                                    etc. All this assumes, of course, that the
                                    opium merchant in question survives.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* PAGE FOOTER */}
                <div className="border-t border-stone-400 mt-8 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>GM BOOK</span>
                    <span>PAGE 72</span>
                    <span>RYOKO OWARI - CITY OF LIES</span>
                </div>
            </div>

            {/* PAGE 73: RYOKO OWARI FOR NON-MAGISTRATES & RESERVOIR DOGS & THE TRUTH IS OUT THERE */}
            <div
                id="gm-page-73"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    GM BOOK * PAGE 73
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-3">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            Ryoko Owari For Non-Magistrates
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase tracking-wider">
                            Alternate campaign structures: criminals,
                            conspirators, and paranormal hunters
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-justify text-stone-850">
                        {/* COLUMN 1 */}
                        <div className="space-y-4">
                            <p>
                                I assumed that most people using "City of Lies"
                                would have player characters who are
                                magistrates. However, it's a big town and can
                                fit many, <em>many</em> other styles of play.
                                Groups united by family or clan may have certain
                                objectives in Ryoko Owari. On the other hand, PC
                                groups may get together with the intention of
                                accomplishing a certain goal. Some possibilities
                                for different clans and common goals are given
                                below, along with suggestions for integrating
                                the material in this book to its best advantage.
                            </p>
                            <p className="italic">
                                Note that many of these goals - especially clan
                                goals - are not incompatible with duty as an
                                Emerald Magistrate...
                            </p>

                            <div className="border-t border-stone-300 pt-4 space-y-2">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wider text-stone-950 flex items-center gap-1">
                                    <Target className="w-4 h-4 text-stone-800" />{' '}
                                    Reservoir Dogs
                                </h4>
                                <p>
                                    It's good to be bad; why get your hakama in
                                    a bunch chasing crooks when you can{' '}
                                    <em>become</em> a crook, get rich, and look
                                    stylish doing it? This is a good option for
                                    ronin, or for any players who are burdened
                                    but lightly by the demands of honor.
                                </p>
                                <p>
                                    Instead of being handed the Magistrate's
                                    Dossier, they can be required to steal it,
                                    or get it through blackmail. As for
                                    Naritoki's Journal, that's worth well over
                                    its weight in gold to many, many factions in
                                    the city.
                                </p>
                                <p>
                                    This will probably set up an antagonistic
                                    relationship between the characters and the
                                    new magistrate (whoever it is), so take care
                                    to build a magistrate (or group of
                                    magistrates) who provides good challenges to
                                    your player group. This doesn't mean the
                                    magistrates should be able to counter or see
                                    through every ploy the players try; instead,
                                    the magistrates should be able to foil poor
                                    plans, but should be stuck by good ones.
                                    They're not there to beat the characters or
                                    to be beaten; they're there to make it
                                    challenging.
                                </p>
                                <p>
                                    Of course, criminal activity is a boom field
                                    in Ryoko Owari. If the PCs decide to start
                                    their own mafia, they're going to have stiff
                                    competition from the <em>kajinin</em> (G12),
                                    the Ryoko Ninja (T3) and the opium cartels
                                    (G14), not to mention the Thunder Guard
                                    (G10). On the other hand, allying with one
                                    of the abovementioned groups provides an
                                    excellent way to produce conflict with the
                                    others. As icing on the cake, "The Opium
                                    War" can be run with little modification.
                                </p>
                            </div>
                        </div>

                        {/* COLUMN 2 */}
                        <div className="space-y-4">
                            <div className="border-t md:border-t-0 md:pt-0 pt-4 space-y-2">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wider text-stone-950 flex items-center gap-1.5">
                                    <Ghost className="w-4 h-4 text-stone-800" />{' '}
                                    The Truth Is Out There
                                </h4>
                                <p>
                                    In this one city there's a debased cult
                                    worshipping Lord Moon, a misled cult
                                    worshipping the Naga, persistent rumors of
                                    ninja, a Kolat conspiracy that's taken over
                                    an opium cartel, and a spider demon who's
                                    married and settling down. Characters who
                                    have an interest in the paranormal and
                                    secretive have plenty of motivation to come
                                    to Ryoko Owari; they could also be motivated
                                    by hatred of any of the above. Another
                                    option is curiosity; does Lord Moon answer
                                    prayers? How does Naga magic work? What are
                                    the secrets of <em>shinobi</em>?
                                </p>
                                <p>
                                    The secret to running a campaign based on
                                    secrets is simple: <em>frustration</em>. Any
                                    fan of "The X-Files" knows that once you
                                    find out the truth, most of the fascination
                                    goes straight down the toilet. So don't let
                                    your players find out the truth about the
                                    Kolat, the Ryoko Ninja and the various cults
                                    and conspiracies of Ryoko Owari. Give them
                                    hints. Give them ambiguous clues. Give them
                                    conflicting data and leads that are
                                    misleading. Give them big helpings of red
                                    herring sushi and then, when they're ready
                                    to scream from frustration, give them a
                                    breakthrough.
                                </p>
                                <p>
                                    In my personal opinion, no single group of
                                    characters, no matter how competent, should
                                    be able to ferret out the secrets of all the
                                    abovementioned groups in under ten years of
                                    game time (and at least a year or two of
                                    real time). Finding out the secrets of even
                                    a comparatively minor group, like the Moon
                                    Cult, should take a lot of digging and
                                    danger. Finding out the truth about the
                                    Kolat should take a lifetime. (Of course,
                                    the average lifetime of a Kolat investigator
                                    is about twenty minutes...)
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* PAGE FOOTER */}
                <div className="border-t border-stone-400 mt-8 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>GM BOOK</span>
                    <span>PAGE 73</span>
                    <span>RYOKO OWARI - CITY OF LIES</span>
                </div>
            </div>

            {/* PAGE 74: PATH OF BLOOD */}
            <div
                id="gm-page-74"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    GM BOOK * PAGE 74
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-3">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            Path Of Blood
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase tracking-wider">
                            Enemies, personal vendettas, and managing Sadako's
                            Magistracy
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
                                        Several young, minor samurai are seen
                                        around town with severe bruises and
                                        other injuries - but no assaults or
                                        robberies are reported. If asked, the
                                        samurai reply that they are studying
                                        with Kitsuki Jotomon, who lets her
                                        senior students ambush them at any time
                                        - day or night.
                                    </p>
                                    <p>
                                        <strong className="text-red-900 uppercase block font-mono">
                                            Focus:
                                        </strong>
                                        A group of 6-8 bandits (not Fade's men -
                                        possibly the Ryoko Ninja) hears that
                                        some samurai won't report attacks, and
                                        only fight back with boken. Several
                                        students are badly beaten and robbed.
                                    </p>
                                    <p>
                                        <strong className="text-red-900 uppercase block font-mono">
                                            Strike:
                                        </strong>
                                        The magistrates must find a way to sort
                                        out the "legitimate" attackers from the
                                        bandits - and find a way to protect the
                                        students without causing them to
                                        perceive an insult to their abilities.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* MAIN TEXT RIGHT PANEL */}
                        <div className="md:col-span-8 text-xs leading-relaxed text-stone-850 space-y-4 text-justify">
                            <p>
                                Did one of your PCs take the "Sworn Enemy"
                                disadvantage? Better yet, have any of them
                                developed one in the course of play? Here's what
                                you do; engineer a confrontation with the Enemy
                                where the PC is not only at a significant
                                disadvantage, but where all the other PCs get
                                humiliated or hurt in the bargain. Then have the
                                Enemy move (or return) to Ryoko Owari. Now the
                                PCs have a perfect reason to go there; they want
                                a steamy plate of hot, fresh, payback souffle -
                                and the kitchens of Ryoko Owari consider revenge
                                a local delicacy.
                            </p>
                            <p>
                                This is fine for giving them a reason to show
                                up; once they do, you can lead them to other
                                plotlines by using the Enemy as an agent. (This
                                is considerably easier than developing a new
                                hook for each plot; just ask yourself why the
                                Enemy would be involved, or would appear to be
                                involved. Since you're running the Enemy, it's
                                not too hard, and if all else fails you can just
                                not decide, and either leave them to wonder or
                                just agree after the fact when the PCs "figure
                                it out.")
                            </p>
                            <p>
                                The actions of the Enemy can vary widely
                                depending on his or her nature. A sneaky,
                                manipulative Enemy is right at home in Ryoko
                                Owari and is probably trying to manipulate one
                                of its many power groups (if s/he isn't already
                                deeply involved.)
                            </p>
                            <p>
                                On the other hand, an honorable, straightforward
                                Enemy provides a very interesting possibility.
                                What if the Enemy becomes Emerald Magistrate,
                                and the PCs try to foil his every investigation
                                and disgrace him before Emperor and Champion?
                                Now their Enemy is armed with broad powers of
                                enforcement, but they also have a wide array of
                                potential allies. Of course, allying with Osako
                                (P10), Korechika (P5) or Yoriko (P29) can
                                certainly create as many problems as it solves.
                                Get in bed with Scorpions and you'll get
                                stung...
                            </p>
                            <p>
                                A good way to pipe material from this box to
                                investigative characters is by having Iuchi
                                Sadako (P21) appointed Emerald Magistrate. This
                                unlikely turn of events is engineered by the
                                Scorpion clan, who are convinced that she'll
                                ignore mundane investigations (like the opium
                                cartels) in pursuit of rarer game. If the PCs
                                are interested in similar things and seem
                                trustworthy, Sadako will be quick to share her
                                dossier with them - and equally quick to ask
                                their help on tricky or dangerous
                                investigations.
                            </p>
                            <p>
                                If you go this route, be careful to avoid a
                                "Lone Ranger and Tonto" arrangement where Sadako
                                does all the thinking and the PCs just nod
                                along. No stats are provided for Sadako; make
                                her weaker than the PCs in a lot of ways, so
                                that she comes to rely on them. Use her as a
                                clue dispenser, but have her unreliable - for
                                every breakthrough she gives out, provide a wild
                                goose chase as well. Alternately, you may set
                                her up with a hard-headed partner (probably a
                                Lion) who keeps her on task with mundane stuff.
                                This means she has to "farm out" investigations
                                - to your characters. Instead of exploring the
                                mysteries, she has to wind up identifying them
                                for others.
                            </p>

                            {/* ILLUSTRATION CARD */}
                            <div className="p-4 bg-stone-200 border border-stone-400 rounded-sm mt-4 text-[11px] leading-relaxed text-stone-700">
                                <span className="font-bold uppercase text-stone-950 block mb-1">
                                    Illustration Note * The Armored Commander:
                                </span>
                                An imposing, heavily armored samurai stands on
                                high ground, sword drawn, wearing massive
                                lacquered pauldrons and an ornate crested helmet
                                with long, flowing white hair, exuding supreme
                                martial authority.
                            </div>
                        </div>
                    </div>
                </div>

                {/* PAGE FOOTER */}
                <div className="border-t border-stone-400 mt-8 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>GM BOOK</span>
                    <span>PAGE 74</span>
                    <span>RYOKO OWARI - CITY OF LIES</span>
                </div>
            </div>
        </div>
    )
}
