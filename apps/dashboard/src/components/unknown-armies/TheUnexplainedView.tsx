import React from 'react'

const SigilSplitPersona = () => (
    <svg
        className="w-10 h-10 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <path d="M20,6 C13,6 10,12 10,18 C10,24 13,34 20,34 C27,34 30,24 30,18 C30,12 27,6 20,6 Z" />
        <path d="M20,6 L20,34 M20,18 L10,18 M20,18 L30,18" />
        <circle cx="15" cy="15" r="1.5" fill="currentColor" />
        <circle cx="25" cy="15" r="1.5" fill="currentColor" />
    </svg>
)

const SigilFeatherPin = () => (
    <svg
        className="w-10 h-10 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <path d="M10,30 L30,10 L32,12 L12,32 Z" />
        <path
            d="M30,10 C26,14 24,18 24,20 L28,24 C26,24 22,22 18,18"
            strokeDasharray="1,1"
        />
        <circle cx="30" cy="10" r="1" fill="currentColor" />
    </svg>
)

const SigilIndexCross = () => (
    <svg
        className="w-10 h-10 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <rect x="8" y="8" width="24" height="24" rx="2" />
        <line x1="16" y1="8" x2="16" y2="32" />
        <line x1="24" y1="8" x2="24" y2="32" />
        <line x1="8" y1="16" x2="32" y2="16" />
        <line x1="8" y1="24" x2="32" y2="24" />
    </svg>
)

