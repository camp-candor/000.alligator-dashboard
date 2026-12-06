import React from 'react'
import robNemethStreet from '../assets/images/rob_nemeth_street_campaign_1782772893740.jpg'

export default function ThreatsToPublicOrder() {
    return (
        <div className="space-y-24">
            {/* SECTION BANNER */}
            <div className="border-y-4 border-black py-6 text-center my-8 bg-stone-100 shadow-sm">
                <h2 className="font-serif text-3xl md:text-4xl font-black tracking-widest uppercase text-stone-900">
                    SECTION FOUR * THREATS TO PUBLIC ORDER
                </h2>
                <p className="font-mono text-xs text-stone-500 uppercase tracking-widest mt-2">
                    Verbatim Reference Archive * City of Lies Player's Guide
                    (Pages 84 - 87 & Map)
                </p>
            </div>

            {/* IMAGE 1: SECTION TITLE PAGE */}
            <div
                id="col-section-four-divider"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-16 md:p-24 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-center items-center min-h-[500px] font-serif">
                {/* Left and Right decorative mock xerox binders */}
                <div className="absolute top-0 bottom-0 left-2 w-1 border-r border-stone-400"></div>
                <div className="absolute top-0 bottom-0 right-2 w-1 border-l border-stone-400"></div>

                <div className="text-center space-y-6">
                    <h3 className="font-serif font-bold text-4xl md:text-5xl italic text-stone-800 tracking-wider">
                        Section Four
                    </h3>
                    <div className="w-16 h-1 bg-stone-800 mx-auto"></div>
                    <h2 className="font-serif font-black text-5xl md:text-6xl uppercase tracking-tight text-stone-950 leading-tight">
                        Threats to <br />
                        Public Order
                    </h2>
                </div>
            </div>

            {/* PAGE 84 (Image 2) */}
            <div
                id="col-threats-page-84"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF LIES * PLAYER'S GUIDE
                </div>

                <div className="space-y-8">
                    {/* Scroll Banner Box Title */}
                    <div className="border-2 border-stone-800 p-4 bg-[#ECE8DC] shadow-inner relative rounded-sm text-center max-w-lg mx-auto">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            Threats to Public Order
                        </h3>
                    </div>

                    {/* Intro Text */}
                    <div className="text-xs leading-relaxed text-justify space-y-4 text-stone-850 max-w-3xl mx-auto border-b border-stone-300 pb-6">
                        <p className="first-letter:text-4xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-2 first-letter:text-stone-950">
                            The loss of a magistrate is a tragedy - doubly so
                            when the loss is in such a sudden and unexpected
                            fashion. I owe you a debt of gratitude for your
                            swift acceptance of Naritoki's assignment.
                        </p>
                        <p>
                            Naritoki reported to me personally every month; I
                            had not thought the situation in Ryoko Owari severe
                            enough to merit multiple magistrates. Naritoki's
                            death has proved me wrong, which is why the group of
                            you have been assigned to this troublesome city. As
                            is customary in these situations, only one of you
                            will have to report to me each month, freeing the
                            others to maintain order in the city.
                        </p>
                        <p>
                            Based on Naritoki's reports and my own observations,
                            these are the primary threats to public order in
                            Ryoko Owari.
                        </p>
                    </div>

                    {/* Two-Column Page Content */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-justify">
                        {/* Left Column - Naritoki's Assassin (T1) */}
                        <div className="space-y-6">
                            <div className="flex justify-between items-start border-b border-stone-400 pb-1">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wider text-stone-950">
                                    Naritoki's Assassin
                                </h4>
                                <span className="border-2 border-stone-800 px-2 py-0.5 font-mono text-xs font-bold bg-stone-100 rounded">
                                    T1
                                </span>
                            </div>

                            <p>
                                By far the most serious threat is the blatant
                                murder of an Emerald Magistrate. An attack on a
                                magistrate is an attack on the Emperor, and
                                therefore an attack on Rokugan. Any city where
                                the magistrates are not feared or respected is a
                                cancer in the throat of our nation.
                            </p>
                            <p>
                                Ashidaka Naritoki (P25) died, along with one of
                                his deputies, a man called True Word (P33),
                                between the hours of the Ox and the Hare, on the
                                third day of the month of the Snake. He was
                                found in the neighborhood of the Little Gate
                                (L15). There were no witnesses.
                            </p>
                            <p>
                                Naritoki was found inside the burned wreckage of
                                his own carriage. His body was examined by an
                                eta called Eyebrows (P53) who said that the body
                                had been burned and stabbed through the carriage
                                walls. The carriage itself was badly burned, and
                                the harnesses were cut. Furthermore, the door of
                                the carriage had apparently been blocked by a
                                wooden pole.
                            </p>
                            <p>
                                True Word was found found eight paces from the
                                front of the wagon, several scrolls scattered
                                around his body. Again, the eta Eyebrows
                                examined the body and said that he had been
                                beaten and stabbed by short, bladed weapons -
                                possibly{' '}
                                <span className="italic">kama, yari</span> or{' '}
                                <span className="italic">tanto</span>. True Word
                                was found clutching his katana, but he had not
                                drawn it.
                            </p>
                        </div>

                        {/* Right Column - Assassin details continued + Fade (T2) Intro */}
                        <div className="space-y-6">
                            <p>
                                The position of his body indicates that he died
                                on his knees. The eta said that there was a
                                strong, acrid smell around the body's face, and
                                that True Word's face, hair and kimono were wet.
                                It is believed that someone sprayed strong
                                vinegar in True Word's eyes in order to prevent
                                him from reading his scrolls, and then cut him
                                down while he was blinded.
                            </p>
                            <p>
                                At the same time that True Word was being
                                attacked, it seems likely that someone wedged
                                the door of Naritoki's carriage shut and set the
                                carriage on fire. The speed with which the coach
                                burned on a wet and rainy night raises the
                                suspicion that the coach was sabotaged earlier -
                                coated with some flammable substance to aid the
                                assassination. While he was trapped in the
                                burning carriage, Naritoki's assassins struck at
                                him through the walls. In all likelihood, they
                                intended only to keep him trapped until the
                                flames and smoke could finish him off.
                            </p>

                            {/* Fade / Kaeru Section */}
                            <div className="pt-4 border-t border-stone-300">
                                <div className="flex justify-between items-start border-b border-stone-400 pb-1 mb-3">
                                    <h4 className="font-serif font-black text-sm uppercase tracking-wider text-stone-950">
                                        Fade/Kaeru
                                    </h4>
                                    <span className="border-2 border-stone-800 px-2 py-0.5 font-mono text-xs font-bold bg-stone-100 rounded">
                                        T2
                                    </span>
                                </div>

                                <p className="mb-3">
                                    The nickname "Fade" has been given to a
                                    bandit who has plagued Ryoko Owari and its
                                    vicinity for two years running. It stems
                                    from his ability to evade pursuit - an
                                    ability that is fast becoming legendary, to
                                    the chagrin of both the Emperor's
                                    magistrates and the Thunder Guards (G10) of
                                    Shosuro Hyobu (P1). A list of crimes
                                    attributed to him follows.
                                </p>

                                <ul className="space-y-3 list-none pl-0">
                                    <li className="relative pl-4">
                                        <span className="absolute left-0">
                                            *
                                        </span>
                                        Two years ago, in the month of the
                                        Tiger, Fade took a silk caravan by
                                        surprise and captured the entire cargo.
                                        Reports vary, but it seems that he and
                                        six of his followers were mounted. These
                                        mounted bandits were engaged to draw off
                                        the caravan's guards. When most of the
                                        guards were off in pursuit, another
                                        dozen bandits, on foot, attacked the
                                        main body of the caravan and captured
                                        it.
                                    </li>
                                    <li className="relative pl-4">
                                        <span className="absolute left-0">
                                            *
                                        </span>
                                        That same year, in the month of the
                                        Snake, Fade and his gang intercepted a
                                        shipment of gold on the Road Once
                                        Hidden. This time, they attacked an inn
                                        in the middle of the night, capturing
                                        everyone inside and locking them in the
                                        basement. When the shipment arrived,
                                        Fade and his bandits were masquerading
                                        as the innkeeper and guests. After
                                        drugging most of the guards, the
                                        remaining defenders were easily
                                        overpowered.
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Bottom elements continued */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-justify border-t border-stone-300 pt-4">
                        <div className="space-y-3">
                            <ul className="space-y-3 list-none pl-0">
                                <li className="relative pl-4">
                                    <span className="absolute left-0">*</span>
                                    Also, in the month of the Monkey, Fade and
                                    his gang assaulted a Scorpion village while
                                    the tax collector was present. The bandits
                                    made off with the entire tax payment.
                                    Reliable reports describe at least twenty
                                    bandits - all mounted, and several in armor.
                                </li>
                            </ul>
                        </div>
                        <div className="space-y-3">
                            <ul className="space-y-3 list-none pl-0">
                                <li className="relative pl-4">
                                    <span className="absolute left-0">*</span>
                                    The next year, again in the month of the
                                    Tiger, the bandits assaulted a merchant
                                    caravan at night in pitch blackness.
                                    Possibly the bandits had some sort of black
                                    magic to help them see at night, but another
                                    theory is that they simply kept their eyes
                                    hidden for some days (or weeks?) before the
                                    raid, giving them sensitive night eyes. In
                                    any event, they were there and gone before
                                    the caravan could even mount a coherent
                                    defense.
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* PAGE FOOTER */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>84 * Ryoko Owari - City of Stories</span>
                    <span>THREATS TO PUBLIC ORDER * T1 & T2</span>
                </div>
            </div>

            {/* PAGE 85 (Image 3) */}
            <div
                id="col-threats-page-85"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF LIES * PLAYER'S GUIDE
                </div>

                <div className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-justify">
                        {/* Left Column - Fade Timeline Continues */}
                        <div className="space-y-4">
                            <p className="italic text-stone-600">
                                The caravan leader, who was formerly an officer
                                in the Scorpion cavalry, said that the attack
                                resembled a "classic Unicorn lightning raid."
                            </p>

                            <ul className="space-y-4 list-none pl-0">
                                <li className="relative pl-4">
                                    <span className="absolute left-0">*</span>
                                    In the month of the Dragon, Fade ambushed a
                                    group of Scorpion shugenja who were
                                    travelling from Yogo Shiro to Shiro no
                                    Soshi. A fierce battle ended with two of the
                                    priests dead, along with six of the bandits.
                                    After the shugenja surrendered, Fade made
                                    them strip naked, and it was in that
                                    condition that they returned to Yogo Shiro.
                                    The three chief shugenja were ordered to
                                    commit seppuku, and three of their four
                                    acolytes followed suit.
                                </li>
                                <li className="relative pl-4">
                                    <span className="absolute left-0">*</span>
                                    In the month of the Horse that same year,
                                    Fade and his bandits attacked a group on
                                    their way from Kyuden Bayushi to celebrate
                                    Shosuro Hyobu's (P1) birthday. For the first
                                    time, the bandit underestimated his
                                    opponents. Not only were the bandits
                                    repulsed with heavy casualties, one of
                                    Fade's henchmen was captured alive. At first
                                    the bandit was too afraid of his master to
                                    speak, but under torture he revealed the
                                    location of one of Fade's hideouts in the
                                    Hidden Forest. However, before he could be
                                    persuaded to reveal more information, he
                                    escaped from prison (L7) - quite possibly
                                    with aid from the outside.
                                    <p className="mt-2 text-stone-600 italic">
                                        As an aside, it was not long after that
                                        escape that Naritoki executed one of the
                                        prison guards for involvement in a
                                        similar jail break (T3).
                                    </p>
                                </li>
                            </ul>
                        </div>

                        {/* Right Column - More Raids & Analysis */}
                        <div className="space-y-4">
                            <ul className="space-y-4 list-none pl-0">
                                <li className="relative pl-4">
                                    <span className="absolute left-0">*</span>
                                    In the Month of the Monkey, a tax collector
                                    returning from several local villages was
                                    ambushed. Though he was heavily guarded, the
                                    bandits attacked first with a volley of
                                    arrows - ensuring that their numbers
                                    compensated for the superior skill of the
                                    tax collector's guards. Four guards died in
                                    the ensuing melee, and took only two bandits
                                    with them.
                                </li>
                                <li className="relative pl-4">
                                    <span className="absolute left-0">*</span>
                                    Fade's depredations have become so well
                                    known that by this year, many merchants are
                                    choosing to move their goods by boat rather
                                    than caravan. Fade has adapted. In the month
                                    of the Tiger, a barge was assaulted with
                                    burning arrows and stones from a crude
                                    catapult as it passed a cliff to the south
                                    of Ryoko Owari. As the sailors tried to
                                    quench the flames and escape, the barge was
                                    surrounded by three small fishing boats full
                                    of bandits. The sailors were overwhelmed and
                                    put ashore. Their boat was found the next
                                    day, ten miles downstream. Interestingly,
                                    the bandits had gone to the trouble of
                                    scuttling it; instead of abandoning it for
                                    salvage, they chose instead to prevent its
                                    rightful owners from reclaiming it.
                                </li>
                                <li className="relative pl-4">
                                    <span className="absolute left-0">*</span>
                                    Finally, just last month, Fade and his gang
                                    - now numbering at least thirty-five men -
                                    brazenly attacked a caravan of weapons and
                                    armor destined for the Towers of the East
                                    and West Eyes (L28). Initially the soldiers
                                    seemed to repulse the attackers, but Fade
                                    continued to harass them. Making quick
                                    attacks whenever they moved, he forced them
                                    to stand and face him in disadvantageous
                                    terrain. In the end, nine guards were
                                    killed, along with a dozen of Fade's men,
                                    but the convoy was captured. It included ten
                                    suits of heavy armor, twenty suits of light
                                    armor, fifty longbows, three score of
                                    arrows, sixty spears and twenty swords.
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Fade Analysis spanning full page split */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-justify border-t border-stone-300 pt-6">
                        <div className="space-y-4">
                            <p>
                                Fade now has a fortune in stolen weapons to
                                sell, but it is my suspicion that he will keep
                                as much armament as he can. His band has grown
                                from a small nuisance to a major menace in a
                                short span of years; at this rate, he will lead
                                a private army within four years.
                            </p>
                            <p>
                                Naritoki strongly suspected Fade of being a
                                disgraced samurai. His skills at mounted
                                strategy argue for a former Unicorn, while his
                                leadership skills and ability to recruit loyal
                                followers might indicate a Lion. Both clans deny
                                even the possibility, of course.
                            </p>
                        </div>
                        <div className="space-y-4">
                            <p>
                                The most noteworthy thing about Fade's actions
                                and strategy is his banditry. Bandits seek gold,
                                and so does Fade. However, most bandits are
                                content to make one raid a year and live off the
                                proceeds until they're out of cash. Fade is much
                                more active, which argues for a purpose beyond
                                survival or greed.
                            </p>
                            <p>
                                A majority of the commerce around Ryoko Owari
                                occurs on behalf of the Scorpion clan, but there
                                is a significant amount of trade for other clans
                                as well. Fade, however, attacks only Scorpion
                                caravans and tax collectors.
                            </p>
                            <p>
                                Perhaps he has a grudge against Scorpions.
                                Perhaps he has some source of intelligence that
                                only spies on Scorpions. Perhaps he strikes at
                                Scorpions because there are more of them.
                                Perhaps you will find out when you catch him -
                                but I find it more likely that you will not
                                catch him until you find out.
                            </p>
                        </div>
                    </div>

                    {/* COMBAT SKETCH SVG ILLUSTRATION (High Fidelity Replica) */}
                    <div className="border border-stone-400 p-2 bg-[#FAF7F0] shadow-sm rounded-sm max-w-2xl mx-auto">
                        <div className="text-center font-mono text-[9px] text-stone-500 tracking-wider uppercase mb-1">
                            Plate 12 * Combat on the Road Once Hidden * Original
                            Ink Wash
                        </div>
                        <svg
                            viewBox="0 0 800 350"
                            className="w-full h-auto bg-[#F5F2E9] border border-stone-300 filter contrast-125">
                            {/* Parchment/wash background gradients */}
                            <defs>
                                <linearGradient
                                    id="inkGradient"
                                    x1="0%"
                                    y1="0%"
                                    x2="100%"
                                    y2="100%">
                                    <stop offset="0%" stopColor="#1c1917" />
                                    <stop offset="100%" stopColor="#44403c" />
                                </linearGradient>
                            </defs>

                            {/* Background pine forest silhouettes */}
                            <path
                                d="M 50 300 L 70 200 L 90 300 M 120 310 L 150 170 L 180 310 M 200 320 L 220 220 L 240 320 M 600 300 L 630 150 L 660 300"
                                stroke="#a8a29e"
                                strokeWidth="2"
                                fill="#d6d3d1"
                                opacity="0.4"
                            />
                            <path
                                d="M 10 320 L 40 180 L 70 320 M 80 320 L 110 160 L 140 320 M 650 320 L 690 140 L 730 320 M 710 320 L 750 160 L 790 320"
                                stroke="#78716c"
                                strokeWidth="2"
                                fill="#a8a29e"
                                opacity="0.6"
                            />

                            {/* Mountains outline in background */}
                            <path
                                d="M -50 350 Q 150 100 350 250 T 750 120 T 950 350"
                                fill="none"
                                stroke="#78716c"
                                strokeWidth="1"
                                strokeDasharray="5 5"
                            />

                            {/* Ground terrain line */}
                            <path
                                d="M 0 320 Q 200 310 400 325 T 800 315 L 800 350 L 0 350 Z"
                                fill="#e7e5e4"
                                stroke="#292524"
                                strokeWidth="3"
                            />

                            {/* Left Side: Charging Mounted Samurai Silhouette (Dynamic Line Art) */}
                            <g
                                transform="translate(150, 160)"
                                stroke="#1c1917"
                                strokeWidth="4"
                                fill="none"
                                strokeLinecap="round"
                                strokeLinejoin="round">
                                {/* Horse Body */}
                                <path
                                    d="M 20 80 Q 40 40 100 50 Q 140 60 160 110 L 120 110 Q 90 90 60 95 L 30 115 Z"
                                    fill="#1c1917"
                                />
                                {/* Horse Head (Reined back, aggressive) */}
                                <path
                                    d="M 140 60 Q 170 30 180 50 L 165 75 Z"
                                    fill="#1c1917"
                                />
                                {/* Horse Legs (Galloping) */}
                                <path
                                    d="M 35 115 L 15 155 M 55 105 L 40 160 M 130 110 L 150 165 M 150 110 L 180 150"
                                    strokeWidth="5"
                                />
                                {/* Rider (Samurai in heavy sode armor) */}
                                <circle cx="95" cy="15" r="14" fill="#1c1917" />
                                <path
                                    d="M 85 29 L 65 65 L 115 65 L 105 29 Z"
                                    fill="#1c1917"
                                />
                                {/* Back armor plate (Sode) */}
                                <path
                                    d="M 65 35 H 85 V 60 H 65 Z"
                                    fill="#292524"
                                    stroke="#e7e5e4"
                                    strokeWidth="1.5"
                                />
                                {/* Raised Katana Sword */}
                                <path
                                    d="M 110 5 L 155 -35 Q 160 -40 165 -35 Q 170 -30 165 -25 L 120 15"
                                    fill="#e7e5e4"
                                    strokeWidth="3"
                                />
                                {/* Horse reins */}
                                <path
                                    d="M 100 35 Q 140 40 165 60"
                                    stroke="#e7e5e4"
                                    strokeWidth="1.5"
                                />
                            </g>

                            {/* Right Side: Archer Bandit Defensive Posture */}
                            <g
                                transform="translate(520, 150)"
                                stroke="#1c1917"
                                strokeWidth="4"
                                fill="none"
                                strokeLinecap="round"
                                strokeLinejoin="round">
                                {/* Standing Archer */}
                                <circle cx="50" cy="20" r="12" fill="#1c1917" />
                                <path
                                    d="M 40 32 L 25 90 L 45 160 M 55 32 L 65 95 L 60 160"
                                    strokeWidth="5"
                                />
                                {/* Torso */}
                                <path
                                    d="M 35 32 L 65 32 L 60 90 L 30 90 Z"
                                    fill="#1c1917"
                                />
                                {/* Draw Bow (Yumi - huge asymmetrical Japanese bow) */}
                                <path
                                    d="M 15 160 Q -30 80 10 -30"
                                    strokeWidth="3"
                                />
                                {/* Bowstring */}
                                <path
                                    d="M 15 160 L 10 -30"
                                    stroke="#78716c"
                                    strokeWidth="1"
                                />
                                {/* Draw arms */}
                                <path d="M 45 40 L 5 60" strokeWidth="4" />
                                {/* Arrow ready */}
                                <path
                                    d="M 60 45 L -20 40"
                                    stroke="#e7e5e4"
                                    strokeWidth="2"
                                />
                                {/* Peasant Rice Hat (Jingasa) */}
                                <path
                                    d="M 30 12 L 50 -3 L 70 12 Z"
                                    fill="#292524"
                                />
                            </g>

                            {/* Middle ground: Fallen warrior & flying arrows */}
                            <g stroke="#1c1917" strokeWidth="3" fill="none">
                                {/* Scattered spears on ground */}
                                <path d="M 350 330 L 440 325 M 360 325 L 375 322" />
                                <path
                                    d="M 430 325 L 438 322 L 430 328 Z"
                                    fill="#1c1917"
                                />
                                {/* Arrows flying through the air */}
                                <path
                                    d="M 480 100 L 400 120"
                                    strokeWidth="2"
                                    strokeDasharray="3 3"
                                />
                                <path
                                    d="M 400 120 L 408 116 L 402 123 Z"
                                    fill="#1c1917"
                                />

                                <path d="M 450 60 L 320 100" strokeWidth="2" />
                                <path
                                    d="M 320 100 L 329 96 L 322 103 Z"
                                    fill="#1c1917"
                                />

                                {/* Dust swirls / action lines */}
                                <path
                                    d="M 280 270 Q 320 250 360 280"
                                    stroke="#a8a29e"
                                    strokeWidth="1.5"
                                />
                                <path
                                    d="M 310 290 Q 340 280 370 300"
                                    stroke="#a8a29e"
                                    strokeWidth="1.5"
                                />
                            </g>

                            {/* Japanese artist chop / seal (Kanji character style red square) */}
                            <rect
                                x="740"
                                y="20"
                                width="30"
                                height="30"
                                fill="#b91c1c"
                                rx="2"
                            />
                            <text
                                x="755"
                                y="42"
                                fill="#f5f2e9"
                                fontSize="22"
                                fontFamily="serif"
                                fontWeight="bold"
                                textAnchor="middle"></text>
                        </svg>
                    </div>
                </div>

                {/* PAGE FOOTER */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>85 * Ryoko Owari - City of Stories</span>
                    <span>FADE/KAERU RAID RE-CONSTRUCTIONS</span>
                </div>
            </div>

            {/* PAGE 86 (Image 4) */}
            <div
                id="col-threats-page-86"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF LIES * PLAYER'S GUIDE
                </div>

                <div className="space-y-8">
                    <div className="flex justify-between items-start border-b border-stone-800 pb-2">
                        <div>
                            <h3 className="font-serif font-black text-2xl uppercase tracking-tight text-stone-950">
                                The Ryoko "Ninja"
                            </h3>
                            <p className="font-mono text-[10px] text-stone-600 uppercase mt-0.5">
                                EXPOSING THE GANG OPERATING UNDER PARANORMAL
                                INTIDIMATION CODES
                            </p>
                        </div>
                        <span className="border-2 border-stone-800 px-3 py-1 font-mono text-sm font-bold bg-stone-100 rounded">
                            T3
                        </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-justify">
                        {/* Left Column: Intro & Timeline Starts */}
                        <div className="space-y-4">
                            <p>
                                Periodically, Matsu Shigeko would report that a
                                crime in Ryoko Owari had been blamed on "ninja".
                                While both of us scoffed at the idea, it has now
                                become clear that there is a criminal gang
                                operating in Ryoko Owari who claim to be the
                                mythical "ninja" in order to intimidate
                                peasants.
                            </p>
                            <p>
                                Though hardly the supernatural opponents that
                                ninja stories describe, this gang is still
                                widespread, violent and capable. Naritoki had
                                made them his first priority in recent years,
                                and succeeded in breaking part of their power
                                before his death. One plausible theory is that
                                his assassins were these fraudulent "ninja".
                            </p>

                            <h4 className="font-mono text-[10px] font-bold text-stone-500 uppercase tracking-widest pt-2 border-b border-stone-300 pb-1">
                                TIMELINE OF "NINJA" ACTIVITY
                            </h4>

                            <ul className="space-y-4 list-none pl-0">
                                <li className="relative pl-4 border-l-2 border-stone-400">
                                    <span className="font-bold text-stone-950 block">
                                        Matsu Shigeko's First Year (5 Years Ago)
                                        * Month of the Dragon
                                    </span>
                                    A store that sold kimonos was burned to the
                                    ground in the Month of the Dragon. The
                                    shopkeeper claimed that "the ninja" had done
                                    it, but no further progress was made.
                                </li>
                                <li className="relative pl-4 border-l-2 border-stone-400">
                                    <span className="font-bold text-stone-950 block">
                                        Same Year * Month of the Dog
                                    </span>
                                    A merchant's wife claimed that a "dark clad
                                    ninja" had accosted her, threatened her with
                                    a shuriken, and stole a valuable necklace
                                    from her while she was in the Licensed
                                    Quarter.
                                </li>
                                <li className="relative pl-4 border-l-2 border-stone-400">
                                    <span className="font-bold text-stone-950 block">
                                        The Next Year * Month of the Tiger
                                    </span>
                                    A samurai claimed that he was assaulted by a
                                    gang of ten ninja. Upon investigation,
                                    Shigeko learned that the samurai had in fact
                                    been beaten by a ronin called Ample (P32).
                                    Ample was arrested, and when questioned
                                    denied any connection to ninja, claiming
                                    that the samurai had defaulted on a gambling
                                    debt. When confronted with Ample's
                                    testimony, the samurai recanted, admitting
                                    that he'd been ashamed to admit defeat at
                                    the hands of a ronin.
                                </li>
                                <li className="relative pl-4 border-l-2 border-stone-400">
                                    <span className="font-bold text-stone-950 block">
                                        The Next Year * Month of the Monkey
                                    </span>
                                    A merchant made a curious complaint to
                                    Shigeko. He claimed that he had been
                                    extorted by "phony ninja" who threatened to
                                    burn down his shop in the Merchant Quarter
                                    if he didn't pay them. He said that he'd
                                    seen "real ninja" and knew that these thugs
                                    were fakes. However, Shigeko was unable to
                                    find any "ninja" in the area and was also
                                    unable to prevent the merchant from being
                                    murdered.
                                </li>
                            </ul>
                        </div>

                        {/* Right Column: Timeline Continued */}
                        <div className="space-y-4">
                            <ul className="space-y-4 list-none pl-0">
                                <li className="relative pl-4 border-l-2 border-stone-400">
                                    <span className="font-bold text-stone-950 block">
                                        The Next Year * Month of the Dragon
                                    </span>
                                    Another merchant was killed in the Fisherman
                                    Quarter. It happened during the Month of the
                                    Dragon; he was apparently tortured and
                                    killed in his own home, and his shop burned
                                    to the ground.
                                </li>
                                <li className="relative pl-4 border-l-2 border-stone-400">
                                    <span className="font-bold text-stone-950 block">
                                        Same Year * Month of the Horse
                                    </span>
                                    There was a dockside scuffle between the
                                    Moment's Edge Firemen (G12) and a group of
                                    "ninja". Two firemen were injured and no
                                    ninja were captured.
                                </li>
                                <li className="relative pl-4 border-l-2 border-stone-400 text-stone-800 italic bg-stone-100/50 p-2 rounded-sm border-l-amber-800">
                                    <span className="font-bold text-stone-950 block not-italic">
                                        The Next Month
                                    </span>
                                    Naritoki was installed as magistrate. He
                                    made pursuit of the "ninja" his first task.
                                </li>
                                <li className="relative pl-4 border-l-2 border-stone-400">
                                    <span className="font-bold text-stone-950 block">
                                        Two Months After Arrival * Month of the
                                        Monkey
                                    </span>
                                    Naritoki captured and unmasked a "ninja" -
                                    in reality a dock worker with a record for
                                    public drinking - and executed him.
                                </li>
                                <li className="relative pl-4 border-l-2 border-stone-400">
                                    <span className="font-bold text-stone-950 block">
                                        Next Crime * Month of the Dragon
                                    </span>
                                    After that, the "ninja" laid low for almost
                                    seven months. The next "ninja" associated
                                    crime was the murder of a merchant in the
                                    Licensed Quarter during the Month of the
                                    Dragon.
                                </li>
                                <li className="relative pl-4 border-l-2 border-stone-400">
                                    <span className="font-bold text-stone-950 block">
                                        First Month of Next Year
                                    </span>
                                    There was another melee between firemen and
                                    "ninja" - this time in the Merchant Quarter,
                                    with the Firemen of Daikoku's Garden. This
                                    seems to mark an increase in "ninja"
                                    activity. Naritoki believed that the gang
                                    had new leadership.
                                </li>
                                <li className="relative pl-4 border-l-2 border-stone-400">
                                    <span className="font-bold text-stone-950 block">
                                        Same Year * Month of the Dragon
                                    </span>
                                    The "ninja" surprised and killed the leader
                                    of the Little Gate Firemen. That same month,
                                    Naritoki arrested and executed two "ninja" -
                                    both peasant criminals from the Merchant
                                    Quarter.
                                </li>
                                <li className="relative pl-4 border-l-2 border-stone-400">
                                    <span className="font-bold text-stone-950 block">
                                        Same Year * Month of the Dog
                                    </span>
                                    It was in the Month of the Dog that the
                                    "ninja" first moved against a noble family,
                                    stealing a set of official trade documents
                                    from a home in the Noble Quarter.
                                </li>
                                <li className="relative pl-4 border-l-2 border-stone-400">
                                    <span className="font-bold text-stone-950 block">
                                        Two Months Later * Month of the Ox
                                    </span>
                                    Naritoki arrested a "ninja" for the crime -
                                    a ronin burglar from Niwa Shita no Kage
                                    Toshi. The "ninja" escaped from prison
                                    within a day.
                                </li>
                                <li className="relative pl-4 border-l-2 border-stone-400">
                                    <span className="font-bold text-stone-950 block">
                                        Five Months Later * Month of the Horse
                                    </span>
                                    It took Naritoki five months, but in the
                                    Month of the Horse, he found the burglar
                                    "ninja", who was killed while resisting
                                    arrest.
                                </li>
                                <li className="relative pl-4 border-l-2 border-stone-400">
                                    <span className="font-bold text-stone-950 block">
                                        The Next Month
                                    </span>
                                    Naritoki ended a thorough investigation of
                                    the prison with the execution of a prison
                                    guard (L7). (You will recall that this was
                                    not long after one of the bandit Fade's men
                                    also escaped from prison.)
                                </li>
                                <li className="relative pl-4 border-l-2 border-stone-400">
                                    <span className="font-bold text-stone-950 block">
                                        Same Year * Month of the Dog
                                    </span>
                                    Valuables were stolen from the Otaku
                                    household. The "ninja" were suspected.
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* PAGE FOOTER */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>86 * Ryoko Owari - City of Stories</span>
                    <span>THE RYOKO "NINJA" TIMELINE (PART I)</span>
                </div>
            </div>

            {/* PAGE 87 (Image 5) */}
            <div
                id="col-threats-page-87"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF LIES * PLAYER'S GUIDE
                </div>

                <div className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-justify">
                        {/* Left Column: Timeline Part II & Ninja Analysis */}
                        <div className="space-y-4">
                            <ul className="space-y-4 list-none pl-0">
                                <li className="relative pl-4 border-l-2 border-stone-400">
                                    <span className="font-bold text-stone-950 block">
                                        The Very Next Month * Month of the Pig
                                    </span>
                                    The magistrate's own mansion was burgled -
                                    possibly by the "ninja".
                                </li>
                                <li className="relative pl-4 border-l-2 border-stone-400">
                                    <span className="font-bold text-stone-950 block">
                                        This Year * Month of the Ox
                                    </span>
                                    Naritoki staged a raid on Teardrop Island
                                    with thirty deputies. He killed four
                                    supposed "ninja" and captured three others
                                    (all of whom have since died during
                                    questioning).
                                </li>
                                <li className="relative pl-4 border-l-2 border-stone-400">
                                    <span className="font-bold text-stone-950 block">
                                        This Year * Month of the Rabbit
                                    </span>
                                    A smaller raid on a private home in the
                                    Fisherman Quarter resulted in the death of
                                    three more "ninja." This was only two months
                                    before Naritoki's assassination.
                                </li>
                            </ul>

                            <div className="pt-4 border-t border-stone-300">
                                <p>
                                    Reading this list might create the
                                    impression that the "ninja" of Ryoko Owari
                                    are everywhere, skilled at all manner of
                                    perfidy and able to engage in crimes with
                                    near impunity. This is certainly not the
                                    case. Not only was Naritoki able to strike
                                    decisive blows against this organization, it
                                    is also very likely that some (possibly
                                    many) of the crimes attributed to the
                                    "ninja", or in which their participation was
                                    suspected, were in fact committed by others.
                                    The menacing reputation of the ninja is
                                    surely a tempting cloak to any number of
                                    criminals. Not all of them are necessarily
                                    associated with a single, central
                                    organization.
                                </p>
                            </div>

                            {/* NINJA SVG ILLUSTRATION */}
                            <div className="border border-stone-400 p-1.5 bg-[#FAF7F0] shadow-sm rounded-sm mt-4">
                                <svg
                                    viewBox="0 0 350 300"
                                    className="w-full h-auto bg-[#1c1917] rounded-sm">
                                    {/* Giant Glowing Moon */}
                                    <circle
                                        cx="230"
                                        cy="120"
                                        r="85"
                                        fill="#f5f2e9"
                                    />

                                    {/* Distant Clouds */}
                                    <path
                                        d="M 50 100 Q 150 70 250 110"
                                        stroke="#78716c"
                                        strokeWidth="2"
                                        opacity="0.3"
                                        fill="none"
                                    />
                                    <path
                                        d="M 120 180 Q 220 150 320 190"
                                        stroke="#78716c"
                                        strokeWidth="2"
                                        opacity="0.3"
                                        fill="none"
                                    />

                                    {/* Curving Pagoda Roof Outline Silhouette */}
                                    <path
                                        d="M -20 250 Q 80 230 180 250 L 180 310 L -20 310 Z"
                                        fill="#090504"
                                    />
                                    <path
                                        d="M 130 220 Q 240 195 360 215 L 360 310 L 130 310 Z"
                                        fill="#0c0a09"
                                    />
                                    {/* Roof tile lines */}
                                    <path
                                        d="M 20 248 L 10 300"
                                        stroke="#292524"
                                        strokeWidth="3"
                                    />
                                    <path
                                        d="M 60 242 L 50 300"
                                        stroke="#292524"
                                        strokeWidth="3"
                                    />
                                    <path
                                        d="M 100 244 L 90 300"
                                        stroke="#292524"
                                        strokeWidth="3"
                                    />
                                    <path
                                        d="M 140 248 L 130 300"
                                        stroke="#292524"
                                        strokeWidth="3"
                                    />

                                    {/* Crouching Ninja Silhouette against the Moon */}
                                    <g
                                        transform="translate(170, 75)"
                                        fill="#090504">
                                        {/* Crouched legs & hips */}
                                        <path d="M 15 80 Q 30 50 50 65 L 75 90 L 50 105 L 10 95 Z" />
                                        {/* Torso & Head */}
                                        <path d="M 20 40 Q 30 20 45 42 L 50 70 L 15 75 Z" />
                                        <circle cx="38" cy="24" r="10" />
                                        {/* Shinobi hood details / tie ribbons */}
                                        <path
                                            d="M 28 24 Q 10 20 5 30 Q 12 32 28 26"
                                            stroke="#090504"
                                            strokeWidth="2"
                                            fill="#090504"
                                        />
                                        {/* Scythe / Kama handle on back */}
                                        <path
                                            d="M 15 35 L -10 85"
                                            stroke="#000000"
                                            strokeWidth="5"
                                            strokeLinecap="round"
                                        />
                                        <path
                                            d="M -10 85 L -35 80 Q -40 75 -35 70 Q -30 72 -10 82"
                                            fill="#78716c"
                                            stroke="#000000"
                                            strokeWidth="2"
                                        />
                                        {/* Crouched Arm posture */}
                                        <path
                                            d="M 38 40 Q 55 50 62 70"
                                            stroke="#090504"
                                            strokeWidth="8"
                                            strokeLinecap="round"
                                        />
                                    </g>
                                </svg>
                                <div className="text-center font-mono text-[8px] text-stone-500 uppercase mt-1">
                                    Plate 13 * Mythical Silhouette on the High
                                    Tile Gables
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Section 4 - The Wind/Kaze */}
                        <div className="space-y-4">
                            <div className="flex justify-between items-start border-b border-stone-800 pb-1">
                                <h4 className="font-serif font-black text-sm uppercase tracking-wider text-stone-950">
                                    The Wind/Kaze
                                </h4>
                                <span className="border-2 border-stone-800 px-2 py-0.5 font-mono text-xs font-bold bg-stone-100 rounded">
                                    T4
                                </span>
                            </div>

                            <p>
                                For the last two years, there have been numerous
                                reports of robberies from nobles in their own
                                homes. The reports are always very similar; the
                                household goes to sleep at night. The guards
                                neither see nor hear anything unusual; no one is
                                awakened or alarmed. In the morning, however, a
                                single item of value is missing.
                            </p>
                            <p>
                                Such comparatively small losses may seem
                                insignificant compared with the threats of Fade
                                (T2) and the "ninja" (T3), but the problem with
                                this cunning burglar (nicknamed "The Wind"
                                because of his or her ability to come and go
                                unobserved) is that in addition to objects of
                                value, he is stealing the sense of safety that
                                the nobles have within their own homes. He has
                                not engaged in violence; but there is a
                                persistent feeling that he could do so at any
                                moment, with impunity.
                            </p>
                            <p>
                                In short, the Wind contributes to the general
                                lawlessness of Ryoko Owari - a sensation that
                                the Emerald Magistrates are powerless to stop
                                him. This, more than any theft, is his greatest
                                crime.
                            </p>
                            <p>
                                That said, it is worthwhile noting a number of
                                unusual aspects of the crimes of the Wind.
                            </p>

                            <ul className="space-y-2 list-disc pl-4 text-stone-850">
                                <li>
                                    In every instance, he steals only a single
                                    object.
                                </li>
                                <li>
                                    These objects are invariably small but
                                    precious - jewelry, gold or silver. The
                                    largest object ever taken was a necklace
                                    with a pendant the length of a finger.
                                </li>
                                <li>
                                    In several cases, the Wind has taken objects
                                    of lesser value that were left lying out
                                    when more valuable items were nearby, but
                                    out of sight.
                                </li>
                            </ul>

                            <p>
                                Naritoki's theory was that the Wind (possibly
                                like Fade) is a wayward noble. The ingenuity
                                required by these crimes certainly argues for an
                                intellect higher than that possessed by
                                peasants. Furthermore, the taking of a single
                                object argues for a motive other than pure
                                profit - perhaps a misplaced sense of adventure.
                            </p>

                            <div className="pt-6 border-t border-stone-400 space-y-1 font-serif text-right text-xs">
                                <p className="italic text-stone-800">
                                    Until these mysteries are solved and the
                                    malefactors punished, I will expect progress
                                    reports on each of these every month.
                                </p>
                                <p className="font-bold text-stone-950 mt-4">
                                    -Doji Satsume
                                </p>
                                <p className="text-[10px] text-stone-500 uppercase font-mono tracking-wider">
                                    Crane Clan Daimyo and Emerald Champion
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* PAGE FOOTER */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>87 * Ryoko Owari - City of Stories</span>
                    <span>THE WIND BURGLARIES * DOJI SATSUME MANDATE</span>
                </div>
            </div>

            {/* IMAGE 6: RYOKO OWARI MAP COMPONENT */}
            <div
                id="col-ryoko-owari-map-page"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-5xl mx-auto flex flex-col justify-between font-serif">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    GEOGRAPHIC CHRONICLE * RYOKO OWARI TOSHI
                </div>

                <div className="space-y-6">
                    {/* Scroll Map Header */}
                    <div className="border-2 border-stone-800 p-4 bg-[#ECE8DC] shadow-inner relative rounded-sm text-center max-w-xl mx-auto">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            Ryoko Owari Toshi
                        </h3>
                        <p className="font-mono text-[10px] text-stone-600 uppercase mt-1">
                            Official Cartographic Layout of the City of Stories
                            & Surrounding Quarters
                        </p>
                    </div>

                    {/* HIGH FIDELITY VECTOR MAP */}
                    <div className="border-2 border-stone-700 bg-[#EFECE0] p-4 rounded-sm shadow-inner relative overflow-hidden">
                        {/* Compass Rose Ornament */}
                        <div className="absolute top-4 right-4 w-16 h-16 pointer-events-none opacity-80">
                            <svg
                                viewBox="0 0 100 100"
                                className="w-full h-full text-stone-700">
                                <circle
                                    cx="50"
                                    cy="50"
                                    r="45"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1"
                                />
                                <path
                                    d="M 50 5 L 53 45 L 95 50 L 53 55 L 50 95 L 47 55 L 5 50 L 47 45 Z"
                                    fill="currentColor"
                                />
                                <path
                                    d="M 50 15 L 52 45 L 85 50 L 52 55 L 50 85 L 48 55 L 15 50 L 48 45 Z"
                                    fill="#F5F2E9"
                                />
                                <text
                                    x="50"
                                    y="28"
                                    fill="currentColor"
                                    fontSize="12"
                                    fontWeight="bold"
                                    textAnchor="middle">
                                    N
                                </text>
                            </svg>
                        </div>

                        <svg
                            viewBox="0 0 900 650"
                            className="w-full h-auto bg-[#ECE8DC] rounded border border-stone-400">
                            {/* Grid Lines for Old Document Feel */}
                            <defs>
                                <pattern
                                    id="mapGrid"
                                    width="40"
                                    height="40"
                                    patternUnits="userSpaceOnUse">
                                    <path
                                        d="M 40 0 L 0 0 0 40"
                                        fill="none"
                                        stroke="#dcd8cb"
                                        strokeWidth="0.75"
                                    />
                                </pattern>
                                <filter id="parchment">
                                    <feTurbulence
                                        type="fractalNoise"
                                        baseFrequency="0.04"
                                        numOctaves="3"
                                        result="noise"
                                    />
                                    <feColorMatrix
                                        type="matrix"
                                        values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.07 0"
                                    />
                                    <feComposite
                                        operator="in"
                                        in2="SourceGraphic"
                                    />
                                </filter>
                            </defs>
                            <rect
                                width="100%"
                                height="100%"
                                fill="url(#mapGrid)"
                            />

                            {/* Waterway: Bay of Drowned Honor (Paths styled with antique ripples) */}
                            {/* Outer river loop */}
                            <path
                                d="M 300 0 Q 380 100 480 180 T 600 350 T 350 400 T 250 500 T 200 650 L 120 650 Q 150 500 200 400 T 400 320 T 420 180 T 200 0 Z"
                                fill="#d2cbc0"
                                stroke="#8c8275"
                                strokeWidth="1.5"
                            />
                            {/* Central Bay water mass */}
                            <path
                                d="M 220 0 Q 450 150 480 300 Q 400 380 200 280 Q 100 150 220 0 Z"
                                fill="#cad5d6"
                                stroke="#8da4a6"
                                strokeWidth="2"
                                opacity="0.8"
                            />
                            <path
                                d="M 200 400 Q 140 450 150 530 T 190 650 L 160 650 Q 110 530 110 450 Z"
                                fill="#cad5d6"
                                stroke="#8da4a6"
                                strokeWidth="2"
                                opacity="0.8"
                            />

                            {/* TEARDROP ISLAND (Licensed Quarter - L20-L23) */}
                            <path
                                d="M 155 430 Q 185 460 170 540 Q 140 580 135 520 Q 130 460 155 430 Z"
                                fill="#f5f2e9"
                                stroke="#44403c"
                                strokeWidth="2.5"
                            />
                            {/* Teardrop Island interior details */}
                            <path
                                d="M 145 460 Q 165 480 155 520"
                                stroke="#a8a29e"
                                strokeWidth="1"
                                strokeDasharray="3 3"
                            />

                            {/* CITY WALLS AND EARTHWORKS (Thick double lines bounding Quarters) */}
                            {/* Noble Wall */}
                            <path
                                d="M 120 650 Q 300 580 480 650"
                                fill="none"
                                stroke="#292524"
                                strokeWidth="6"
                            />
                            <path
                                d="M 120 650 Q 300 580 480 650"
                                fill="none"
                                stroke="#e7e5e4"
                                strokeWidth="2"
                            />
                            {/* Merchant / Temple Wall */}
                            <path
                                d="M 480 650 Q 550 450 780 450"
                                fill="none"
                                stroke="#292524"
                                strokeWidth="6"
                            />
                            <path
                                d="M 480 650 Q 550 450 780 450"
                                fill="none"
                                stroke="#e7e5e4"
                                strokeWidth="2"
                            />
                            {/* Merchant / River gate Wall */}
                            <path
                                d="M 780 450 Q 820 250 650 150"
                                fill="none"
                                stroke="#292524"
                                strokeWidth="6"
                            />
                            <path
                                d="M 780 450 Q 820 250 650 150"
                                fill="none"
                                stroke="#e7e5e4"
                                strokeWidth="2"
                            />
                            {/* Fisherman Wall */}
                            <path
                                d="M 50 120 C 10 320 110 400 110 400"
                                fill="none"
                                stroke="#292524"
                                strokeWidth="4"
                                strokeDasharray="8 4"
                            />

                            {/* REGIONS / QUARTERS (Transparent colored zones with icons) */}

                            {/* 1. FISHERMAN QUARTER (Top Left) */}
                            <path
                                d="M 10 100 Q 100 120 180 200 L 150 280 L 10 350 Z"
                                fill="#fef08a"
                                opacity="0.15"
                            />
                            {/* Little house grid representations */}
                            <g fill="none" stroke="#78716c" strokeWidth="1">
                                <path d="M 40 180 L 50 170 L 60 180 H 40 Z M 70 190 L 80 180 L 90 190 H 70 Z M 30 220 L 40 210 L 50 220 H 30 Z M 80 230 L 90 220 L 100 230 H 80 Z" />
                                <path d="M 50 250 L 60 240 L 70 250 H 50 Z M 110 210 L 120 200 L 130 210 H 110 Z M 110 160 L 120 150 L 130 160 H 110 Z" />
                            </g>

                            {/* 2. MERCHANT QUARTER (Top Right) */}
                            <path
                                d="M 500 50 Q 700 80 850 180 L 700 380 L 480 300 Z"
                                fill="#fed7aa"
                                opacity="0.15"
                            />
                            <g fill="none" stroke="#78716c" strokeWidth="1">
                                <path d="M 550 120 L 565 105 L 580 120 H 550 Z M 600 140 L 615 125 L 630 140 H 600 Z M 680 160 L 695 145 L 710 160 H 680 Z" />
                                <path d="M 580 200 L 595 185 L 610 200 H 580 Z M 640 220 L 655 205 L 670 220 H 640 Z M 720 210 L 735 195 L 750 210 H 720 Z" />
                                <path d="M 510 240 L 525 225 L 540 240 H 510 Z M 560 260 L 575 245 L 590 260 H 560 Z" />
                            </g>

                            {/* 3. NOBLE QUARTER (Bottom) */}
                            <path
                                d="M 130 580 Q 300 530 460 580 L 440 640 L 150 640 Z"
                                fill="#fecaca"
                                opacity="0.15"
                            />
                            {/* Elegant estate icons (Larger boxes with gates) */}
                            <g fill="none" stroke="#44403c" strokeWidth="1.5">
                                {/* L3 Shosuro Governor's Palace mockup */}
                                <rect
                                    x="270"
                                    y="550"
                                    width="45"
                                    height="30"
                                    rx="2"
                                    fill="#f5f2e9"
                                />
                                <path
                                    d="M 265 550 L 292 535 L 320 550 Z"
                                    fill="#78716c"
                                />
                                <circle
                                    cx="292"
                                    cy="565"
                                    r="4"
                                    fill="#b91c1c"
                                />
                                {/* Large garden pond outline */}
                                <path
                                    d="M 330 560 Q 350 550 360 565 T 340 580 Z"
                                    fill="#cad5d6"
                                    stroke="#8da4a6"
                                    strokeWidth="1"
                                />
                            </g>

                            {/* 4. TEMPLE QUARTER (Bottom Right) */}
                            <path
                                d="M 500 420 Q 650 430 750 550 L 680 620 L 490 520 Z"
                                fill="#ddd6fe"
                                opacity="0.15"
                            />
                            {/* Pagoda Graphic */}
                            <g
                                transform="translate(600, 450)"
                                stroke="#44403c"
                                strokeWidth="1.5"
                                fill="#f5f2e9">
                                <rect x="10" y="30" width="30" height="15" />
                                <path
                                    d="M 5 30 L 25 18 L 45 30 Z"
                                    fill="#292524"
                                />
                                <rect x="13" y="18" width="24" height="12" />
                                <path
                                    d="M 8 18 L 25 8 L 42 18 Z"
                                    fill="#292524"
                                />
                                <line
                                    x1="25"
                                    y1="8"
                                    x2="25"
                                    y2="0"
                                    strokeWidth="2"
                                />
                            </g>

                            {/* BRIDGES (Thick brown bars crossing waterways) */}
                            {/* Bridge of Drunken Lovers to Teardrop Island */}
                            <g
                                stroke="#7c2d12"
                                strokeWidth="5"
                                strokeLinecap="square">
                                <line
                                    x1="162"
                                    y1="420"
                                    x2="162"
                                    y2="435"
                                    id="bridge-lovers"
                                />
                                <line x1="150" y1="565" x2="150" y2="585" />
                            </g>
                            <text
                                x="175"
                                y="415"
                                fill="#7c2d12"
                                fontSize="9"
                                fontWeight="bold"
                                fontFamily="mono"
                                tracking="wide">
                                BRIDGE OF DRUNKEN LOVERS
                            </text>

                            {/* Moment's Edge Bridge */}
                            <line
                                x1="105"
                                y1="410"
                                x2="140"
                                y2="410"
                                stroke="#7c2d12"
                                strokeWidth="5"
                            />
                            <text
                                x="50"
                                y="405"
                                fill="#7c2d12"
                                fontSize="9"
                                fontWeight="bold"
                                fontFamily="mono">
                                MOMENT'S EDGE BRIDGE
                            </text>

                            {/* Bridge of the Dragon */}
                            <line
                                x1="450"
                                y1="340"
                                x2="490"
                                y2="340"
                                stroke="#7c2d12"
                                strokeWidth="5"
                            />
                            <text
                                x="495"
                                y="338"
                                fill="#7c2d12"
                                fontSize="9"
                                fontWeight="bold"
                                fontFamily="mono">
                                BRIDGE OF THE DRAGON
                            </text>

                            {/* MAIN ROAD PATHS */}
                            {/* Road Once Hidden */}
                            <path
                                d="M 750 160 Q 720 300 750 440"
                                fill="none"
                                stroke="#78716c"
                                strokeWidth="2.5"
                                strokeDasharray="4 4"
                            />
                            <text
                                x="760"
                                y="280"
                                fill="#44403c"
                                fontSize="10"
                                fontWeight="bold"
                                fontFamily="serif"
                                transform="rotate(78 760 280)"
                                tracking="widest">
                                ROAD ONCE HIDDEN
                            </text>

                            {/* Mountain Goblin's Breath Road */}
                            <path
                                d="M 480 650 Q 600 580 780 450"
                                fill="none"
                                stroke="#78716c"
                                strokeWidth="2.5"
                                strokeDasharray="4 4"
                            />
                            <text
                                x="630"
                                y="555"
                                fill="#44403c"
                                fontSize="9"
                                fontWeight="bold"
                                fontFamily="serif"
                                transform="rotate(-30 630 555)"
                                tracking="widest">
                                MOUNTAIN GOBLIN'S BREATH ROAD
                            </text>

                            {/* Kajiya-no-Ken */}
                            <path
                                d="M 20 620 L 150 580"
                                fill="none"
                                stroke="#78716c"
                                strokeWidth="2.5"
                                strokeDasharray="4 4"
                            />
                            <text
                                x="40"
                                y="612"
                                fill="#44403c"
                                fontSize="9"
                                fontWeight="bold"
                                fontFamily="serif"
                                transform="rotate(-15 40 612)">
                                KAJIYA-NO-KEN
                            </text>

                            {/* MAJOR LABELS (Beautiful styled serif tags placed cleanly) */}

                            {/* Bay of Drowned Honor */}
                            <g transform="translate(300, 220)">
                                <text
                                    x="0"
                                    y="0"
                                    fill="#1e293b"
                                    fontSize="18"
                                    fontFamily="serif"
                                    fontWeight="black"
                                    fontStyle="italic"
                                    textAnchor="middle"
                                    tracking="wider">
                                    Bay of Drowned Honor
                                </text>
                                <text
                                    x="0"
                                    y="14"
                                    fill="#475569"
                                    fontSize="9"
                                    fontFamily="mono"
                                    textAnchor="middle"
                                    tracking="widest">
                                    (DEEP SECT WATER CHANNELS)
                                </text>
                            </g>

                            {/* Fisherman Quarter */}
                            <g transform="translate(80, 130)">
                                <rect
                                    x="-65"
                                    y="-14"
                                    width="130"
                                    height="24"
                                    fill="#F5F2E9"
                                    stroke="#78716c"
                                    strokeWidth="1"
                                    rx="2"
                                />
                                <text
                                    x="0"
                                    y="2"
                                    fill="#1c1917"
                                    fontSize="11"
                                    fontFamily="serif"
                                    fontWeight="bold"
                                    textAnchor="middle"
                                    tracking="wider">
                                    Fisherman Quarter
                                </text>
                            </g>

                            {/* Merchant Quarter */}
                            <g transform="translate(680, 110)">
                                <rect
                                    x="-65"
                                    y="-14"
                                    width="130"
                                    height="24"
                                    fill="#F5F2E9"
                                    stroke="#78716c"
                                    strokeWidth="1"
                                    rx="2"
                                />
                                <text
                                    x="0"
                                    y="2"
                                    fill="#1c1917"
                                    fontSize="11"
                                    fontFamily="serif"
                                    fontWeight="bold"
                                    textAnchor="middle"
                                    tracking="wider">
                                    Merchant Quarter
                                </text>
                            </g>

                            {/* Licensed Quarter (Teardrop Island) */}
                            <g transform="translate(150, 500)">
                                <rect
                                    x="-55"
                                    y="-12"
                                    width="110"
                                    height="34"
                                    fill="#FAF7F0"
                                    stroke="#78716c"
                                    strokeWidth="1"
                                    rx="1"
                                />
                                <text
                                    x="0"
                                    y="0"
                                    fill="#1c1917"
                                    fontSize="10"
                                    fontFamily="serif"
                                    fontWeight="bold"
                                    textAnchor="middle">
                                    Teardrop Island
                                </text>
                                <text
                                    x="0"
                                    y="10"
                                    fill="#7c2d12"
                                    fontSize="7"
                                    fontFamily="mono"
                                    textAnchor="middle"
                                    tracking="widest">
                                    (LICENSED QUARTER)
                                </text>
                            </g>

                            {/* Noble Quarter */}
                            <g transform="translate(300, 615)">
                                <rect
                                    x="-60"
                                    y="-12"
                                    width="120"
                                    height="20"
                                    fill="#F5F2E9"
                                    stroke="#44403c"
                                    strokeWidth="1.5"
                                    rx="2"
                                />
                                <text
                                    x="0"
                                    y="2"
                                    fill="#1c1917"
                                    fontSize="11"
                                    fontFamily="serif"
                                    fontWeight="bold"
                                    textAnchor="middle"
                                    tracking="widest">
                                    NOBLE QUARTER
                                </text>
                            </g>

                            {/* Temple Quarter */}
                            <g transform="translate(660, 570)">
                                <rect
                                    x="-60"
                                    y="-12"
                                    width="120"
                                    height="20"
                                    fill="#F5F2E9"
                                    stroke="#78716c"
                                    strokeWidth="1"
                                    rx="2"
                                />
                                <text
                                    x="0"
                                    y="2"
                                    fill="#1c1917"
                                    fontSize="11"
                                    fontFamily="serif"
                                    fontWeight="bold"
                                    textAnchor="middle"
                                    tracking="wider">
                                    Temple Quarter
                                </text>
                            </g>

                            {/* Docks Label */}
                            <g transform="translate(350, 370)">
                                <text
                                    x="0"
                                    y="0"
                                    fill="#7c2d12"
                                    fontSize="11"
                                    fontFamily="mono"
                                    fontWeight="bold"
                                    tracking="widest">
                                    * THE DOCKS
                                </text>
                            </g>

                            {/* Little Gate L15 */}
                            <circle cx="420" cy="320" r="4" fill="#b91c1c" />
                            <text
                                x="430"
                                y="323"
                                fill="#1c1917"
                                fontSize="9"
                                fontFamily="serif"
                                fontWeight="bold">
                                Little Gate (L15)
                            </text>

                            {/* Towers of the Eyes L28 */}
                            <g
                                transform="translate(820, 50)"
                                fill="#44403c"
                                stroke="#1c1917"
                                strokeWidth="1">
                                <rect x="-10" y="-10" width="20" height="20" />
                                <line x1="-10" y1="-10" x2="10" y2="10" />
                                <text
                                    x="-25"
                                    y="25"
                                    fill="#1c1917"
                                    stroke="none"
                                    fontSize="8"
                                    fontFamily="mono">
                                    L28 Towers
                                </text>
                            </g>

                            {/* Map Border Frame Ornament */}
                            <rect
                                x="5"
                                y="5"
                                width="890"
                                height="640"
                                fill="none"
                                stroke="#44403c"
                                strokeWidth="2"
                            />
                            <rect
                                x="10"
                                y="10"
                                width="880"
                                height="630"
                                fill="none"
                                stroke="#78716c"
                                strokeWidth="0.75"
                            />
                        </svg>
                    </div>

                    {/* Map Explanatory Legend Table (High Craft detail) */}
                    <div className="border border-stone-400 rounded-sm bg-[#FAF7F0] p-6 space-y-4">
                        <h4 className="font-serif font-black text-sm uppercase tracking-wider text-stone-950 border-b border-stone-400 pb-1">
                            Ryoko Owari City Quarter Reference & Legend
                        </h4>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-justify">
                            <div className="space-y-3">
                                <p>
                                    <strong className="text-stone-900 font-mono">
                                        Fisherman Quarter:
                                    </strong>{' '}
                                    Home to the city's poorest laborers and the
                                    tough local firemen. The air is thick with
                                    the scent of drying fish and river silt.
                                    Crime runs rampant through the dark alleys
                                    bounding the river bends.
                                </p>
                                <p>
                                    <strong className="text-stone-900 font-mono">
                                        Merchant Quarter:
                                    </strong>{' '}
                                    The beating commercial heart of Ryoko Owari.
                                    Silk caravans, pottery stalls, and opium
                                    trading counters operate under the
                                    suspicious eyes of both the Governor's tax
                                    agents and secret cartel enforcers.
                                </p>
                                <p>
                                    <strong className="text-stone-900 font-mono">
                                        Teardrop Island:
                                    </strong>{' '}
                                    The licensed pleasure district. Accessible
                                    only via the heavily guarded{' '}
                                    <span className="italic">
                                        Bridge of Drunken Lovers
                                    </span>
                                    , it contains famous geisha houses,
                                    theaters, and opium dens where nobles
                                    squander their family fortunes.
                                </p>
                            </div>

                            <div className="space-y-3">
                                <p>
                                    <strong className="text-stone-900 font-mono">
                                        Noble Quarter:
                                    </strong>{' '}
                                    A pristine, walled sanctuary containing the
                                    Shosuro Governor's Palace (L3), the Ide clan
                                    estates, and the residences of wealthy
                                    magistrates. Guarded day and night by elite
                                    Thunder Guards to isolate the elite from the
                                    city's squalor.
                                </p>
                                <p>
                                    <strong className="text-stone-900 font-mono">
                                        Temple Quarter:
                                    </strong>{' '}
                                    Located in the southeastern corner, this
                                    sector houses peaceful shrines dedicated to
                                    Daikoku and the Fortunes, providing a serene
                                    contrast to the corrupt underworld
                                    surrounding it.
                                </p>
                                <div>
                                    <strong className="text-stone-900 font-mono">
                                        Key Cartographic Landmarks:
                                    </strong>
                                    <ul className="list-disc pl-4 mt-1 space-y-1">
                                        <li>
                                            <strong className="font-mono">
                                                L15 Little Gate:
                                            </strong>{' '}
                                            Site where magistrate Naritoki's
                                            burnt carriage was ambushed.
                                        </li>
                                        <li>
                                            <strong className="font-mono">
                                                L28 Towers of the Eyes:
                                            </strong>{' '}
                                            Twin border towers monitoring roads
                                            and river entries.
                                        </li>
                                        <li>
                                            <strong className="font-mono">
                                                Road Once Hidden:
                                            </strong>{' '}
                                            The preferred deep forest path for
                                            moving heavy shipments.
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* PAGE FOOTER */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>88 * Ryoko Owari - City of Stories</span>
                    <span>CITY MAP * GEOGRAPHIC INDEX LEGEND</span>
                </div>
            </div>
        </div>
    )
}
