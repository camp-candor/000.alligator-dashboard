import React from 'react'

export default function QuickstartGuide() {
    return (
        <div className="space-y-24">
            {/* SECTION BANNER */}
            <div className="border-y-4 border-black py-4 text-center my-8 bg-stone-100">
                <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-widest uppercase">
                    PART I * THE QUICKSTART GUIDE
                </h2>
                <p className="font-mono text-xs text-stone-500 uppercase tracking-widest mt-1">
                    Complete Gamemaster Briefing & Scenario Overview
                </p>
            </div>

            {/* PAGE 2 */}
            <div
                id="col-page-2"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-5xl mx-auto flex flex-col justify-between">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    RYOKO OWARI BOX SET
                </div>

                <div className="space-y-8">
                    <div className="border-b border-stone-400 pb-4">
                        <h3 className="font-serif text-4xl font-bold tracking-tight text-stone-950 leading-tight">
                            City of Lies has a lot of stuff in it.
                        </h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm leading-relaxed text-justify">
                        <div>
                            <p className="indent-4 first-letter:text-4xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-2 first-letter:text-stone-950">
                                This is a good thing (I hope) because it gives
                                you a lot of material to work with. However, it
                                can be a bad thing because this much stuff may
                                appear overwhelming - especially to a GM who is
                                new to L5R or to roleplaying games in general.
                            </p>
                            <p className="mt-4">
                                The Player Book is a good place to start, but it
                                was arranged to make things easy to find, not
                                necessarily easy to comprehend all at once. I
                                did that on purpose; I wanted to create a sense
                                of the city slowly unfolding and revealing
                                itself. However, a GM may not want that sense of
                                gradual unveiling. Therefore, this pamphlet has
                                been included to give you a general framework.
                                Once you get the general outline of the city, it
                                will be easier to grasp and use the details
                                provided in the other three books.
                            </p>
                            <p className="mt-4">
                                In other words, there's nothing new in what
                                follows; but it's presented in a plain, open
                                fashion. When was the last time you got
                                information on the Scorpion that way?
                            </p>

                            {/* Scroll Illustration: What's in the Box? */}
                            <div className="mt-8 border-2 border-stone-700 p-5 bg-[#ECE8DC] shadow-inner relative rounded-sm">
                                <div className="absolute -top-3 left-6 bg-[#ECE8DC] px-2 font-serif font-bold text-xs border border-stone-700 uppercase tracking-widest">
                                    What's In the Box?
                                </div>
                                <div className="space-y-3 font-serif text-xs leading-relaxed mt-2">
                                    <p>
                                        <strong>
                                            Aside from this guide, this box
                                            contains:
                                        </strong>
                                    </p>
                                    <p>
                                        <strong>The Player's Guide.</strong> You
                                        probably want to read this next, and
                                        your players are allowed to see it. It's
                                        set up as a document for the next team
                                        of Imperial Magistrates to set up shop
                                        in Ryoko Owari - presumably your group.
                                    </p>
                                    <p>
                                        <strong>The GM's Guide.</strong> This is
                                        for you, and by no means should you let
                                        your players at it. You should probably
                                        read it after you've read the Player's
                                        Book, or possibly switching back and
                                        forth. It includes the real information
                                        about the city, as well as the Opium War
                                        campaign.
                                    </p>
                                    <p>
                                        <strong>The City Map.</strong> This is
                                        the big black-and-white map of the city.
                                        You and your players can share and enjoy
                                        it. Only you, however, get to see...
                                    </p>
                                    <p>
                                        <strong>The Map Book.</strong> This
                                        gives you the skinny on the quarters and
                                        neighborhoods that make up the city, and
                                        lets you make those snap decisions
                                        beloved of GMs: "Oh, they're in this
                                        part of the city? Who could they run
                                        into?" It also includes the three-part
                                        adventure "Yemon's Legacy".
                                    </p>
                                    <p>
                                        <strong>Ashidaka's Journal.</strong>{' '}
                                        This is the private journal of the
                                        city's previous Imperial Magistrate. If
                                        your players manage to track it down,
                                        you can give them this prop. There's an
                                        explanatory sidebar on page 38 of the
                                        "City of Lies" GM book.
                                    </p>
                                    <p>
                                        <strong>The Big Color Map.</strong> This
                                        is a poster-size map of the Emerald
                                        Empire, suitable for play, navigation,
                                        and decorative purposes.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div>
                            {/* Scroll Illustration: The Skeleton of the City */}
                            <div className="border-2 border-stone-700 p-5 bg-[#ECE8DC] shadow-inner relative rounded-sm">
                                <div className="absolute -top-3 left-6 bg-[#ECE8DC] px-2 font-serif font-bold text-xs border border-stone-700 uppercase tracking-widest">
                                    The Skeleton of the City
                                </div>
                                <p className="font-serif text-xs leading-relaxed mt-2 italic text-stone-800">
                                    What follows is a general outline of how
                                    Ryoko Owari works. It's not the physical
                                    shape as much as the structure of how things
                                    happen, and how they happen as they do. It
                                    shows what's important in Ryoko Owari, and
                                    why it's important.
                                </p>
                            </div>

                            {/* Shosuro Hyobu section */}
                            <div className="mt-8 space-y-4">
                                <h4 className="font-serif text-xl font-bold border-b border-stone-400 pb-1 text-stone-950 uppercase tracking-tight">
                                    Shosuro Hyobu
                                </h4>
                                <p className="indent-4">
                                    The Governor of the city is a woman named
                                    Shosuro Hyobu, and she is the most powerful
                                    person in Ryoko Owari, period. The city has
                                    its share of deadly sword fighters and
                                    terrifying sorcerers, but Hyobu has the
                                    trump card; she can call in whatever she
                                    needs because she's Governor. A powerful
                                    sorcerer who crosses her is going to find
                                    out that a short message from her will have
                                    the senior faculty at the Yogo and Soshi
                                    schools in town faster than a battle maiden
                                    can gallop. Why? Because without Ryoko
                                    Owari, their castles starve. Similarly, a
                                    military threat can count on prompt and
                                    brutal retaliation from the Bayushis,
                                    because Ryoko Owari is crucial to the plans
                                    and well-being of the clan. Hyobu isn't a
                                    dangerous individual, but she makes the
                                    decisions for large, powerful, dangerous
                                    groups.
                                </p>
                                <p>
                                    Her overriding goal is to keep her city
                                    stable, safe and prosperous. To her, any
                                    means is justified in the protection of
                                    Ryoko Owari. She doesn't like big changes
                                    (preferring small improvements) and she
                                    doesn't like people who make waves. However,
                                    she never acts hastily. Someone who makes a
                                    mistake is gently corrected. She only
                                    crushes repeat offenders.
                                </p>
                                <p>
                                    Hyobu's idea of an ideal civic order is
                                    rather peculiar one. For one thing, it
                                    includes opium. Ryoko Owari is the center of
                                    a nationwide drug empire, and Hyobu is the
                                    biggest kingpin. It's made the city rich,
                                    prosperous and important; and as far as
                                    she's concerned, only the weak and
                                    unimportant have suffered. This goes to show
                                    how big a mistake it is to misjudge Hyobu.
                                    She's nonviolent and forgiving, but that
                                    doesn't make her compassionate or kind.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* PAGE FOOTER */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>2 * Ryoko Owari Box Set</span>
                    <span>THE QUICKSTART GUIDE</span>
                </div>
            </div>

            {/* PAGE 3 */}
            <div
                id="col-page-3"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-5xl mx-auto flex flex-col justify-between">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    THE QUICKSTART GUIDE
                </div>

                <div className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm leading-relaxed text-justify">
                        {/* Left Column */}
                        <div className="space-y-6">
                            <div className="border-b border-stone-400 pb-2">
                                <h3 className="font-serif text-2xl font-black text-stone-950 uppercase tracking-tight">
                                    MILITARY
                                </h3>
                            </div>
                            <p className="first-letter:text-3xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-2 first-letter:text-stone-950">
                                There are a number of groups in Ryoko Owari
                                whose power stems from the strength of their
                                arms. The first and foremost are the Thunder
                                Guard (or "Red Plumes") who are under the
                                command of Hyobu's son, Shosuro Jocho. They
                                serve as the police force and civil guard of the
                                city, and they have a great deal of discretion
                                when it comes to deciding who's a "criminal".
                                The Thunder Guard are also notoriously corrupt,
                                with the notable exception of the elite
                                "Lightning Squad".
                            </p>
                            <p>
                                Ryoko Owari also contains a number of gangs
                                known as kajinin. These commoners are the city's
                                fire departments (and they do a good job) but
                                many of them have also become territorial
                                criminal syndicates as well. The most violent of
                                the gangs are the Fisherman's Quarter, but the
                                Merchant Quarter has more than one group of
                                skull-breakers as well. The wealthiest of these
                                gangs (the Firemen of Daikoku's Garden) is
                                closely allied to Shosuro Hyobu and deeply
                                involved in her opium schemes.
                            </p>

                            <div className="border-b border-stone-400 pb-2 pt-4">
                                <h3 className="font-serif text-2xl font-black text-stone-950 uppercase tracking-tight">
                                    ECONOMY
                                </h3>
                            </div>
                            <p>
                                The underground opium economy is a major factor
                                in Ryoko Owari's wealth. It complicates matters
                                that there is trade in legal opium, used for
                                medical purposes - and Ryoko Owari is the center
                                of legal opium production as well. The poppies
                                that produce the drug are openly grown around
                                the city, and a small fraction of them are
                                processed into medical form for distribution
                                throughout Rokugan. Most of the blossoms are
                                turned into illegal, narcotic forms (smokable
                                and drinkable opium, specifically) and sold
                                through the black market. Opium is not illegal
                                until it is processed into one of these forms.
                            </p>
                            <p>
                                The kingpins of the opium trade are Shosuro
                                Hyobu, Bayushi Korechika and Soshi Seiryoku.
                                Each commands a family-dominated cartel with
                                exclusive distribution territories. Each cartel
                                has a monopoly; there is no competition in
                                Rokugan's drug trade, which keeps prices right
                                where the Scorpion clan wants them.
                            </p>
                            <p>
                                Though opium is important, the economy of Ryoko
                                Owari is based on more than just drugs. In fact,
                                opium just makes Ryoko Owari a rich city instead
                                of a normal city. The legal basis of its economy
                                is river trade. Ryoko Owari's potters and sake
                                brewers are well known throughout Rokugan, and
                                the fields around the city export rice as well
                                as opium. Furthermore, barges carrying goods
                                between the Unicorn provinces and the
                                territories of the Crabs and the Scorpions pass
                                through Ryoko Owari.
                            </p>
                        </div>

                        {/* Right Column */}
                        <div className="space-y-6">
                            <p>
                                Patronage of merchants is a major concern of
                                samurai in the City of Stories. Because there
                                are many prosperous merchants and much money to
                                be made, competition for desirable vassals can
                                be fierce. In fact, some very successful
                                merchants attempt to play prospective patrons
                                against each other for their own advantage - but
                                this is a risky proposition at best.
                            </p>
                            <p>
                                A unique feature of the city's economy is the
                                relative prosperity of its eta class. An ancient
                                Governor structured the city taxes to encourage
                                the eta to collect dung and sell it to area
                                farmers. This fertilizes the soil (which is
                                otherwise poor) and allows the eta to charge a
                                fee for hauling away something they can then
                                sell for money. They're not wealthy by any
                                means, but they're better off than most eta.
                            </p>

                            <div className="border-b border-stone-400 pb-2 pt-4">
                                <h3 className="font-serif text-2xl font-black text-stone-950 uppercase tracking-tight">
                                    SOCIAL
                                </h3>
                            </div>
                            <p className="first-letter:text-3xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-2 first-letter:text-stone-950">
                                There are a large number of Unicorns in Ryoko
                                Owari, because it's a trade hub between their
                                lands, the Crab and the Scorpion. Relations
                                between the two clans are often somewhat
                                strained. The Unicorn regard the Scorpion as a
                                maggoty nest of slick-tongued deceivers; the
                                Scorpion consider the Unicorn to be
                                thick-browed, shiny-chinned clowns. The greatest
                                friction is between the Shinjo and Bayushi
                                families, because the Bayushis have been
                                steadily eroding the Shinjos' merchant
                                influence. Hyobu's vision of the city is a
                                harmonious one, however, and she has made
                                overtures to the Unicorns. The crowning move was
                                arranging a marriage between her daughter and a
                                popular young Ide. Unfortunately, the groom
                                wound up dead in a geisha house, putting a
                                serious kink in her plans.
                            </p>
                            <p>
                                The samurai are not the only component of the
                                city's culture, although they're dominant. There
                                are many heimin and hinin who serve or interact
                                with the samurai. The most important are the
                                merchants (whose full impact is explained above)
                                but the most respected are often the geisha.
                            </p>
                            <p>
                                The domain of the geisha is the Licensed Quarter
                                on Teardrop Island, where the wealthy and noble
                                can go to relax, socialize and blow off some
                                steam. For most practical purposes, the normal
                                social laws do not apply in the Licensed
                                Quarter. Here the finest geisha have influence
                                and admirers, even though they're of low social
                                class. This is the one place where samurai are
                                allowed to give vent to human feelings that
                                would show weakness in any other context -
                                feelings of tenderness or weakness or even open
                                enjoyment.
                            </p>
                            <p>
                                Not every social interaction involves samurai,
                                of course. The eta sometimes come into conflict
                                with fireman gangs who want to sell drugs in
                                their quarter. Monks have problems with
                                merchants traveling through the Temple Quarter.
                                The fishermen and riverboat sailors sometimes
                                fight over the use of the docks. In the end,
                                however, it's the samurai class that has to deal
                                with the most difficult problems.
                            </p>
                        </div>
                    </div>
                </div>

                {/* PAGE FOOTER */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>3 * The Quickstart Guide</span>
                    <span>RYOKO OWARI BOX SET</span>
                </div>
            </div>

            {/* PAGE 4 */}
            <div
                id="col-page-4"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-5xl mx-auto flex flex-col justify-between">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    RYOKO OWARI BOX SET
                </div>

                <div className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm leading-relaxed text-justify">
                        {/* Left Column */}
                        <div className="space-y-6">
                            {/* Scroll Illustration: How to Use the City */}
                            <div className="border-2 border-stone-700 p-5 bg-[#ECE8DC] shadow-inner relative rounded-sm">
                                <div className="absolute -top-3 left-6 bg-[#ECE8DC] px-2 font-serif font-bold text-xs border border-stone-700 uppercase tracking-widest">
                                    How to Use the City
                                </div>
                                <div className="space-y-3 font-serif text-xs leading-relaxed mt-2 text-stone-850">
                                    <p>
                                        What's most important is remember that
                                        the book is your servant, not your
                                        master. It's meant to help you, give you
                                        ideas and support your adventures and
                                        characters. It's not meant to constrain
                                        you or contradict you or slow you down.
                                        If something in the book disagrees with
                                        you, the GM, then the book is wrong.
                                    </p>
                                    <p>
                                        Several pre-fabricated adventures have
                                        been included at various places in the
                                        box. All told, you have one short
                                        adventure ("Yemon's Legacy"), one long
                                        mini-campaign ("The Opium War") and a
                                        number of plot hooks (in the familiar
                                        "Challenge/Focus/Strike" format).
                                    </p>
                                    <p>
                                        <strong>"The Opium War"</strong> (in
                                        "City of Lies") is the most fully
                                        developed of the adventures; stats are
                                        provided for the many characters
                                        involved, many different plot turns are
                                        considered, and long-term repercussions
                                        are discussed.
                                    </p>
                                    <p>
                                        <strong>"Yemon's Legacy"</strong> (in
                                        "City of Green Walls") is not as
                                        well-developed. Guidelines are given to
                                        help you stat up the characters
                                        yourself. A general outline of events is
                                        given, but it's not as detailed; and
                                        long term results are left open. This
                                        adventure requires a little more GM
                                        tailoring, but the result is a scenario
                                        that better fits individual characters
                                        (and styles of play).
                                    </p>
                                    <p>
                                        Finally, there are the{' '}
                                        <strong>plot hooks</strong> (back in
                                        "City of Lies"), which are little more
                                        than skeletal outlines of adventures.
                                        It's up to you to flesh them out, decide
                                        the toughness and reactions of the
                                        characters, figure out what's really
                                        going on and decide what the long term
                                        results of the magistrates' choices will
                                        be.
                                    </p>
                                </div>
                            </div>

                            <div className="border-b border-stone-400 pb-2 pt-4">
                                <h3 className="font-serif text-2xl font-black text-stone-950 uppercase tracking-tight">
                                    YEMON'S LEGACY
                                </h3>
                            </div>
                            <p className="first-letter:text-3xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-2 first-letter:text-stone-950">
                                This is a good adventure for an introduction to
                                Ryoko Owari. It's exciting, it's mysterious, and
                                it provides several different challenges, but it
                                takes place over a short period of time and has
                                few (immediate) long-term effects.
                            </p>
                            <p>
                                Ideally, "Yemon's Legacy" runs something like
                                this: the heroes meet Kaiu Joji, a surly and
                                incoherent Crab clan samurai. He's in town
                                following a merchant named Hoji Bokusui. Bokusui
                                is looking for a map that was drawn by Joji's
                                ancestor, Kaiu Yemon.
                            </p>
                        </div>

                        {/* Right Column */}
                        <div className="space-y-6">
                            <p>
                                Regardless of what the players do in response to
                                meeting Joji, they should wind up at a meeting
                                between Bokusui, his maho-tsukai allies (Yogo
                                Senko and Kuni Hyakken), and their Scorpion
                                contact Shosuro Mina. It turns out that Mina's
                                ancestor forced Yemon to draw the map, and the
                                map is hidden in that same ancestor's tomb.
                                She's planning on double-crossing Bokusui
                                because she's sworn to protect the map.
                            </p>
                            <p>
                                Led by Joji, the players show up in time either
                                to find out where the map is, or to see Yogo
                                Senko fleeing and follow her. (This should be an
                                exciting chase scene.) They wind up at the tomb,
                                where a deadly puzzle awaits them. Depending on
                                your mood (and how beat up your characters are)
                                you can set up a fight scene in front of the
                                puzzle, or you can just let them confront it
                                head-on. Eventually, they wind up with the map
                                (on page 95 of "City of Lies"), while Joji, Mina
                                and Bokusui's cabal are all dead.
                            </p>

                            <div className="border-b border-stone-400 pb-2 pt-4">
                                <h3 className="font-serif text-2xl font-black text-stone-950 uppercase tracking-tight">
                                    THE OPIUM WAR
                                </h3>
                            </div>
                            <p className="first-letter:text-3xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-2 first-letter:text-stone-950">
                                This is a long and involved campaign that should
                                take a number of sessions to resolve (if your
                                players resolve it at all). The action begins
                                long before your players become involved; in
                                fact, it begins before they reach the city.
                            </p>
                            <p>
                                Ide Baranato has a grudge against Rokugan's
                                opium trade because he blames the drug for his
                                son's death. He has studied the three cartels
                                and decided to beat them at their own game.
                            </p>
                            <p>
                                The scenario is divided into acts and scenes
                                like a play. Act One starts the ball rolling.
                            </p>
                            <p>
                                In Scene One, the Unicorns arrange for a group
                                of armed men in stolen Thunder Guard uniforms to
                                steal a shipment of opium from Bayushi
                                Korechika's processing center. Meanwhile, two
                                other Unicorns steal opium from Shosuro Hyobu's
                                warehouse - and frame the Soshi cartel for the
                                crime. To complete the circle, they also rob
                                Soshi Seiryoku (head of the Soshi cartel) and
                                plant clues implicating Korechika's son Otado.
                                At the end of Scene One, the Bayushis are mad at
                                the Shosuros, the Shosuros are suspicious of the
                                Soshis, and the Soshis think they've been robbed
                                by the Bayushis.
                            </p>
                            <p>
                                In Scene Two, the magistrates are called in to
                                investigate the Soshi cartel's warehouse (which
                                is run by a woman named Watchful). They find the
                                clues implicating Otado.
                            </p>
                            <p>
                                Scene Three is more investigating; the Bayushis
                                clam up tight, making them look guilty.
                            </p>
                            <p>
                                The action starts in Scene Four. Watchful
                                (Soshi's merchant front) sends an urgent summons
                                to the magistrates. They arrive just in time to
                                see an assassin try to cut her down. Regardless
                                of whether they save Watchful or not, the Soshi
                                cartel starts falling apart, leading to Act Two.
                            </p>
                            <p>
                                In the first scene of Act Two, there's a great
                                deal of general unrest, magistrate maneuvering
                                and opium hoarding (after all, prices just shot
                                up because a third of the market just shut
                                down). Mostly this scene builds tension and
                                reveals the opium cartels as they get nervous
                                and careless.
                            </p>
                        </div>
                    </div>
                </div>

                {/* PAGE FOOTER */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>4 * Ryoko Owari Box Set</span>
                    <span>THE QUICKSTART GUIDE</span>
                </div>
            </div>

            {/* PAGE 5 */}
            <div
                id="col-page-5"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-5xl mx-auto flex flex-col justify-between">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    THE QUICKSTART GUIDE
                </div>

                <div className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm leading-relaxed text-justify">
                        {/* Left Column */}
                        <div className="space-y-6">
                            <p>
                                The second scene starts with a confusing raid on
                                Shosuro opium by bandits disguised as Shosuro
                                vassals, and it continues with a magical assault
                                on a Bayushi opium shipment. Prices shoot up
                                again, the cartels continue to feud, and the
                                suspicion has now shifted to Soshi Seiryoku.
                            </p>
                            <p>
                                Scene Three is optional; if the magistrates
                                question the merchants who oversee the Shosuro
                                and Bayushi cartels (their names are Subtle and
                                Sharp, respectively) they can learn the details
                                of the cartels while earning themselves the
                                powerful anger of their patrons.
                            </p>
                            <p>
                                In Scene Four, Shosuro Kimi gets kidnapped.
                                She's Shosuro Hyobu's daughter, and Korechika
                                claims he's "protecting" her until the current
                                civil unrest calms down. Hyobu sends the players
                                in to negotiate. It comes down to Korechika
                                saying he'll let the girl go if the magistrates
                                sign a document absolving his son of all guilt
                                in the warehouse robbery (way back in Act One,
                                Scene One). One way or another, the girl gets
                                out, but the tension continues.
                            </p>
                            <p>
                                Scene Five is important, but subtle. It
                                basically consists of Kimi asking the
                                magistrates to help her go to her fiancee's
                                family for protection. This is important because
                                she's engaged to Ide Asamitsu, who is one of the
                                main men in the Unicorn conspiracy.
                            </p>
                            <p>
                                Act Three continues to ratchet up the pressure.
                                In the first scene, one of Korechika's merchants
                                gets murdered - and not one involved (directly)
                                in the opium trade. It doesn't really matter who
                                killed her, at least not to the plot; what
                                matters is that it gets everyone edgy and
                                nervous again.
                            </p>
                            <p>
                                Scene Two is another warehouse attack, only this
                                time it's arson and murder instead of theft. The
                                attack is made on the Shosuro central warehouse,
                                and again the attack is made by phony Thunder
                                Guards. It's a big mess with dead bodies and
                                flames everywhere.
                            </p>
                            <p>
                                In Scene Three, one of the magistrate's servants
                                learns a critical fact; one of the men killed in
                                the warehouse attack was wearing a Thunder Guard
                                uniform, but wasn't a Thunder Guard.
                                Furthermore, this corpse has a Unicorn Clan
                                medallion melted into the skin of his chest.
                                This is the first solid link between the Unicorn
                                and the strange goings-on; however, this clue is
                                not revealed until after the big fight in Scene
                                Four.
                            </p>
                            <p>
                                The fight scene is big. It starts with Shosuro
                                Hyobu sending in Thunder Guards (real ones, for
                                once) to seize Bayushi Korechika's warehouse and
                                kill everyone inside. The warehouse is guarded
                                by Bayushi archers; to spice things up, Soshi
                                Seiryoku summons an oni to cause panic; and the
                                frosting on the cake is Ide Baranato (the
                                Unicorn chief conspirator) showing up to set the
                                whole fight on fire. The magistrates can either
                                charge into the warehouse full of burning drugs,
                                oni and warriors, or they can sit back and
                                arrest the survivors. (Ideally, Bayushi
                                Korechika dies here.)
                            </p>
                            <p>
                                Act Four's first scene starts with general
                                low-grade unpleasantness; the oni from the
                                warehouse is running around, opium unrest is
                                peaking and the addicts are starting to riot.
                                The magistrates are simply running around trying
                                to hold the city together and getting
                                increasingly fed up.
                            </p>
                        </div>

                        {/* Right Column */}
                        <div className="space-y-6">
                            <p>
                                In Scene Two, the magistrates' servant tells
                                them that a Unicorn was involved somehow. This
                                obligates the magistrates to inform the local
                                clan head. Also, the characters can run around
                                and find out which Unicorn male is missing.
                            </p>
                            <p>
                                Scene Three involves a failure of the Unicorn to
                                plot correctly. One of the conspirators, Otaku
                                Naishi, betrays them. She's decided to rebuild
                                the opium cartels, with her on top. Bayushi
                                Otado is trying to restore his father's
                                syndicate. Both of them approach the same opium
                                processor (who's unemployed since the death of
                                Watchful in Act One, Scene Four), they fight,
                                and Otado dies. Not long after, a Scorpion clan
                                hatchet man named Bayushi Saigo shows up
                                claiming the rights to a blood feud with Naishi.
                            </p>
                            <p>
                                This leads to Scene Four. The magistrates should
                                be asking themselves about the Unicorn
                                involvement in this mess. They can learn a few
                                important facts, all of which should push them
                                towards Naishi.
                            </p>
                            <p>
                                The Fifth and final Act begins with Saigo paying
                                his respects to the Emerald Magistrates and
                                subtly warning them to keep out of his way.
                                Immediately after, Naishi offers to tell them
                                everything if they help her escape Saigo. They
                                now have to choose between warning Naishi (which
                                means interfering with a blood feud) and doing
                                nothing (risking the loss of their best lead).
                            </p>
                            <p>
                                In Scene Two, the players ideally choose the
                                path of most resistance and decide to protect
                                Naishi. There's a confrontation between Naishi,
                                the magistrates, and Naishi's sister (and fellow
                                conspirator) Genshi. If they can protect her
                                from her sister, they can find out the whole
                                story (which is on page 91 of the GM guide). The
                                Scorpion duelist shows up looking for her after
                                she's signed a confession. The duel can be
                                fought or avoided - for the conclusion of the
                                story, it doesn't really matter (though it
                                certainly matters to those involved).
                            </p>
                            <p>
                                In Scene Three, the players can discuss what
                                they're going to do with the big loaded gun
                                they've been handed. The most likely outcome is
                                a confrontation with Ide Baranato, which occurs
                                in Scene Four.
                            </p>
                            <p>
                                Scene Four is decision time. They can reveal the
                                plot, get big favor from Governor Hyobu and the
                                Scorpion Clan - and effectively allow the
                                national opium market to be rebuilt. Or they can
                                keep quiet - and allow the Unicorns who are
                                responsible for multiple deaths and tremendous
                                civil disorder get away scot free.
                            </p>
                            <p>
                                Scene Five is mopping up, and yet another
                                critical decision; the Emerald Champion asks the
                                magistrates for advice (!) on how to deal with
                                the aftermath. If he rescinds Ryoko Owari's
                                license to produce opium, he'll have to make big
                                concessions to Shoju. Do the players think it's
                                worth it? Naturally, either choice they make
                                will produce more work, and more adventure, for
                                the magistrates.
                            </p>

                            <div className="border-t-2 border-stone-500 pt-4 mt-6">
                                <h4 className="font-serif text-lg font-bold text-stone-950 uppercase tracking-tight">
                                    PLOT HOOKS
                                </h4>
                                <p className="mt-2 text-xs italic">
                                    Unlike "Yemon's Legacy" and "The Opium War",
                                    the Plot Hooks are just bare bones. It's up
                                    to you to decide what how they run, how much
                                    time they can take and how challenging the
                                    opposition is. These are provided to give
                                    you ideas; they have to be fitted to your
                                    plots, themes and characters.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* PAGE FOOTER */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>5 * The Quickstart Guide</span>
                    <span>RYOKO OWARI BOX SET</span>
                </div>
            </div>

            {/* PAGE 6 */}
            <div
                id="col-page-6"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-5xl mx-auto flex flex-col justify-between">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    RYOKO OWARI BOX SET
                </div>

                <div className="space-y-8">
                    {/* Scroll Illustration: Ongoing Campaigns */}
                    <div className="border-2 border-stone-700 p-6 bg-[#ECE8DC] shadow-inner relative rounded-sm">
                        <div className="absolute -top-3 left-6 bg-[#ECE8DC] px-2 font-serif font-bold text-xs border border-stone-700 uppercase tracking-widest">
                            Ongoing Campaigns
                        </div>
                        <p className="font-serif text-sm leading-relaxed mt-2 text-stone-900">
                            As I've said before, this box isn't meant to limit
                            your imagination; it's meant to inspire it. All the
                            pieces in here - the locations, the people, the
                            events and the history - are like costumes and sets
                            for a play. Only you can write the script and play
                            the parts. What's critical to remember is that you,
                            the GM, are the final authority. What you say about
                            the city's history is correct, no matter what the
                            book says. If you decide that Otado doesn't get
                            killed offstage during "The Opium War", he survives.
                            If you want Asako Kinto to be the mastermind behind
                            one of the opium cartels instead of Bayushi
                            Korechika, you can do that. If you want to make
                            Hyobu senile and incompetent, or Soshi Seiryoku
                            completely innocent, or Shinjo Yoshifusa a criminal
                            mastermind - go for it.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm leading-relaxed text-justify pt-4">
                        {/* Left Column */}
                        <div>
                            <div className="border-b border-stone-400 pb-2">
                                <h3 className="font-serif text-2xl font-black text-stone-950 uppercase tracking-tight">
                                    HOW TO DO MY JOB
                                </h3>
                            </div>
                            <p className="mt-4 first-letter:text-3xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-2 first-letter:text-stone-950">
                                Don't tell the publisher this, but I'd like you
                                to be able to take this box... and not have to
                                buy any adventures for a while. Adventure
                                scenarios are just settings, individuals and
                                events, right? In this box you've got plenty of
                                the first two; you just need to string them
                                together and figure out how they lead to the
                                third - and how your characters can get
                                involved.
                            </p>
                            <p className="mt-4">
                                One easy way to set up adventures is just pick a
                                character and location at random. Doing this
                                just now, I picked the Shosuro Palace and Iuchi
                                Michisuna. What's the Unicorn musician doing at
                                the Governor's house? Wooing Kimi? Partying with
                                Jocho? Trying to impress Hyobu? Or something
                                more sinister? Impressing the Governor sounds
                                most likely, and it fits his character. Now
                                figure out who's going to be helped by his plans
                                (probably Ide Baranato, who wants the Unicorns
                                to look good) and who will be hurt (how about
                                Bayushi Korechika, who wants to take merchants
                                away from the Unicorns). Korechika probably
                                doesn't want to kill Michisuna, but wants him to
                                look bad and fail at what he's doing. Would he
                                drug him? Vandalize his instrument? Blackmail
                                him to play poorly? Any of the above could
                                involve inquisitive magistrates, either before
                                or after Michisuna's performance.
                            </p>
                        </div>

                        {/* Right Column */}
                        <div className="space-y-4">
                            <p>
                                There's the guts of the plot; now the story
                                needs excitement. A good pattern is this:
                            </p>
                            <ul className="list-disc pl-5 space-y-1 font-serif text-stone-950 font-bold">
                                <li>Problem Appears</li>
                                <li>Players Figure Things Out</li>
                                <li>Players Confront The Wrongdoer</li>
                            </ul>
                            <p>
                                Each needs a bit of explanation. The "Problem
                                Appears" phase is important because it needs to
                                grab the attention of the players. It has to be
                                dramatic or interesting or scary. It also has to
                                hold the seeds for the next phase. The clues
                                have to be there for them to discover - or there
                                has to be something that points to the clues.
                                It's a good idea to have several different clue
                                paths that lead to the climax; even if they miss
                                the first two they're likely to pick up a third.
                                (On the other hand, if they miss all the clues
                                you planned, it's quite possible that they'll
                                think of something entirely else; if this
                                happens, all you have to do is act like that was
                                what you planned all along. Though you probably
                                don't want to say "about time!" No one likes
                                that.)
                            </p>
                            <p>
                                Once they've figured out what's going on, they
                                can take appropriate action, and this is where
                                the adventure either lives or dies. There are
                                two ways you can go with this; the brain way and
                                the body way.
                            </p>
                            <p>
                                A brain climax is one where they have to make a
                                tough ethical decision. In "Murder at Kyotei
                                Castle" (in Honor's Veil, the first L5R
                                adventure supplement), the players have to
                                decide if they're going to let the murderer get
                                away with it or hang for her crimes. If they
                                turn her in, a brave and noble woman dies an
                                honorless death. If they let her go, a brutal
                                murder goes unavenged. Emphasize that there are
                                consequences to their actions. An example from
                                film is "Casablanca": at the end, Rick has to
                                choose between his true love and his duty. It's
                                not a choice between evil and good, but a choice
                                between two conflicting goods. These are the
                                decisions that make your player characters
                                memorable; they define who they are. Instead of
                                just "the Crab guy with the big sword", he's now
                                someone who made a difficult decision and has to
                                live with the results.
                            </p>
                            <p>
                                On the other hand, you can pick a body climax,
                                which is much easier. It's a big fight scene.
                                These are nice because they're unambiguous; it's
                                easy to see what to do. However, they can get
                                monotonous if you always run them the same way.
                                Variety is essential, and a great way to get
                                variety is by using the setting. After all,
                                which sounds like a better fight scene: a flat,
                                dusty street, or a duel on the deck of a boat
                                that's tilting wildly in the waves, slick with
                                spray, with the ship's rigging and boxes getting
                                in the way? Why have another fight in a back
                                alley when you could have the bad guy fleeing
                                across the rooftops, or running into the dimly
                                lit passages of Shosuro Castle, or diving under
                                the docks and scuttling around there in
                                waist-deep water?
                            </p>
                        </div>
                    </div>
                </div>

                {/* PAGE FOOTER */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>6 * The Quickstart Guide</span>
                    <span>RYOKO OWARI BOX SET</span>
                </div>
            </div>

            {/* PAGE 7 */}
            <div
                id="col-page-7"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-5xl mx-auto flex flex-col justify-between">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    THE QUICKSTART GUIDE
                </div>

                <div className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm leading-relaxed text-justify">
                        {/* Left Column */}
                        <div className="space-y-6">
                            <div className="border-b border-stone-400 pb-2">
                                <h3 className="font-serif text-2xl font-black text-stone-950 uppercase tracking-tight">
                                    ALTERNATIVE CAMPAIGNS
                                </h3>
                            </div>
                            <p className="first-letter:text-3xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-2 first-letter:text-stone-950">
                                If you really want to make it your city you can
                                run an "alternate" campaign. Ryoko Owari has
                                been held by a lot of different people in its
                                long history. What would happen if the Scorpion
                                hadn't gotten it back?
                            </p>

                            <div className="space-y-2 pl-2 border-l-2 border-stone-400">
                                <h4 className="font-serif font-bold text-stone-950 uppercase text-base">
                                    The Unicorn City
                                </h4>
                                <p className="text-xs">
                                    What would have happened if the Unicorns had
                                    decided to keep a stronghold on this side of
                                    the mountains? Soshi and Yogo castles would
                                    either be heavily reinforced, or would have
                                    been conquered or moved. Shinjo Yoshifusa
                                    would be the Governor, but he's an old,
                                    incompetent man. On the other hand, his son
                                    would probably have grown a lot more
                                    confident and capable.
                                </p>
                                <p className="text-xs">
                                    Would opium still be grown around the city?
                                    Would it be controlled by the Unicorn or the
                                    Scorpion? Would the cartels operate as
                                    smoothly as they do in base line Ryoko
                                    Owari?
                                </p>
                            </div>

                            <div className="space-y-2 pl-2 border-l-2 border-stone-400">
                                <h4 className="font-serif font-bold text-stone-950 uppercase text-base">
                                    The Lion City
                                </h4>
                                <p className="text-xs">
                                    The Lion clan controlled Ryoko Owari for
                                    only two weeks in a long-ago war; what if
                                    they hadn't been called away to defend more
                                    important holdings? Ryoko Owari would be a
                                    Lion island in the middle of Scorpion
                                    territory - one that's been subtly under
                                    siege for hundreds of years. Governor Kitsu
                                    Senshi's chief magistrate would be Ikoma
                                    Yoriko, opium trafficking would be brutally
                                    punished, and the city would be
                                    substantially poorer - but more orderly.
                                </p>
                            </div>

                            <div className="space-y-2 pl-2 border-l-2 border-stone-400">
                                <h4 className="font-serif font-bold text-stone-950 uppercase text-base">
                                    The Crab City
                                </h4>
                                <p className="text-xs">
                                    The Crab clan conquered the city and held it
                                    for a year before retreating in disgrace.
                                    What if they'd stuck around? The Governor
                                    would probably be someone from out of town.
                                    You'd have to figure out for yourself what
                                    kind of person Kisada would send to be in
                                    charge. After all, this would be the one
                                    Crab city that was not, and had never been,
                                    threatened by the Shadowlands. On the other
                                    hand, the Governor would have to constantly
                                    be on the lookout for Scorpion intrigues -
                                    the Shosuros would constantly be scheming to
                                    humiliate the Governor and replace him with
                                    a Scorpion.
                                </p>
                            </div>
                        </div>

                        {/* Right Column with Illustration and Write to Your Players */}
                        <div className="space-y-6 flex flex-col justify-between">
                            <div className="space-y-4">
                                <div className="border-b border-stone-400 pb-2">
                                    <h3 className="font-serif text-2xl font-black text-stone-950 uppercase tracking-tight">
                                        WRITE TO YOUR PLAYERS
                                    </h3>
                                </div>
                                <p className="first-letter:text-3xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-2 first-letter:text-stone-950">
                                    There's one last thing to keep in mind when
                                    designing adventures for your campaign, and
                                    that is the characters who will be playing
                                    it. Role playing games aren't competitive;
                                    you don't want to beat them, you want to
                                    challenge them. If your players all created
                                    courtiers and politicians, they're more
                                    interested in mystery than bloodshed. On the
                                    other hand, if they all built
                                    monster-killing warriors, they'll probably
                                    be impatient with a steady diet of intrigue.
                                    Of course, you're likely to have a variety
                                    of characters, which makes for a variety of
                                    adventures. This is good; variety makes for
                                    interest, and players who care about their
                                    characters are what separate good campaigns
                                    from great ones.
                                </p>
                            </div>

                            {/* Decorative Zen Monk Drawing Illustration */}
                            <div className="border border-stone-500 p-4 bg-stone-100 flex flex-col items-center shadow-inner mt-4">
                                <div className="w-full max-w-[220px] aspect-[4/5] bg-stone-200 border-2 border-stone-600 flex flex-col items-center justify-center p-4 relative overflow-hidden">
                                    {/* Vector illustration of a Zen Monk pointing */}
                                    <div className="text-center font-serif text-[10px] text-stone-500 mt-1 flex flex-col items-center justify-center gap-1">
                                        <svg
                                            className="w-24 h-24 text-stone-800"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="1"
                                                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                            />
                                            <circle
                                                cx="12"
                                                cy="7"
                                                r="1.5"
                                                className="fill-stone-800"
                                            />
                                            <path
                                                d="M12 11.5v3M15 14l-3-1"
                                                strokeWidth="1"
                                            />
                                        </svg>
                                        <span className="font-bold text-xs uppercase tracking-wider text-stone-900">
                                            THE PIOUS ASCETIC
                                        </span>
                                        <span className="italic text-[9px] text-stone-600">
                                            "The Way is pointed out, yet few
                                            look beyond the finger."
                                        </span>
                                    </div>
                                    <span className="absolute bottom-1 right-2 font-mono text-[9px] text-stone-400 font-bold">
                                        D.V.
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* PAGE FOOTER */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>7 * The Quickstart Guide</span>
                    <span>RYOKO OWARI BOX SET</span>
                </div>
            </div>
        </div>
    )
}