export default function TheUnexplainedView() {
    return (
        <div
            id="ua-unexplained-chapter"
            className="space-y-16 mt-24 border-t-8 border-black pt-20 bg-[#FAF8F5] p-6 md:p-12 relative select-text">
            {/* CHAPTER HEADER */}
            <div
                id="ua-unexplained-cover"
                className="border-4 border-double border-black p-8 text-center bg-[#FCFBF8] space-y-6 select-text">
                <div className="flex justify-center space-x-6 opacity-75">
                    <SigilSplitPersona />
                    <SigilFeatherPin />
                    <SigilIndexCross />
                </div>

                <div className="space-y-3 py-4">
                    <span className="font-mono text-sm font-black tracking-[0.2em] text-stone-500 uppercase block">
                        CHAPTER TWENTY-TWO
                    </span>
                    <h1 className="font-serif text-4xl md:text-5xl font-black text-black uppercase tracking-tight leading-none">
                        THE UNEXPLAINED
                    </h1>
                    <p className="font-mono text-[10px] uppercase text-stone-500 tracking-widest mt-2">
                        PHENOMENA AND BEINGS OF A NATURALLY WEIRD WORLD *
                        VERBATIM ARCHIVE
                    </p>
                </div>
            </div>

            <div className="space-y-16 select-text">
                {/* ================= PAGE 309 ================= */}
                <div className="border border-stone-300 bg-white p-8 md:p-12 shadow-sm relative">
                    <div className="absolute top-4 left-6 font-mono text-xs text-stone-400 font-bold">
                        309
                    </div>
                    <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 font-bold tracking-wider">
                        CHAPTER TWENTY-TWO: THE UNEXPLAINED
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                        <div className="space-y-4 font-serif text-xs leading-relaxed text-justify text-stone-800">
                            <p className="first-letter:float-left first-letter:text-5xl first-letter:font-black first-letter:mr-2 first-letter:font-serif first-letter:text-black">
                                The chapter on &ldquo;The Unnatural&rdquo;
                                contains explanations and explorations of a
                                number of occult ideas, experiences, and
                                phenomena. These occult displays are central to
                                the game, but they&rsquo;re not all there is.
                                There is no &ldquo;Unified Conspiracy
                                Theory&rdquo; that explains every weird thing in
                                the world: after all, this would be a pretty
                                poor game of mystery and suspense if the players
                                always knew that there was an unnatural
                                solution. Consequently, this chapter offers a
                                variety of mysterious phenomena whose causes are
                                completely <em>natural</em> (though many of them
                                are pretty damn weird).
                            </p>

                            <h2 className="font-serif text-xl font-black text-black uppercase border-b border-black pb-1 pt-4">
                                USING THE UNEXPLAINED
                            </h2>
                            <p>
                                Your use of unexplained phenomena depends, of
                                course, on the narrative structure you&rsquo;ve
                                picked. If your PCs are occult investigators,
                                you may want to throw a lot of strange but
                                natural mysteries their way. If they&rsquo;re
                                reality cops, they&rsquo;re supposed to look
                                into all kinds of weird events&mdash;what are
                                the odds that they&rsquo;re going to uncover the
                                real mystic deal 100% of the time? As for occult
                                groups, they&rsquo;re likely to want to
                                investigate anything that seems mysterious out
                                of greed (&ldquo;How can I get this
                                power?&rdquo;) or fear (&ldquo;Is this some new
                                rival magick?&rdquo;).
                            </p>
                            <p>
                                Putting in natural mysteries adds another layer
                                of uncertainty and keeps your players honestly
                                skeptical. The natural inclination of people in
                                the real world is to look for a natural
                                interpretation; the natural inclination of
                                characters that have been exposed to the occult
                                is to look for a supernatural interpretation.
                                Mixing a little of the normal-but-weird with the
                                unnaturally weird puts both elements in high
                                contrast and shields your players from lazy
                                thinking.
                            </p>
                        </div>

                        <div className="space-y-4 md:border-l md:border-stone-200 md:pl-8 font-serif text-xs leading-relaxed text-justify text-stone-800">
                            <h2 className="font-serif text-xl font-black text-black uppercase border-b border-black pb-1">
                                CATTLE MUTILATION
                            </h2>
                            <p>
                                There are reports from the American southwest
                                and especially from Puerto Rico about animals
                                being found dead and completely drained of
                                blood. In some cases, soft tissue from the
                                animals is missing&mdash;cow lips and rectums
                                are just gone (&ldquo;excised with laser-like
                                precision,&rdquo; according to UFOlogists). In
                                most cases there are no tracks (either animal or
                                human) around the dead cows or goats.
                            </p>
                            <p>
                                In most American cases of cattle mutilation, the
                                public generally ignores it or blames either
                                Satanic cults (and in a very tiny percentage of
                                the cases they&rsquo;re right) or
                                extraterrestrials operating with the secret
                                approval of the U.S. government. The Puerto
                                Rican deaths are said to be the work of{' '}
                                <em>El Chupacabra</em> (&ldquo;The Goat
                                Sucker&rdquo;), a tailed creature with a big
                                head, red eyes, and an insatiable appetite for
                                animal blood.
                            </p>
                            <p>
                                In reality, there are many causes for strange
                                cattle death: everything from insurance fraud to
                                vindictive neighbors to illnesses ignored by
                                poorly trained veterinarians to predator
                                attacks. Most cases could be resolved after
                                examination of the site by a well-trained forest
                                ranger or veterinarian (or both). However, a
                                number of cases of livestock death are truly
                                unexplained, because the dead cattle were killed
                                by uncataloged insect parasites.
                            </p>
                            <p>
                                These nameless insects hatch inside the lips or
                                rectums of cows and chew their way out. The
                                insect is (at this point) little more than legs,
                                a tiny pheromone gland, and a
                            </p>
                        </div>
                    </div>

                    <div className="border-t border-stone-200 mt-8 pt-4 flex justify-between font-mono text-[9px] text-stone-400">
                        <span>CHAPTER TWENTY-TWO: THE UNEXPLAINED</span>
                        <span>PAGE 309</span>
                    </div>
                </div>

                {/* ================= PAGE 310 ================= */}
                <div className="border border-stone-300 bg-white p-8 md:p-12 shadow-sm relative">
                    <div className="absolute top-4 left-6 font-mono text-xs text-stone-400 font-bold">
                        310
                    </div>
                    <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 font-bold tracking-wider">
                        BOOK FOUR: FOR THE GAMEMASTER
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                        <div className="space-y-4 font-serif text-xs leading-relaxed text-justify text-stone-800">
                            <p>
                                comparatively huge stomach, folded up and empty.
                                They&rsquo;re about the size of a pinhead or
                                smaller and they feed primarily on blood. They
                                have no problem getting it, since they hatch
                                right in the host animal&rsquo;s body. They
                                simply attach themselves to the wounds caused by
                                their hatching and drain until they&rsquo;re
                                full. Then they drop off and enter the next
                                stage of their life, as their brethren take
                                their place at the blood fount. Pheromone
                                signals keep the traffic between sated bugs and
                                hungry ones orderly as they move around
                                jockeying for injuries. Like leeches, they
                                secrete anti-coagulant chemicals to keep the
                                blood flowing.
                            </p>
                            <p>
                                Since hundreds of thousands of parasites hatch
                                inside each host, they can kill a cow in under
                                an hour&mdash;faster if they crawl into the
                                lungs and smother it. When they&rsquo;re done,
                                they crawl out, leaving pheromone trails to make
                                the exodus easier. Once outside, the next phase
                                of their life-cycle occurs: they metamorphose.
                            </p>
                            <p>
                                Unlike butterflies (who cocoon to change form)
                                or locusts (who leave a shed chrysalis behind),
                                the metamorphosis of these parasites is rapid
                                and efficient. They change from bloated larvae
                                to winged adults in a matter of hours. Once they
                                become adults, they take to the air for a mating
                                flight. The male chases the female, sometimes
                                for hours or even days. When they finally
                                couple, they do so midair. While her eggs are
                                being fertilized, the female drives a proboscis
                                into the male&rsquo;s brain, making it unable to
                                do anything but continue to mate and flap its
                                wings. With the male&rsquo;s wings providing
                                loft, the female guides both of them towards
                                some kind of vegetable shelter. When they reach
                                the shelter, the female liquidates the
                                male&rsquo;s brain and sucks it out. The male
                                brain contains an enzyme which triggers death
                                and rapid decay in the female. As the female
                                dies, she ejects her thousands of eggs into the
                                male&rsquo;s body. Her liquefying body sticks
                                the male body to the plant. As the male decays,
                                his body, too, becomes a glue-like gel attaching
                                the eggs to the plant.
                            </p>
                            <p>
                                Much like flea eggs, the eggs of this insect are
                                extremely stable when dormant. Under ideal
                                conditions, they can hatch up to four years
                                after they were laid, though it&rsquo;s rare for
                                foliage to remain unrotted for that much time.
                                When a cow (or other animal) comes along and
                                eats the plant, the eggs stick to its lips, or
                                to its esophagus, intestines, or rectum during
                                digestion. Soon, the cycle begins anew and
                                another animal is infected.
                            </p>
                            <p>
                                These bloodworms are rare for several reasons.
                                First, not every insect mates before death.
                                Indeed, only the swiftest 10% of fliers do. Of
                                those, some land on unappetizing foliage and
                                their eggs go unconsumed. Many eggs are lost
                                every fall when the foliage rots from beneath
                                them. Finally, some egg groups get separated
                                (usually by the autumn rot described above) and
                                the parasites that do get eaten are too few in
                                number to kill their host. Even when the attacks
                                are deadly, it is far likelier that birds or
                                wild animals will eat the eggs than domestic
                                animals. The exsanguination of cows and goats is
                                noticed only because the animals are valuable.
                            </p>

                            <h2 className="font-serif text-xl font-black text-black uppercase border-b border-black pb-1 pt-4">
                                &ldquo;FAIRIES&rdquo; AND MYSTERIOUS
                                DISAPPEARANCES
                            </h2>
                            <p>
                                On December 15, 1900, three men disappeared from
                                an island off the coast of Scotland. The
                                island&rsquo;s name was Eilean More. The
                                three&mdash;James Ducat, Donald McArthur, and
                                Thomas Marshall&mdash;were there to take care of
                                the island&rsquo;s lighthouse. When
                                investigators learned the light had gone out,
                                they went to the island and found all three men
                                were gone without a trace.
                            </p>
                        </div>

                        <div className="space-y-4 md:border-l md:border-stone-200 md:pl-8 font-serif text-xs leading-relaxed text-justify text-stone-800">
                            <p>
                                As with the <em>Mary Celeste</em>&mdash;a ship
                                found intact, with no sign of violence, but the
                                crew inexplicably missing&mdash;Eilean More has
                                remained a mystery for decades, and is likely to
                                remain mysterious until a really good mycologist
                                studies the region.
                            </p>
                            <p>
                                Eilean More is home to a nameless fungus
                                that&rsquo;s originally native to Ireland, and
                                which has spread throughout the British Isles.
                                This fungus is psychoactive, similar in many
                                ways to the ergot bread mold, which can cause
                                severe hallucinations and even psychosis when
                                ingested.
                            </p>
                            <p>
                                The Eilean More fungus is similarly toxic, but
                                in this case the mind altering element is the
                                spores. Inhaling the fungal spores causes
                                unreasoning fear, terrifying hallucinations, and
                                often a loss of short-term memory.
                            </p>
                            <p>
                                Most people who get a snout full panic and
                                immediately flee at top speed. (On Eilean More,
                                the fear was so severe it drove all three men to
                                run into the sea.) In less dangerous locations,
                                a victim may run for hours and miles before
                                passing out exhausted or tripping over something
                                and getting knocked unconscious by the fall.
                                When he wakes up, he may remember a hazy
                                midnight run where he was chased by figures out
                                of nightmare. Or he may recall nothing at all,
                                waking up miles from home with his clothes torn
                                and his hair full of mud.
                            </p>
                            <p>
                                Fungal fugues of this sort have contributed to
                                the area&rsquo;s legends of fairies and spirits
                                who drag you away and steal your memory or just
                                kill you. The old wives&rsquo; tales are more
                                accurate than many would suspect: &ldquo;Fairy
                                rings&rdquo; are caused when mushrooms and
                                toadstools kill grass in circular patterns. Some
                                fairy rings are caused by the Eilean More
                                fungus, and sleeping in one is, indeed, an
                                excellent way to have a horrifying &ldquo;Wild
                                Hunt&rdquo; experience.
                            </p>
                            <p>
                                In modern days, however, the fungus is rare.
                                Acid rain has a dramatically bad effect upon it,
                                and carbon monoxide from car exhaust often bonds
                                to the airborne spores, simultaneously ruining
                                their chances of budding and dragging them down
                                to the ground. The only places where large
                                colonies of the mushroom survive are on the
                                island, and near a Scottish mountain named Ben
                                Macdui.
                            </p>

                            <h2 className="font-serif text-xl font-black text-black uppercase border-b border-black pb-1 pt-4">
                                FIREWALKING
                            </h2>
                            <p>
                                People walk unharmed across red-hot coals in
                                religious ceremonies all over the world. Hindu
                                mystics do it, some Greek Christians do it when
                                &ldquo;possessed by saints,&rdquo; even New Age
                                business consultants will teach you how to do it
                                in thousand-dollar seminars.
                            </p>
                            <p>
                                Different firewalkers offer different
                                explanations for how they are able to cross
                                searing coals unscathed. Some say they&rsquo;re
                                protected by angels, while others credit
                                biofeedback or &ldquo;positive energy.&rdquo;
                                However, a scientific rationale can also explain
                                it.
                            </p>
                            <p>
                                Firewalking is almost always done on wood
                                coals&mdash;never on metal. This is because wood
                                has a much slower rate of thermal transfer. In
                                layman&rsquo;s terms, heat travels slower
                                through wood than through metal. An everyday
                                example is when you set your stove to 350&deg;
                                F. You can stick your hand inside safely as long
                                as you don&rsquo;t touch the metal racks or the
                                side of the oven. The air is the same
                                temperature as the metal rack, but it transfers
                                that heat to your hand much slower.
                            </p>
                            <p>
                                Scientists have found that a bare foot, covered
                                with a thin layer of sweat, can tread safely on
                                some soft wood coals for as long as half a
                                second before enough heat is transferred
                            </p>
                        </div>
                    </div>

                    <div className="border-t border-stone-200 mt-8 pt-4 flex justify-between font-mono text-[9px] text-stone-400">
                        <span>BOOK FOUR: FOR THE GAMEMASTER</span>
                        <span>PAGE 310</span>
                    </div>
                </div>

                {/* ================= PAGE 311 ================= */}
                <div className="border border-stone-300 bg-white p-8 md:p-12 shadow-sm relative">
                    <div className="absolute top-4 left-6 font-mono text-xs text-stone-500 font-bold tracking-wider">
                        CHAPTER TWENTY-TWO: THE UNEXPLAINED
                    </div>
                    <div className="absolute top-4 right-6 font-mono text-xs text-stone-400 font-bold">
                        311
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                        <div className="space-y-4 font-serif text-xs leading-relaxed text-justify text-stone-800">
                            <p>
                                to burn the skin. That doesn&rsquo;t sound like
                                a lot of time, and indeed some slow walkers do
                                get burned. However, a common element in many
                                firewalking ceremonies is fast paced music to
                                encourage walkers (even if just subliminally) to
                                step lively.
                            </p>
                            <p>
                                Some firewalkers make the practice even safer by
                                raking the hottest coals to the outside of their
                                path. Watching from the sides, it looks as if
                                they&rsquo;re walking on white hot coals, when
                                they&rsquo;re actually walking on the ground (or
                                on cooler ash) between two ranks of hot coals.
                            </p>

                            <h2 className="font-serif text-xl font-black text-black uppercase border-b border-black pb-1 pt-4">
                                HOAXES
                            </h2>
                            <p>
                                A distressingly common explanation for almost
                                any miraculous manifestation is
                                &ldquo;someone&rsquo;s faking it.&rdquo;
                                Don&rsquo;t forget that Sir Arthur Conan Doyle
                                (creator of the profoundly logical Sherlock
                                Holmes) was completely bamboozled by a set of
                                photos of &ldquo;faeries&rdquo; produced by a
                                pair of young working-class British girls who
                                probably didn&rsquo;t expect anyone to take
                                their faked pictures seriously. American teens
                                in modern times have been able to convince
                                scientists of their &ldquo;psychic powers&rdquo;
                                by reading playing cards reflected in the
                                researchers&rsquo; eyeglasses.
                            </p>
                            <p>
                                How much simpler is deception for someone
                                trained to deceive? Stage magician James Randi
                                has been able to duplicate countless unnatural
                                phenomena with sleight of hand. Spoon bending,
                                crop circles, and &ldquo;psychic surgery&rdquo;
                                are all well within the abilities of any
                                half-talented stage magician&mdash;and the money
                                and perks available to famous
                                &ldquo;psychics&rdquo; are a lot more attractive
                                than what you can get working children&rsquo;s
                                birthday parties.
                            </p>

                            <h2 className="font-serif text-xl font-black text-black uppercase border-b border-black pb-1 pt-4">
                                PSYCHIC SENSES
                            </h2>
                            <p>
                                In the world of Unknown Armies, paranormal
                                senses certainly do exist. But in actual fact,
                                particularly keen natural senses can often be
                                just as mystifying. This is especially true if
                                these senses are intuitively used.
                            </p>
                            <p>
                                A great deal of human action is done
                                unconsciously. Every time you drive a car, you
                                don&rsquo;t consciously think about it every
                                time you hit the gas or the brake. Similarly, no
                                cyclist is aware of every press on the pedals,
                                and adult readers perceive individual letters
                                and words much less than they do words, phrases
                                and ideas.
                            </p>
                            <p>
                                Similarly, some people develop powerful
                                detective skills that are completely
                                unconscious. Such &ldquo;intuitions&rdquo; and
                                &ldquo;gut feelings&rdquo; are most common among
                                psychologists, police officers, and others who
                                deal with lies and evasions on a daily basis.
                                The intuitive cop isn&rsquo;t consciously aware
                                that he can see the suspect&rsquo;s pulse speed
                                up in his neck vein. His thinking mind
                                isn&rsquo;t keeping track of anomalous word
                                choices or how often the suspect meets his eyes,
                                or any of the other countless ways people
                                unconsciously telegraph discomfort. No, the
                                intuitive person just knows that he
                                doesn&rsquo;t trust the speaker.
                            </p>
                            <p>
                                In some particularly advanced cases, intuitives
                                can reconstruct crime scenes from negligible
                                details (a dent in the carpet from furniture, a
                                tilted lamp, the way a dropped drink spilled)
                                and get &ldquo;visions of the past.&rdquo; These
                                visions aren&rsquo;t paranormal, only
                                unconscious.
                            </p>
                            <p>
                                There was, at one time, a showman who gave
                                displays of a horse that could supposedly do
                                math. People would ask it math questions and it
                                would tap out correct answers with its hoof. In
                                fact, the horse had just learned to watch the
                                expressions of the people around it: when it
                                reached the right answer, their faces and
                                posture would change. That&rsquo;s how the horse
                                knew when to stop tapping. Certainly it was a
                                damn smart horse&mdash;just not mathematically.
                            </p>
                        </div>

                        <div className="space-y-4 md:border-l md:border-stone-200 md:pl-8 font-serif text-xs leading-relaxed text-justify text-stone-800">
                            <p>
                                If a horse can learn to read people and tell
                                them what they want to hear, why not a human
                                being? In fact, a human &ldquo;psychic&rdquo;
                                has some psychological advantages built in. For
                                instance, people remember what&rsquo;s unusual
                                and gloss over what&rsquo;s ordinary. A stage
                                psychic knows how to deliver vague and common
                                information so that it sounds important
                                (&ldquo;I see you at home ... there are other
                                people there, maybe two or three ...&rdquo;
                                &ldquo;That&rsquo;s right! I live with my
                                husband and two children!&rdquo;) One debunker
                                found that a stage psychic could impress a crowd
                                with &ldquo;amazing&rdquo; psychic powers even
                                when he was only right with one guess in
                                fourteen. The audience simply paid more
                                attention to the right answers (which were
                                &ldquo;extraordinary&rdquo;) than to the wrong
                                guesses (which they perceived as normal and
                                unimportant).
                            </p>

                            <h2 className="font-serif text-xl font-black text-black uppercase border-b border-black pb-1 pt-4">
                                SPONTANEOUS COMBUSTION
                            </h2>
                            <p>
                                There have been many reported cases of
                                spontaneous human combustion&mdash;people
                                bursting into flames for no apparent reason,
                                burning up quickly and completely. Sometimes the
                                fire completely consumes parts of the body but
                                leaves only a hand or foot untouched. Other
                                times, the flames destroy the body but leave
                                surrounding objects (such as furniture)
                                undamaged.
                            </p>
                            <p>
                                Many cases attributed to spontaneous combustion
                                are nothing more than weird fires. Here&rsquo;s
                                an example: someone nods off with a cigarette in
                                her mouth, it falls on her flammable cashmere
                                sweater, which flares up and ignites some loose
                                stuffing in her chair. She wakes up, draws in a
                                breath to scream, and has her throat scalded by
                                hot smoke. Breathing the airless smoke, she
                                passes out in her own burning chair. She
                                suffocates, or maybe dies of a heart attack. The
                                surface of her body is scalded black, just as
                                the stuffing of the chair and much of her
                                clothes are burned away. Almost everything that
                                burned (the chair stuffing and her sweater) was
                                light and quick-burning, producing a very hot
                                but brief flame. Such a fire might not even last
                                long enough to ignite a wooden floor or the
                                frame of the chair, but it would be enough to
                                blacken her corpse &mdash; even though the cause
                                of death was smoke inhalation. It might even
                                leave her feet untouched if she had them up,
                                because the heat of the fire was going up and
                                they were outside the radius of the heat. (If
                                this sounds farfetched, examine a campfire some
                                time. You&rsquo;ll probably find a log
                                that&rsquo;s burned clean through at the center
                                while the ends are untouched. Same phenomenon.)
                            </p>
                            <p>
                                A few cases of spontaneous human combustion have
                                been witnessed, though the witnesses are rarely
                                reliable. (Much as we respect the work of
                                skeptics and debunkers, they rarely consider any
                                testimony reliable.) These cases&mdash;where
                                someone simply explodes into flame with no
                                apparent reason at all&mdash;have a scientific
                                explanation. It&rsquo;s due to a rare bacterial
                                infection.
                            </p>
                            <p>
                                The bacteria were first isolated by Dr. Liberty
                                Kostos in 1985. She named the parasite{' '}
                                <em>Schizomycetes Larryus</em> after her
                                ex-husband, Mr. Larry Kostos. Dr. Kostos failed
                                to realize how dangerous <em>Larryus</em> could
                                be, because she never saw a severe infection.
                            </p>
                            <p>
                                These bacteria are usually harmless. They grow
                                on the skin of perhaps one person in a
                                hundred&mdash;it&rsquo;s more prevalent in hot,
                                wet climates and rarer in cold or dry regions.
                            </p>
                        </div>
                    </div>

                    <div className="border-t border-stone-200 mt-8 pt-4 flex justify-between font-mono text-[9px] text-stone-400">
                        <span>CHAPTER TWENTY-TWO: THE UNEXPLAINED</span>
                        <span>PAGE 311</span>
                    </div>
                </div>

                {/* ================= PAGE 312 ================= */}
                <div className="border border-stone-300 bg-white p-8 md:p-12 shadow-sm relative">
                    <div className="absolute top-4 left-6 font-mono text-xs text-stone-400 font-bold">
                        312
                    </div>
                    <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 font-bold tracking-wider">
                        BOOK FOUR: FOR THE GAMEMASTER
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                        <div className="space-y-4 font-serif text-xs leading-relaxed text-justify text-stone-800">
                            <p>
                                These bacteria live off microscopic debris, such
                                as dead epidermal cells and the feces of skin
                                mites. Their own excrement is slightly
                                flammable, but in most people the concentrations
                                are so small that it evaporates harmlessly.
                            </p>
                            <p>
                                When a bacteria colony grows large enough, it
                                sometimes attempts to consume living skin. In
                                most cases, this incursion is fought off by the
                                body&rsquo;s natural defenses. Some people
                                succumb to severe bacterial skin infection,
                                however, and the surface of their skin becomes
                                densely covered with these microscopic invaders.
                                The infection process can be rapid: someone
                                might go to bed with a small rash on his
                                shoulder blade and wake up with his entire back
                                raw and itching. The bacteria&rsquo;s flammable
                                secretions build up in the infected areas. In
                                some cases, the bacteria can penetrate to the
                                body&rsquo;s fat layer and the concentration can
                                become high.
                            </p>
                            <p>
                                At this point, the victim&rsquo;s rash is
                                inundated with combustible material. All it
                                takes is a spark to ignite it. The worse the
                                infection, the more likely it is that the victim
                                burns badly. Naturally, one of the first things
                                to burn is the bacteria that caused the
                                infection, which makes it unlikely that{' '}
                                <em>Schizomycetes Larryus</em> will ever be
                                identified as the cause of combustion.
                            </p>
                            <p>
                                Not to worry: the chances of your body bursting
                                into flame because of{' '}
                                <em>Schizomycetes Larryus</em> are slighter than
                                your chances of being hit by lightning. Only one
                                person in a hundred carries the bacteria: of
                                those carriers, only one in a hundred develops a
                                colony big enough to attempt to invade the
                                living skin. Of those who get big colonies, only
                                one in a thousand fails to fight off the
                                infection naturally: thus, so far, the chances
                                of even getting enough build-up to catch fire is
                                one in ten million. Of those one in ten million,
                                most get their infection washed and treated
                                before it&rsquo;s exposed to a spark. (Most
                                ignitions are caused by static electricity,
                                which happens most frequently in dry
                                climates&mdash;and <em>Larryus</em>{' '}
                                doesn&rsquo;t like dry climates.)
                            </p>
                            <p>
                                The only real threat to humankind from the
                                spontaneous combustion bacteria would be a
                                mutant (or bioengineered) strain that was far
                                more aggressive and efficient.
                            </p>

                            <h2 className="font-serif text-xl font-black text-black uppercase border-b border-black pb-1 pt-4">
                                UNIDENTIFIED FLYING OBJECTS
                            </h2>
                            <p>
                                Here&rsquo;s a huge category. In addition to
                                weather balloons, headlights reflecting off
                                clouds, swamp gas, secret military aircraft,
                                normal aircraft, meteors, the planet Venus,
                                drunken hallucinations, ball lightning, and
                                deliberate hoaxes, you can now add
                                bioluminescent insect colonies.
                            </p>
                            <p>
                                That&rsquo;s right. Some of those weird flying
                                lights in the sky are actually giant clouds of
                                fireflies busily breeding the next giant cloud
                                of fireflies.
                            </p>
                            <p>
                                Many Americans are familiar with
                                fireflies&mdash;tiny insects that signal their
                                readiness to mate with a flash of light. Their
                                standard mating patterns are well documented.
                                However, not every mating is standard.
                            </p>
                            <p>
                                Some seasons, breeding cycles coincide or a
                                predator is removed (typically by pollution or
                                some other act of man). In these seasons, the
                                firefly population becomes particularly high,
                                and a truly massive gathering of the insects is
                                held.
                            </p>
                            <p>
                                No one knows what causes these grand mating
                                meetings because no one&rsquo;s been paying
                                attention before one happens. The explanation is
                                as follows: if fireflies see an exceptionally
                                high number of signals from the same sex, it
                                sets off a trigger in their brain. This trigger
                                says &ldquo;only mate at high altitude.&rdquo;
                                The fireflies then begin flying abnormally high
                                and signaling. The other flies see someone above
                                them and
                            </p>
                        </div>

                        <div className="space-y-4 md:border-l md:border-stone-200 md:pl-8 font-serif text-xs leading-relaxed text-justify text-stone-800">
                            <p>
                                try to fly higher still. The predictable result
                                is a race for altitude.
                            </p>
                            <p>
                                Simple mating pressures bring all the flies into
                                one place. The females go where the males are,
                                and the males go where the females are.
                                It&rsquo;s a self-reinforcing cycle. These
                                meetings tend to happen around thermal updrafts,
                                where both sexes can get the desired altitude
                                easier.
                            </p>
                            <p>
                                Fireflies aren&rsquo;t designed for high
                                altitude flight, and the grand meeting generally
                                lasts a short time before the gallant lover
                                flies start dying in droves. Eventually a few
                                manage to get lucky and still make it to the
                                ground safely, ensuring that the next generation
                                is comprised of strong fliers&mdash;and also
                                ensuring that the following year&rsquo;s firefly
                                population isn&rsquo;t ungainly huge.
                            </p>
                            <p>
                                The result, from a human standpoint: huge,
                                wobbly, scintillating masses of light are seen
                                in the sky by thousands, but no unusual thermal
                                traces are found with imaging equipment, and
                                radar detects nothing. If a lot of dead
                                fireflies are found on the ground the next day
                                (and who&rsquo;s going to notice? After all,
                                they aren&rsquo;t glowing any more) it&rsquo;s
                                just as likely to be considered an effect of the
                                UFO than a probable cause.
                            </p>

                            <h2 className="font-serif text-xl font-black text-black uppercase border-b border-black pb-1 pt-4">
                                VAMPIRES
                            </h2>
                            <p>
                                The persistent vampire myth says a lot more
                                about human nature and coincidental marketing
                                than it says about supernatural reality.
                            </p>
                            <p>
                                The common vampire of fiction is a
                                blood-drinking immortal with superhuman strength
                                and speed, capable of a variety of physical
                                transformations and mystical effects.
                                They&rsquo;re also sexy as all get out.
                            </p>
                            <p>
                                Real vampires can be charming and personable,
                                but no more so than a well-bred regular human
                                being. They have abnormally long lifespans,
                                that&rsquo;s true, but the desire to drink blood
                                is a secondary symptom of a very natural, very
                                physical disease.
                            </p>
                            <p>
                                The story of vampirism begins (as so many
                                blood-soaked histories do) with a royal wedding
                                in dark age Wallachia (the country next door to
                                more-glamorous Transylvania). Two cousins were
                                wed, as was the custom at a time when noble
                                lineage was a critical consideration in every
                                political question. Unfortunately, these cousins
                                (of the infamous Dracul lineage) took their
                                wedding vows seriously, preventing their
                                severely inbred blood from being diluted by the
                                hearty peasant stock of a good-looking footman
                                or serving lad (as was also the custom of the
                                time). Mutations popped up.
                            </p>
                            <p>
                                The Dracul children were albinos (having pale
                                white skin and red eyes), and they were anemic
                                (giving them a craving for red meat). None of
                                this was a big deal to a noble culture with far
                                more than its share of dwarfs, hemophiliacs, and
                                supernumerary nipples. The mutation that would
                                cause so much stir was damage to their internal
                                clocks.
                            </p>
                            <p>
                                True fact: researchers working with very simple
                                organisms (newts or salamanders) have radically
                                increased their lifespans with a little genetic
                                tampering. Aging, it turns out, may be
                                programmed into animal physiology. Ages ago, the
                                children of apes who died soon after menopause
                                had an evolutionary advantage over apes who had
                                to compete with generations of parents and
                                grandparents for the last banana on the tree.
                                When older competitors died off, it made those
                                ape children more likely to breed, and the curse
                                of age followed us out of the jungle and into
                                the city. However, the curse got a little
                                confused in Wallachia by the Dracul kids.
                            </p>
                        </div>
                    </div>

                    <div className="border-t border-stone-200 mt-8 pt-4 flex justify-between font-mono text-[9px] text-stone-400">
                        <span>BOOK FOUR: FOR THE GAMEMASTER</span>
                        <span>PAGE 312</span>
                    </div>
                </div>

                {/* ================= PAGE 313 ================= */}
                <div className="border border-stone-300 bg-white p-8 md:p-12 shadow-sm relative">
                    <div className="absolute top-4 left-6 font-mono text-xs text-stone-500 font-bold tracking-wider">
                        CHAPTER TWENTY-TWO: THE UNEXPLAINED
                    </div>
                    <div className="absolute top-4 right-6 font-mono text-xs text-stone-400 font-bold">
                        313
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                        <div className="space-y-4 font-serif text-xs leading-relaxed text-justify text-stone-800">
                            <p>
                                Their inbreeding had damaged the genetic program
                                that (in most of us) says &ldquo;get old and
                                die.&rdquo; They age, of course: no genetic
                                hiccup is going to prevent you from being
                                scarred when injured or having your arteries get
                                clogged if you eat fatty foods. But the
                                &ldquo;inevitable&rdquo; liver spots, wrinkles
                                and hair loss that waits for you and me ignores
                                people with the vampire gene.
                            </p>
                            <p>
                                The vampire gene is recessive and extremely
                                rare, and is almost inevitably associated with
                                albinism, an allergy to garlic (ranging from
                                minor sneezing and watery eyes to swelling and
                                hives), severe anemia, low sperm counts in men
                                and reproductive difficulties in women. Those
                                with the active gene age normally through
                                adolescence, but after pubescence is complete
                                (sometime between the ages of 13 and 18) they
                                age at about a tenth the normal rate. Their
                                bodies heal at a normal rate, but exhibit a
                                robust immune system that combines the best
                                aspects of youth (vigor and resilience) and age
                                (exposure to a wide variety of pathogens).
                                There&rsquo;s an odd dental footnote: every
                                tooth in a Dracul vampire&rsquo;s mouth falls
                                out every three to six years, but a new one
                                grows in their place. Essentially, their
                                &ldquo;baby teeth&rdquo; are always replaced by
                                more baby teeth. (Their white, smooth, new teeth
                                may have played into the &ldquo;fang&rdquo;
                                mythology.) Their albinism makes them prone to
                                sunburn even on slightly cloudy days, and their
                                eyes are very sensitive to bright light.
                            </p>
                            <p>
                                The first Draculs with this condition quickly
                                learned that they felt a lot better if they ate
                                a lot of red meat, and when Vlad Dracula (known
                                popularly as Vlad Tepes) fought against the
                                Turks, he found the scent of human blood
                                irresistible. This secret was passed on down the
                                bloodline, existing even in the present day.
                            </p>

                            <h2 className="font-serif text-xl font-black text-black uppercase border-b border-black pb-1 pt-4">
                                ZOMBIES
                            </h2>
                            <p>
                                According to American mythology, zombies rise
                                from the grave for no particular reason and
                                wander around eating the brains of the living.
                                No one really believes in this.
                            </p>
                            <p>
                                According to African and Haitian mythology
                                (where the zombie concept originated), a zombie
                                is someone who&rsquo;s been put under a voodoo
                                spell. The victim appears to die suddenly, and
                                is buried. The night after the victim&rsquo;s
                                burial, however, the spell caster sneaks into
                                the graveyard and digs up the
                                &ldquo;corpse.&rdquo; The victim wakes up and is
                                promptly beaten up by the sorcerer and his
                                associates. The victim&rsquo;s soul is then
                                sucked out and imprisoned. What remains is a
                                zombie&mdash;a soulless automaton commanded by
                                the sorcerer (or by whomever buys it from the
                                sorcerer) and guaranteed to serve without
                                complaint as long as it is fed plenty of a plant
                                called the &ldquo;zombie&rsquo;s
                                cucumber.&rdquo;
                            </p>
                            <p>
                                The effectiveness of the soul-sucking is up to
                                individual GMs to evaluate. But even if the
                                magick aspect of the operation doesn&rsquo;t
                                work, the effect is largely the same.
                            </p>
                        </div>

                        <div className="space-y-4 md:border-l md:border-stone-200 md:pl-8 font-serif text-xs leading-relaxed text-justify text-stone-800">
                            <p>
                                Voodoo in Haiti is strongly connected to secret
                                groups who see themselves as community
                                protectors. When someone transgresses their
                                laws, he&rsquo;s drugged with
                                tetrodotoxin&mdash;a powerful venom found in
                                various frogs and puffer fish. Tetrodotoxin
                                occurs naturally all over the world, from the
                                Red Sea (where they inspired one of the dietary
                                restrictions still followed by orthodox Jews) to
                                the coast of Japan (where &ldquo;fugu&rdquo;
                                fish is considered a delicacy, even though it
                                sometimes kills those who partake). It is used
                                in the west as an anaesthetic, because it can
                                put someone in a trance that is very difficult
                                to distinguish from death. A skilled poisoner
                                can induce this death trance without recourse to
                                magick.
                            </p>
                            <p>
                                Once the zombie has been dosed, he apparently
                                dies: his heart stops, he grows cold,
                                respiration ceases. The effects usually wear off
                                within 24 hours or less, but the victim is now
                                trapped in his coffin&mdash;buried alive.
                                He&rsquo;s dug up by his poisoner, however, who
                                immediately pounds the hell out of him to keep
                                him docile and confused. In this state,
                                he&rsquo;s fed the zombie cucumber, a vegetable
                                that&rsquo;s chock-full of a drug called
                                daturia, which induces confusion, apathy, and
                                general listlessness.
                            </p>
                            <p>
                                So now you have someone who&rsquo;s been buried
                                alive, beaten severely, and drugged. This
                                treatment is already likely to give you someone
                                shell-shocked enough to just follow orders. Just
                                as powerful (in Haiti) is the culture. Everyone
                                there knows what a zombie is, and how a zombie
                                is supposed to act. When you wake up in a
                                coffin, get dug up and beaten, you know what
                                you&rsquo;ve become. Everyone treats you like a
                                zombie (they tie your jaw shut and boss you
                                around) and it&rsquo;s very hard indeed to
                                escape that social conditioning.
                            </p>

                            <h2 className="font-serif text-xl font-black text-black uppercase border-b border-black pb-1 pt-4">
                                ELVIS
                            </h2>
                            <p className="font-bold text-lg text-stone-900">
                                He&rsquo;s dead.
                            </p>
                        </div>
                    </div>

                    <div className="border-t border-stone-200 mt-8 pt-4 flex justify-between font-mono text-[9px] text-stone-400">
                        <span>CHAPTER TWENTY-TWO: THE UNEXPLAINED</span>
                        <span>PAGE 313</span>
                    </div>
                </div>
            </div>

            {/* PAGE FOOTER MARKER */}
            <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-6">
                CHAPTER TWENTY-TWO * BOOK FOUR: FOR THE GAMEMASTER VERBATIM COPY
                * THE UNEXPLAINED COMPLETED
            </div>
        </div>
    )
}
