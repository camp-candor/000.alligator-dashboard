import React from 'react'

export default function ScenarioBillIntroView() {
    return (
        <div
            id="ua-scenario-bill-intro"
            className="space-y-16 border-t-8 border-black pt-20 bg-[#FAF8F5] p-6 md:p-12 relative select-text">
            {/* SCENARIO TITLE CARD */}
            <div
                id="ua-scenario-title"
                className="border-4 border-black p-8 text-center bg-[#FCFBF8] space-y-4">
                <span className="font-mono text-xs font-black tracking-[0.2em] text-red-800 uppercase block">
                    SCENARIO * RECREATION
                </span>
                <h1 className="font-serif text-3xl md:text-4xl font-black text-black uppercase tracking-tight leading-none">
                    BILL IN THREE PERSONS
                </h1>
                <p className="font-mono text-[9px] uppercase text-stone-500 tracking-wider">
                    INTRODUCTORY SCENARIO * ADVENTURE REFERENCE FOR THE
                    GAMEMASTER
                </p>
            </div>

            <div className="space-y-16">
                {/* ================= PAGE 314 ================= */}
                <div className="border border-stone-300 bg-white p-8 md:p-12 shadow-sm relative">
                    <div className="absolute top-4 left-6 font-mono text-xs text-stone-400 font-bold">
                        314
                    </div>
                    <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 font-bold tracking-wider">
                        BOOK FOUR: FOR THE GAMEMASTER
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                        <div className="space-y-4 font-serif text-xs leading-relaxed text-justify text-stone-800">
                            <p className="italic text-stone-600 bg-stone-50 p-4 border-l-4 border-stone-400 leading-relaxed">
                                &ldquo;Bill in Three Persons&rdquo; is a
                                scenario designed to kick off an Unknown Armies
                                campaign. It&rsquo;s appropriate for any type of
                                player characters, and can potentially have
                                repercussions that the GM can bring to bear
                                later in the campaign. It can, however, stand on
                                its own as a one-shot scenario if desired.
                            </p>
                            <p>
                                Since this is intended as an introductory
                                scenario for whatever PCs you have at hand,
                                it&rsquo;s a pretty grab-&rsquo;em-and-go plot.
                                Some scenes may seem to unfold in a fairly
                                scripted fashion. These scenes are written this
                                way to establish a baseline&mdash;they explain
                                what happens if the PCs don&rsquo;t intervene.
                                It&rsquo;s up to the GM to roll with the punches
                                and deal with what happens if the PCs go astray;
                                guidelines are provided where possible.
                            </p>
                            <p>
                                Essentially, there is one main timeline and
                                three stand-alone branching scenes. Each of the
                                three scenes can be aborted at any point if the
                                PCs walk away or pursue some wrong course.
                                That&rsquo;s okay. Just drop out of the scene
                                and go back to the main timeline. Don&rsquo;t
                                force the PCs to do things they don&rsquo;t want
                                to do. There are repercussions for aborting a
                                scene, however, and those are explained where
                                appropriate.
                            </p>
                            <p>
                                &ldquo;Bill in Three Persons&rdquo; is intended
                                as a whirlwind tour of Unknown Armies, offering
                                opportunities for intrigue, combat, magick, and
                                madness. You may decide it&rsquo;s not right for
                                your group or campaign; if so, we encourage you
                                to take GMCs or plot ideas from this scenario
                                and use them as you like in your own, original
                                creations.
                            </p>

                            <h2 className="font-serif text-xl font-black text-black uppercase border-b border-black pb-1 pt-4">
                                BACKGROUND
                            </h2>
                            <p>
                                Bill Toge is a divided man. There are{' '}
                                <em>three</em> Bill Toges, identical in
                                appearance and personality, living separate
                                lives in different cities across the country.
                            </p>
                            <p>
                                The split occurred one night when
                                Bill&mdash;there was only one of him
                                then&mdash;was driving on a dark highway.
                                He&rsquo;d lost his job and been kicked out of
                                his dad&rsquo;s house. He threw everything he
                                owned into his ratty Hyundai and drove off with
                                no destination in mind. Somewhere along the way,
                                he started to doze off and ran off the road into
                                a ditch near a crossroads. He banged his head in
                                the accident, and blearily worked the car back
                                onto the road. When he drove away from the
                                crossroads, there were three of him&mdash;three
                                Bills, three Hyundais, three sets of ratty
                                possessions, and so forth&mdash;each heading in
                                a different direction. They drove off into the
                                night, oblivious to each other.
                            </p>
                        </div>

                        <div className="space-y-4 md:border-l md:border-stone-200 md:pl-8 font-serif text-xs leading-relaxed text-justify text-stone-800">
                            <p>
                                The three Bill Toges spent the next five years
                                living meager lives, working odd jobs for cash
                                and sliding into depression. All three spent
                                some time as petty criminals, rootless young men
                                drifting unnoticed across the landscape. They
                                stole cars, held up convenience stores,
                                and&mdash;when crime didn&rsquo;t
                                pay&mdash;mopped floors. They also got involved
                                with the occult underground.
                            </p>
                            <p>
                                For different reasons, each Bill Toge reached a
                                crisis point this past afternoon. Each one
                                decided that he was mad as hell and he
                                wasn&rsquo;t going to take it anymore. Each one
                                did something stupid&mdash;and got away with it,
                                in the short term.
                            </p>
                            <p>
                                On the run for their own reasons, all three Bill
                                Toges headed for the only safe haven they could
                                think of: home, where the father they
                                hadn&rsquo;t seen in five years seemed like the
                                only person in the world who could possibly give
                                a damn for their misbegotten lives.
                            </p>

                            <div className="p-4 border-2 border-dashed border-stone-400 bg-stone-50 text-center font-mono text-[10px] leading-relaxed text-stone-600">
                                <span className="font-bold text-black uppercase block border-b border-stone-300 pb-1 mb-2">
                                    THE SPLIT PARADOX
                                </span>
                                Three identical Bills. Three identical Hyundais.
                                Three identical paths of misfortune leading back
                                to the exact same point of origin in space and
                                time.
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-stone-200 mt-8 pt-4 flex justify-between font-mono text-[9px] text-stone-400">
                        <span>SCENARIO: BILL IN THREE PERSONS</span>
                        <span>PAGE 314</span>
                    </div>
                </div>

                {/* ================= PAGE 315 ================= */}
                <div className="border border-stone-300 bg-white p-8 md:p-12 shadow-sm relative">
                    <div className="absolute top-4 left-6 font-mono text-xs text-stone-500 font-bold tracking-wider">
                        SCENARIO: BILL IN THREE PERSONS
                    </div>
                    <div className="absolute top-4 right-6 font-mono text-xs text-stone-400 font-bold">
                        315
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                        <div className="space-y-4 font-serif text-xs leading-relaxed text-justify text-stone-800">
                            <p>
                                So it was that at the same crossroads where the
                                three of them had split off five years before,
                                the three Bill Toges came speeding back tonight,
                                at the same moment in their strangely fractured
                                times. The ensuing three-car pile-up was
                                nightmareish.
                            </p>
                            <p>
                                Now all three Bill Toges lie bleeding in the
                                wreckage of their cars and their lives. The
                                chaotic nexus of probabilities that they have
                                traveled through these last five years soon draw
                                in another group of people altogether&mdash;the
                                player characters. Trapped in the unraveling
                                fabric of time and space, the PCs must intercede
                                in the lives of each Bill Toge and ensure that
                                the car wreck at the lonely crossroads
                                doesn&rsquo;t happen after all; if they fail,
                                they pay a terrible price.
                            </p>

                            <h2 className="font-serif text-xl font-black text-black uppercase border-b border-black pb-1 pt-4">
                                WHERE IS THIS?
                            </h2>
                            <p>
                                &ldquo;Bill in Three Persons&rdquo;
                                doesn&rsquo;t transpire in any particular place;
                                it&rsquo;s just a pile-up in the middle of
                                America&rsquo;s psychic landscape. You can pick
                                arbitrary towns or cities as needed, should any
                                PCs ask. There&rsquo;s no need for them to be
                                located close together. In general, medium-sized
                                towns are recommended, preferably in rural
                                areas. Watch <em>Fargo</em> and you&rsquo;ll get
                                the picture.
                            </p>

                            <h2 className="font-serif text-xl font-black text-black uppercase border-b border-black pb-1 pt-4">
                                GETTING STARTED
                            </h2>
                            <p>
                                The only requirement for the player characters
                                in this scenario is that each of them needs to
                                be driving down a lonely road at night. It
                                doesn&rsquo;t matter if they&rsquo;re all
                                together or each in a separate vehicle. It
                                doesn&rsquo;t matter where they are&mdash;they
                                can be on different roads, or even different
                                continents. As long as they&rsquo;re in a car
                                driving down a road in the middle of nowhere,
                                they&rsquo;re all set.
                            </p>
                            <p>
                                Tell the players that it&rsquo;s about two in
                                the morning, and they&rsquo;re driving on a
                                deserted road someplace. Ask the players to
                                decide where their characters are, why
                                they&rsquo;re there, and who (if anyone)
                                they&rsquo;re traveling with; the sole
                                restriction is that there shouldn&rsquo;t be any
                                GMCs involved. Once they&rsquo;ve worked that
                                out, ask the players to mark down what
                                possessions their characters have on their
                                persons or in their vehicles.
                            </p>
                            <p>With that decided, you&rsquo;re ready to go.</p>

                            <h2 className="font-serif text-xl font-black text-black uppercase border-b border-black pb-1 pt-4">
                                SCENE ONE: CROSSROADS
                            </h2>
                            <p>
                                Take each player aside&mdash;or each set of
                                players, if some or all of them are traveling
                                together&mdash;and set up the first scene. The
                                following &ldquo;Canned Intro&rdquo; is a brief
                                bit of text used to set up this scene. You can
                                read it straight, you can paraphrase it in your
                                own words, or you can ignore it entirely and do
                                whatever you like. The idea of the piece is to
                                set the mood, and if all it does is set the mood
                                in your mind before you make up your own stuff,
                                that&rsquo;s plenty.
                            </p>
                        </div>

                        <div className="space-y-4 md:border-l md:border-stone-200 md:pl-8 font-serif text-xs leading-relaxed text-justify text-stone-800">
                            <h3 className="font-sans font-bold text-red-800 uppercase tracking-widest text-[9px] border-b border-stone-200 pb-0.5">
                                CANNED INTRO
                            </h3>
                            <p className="italic text-stone-700 bg-stone-50 p-3 border border-stone-200 leading-normal">
                                The insects buzzed groggily in the thick loam of
                                the night sky. The stars shone down between
                                patches of cloud, reflected dimly in the growing
                                pools of blood that gathered on the asphalt at
                                the scene of the accident.
                            </p>
                            <p className="italic text-stone-700 bg-stone-50 p-3 border border-stone-200 leading-normal">
                                Everything about this was an accident. The
                                drivers of the three cars should have seen each
                                other as they approached the crossroads from
                                different directions, but they didn&rsquo;t.
                            </p>
                            <p className="italic text-stone-700 bg-stone-50 p-3 border border-stone-200 leading-normal">
                                They shouldn&rsquo;t have all been arriving at
                                the crossroads at the exact same moment, but
                                they did.
                            </p>
                            <p className="italic text-stone-700 bg-stone-50 p-3 border border-stone-200 leading-normal">
                                They shouldn&rsquo;t have all even existed in
                                the first place. That was the biggest accident
                                of them all, and it had happened five years ago
                                at this same crossroads.
                            </p>
                            <p className="italic text-stone-700 bg-stone-50 p-3 border border-stone-200 leading-normal">
                                There was only one driver that night, and he
                                spun out into a ditch because he fell asleep at
                                the wheel, fleeing a broken home and the promise
                                of a broken life to come. A simple accident,
                                compounded by some savage violation of
                                probability: one driver came towards the
                                crossroads and piled into a ditch; three drivers
                                pulled out of the ditch and drove off into the
                                night, each taking a different direction, each
                                living a different life, each ignorant of the
                                other two.
                            </p>
                            <p className="italic text-stone-700 bg-stone-50 p-3 border border-stone-200 leading-normal">
                                Tonight they all came back and finally, they
                                met&mdash;head on.
                            </p>
                            <p className="italic text-stone-700 bg-stone-50 p-3 border border-stone-200 leading-normal">
                                The sheriff stood and surveyed the wreckage.
                                Twisted metal, twisted bodies. A godawful mess.
                            </p>
                            <p className="italic text-stone-700 bg-stone-50 p-3 border border-stone-200 leading-normal">
                                He looked down at his reflection in a pool of
                                blood, his handsome face framed by stars.
                                He&rsquo;d need some help with this situation.
                                Behind him, a vehicle approached and slowed
                                down, illuminated by the flashing lights of the
                                sheriff&rsquo;s cruiser parked nearby.
                            </p>
                            <p className="italic text-stone-700 bg-stone-50 p-3 border border-stone-200 leading-normal">
                                The sheriff turned around and called out.
                            </p>
                            <p className="italic text-stone-950 bg-stone-50 p-3 border border-stone-200 leading-normal font-bold">
                                &ldquo;We need some help here. There&rsquo;s
                                been an accident.&rdquo;
                            </p>

                            <h3 className="font-serif text-lg font-black text-black uppercase border-b border-black pb-1 pt-4">
                                AT THE CROSSROADS
                            </h3>
                            <p>
                                Each player-character vehicle that approaches
                                sees the same thing: three cars have collided
                                from three different directions at a four-way
                                crossroads in the middle of nowhere. The wreck
                                is horrendous. A sheriff&rsquo;s cruiser is
                                parked on the side of the road nearby, lights
                                flashing, and the sheriff is looking at the
                                wreck, evidently having just arrived. The
                                sheriff flags down the vehicle&mdash;the road is
                                blocked, anyway&mdash;and asks those inside for
                                some help.
                            </p>
                            <p>
                                Paradoxically, every PC vehicle has the same
                                experience simultaneously, yet no one in any
                                vehicle sees any of the other PC vehicles until
                                they step out and join the sheriff. At that
                                point, all of the PCs are present, and all of
                                their vehicles are gathered at the scene. No
                                matter what location or terrain a given PC
                                vehicle was driving through, they&rsquo;re all
                                in the same place now.
                            </p>
                            <p>
                                This should be jarring. None of the other
                                vehicles were here a moment ago, yet now
                                they&rsquo;re all here, together, and the
                                sheriff acts like he didn&rsquo;t notice a
                                thing. If asked, he looks quizzical and says
                                that all these vehicles came driving up just
                                now, and all the PCs got out and came over. He
                                seems to have no knowledge of anything odd
                                happening, and shrugs off whatever the PCs might
                                say on the topic&mdash;his priority is helping
                                the three drivers in the wreckage, and he
                                doesn&rsquo;t have time for fool questions.
                            </p>
                            <p>
                                The situation is this: the nearest hospital is
                                more than twenty miles away, the sheriff&rsquo;s
                                radio isn&rsquo;t working, and his left arm is
                                in a sling from a bad fall off a ladder last
                                week. The cars are leaking gas, and he&rsquo;s
                                worried about a possible explosion. He wants to
                                get the three drivers out of the cars as soon as
                                possible, then drive back to get an ambulance
                                for them. He has some body boards in his cruiser
                                to lift the victims out on and he can direct the
                                PCs in reasonably safe removal of the drivers.
                                Each car was equipped with an airbag, and
                                although the drivers are injured, they
                                aren&rsquo;t completely mangled or trapped. No
                                special equipment is needed to remove them
                                besides the body board, used to stabilize the
                                victim&rsquo;s spine in case of back injury.
                            </p>
                        </div>
                    </div>

                    <div className="border-t border-stone-200 mt-8 pt-4 flex justify-between font-mono text-[9px] text-stone-400">
                        <span>SCENARIO: BILL IN THREE PERSONS</span>
                        <span>PAGE 315</span>
                    </div>
                </div>
            </div>
        </div>
    )
}
