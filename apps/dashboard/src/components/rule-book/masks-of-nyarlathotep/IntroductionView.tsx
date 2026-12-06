import React from 'react'
import artworkSamuelAraya from '../../../assets/images/masks-of-nyarlathotep/artwork_samuel_araya_1782773674126.jpg'

export default function IntroductionView() {
    return (
        <div id="masks-intro-container" className="space-y-24 select-text">
            {/* ==================== PAGE 6 ==================== */}
            <div
                id="masks-page-6"
                className="border-4 border-black bg-[#FBF9F3] p-6 md:p-12 relative shadow-lg min-h-[900px] flex flex-col justify-between"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(0,0,0,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.015) 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                }}>
                <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black/5 to-transparent"></div>

                {/* Header */}
                <div className="border-b-2 border-black pb-3 mb-6 flex justify-between items-end">
                    <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-black">
                        Introduction
                    </span>
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        6
                    </span>
                </div>

                {/* Content */}
                <div className="space-y-8 flex-grow">
                    <div className="text-center max-w-2xl mx-auto space-y-4">
                        <h2 className="font-serif text-3xl font-black text-stone-900 tracking-tight uppercase">
                            INTRODUCTION
                        </h2>
                        <p className="font-mono text-xs text-stone-600 uppercase tracking-wider leading-relaxed">
                            WHEREIN NYARLATHOTEP'S GRAND PLOT IS FIRST EXAMINED,
                            AND THE MEMBERS OF THE ILL-FATED CARLYLE EXPEDITION
                            ARE FIRST ENCOUNTERED.
                        </p>
                        <div className="h-1 w-24 bg-black mx-auto"></div>
                    </div>

                    {/* Map Layout */}
                    <div className="border border-stone-400 bg-[#FAF8F5] p-6 space-y-4 rounded shadow-inner">
                        <h3 className="font-serif text-lg font-black text-stone-900 border-b border-stone-300 pb-1 text-center uppercase tracking-wide">
                            IMPORTANT CAMPAIGN LOCATIONS
                        </h3>

                        {/* World Map Schematic in Pure CSS/SVG */}
                        <div className="relative w-full border border-stone-300 bg-[#EFECE3] p-4 text-center overflow-hidden h-[350px] flex flex-col justify-between">
                            <div className="text-stone-800 font-serif font-bold text-sm tracking-widest uppercase py-2">
                                THE GLOBAL CONSPIRACY NETWORK * 1925
                            </div>

                            {/* Map Layout Lines and Port Points */}
                            <div className="relative flex-grow flex items-center justify-center font-mono text-[9px] text-stone-700 select-none">
                                {/* Visual connecting lines using SVG */}
                                <svg
                                    className="absolute inset-0 w-full h-full text-stone-400 opacity-60"
                                    viewBox="0 0 800 250"
                                    preserveAspectRatio="none">
                                    {/* New York -> London */}
                                    <path
                                        d="M120,60 Q220,40 320,50"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeDasharray="3,3"
                                    />
                                    {/* London -> Cairo */}
                                    <path
                                        d="M320,50 Q350,90 380,110"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeDasharray="3,3"
                                    />
                                    {/* Cairo -> Mombasa */}
                                    <path
                                        d="M380,110 Q400,150 420,180"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeDasharray="3,3"
                                    />
                                    {/* Mombasa -> Australia */}
                                    <path
                                        d="M420,180 Q550,220 620,210"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeDasharray="3,3"
                                    />
                                    {/* Australia -> Shanghai */}
                                    <path
                                        d="M620,210 Q680,150 710,110"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeDasharray="3,3"
                                    />
                                    {/* Shanghai -> New York (Pacific) */}
                                    <path
                                        d="M710,110 L790,90 M10,90 L120,60"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeDasharray="3,3"
                                    />
                                </svg>

                                {/* Port Labels in absolute positions */}
                                <div className="absolute top-[50px] left-[10%] bg-stone-900 text-white px-2 py-1 rounded border border-stone-600 shadow font-bold text-[8px] z-10">
                                    NEW YORK & ARKHAM
                                </div>
                                <div className="absolute top-[30px] left-[35%] bg-stone-900 text-white px-2 py-1 rounded border border-stone-600 shadow font-bold text-[8px] z-10">
                                    SOUTHAMPTON / LONDON
                                </div>
                                <div className="absolute top-[100px] left-[45%] bg-stone-900 text-white px-2 py-1 rounded border border-stone-600 shadow font-bold text-[8px] z-10">
                                    PORT SAID / CAIRO
                                </div>
                                <div className="absolute top-[170px] left-[48%] bg-stone-900 text-white px-2 py-1 rounded border border-stone-600 shadow font-bold text-[8px] z-10">
                                    MOMBASA / MT. BLACK WIND
                                </div>
                                <div className="absolute top-[200px] left-[70%] bg-stone-900 text-white px-2 py-1 rounded border border-stone-600 shadow font-bold text-[8px] z-10">
                                    HEDLAND / DARWIN / SYDNEY
                                </div>
                                <div className="absolute top-[90px] left-[85%] bg-stone-900 text-white px-2 py-1 rounded border border-stone-600 shadow font-bold text-[8px] z-10">
                                    SHANGHAI / GRAY DRAGON ISLAND
                                </div>
                            </div>

                            {/* Chinese Junk Graphic */}
                            <div className="flex justify-between items-end border-t border-stone-300 pt-2 font-serif italic text-[10px] text-stone-500">
                                <span>
                                    [Dotted routes represent standard oceanic
                                    steamship shipping lanes]
                                </span>
                                <span className="font-mono not-italic text-[8px] border border-stone-400 px-2 uppercase font-semibold">
                                    FIG 1.2 * WORLD SPAN
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Quote Block */}
                    <div className="border-l-4 border-black pl-6 py-4 italic font-serif text-sm text-stone-800 bg-[#FAF8F2] max-w-3xl mx-auto">
                        "He talked about terrible meetings in lonely places, or
                        Cyclopean ruins... beneath which vast staircases lead
                        down to abysses of nighted secrets, of complex angles
                        that lead through invisible walls to other regions of
                        space and time..."
                        <span className="block not-italic font-mono text-xs font-bold text-stone-900 uppercase mt-2">
                            --H. P. Lovecraft, "The Thing on the Doorstep"
                        </span>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4">
                    INTRODUCTION * BOOK ONE: THE SECRET NAMES OF THE CRAWLING
                    CHAOS
                </div>
            </div>

            {/* ==================== PAGE 7 ==================== */}
            <div
                id="masks-page-7"
                className="border-4 border-black bg-[#FBF9F3] p-6 md:p-12 relative shadow-lg min-h-[900px] flex flex-col justify-between"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(0,0,0,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.015) 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                }}>
                <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-l from-black/5 to-transparent"></div>

                {/* Header */}
                <div className="border-b-2 border-black pb-3 mb-6 flex justify-between items-end">
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        7
                    </span>
                    <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-black">
                        Introduction
                    </span>
                </div>

                {/* Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-grow font-serif text-xs text-stone-900 leading-relaxed text-justify">
                    <div className="space-y-4">
                        <p className="first-letter:float-left first-letter:text-5xl first-letter:font-black first-letter:mr-2 first-letter:font-serif first-letter:text-black">
                            Masks of Nyarlathotep is a Lovecraftian exercise in
                            horror and mystery. Set in 1925, adventures begin in
                            New York, then move overseas to England, Egypt,
                            Kenya Colony, Shanghai, and western Australia. Such
                            extended globetrotting requires wit and planning by
                            the players. Their investigators must have steady
                            finances, good language skills, and a willingness to
                            persevere despite governmental interference and
                            cultist harassment. Meanwhile the keeper must bring
                            to life different exotic locales, recreate the
                            sensibilities of other cultures, and balance
                            non-player-character foes and friends to allow each
                            investigator to earn his or her own
                            destiny--ultimate triumph, perhaps, or perhaps
                            madness and agonizing death.
                        </p>

                        <h3 className="font-sans font-black text-[11px] text-black uppercase tracking-wider border-b border-black pb-1 mt-6">
                            SUMMARY OF EVENTS
                        </h3>

                        <p>
                            In the year 1916, Kenyan cultists hold an obscene
                            ritual dedicated to the God of the Bloody Tongue.
                            M'Weru, a beautiful Kikuyu girl, has been priestess
                            of the cult since her fourteenth birthday. The
                            ritual has never caused the god to appear, but this
                            day is different.
                        </p>

                        <div className="border border-stone-400 bg-white p-4 font-serif italic text-stone-800 leading-relaxed text-xs relative my-4">
                            "As the priestess whirled around the fire-lit
                            circle, chanting dim words from an ancient spell,
                            the cult executioners busied themselves with their
                            screaming sacrifices. As the blood flowed, a chill
                            wind sprang up, and I felt a flash of fear: the wind
                            had become visible, a black vapour against the
                            gibbous, leering Moon, and slowly my terror grew as
                            I comprehended the monstrous thing taking form. The
                            corrosive stench of it hinted at vileness beyond
                            evil. When I saw the great red appendage which alone
                            constituted the face of the thing, my courage died,
                            and I fled unseeing into the night."
                            <span className="block not-italic font-mono text-[9px] font-bold text-stone-950 uppercase text-right mt-2">
                                --Nigel Blackwell, Africa's Dark Sects
                            </span>
                        </div>

                        <p>
                            Blackwell never learns that the apparition is one
                            aspect of Nyarlathotep. By the will of that outer
                            god, M'Weru is sent to New York City, her mind
                            magically infused with knowledge of the place and
                            times. Her beauty and magnetism entrance millionaire
                            playboy Roger Carlyle, and she uses the spell Send
                            Dreams to align his mind to the commands of
                            Nyarlathotep.
                        </p>
                        <p>
                            Encouraged by M'Weru, Carlyle forms an
                            archaeological expedition in accordance with the
                            dreams he receives. The people whom Nyarlathotep
                            wants for his scheme are superior in skills and
                            social class, but flawed in character. Three have
                            profound desires to escape (Carlyle from his
                            personal failures, Hypatia from her abortion, Huston
                            from the scandalous suicide of a lover); a fourth,
                            Sir Aubrey Penhew, wants to become a Pharaoh, a lust
                            which only a god can satisfy. Even Nyarlathotep is
                            not so powerful that he can change human will--he
                            must choose from among those who are susceptible to
                            his gifts.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <p>
                            In a lucid moment, Carlyle nearly redeems himself by
                            bringing along Jack Brady, his bodyguard and
                            confidante. Brady proves to be extraordinarily
                            intractable to the will of Nyarlathotep, to the
                            wiles of M'Weru, and to the wicked death plots of
                            fanatical cultists: did a cryptic gift from his
                            mother make Brady so lucky?
                        </p>
                        <p>
                            In Egypt, the expedition unlocks secrets previously
                            shielded from Nyarlathotep. Omar Shakti, envious and
                            powerful, gives aid--but not too much, and not
                            without exacting payment and promises. Having broken
                            the ward of the Red Pyramid, the expedition then
                            encounters Nyarlathotep and his time gate, and
                            travels back in time to dynastic Egypt, there to be
                            tempted, seduced, and trained.
                        </p>
                        <p>
                            Nyarlathotep's display of magical power hooks the
                            expedition principals. Now Hypatia has a new child
                            stirring within her, Sir Aubrey can become an
                            ancient Pharaoh, Huston can (as the promised ruler
                            of Earth) indulge himself without thought for
                            others, and Carlyle can find meaning in life through
                            his passion for his bride-to-be, M'Weru.
                        </p>
                        <p>
                            (Nyarlathotep intends to keep his promises. Hypatia
                            shall have her child, and its foul growth and birth
                            shall destroy her. Sir Aubrey shall rule in ancient
                            Egypt, but as the terror-ridden toady of the ominous
                            Black Pharaoh. Huston shall lord it over the Earth,
                            but--after the gods return--all of humanity quickly
                            becomes extinct. Married, Carlyle shall be M'Weru's
                            abject toy: after a jaded week she will tire of
                            pulling him around on a leash and chucks him into a
                            pit containing large hungry rats.)
                        </p>
                        <p>
                            Leaving Egypt, the Carlyle Expedition members arrive
                            at Nairobi. Jack Brady is appalled by Carlyle's
                            nightmarish ravings and by Sir Aubrey's power over
                            young Carlyle. In the confusion of the expedition's
                            departure into the Kenyan back-country, Brady drugs
                            Carlyle and instead spirits him to the coast.
                            Carlyle alternates between normal behavior and
                            insanity as the two sail by Arab dhow to Durban.
                            Using disguises, Brady hustles his charge and
                            himself aboard a Perth-bound steamer, the first leg
                            of a trip to Shanghai, where Brady has friends and
                            resources. But Carlyle's health and sanity fail, and
                            Brady places him in a Hong Kong sanitarium under the
                            name "Randolph Carter".
                        </p>
                        <p>
                            Meanwhile, the expedition's bearers become
                            sacrifices for the Cult of the Bloody Tongue, Huston
                            and Penhew learn new spells, and pregnant Hypatia
                            Masters is tucked away in the Mountain of the Black
                            Wind. In the following years she slowly swells,
                            metamorphoses, and goes permanently mad.
                        </p>
                        <p>
                            While their agents scour the globe for traces of
                            Brady and Carlyle, Sir Aubrey Penhew and Dr. Huston
                            plan, gather funds and disciples, and follow the
                            commands of their god, preparing to open the Great
                            Gate so that new great old ones may come to Earth.
                            Sir Aubrey locates and breaks the ward at Gray
                            Dragon Island. Huston becomes a high-level
                            troubleshooter for Nyarlathotep and criss-crosses
                            the globe.
                        </p>
                        <p>
                            Gavigan and the Penhew Foundation, Shakti and his
                            cultists, Ho Fung and his minions, and many others
                            aid the effort. By 1924, Sir Aubrey's rocket has
                            been designed, and parts contracts are let to
                            legitimate firms in Europe, Japan, and North
                            America. The rocket's exploding warhead will be the
                            ultimate boost needed to open the gate.
                        </p>
                        <p>
                            Except for Penhew, Nyarlathotep has chosen outsiders
                            to...
                        </p>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4">
                    INTRODUCTION * BOOK ONE: THE SECRET NAMES OF THE CRAWLING
                    CHAOS
                </div>
            </div>

            {/* ==================== PAGE 8 ==================== */}
            <div
                id="masks-page-8"
                className="border-4 border-black bg-[#FBF9F3] p-6 md:p-12 relative shadow-lg min-h-[900px] flex flex-col justify-between"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(0,0,0,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.015) 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                }}>
                <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black/5 to-transparent"></div>

                {/* Header */}
                <div className="border-b-2 border-black pb-3 mb-6 flex justify-between items-end">
                    <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-black">
                        Introduction
                    </span>
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        8
                    </span>
                </div>

                {/* Content */}
                <div className="space-y-6 flex-grow">
                    <div className="text-center space-y-2">
                        <h3 className="font-serif text-xl font-black text-stone-900 uppercase">
                            BACKGROUND EVENTS IN MASKS OF NYARLATHOTEP
                            (1918-1926)
                        </h3>
                        <p className="font-mono text-[10px] text-stone-600 uppercase max-w-2xl mx-auto">
                            Though some of the dates listed below are either
                            conjectural or approximate, the sequence of these
                            events is correct. Dates are all in the format
                            Day-Month-Year.
                        </p>
                        <div className="h-[2px] w-32 bg-stone-500 mx-auto"></div>
                    </div>

                    {/* Timeline Table */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-[11px] font-mono leading-relaxed text-stone-800">
                        {/* Left Column */}
                        <div className="space-y-3 border-r border-stone-300 pr-4">
                            <div className="flex gap-4 border-b border-black pb-1 font-bold text-black uppercase">
                                <span className="w-24 shrink-0">
                                    Date (D-M-Y)
                                </span>
                                <span>Historical Context / Event Detail</span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    11-01-1918
                                </span>
                                <span>
                                    Dr. Huston first sees Roger Carlyle as a
                                    patient; Carlyle has been having "Egyptian
                                    dreams."
                                </span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    16-03-1918
                                </span>
                                <span>Imelda Bosch's suicide.</span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    18-09-1918
                                </span>
                                <span>
                                    Carlyle obsesses about the lovely M'Weru.
                                </span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    03-12-1918
                                </span>
                                <span>
                                    Carlyle pressures Huston to accompany
                                    expedition by threatening Huston with
                                    exposure.
                                </span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    03-01-1919
                                </span>
                                <span>Faraz Najir writes to Carlyle.</span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    05-04-1919
                                </span>
                                <span>
                                    Carlyle Expedition leaves New York for
                                    England.
                                </span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    20-04-1919
                                </span>
                                <span>
                                    Carlyle Expedition arrives in London.
                                </span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    28-04-1919
                                </span>
                                <span>
                                    Carlyle Expedition leaves London for Cairo.
                                </span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    04-05-1919
                                </span>
                                <span>
                                    Carlyle Expedition arrives in Cairo.
                                </span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    11-05-1919
                                </span>
                                <span>Digs near Giza start (end May 21).</span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    23-05-1919
                                </span>
                                <span>Digs at Saqqara start (end May 31).</span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    01-06-1919
                                </span>
                                <span>
                                    Digs at Dahshur start. Carlyle breaks seal
                                    on Red Pyramid.
                                </span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    30-06-1919
                                </span>
                                <span>
                                    Sacrifice at Bent Pyramid, witnessed by Jack
                                    Brady and Warren Besart.
                                </span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    30-06-1919
                                </span>
                                <span>Digs at Dahshur end.</span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    03-07-1919
                                </span>
                                <span>
                                    Carlyle Expedition plans a "vacation" in
                                    Kenya.
                                </span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    18-07-1919
                                </span>
                                <span>
                                    Carlyle Expedition leaves Egypt for Kenya.
                                </span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    24-07-1919
                                </span>
                                <span>
                                    Expedition arrives in Mombasa, Kenya.
                                </span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    03-08-1919
                                </span>
                                <span>
                                    Expedition departs from Nairobi on "camera
                                    safari." That night, Brady and Carlyle
                                    secretly flee.
                                </span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    04-08-1919
                                </span>
                                <span>
                                    Brady and Carlyle arrive in Mombasa, then
                                    depart by ship for Perth, planning to
                                    continue to Shanghai where Brady has
                                    friends.
                                </span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    15-09-1919
                                </span>
                                <span>
                                    Brady and Carlyle finally arrive in Hong
                                    Kong.
                                </span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    17-09-1919
                                </span>
                                <span>
                                    Carlyle's insanity deepens. Brady hides him
                                    in a Hong Kong sanitarium under the alias
                                    "Randolph Carter."
                                </span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    11-03-1920
                                </span>
                                <span>
                                    Erica Carlyle arrives in Kenya to search for
                                    traces of the expedition.
                                </span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    24-05-1920
                                </span>
                                <span>
                                    Mutilated remains of the Carlyle Expedition
                                    are found.
                                </span>
                            </div>
                        </div>

                        {/* Right Column */}
                        <div className="space-y-3">
                            <div className="flex gap-4 border-b border-black pb-1 font-bold text-black uppercase">
                                <span className="w-24 shrink-0">
                                    Date (D-M-Y)
                                </span>
                                <span>Historical Context / Event Detail</span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    19-06-1920
                                </span>
                                <span>
                                    Five Nandi tribesmen executed following a
                                    short, unjust trial.
                                </span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    ??-05-1921
                                </span>
                                <span>
                                    Jackson Elias' book The Black Power is
                                    published.
                                </span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    13-06-1921
                                </span>
                                <span>
                                    Sir Aubrey Penhew arrives in China to begin
                                    his task.
                                </span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    30-08-1921
                                </span>
                                <span>
                                    Sir Aubrey receives the rocket plans from
                                    Huston.
                                </span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    07-09-1921
                                </span>
                                <span>
                                    Shipments to Gray Dragon Island begin; deep
                                    ones contribute help.
                                </span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    13-03-1923
                                </span>
                                <span>
                                    In Hong Kong, Jack Brady meets Nails Nelson.
                                </span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    04-10-1923
                                </span>
                                <span>
                                    Sir Aubrey halts work on guidance system,
                                    awaiting Huston's work.
                                </span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    19-01-1924
                                </span>
                                <span>Sir Aubrey resumes work.</span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    25-06-1924
                                </span>
                                <span>
                                    Jackson Elias departs New York City, bound
                                    for Nairobi.
                                </span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    23-07-1924
                                </span>
                                <span>Elias arrives in Nairobi.</span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    08-08-1924
                                </span>
                                <span>
                                    From Nairobi, Jackson Elias writes to Jonah
                                    Kensington.
                                </span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    16-08-1924
                                </span>
                                <span>
                                    Jackson Elias departs Kenya (Mombasa) for
                                    China.
                                </span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    17-09-1924
                                </span>
                                <span>Elias arrives in Hong Kong.</span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    19-09-1924
                                </span>
                                <span>
                                    While in Hong Kong, Elias wires Jonah
                                    Kensington for money.
                                </span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    29-09-1924
                                </span>
                                <span>
                                    Sir Aubrey completes the missile, though its
                                    warhead is still unready. Ho Fung warns him
                                    that their plans are known, presumably by
                                    Jackson Elias.
                                </span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    04-10-1924
                                </span>
                                <span>Jackson Elias leaves Shanghai.</span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    07-11-1924
                                </span>
                                <span>
                                    Miriam Atwright replies to Jackson Elias'
                                    letter.
                                </span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    07-11-1924
                                </span>
                                <span>Elias arrives in Cairo.</span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    13-11-1924
                                </span>
                                <span>Elias leaves Cairo for London.</span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    25-11-1924
                                </span>
                                <span>Elias arrives in London.</span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    16-12-1924
                                </span>
                                <span>
                                    Still in London, Elias wires Jonah
                                    Kensington.
                                </span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    17-12-1924
                                </span>
                                <span>
                                    Elias takes passage on a freighter for New
                                    York.
                                </span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    13-01-1925
                                </span>
                                <span>Elias arrives in New York City.</span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    15-01-1925
                                </span>
                                <span>
                                    The investigators are to meet with Elias,
                                    but arrive to find him murdered.
                                </span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    11-02-1925
                                </span>
                                <span>
                                    Sir Aubrey finishes work. Rocket, warhead,
                                    and guidance system are ready. Only
                                    maintenance and the launch preparations and
                                    count down remain.
                                </span>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-24 shrink-0 font-bold text-stone-900">
                                    14-01-1926
                                </span>
                                <span>
                                    Total solar eclipse occurs. Dimensional gate
                                    to be opened.
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4">
                    INTRODUCTION * BOOK ONE: THE SECRET NAMES OF THE CRAWLING
                    CHAOS
                </div>
            </div>

            {/* ==================== PAGE 9 ==================== */}
            <div
                id="masks-page-9"
                className="border-4 border-black bg-[#FBF9F3] p-6 md:p-12 relative shadow-lg min-h-[900px] flex flex-col justify-between"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(0,0,0,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.015) 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                }}>
                <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-l from-black/5 to-transparent"></div>

                {/* Header */}
                <div className="border-b-2 border-black pb-3 mb-6 flex justify-between items-end">
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        9
                    </span>
                    <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-black">
                        Introduction
                    </span>
                </div>

                {/* Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-grow font-serif text-xs text-stone-900 leading-relaxed text-justify">
                    <div className="space-y-4">
                        <p>
                            open the gate, partly because of their money,
                            intelligence, and technical skills; partly because
                            they are malleable to the special promises few but
                            Nyarlathotep could keep; and partly because Gavigan,
                            M'Weru, Shakti, and Fong will continue to be useful
                            to Nyarlathotep, and are to be protected. If the
                            gate ritual fails, the actual summoners risk
                            destruction in a backlash of awful energies.
                        </p>
                        <p>
                            On January 14, 1926, at the same GMT second, Penhew,
                            Huston, and Nyarlathotep's Spawn begin to intone a
                            great ritual taught to them by Nyarlathotep. The
                            ritual lasts for eight hours; every cultist who can
                            get there flocks to the African, Chinese, or
                            Australian sites, chanting and lending magic points
                            to the spells. Mass sacrifices occur, and natural
                            disasters--typhoons, earthquakes, tidal waves,
                            tornadoes, volcanic eruptions, forestfires,
                            etc.--guard the spell loci with fifty-mile-wide
                            walls of terrible power. The continents subtly
                            realign to a more propitious pattern. The great
                            shifts stir Mythos creatures which dwell deep within
                            the planet. Eldritch force shakes the world.
                        </p>
                        <p>
                            As the eclipse of the sun darkens the Indian Ocean,
                            an onlooker first would see the flash from the
                            exploding rocket, and then rippling blue waves as
                            the atmosphere buckles back. A black rent appears in
                            the roiling air, an interstellar blackness graced
                            with a single red pulsing star. As the Great Gate
                            opens wide, spheres of light hurtle through. The
                            travelers are returning. Aldebaran and Fomalhaut
                            send forth their children; the minions of Hastur,
                            Cthugha, and Shub-Niggurath now join those of
                            Cthulhu and other great old ones, to further turn
                            the wheel toward their re-ascension of the thrones
                            of Earth. Ships sink, farms and cities burn, and
                            meteorites strike everywhere as the masters of the
                            Mythos take firmer hold of Earth and the laughter of
                            Nyarlathotep grows louder.
                        </p>
                        <p>
                            But, as the campaign opens, the Great Gate is
                            closed, for about one more year.
                        </p>

                        <h4 className="font-sans font-black text-[11px] text-black uppercase tracking-wider border-b border-black pb-1 mt-6">
                            LOCATION OF CARLYLE EXPEDITION PRINCIPALS, JANUARY
                            1925
                        </h4>
                        <p>
                            <strong>JACK BRADY</strong>, the one sane man who
                            knows the plan of the Crawling Chaos, is in
                            Shanghai. Brady has been trying to track down Penhew
                            and Huston, and has been in peril repeatedly during
                            the five years since the Carlyle Expedition
                            massacre. Brady involved Jackson Elias, who in turn
                            introduced the investigators to the campaign.
                        </p>
                        <p>
                            <strong>ROGER CARLYLE</strong> is in a mental asylum
                            in Hong Kong, hopelessly insane. Brady watches over
                            him from afar. Carlyle also knows the plan of
                            Nyarlathotep, but is too crazy to be able to tell
                            anyone.
                        </p>
                        <p>
                            <strong>DR. ROBERT HUSTON</strong> and his cultist
                            gang are sometimes abroad, without fixed location,
                            but they have successfully located the City of the
                            Great Race in the Western Australian desert, and
                            there engage in important if episodic researches.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <p>
                            <strong>M'WERU</strong> returned to Kenya to await
                            the Carlyle Expedition. She is still there, leading
                            the Cult of the Bloody Tongue.
                        </p>
                        <p>
                            <strong>SIR AUBREY PENHEW</strong> dwells on Gray
                            Dragon Island in the China Sea, east of Shanghai. He
                            presides over a local chapter of the Order of the
                            Bloated Woman, and is busily developing the rocket
                            and warhead that will weaken spacetime and open the
                            way for the Great Gate. Penhew is incurably insane,
                            and maniacally capable.
                        </p>
                        <p>
                            <strong>HYPATIA MASTERS</strong> is a babbling shell
                            driven insane by the entity to which she soon must
                            give birth. She languishes in the Mountain of the
                            Black Wind, lost to world and to herself.
                        </p>

                        <h4 className="font-sans font-black text-[11px] text-black uppercase tracking-wider border-b border-black pb-1 mt-6">
                            CONCERNING THE PLOT
                        </h4>
                        <p>
                            <strong>BLOCKING THE GATE:</strong> the Great Gate
                            might not be operable for several reasons. The
                            likeliest is that the investigators learn the secret
                            of the Eye of Light and Darkness, and use it to ward
                            one of the three points of the triangle from which
                            the gate can be opened. Unfortunately, Nyarlathotep
                            now knows the secret of the wards: he and his
                            servants could break those once-invincible seals in
                            a few months or years. The Spawn could be destroyed,
                            but in a pinch M'Weru, Nitocris, or Shakti could
                            perform the ritual. In the Shanghai chapter,
                            destroying the rocket makes the gate-opening spell
                            less likely to work, yet the only effective way to
                            stop the cultists is to imprison or otherwise remove
                            Ho Fung and Sir Aubrey Penhew.
                        </p>

                        {/* Portraits Section */}
                        <div className="border border-stone-400 bg-white p-4 space-y-3 mt-6">
                            <span className="font-sans font-black text-[9px] text-black uppercase tracking-widest block text-center border-b border-stone-300 pb-1">
                                ACTIVE MEMBERS OF THE CARLYLE EXPEDITION (L TO
                                R: BRADY, HUSTON, M'WERU, PENHEW)
                            </span>
                            <div className="grid grid-cols-4 gap-2 py-1 select-none">
                                <div className="aspect-[3/4] bg-stone-200 border border-stone-400 flex flex-col justify-end items-center p-1 text-center">
                                    <span className="font-serif font-black text-[8px] text-stone-800">
                                        BRADY
                                    </span>
                                </div>
                                <div className="aspect-[3/4] bg-stone-200 border border-stone-400 flex flex-col justify-end items-center p-1 text-center">
                                    <span className="font-serif font-black text-[8px] text-stone-800">
                                        HUSTON
                                    </span>
                                </div>
                                <div className="aspect-[3/4] bg-stone-200 border border-stone-400 flex flex-col justify-end items-center p-1 text-center">
                                    <span className="font-serif font-black text-[8px] text-stone-800">
                                        M'WERU
                                    </span>
                                </div>
                                <div className="aspect-[3/4] bg-stone-200 border border-stone-400 flex flex-col justify-end items-center p-1 text-center">
                                    <span className="font-serif font-black text-[8px] text-stone-800">
                                        PENHEW
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4">
                    INTRODUCTION * BOOK ONE: THE SECRET NAMES OF THE CRAWLING
                    CHAOS
                </div>
            </div>

            {/* ==================== PAGE 10 ==================== */}
            <div
                id="masks-page-10"
                className="border-4 border-black bg-[#FBF9F3] p-6 md:p-12 relative shadow-lg min-h-[900px] flex flex-col justify-between"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(0,0,0,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.015) 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                }}>
                <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black/5 to-transparent"></div>

                {/* Header */}
                <div className="border-b-2 border-black pb-3 mb-6 flex justify-between items-end">
                    <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-black">
                        Introduction
                    </span>
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        10
                    </span>
                </div>

                {/* Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-grow font-serif text-xs text-stone-900 leading-relaxed text-justify">
                    <div className="space-y-4">
                        {/* Box: Additional Total Solar Eclipses */}
                        <div className="border border-stone-400 bg-white p-5 space-y-3 shadow-sm">
                            <h4 className="font-mono text-xs font-black text-black uppercase tracking-wider border-b border-black pb-1 text-center">
                                ADDITIONAL TOTAL SOLAR ECLIPSES
                            </h4>
                            <p className="font-serif text-[11px] leading-relaxed text-stone-800">
                                If the investigators stymie Nyarlathotep's plan
                                for the early 1926 total solar eclipse, the
                                dread god may try again during a later one.
                                World-wide, a total solar eclipse occurs once or
                                twice a year, though the phenomenon is rare in
                                any one earthly location.
                            </p>
                            <p className="font-serif text-[11px] leading-relaxed text-stone-800">
                                Here's a summary of them for the remainder of
                                the decade, with indications of regional
                                totality: June 29, 1927 (Britain, Scandinavia,
                                NE Siberia, Aleutian islands); May 8-9, 1928 (SE
                                Asia, Philippines, central Pacific, South
                                Atlantic); May 19, 1928 (South Atlantic); April
                                28, 1930 (northern California, Oregon, Idaho,
                                Nevada, western Utah--starts 10:49 a.m.);
                                October 21-22, 1930 (South Pacific).
                            </p>
                            <p className="font-mono text-[9px] text-stone-500 uppercase border-t border-stone-200 pt-1 text-center">
                                THE YEARLY EPHEMERIS * NAVAL OBSERVATORY
                            </p>
                        </div>

                        <p>
                            If they can halt the opening of the Great Gate, give
                            the investigators 1D20 SAN each, and another 1D20
                            SAN if they learn and comprehend the main elements
                            of the conspiracy. In future adventures, of course,
                            during another total solar eclipse, Nyarlathotep can
                            try again.
                        </p>
                        <p>
                            <em>IF THE GATE OPENS:</em> in H.P. Lovecraft's
                            works, Mythos activity wells in the period
                            1927-1934. The hypothesis prompting this campaign is
                            that something happened in 1926 promoting or
                            provoking such an eruption of evil. The astrological
                            power of the total solar eclipse of 1926 is the
                            event which allows alteration of the world fabric,
                            and the event upon which this campaign resolves.
                        </p>
                        <p>
                            If the gate opens, world events occur as they did
                            historically--the Great Depression, massive Asian
                            floods and famines, establishment of totalitarian
                            states across the world, erosion of personal
                            freedoms, meteoric population increases (fodder for
                            the gods' return), terrorism, brutality, militarism,
                            and economic exploitation. The fall already has
                            occurred in the world as we know it, though no one
                            understands that this has happened. If the
                            investigators prevent the gate's opening, world
                            history need not change. The keeper may state with
                            assurance that things would have been worse had the
                            plot succeeded.
                        </p>
                        <p>
                            <em>DR. ROBERT HUSTON:</em> the keeper can maintain
                            a mobile reserve force consisting of Huston and a
                            small band of his cultists, as presented in the
                            Australia chapter. They are busy there when play
                            begins, but these wicked people have roamed the
                            world previously, often completing despicable tasks
                            for Nyarlathotep. They can do so again. As the
                            keeper needs (though never in New York, the initial
                            chapter), they may begin to shadow the investigators
                            and to make inquiries about them. Having fairly
                            introduced such ongoing opposition, the keeper may
                            increase the severity of their interruptions and
                            attacks as seems logical and amusing.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <p>
                            See the Australia chapter for complete statistics on
                            Robert Huston (p. 166) and the Cultists of the Sand
                            Bat (p. 136).
                        </p>
                        <p>
                            Such attacks are by no means obligatory. As written,
                            this campaign is deadly on its own, and notorious
                            for generating investigator corpses:{' '}
                            <em>Masks of Nyarlathotep</em> offers many more
                            picturesque and memorable deaths than by some thug's
                            gun, club, or knife. If the keeper does use Huston
                            in this way, then in compensation let each attack
                            run a considerable chance of betraying a clue or
                            other information leading to Huston's operations in
                            the City of the Great Race, in Australia. Once the
                            investigators head toward Australia, Huston and his
                            agents should always hurry home, so that events on
                            that continent occur as written.
                        </p>

                        <h4 className="font-sans font-black text-[11px] text-black uppercase tracking-wider border-b border-black pb-1 mt-6">
                            GETTING STARTED
                        </h4>
                        <p>
                            <em>Masks of Nyarlathotep</em> takes many sessions
                            to play. Though players may deduce that thwarting
                            Nyarlathotep is the central issue, do not press them
                            toward that end. Should Nyarlathotep's plan succeed,
                            supplementary adventures can deal with the
                            consequences. If the investigators foil the scheme,
                            Nyarlathotep no doubt seeks vengeance, leading to
                            approximately the same result.
                        </p>
                        <p>
                            Jack Brady is the key. By channeling the
                            investigators to him at the strategic moment, the
                            keeper can assure that they comprehend the design of
                            Nyarlathotep before the ritual of the Gate takes
                            place.
                        </p>
                        <p>
                            The scenarios are so designed that it makes little
                            difference where the investigators first choose to
                            go. The date of the eclipse does put a time limit on
                            the campaign, but scholarly keepers can always
                            discover "another" eclipse later in the year.
                        </p>
                        <p>
                            When an investigator dies or goes insane, that
                            player should freely import or create a new
                            character. New investigators should be connected
                            with the places at which they first enter the game,
                            or else adequate transit time must be allowed to
                            bring them in by ship or train. If a party member
                            dies in Egypt, a new investigator might be an
                            Egyptian or an Englishman already involved with the
                            investigators, or some other character who can
                            logically be involved. If the player wishes,
                            archaeologists, journalists, professors, etc., from
                            the desired country can be abroad on business or
                            study. Do strive to avoid a Nairobi suddenly teeming
                            with dozens of U.S. private eyes, or a Shanghai
                            overrun by U.S. accountants.
                        </p>
                        <p>
                            Always begin with the New York chapter, since it
                            contains the initial clues. The investigators may or
                            may not encounter the Chakota, but they must have
                            reason to go abroad.
                        </p>
                        <p>
                            Should a keeper adjust the plot line, keep careful
                            notes so that the skein of evidence can be
                            unraveled. In New York, try to impart some of the
                            following:
                        </p>
                        <p className="font-mono text-[10px] pl-4 border-l border-stone-400 uppercase">
                            * Some sort of cult murdered Jackson Elias.
                            <br />* This cult may have been responsible for or
                            be connected with the infamous massacre of the
                            Carlyle Expedition.
                        </p>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4">
                    INTRODUCTION * BOOK ONE: THE SECRET NAMES OF THE CRAWLING
                    CHAOS
                </div>
            </div>

            {/* ==================== PAGE 11 ==================== */}
            <div
                id="masks-page-11"
                className="border-4 border-black bg-[#FBF9F3] p-6 md:p-12 relative shadow-lg min-h-[900px] flex flex-col justify-between"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(0,0,0,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.015) 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                }}>
                <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-l from-black/5 to-transparent"></div>

                {/* Header */}
                <div className="border-b-2 border-black pb-3 mb-6 flex justify-between items-end">
                    <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-black">
                        Introduction
                    </span>
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        11
                    </span>
                </div>

                {/* Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-grow font-serif text-xs text-stone-900 leading-relaxed text-justify">
                    <div className="space-y-4">
                        <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider border-b border-black pb-1">
                            OCEANIC TRAVEL TIMES AND COSTS
                        </h3>
                        <p className="first-letter:float-left first-letter:text-4xl first-letter:font-black first-letter:mr-2">
                            Masks of Nyarlathotep is a long adventure that takes
                            investigators from the fog-shrouded streets of
                            London and the edge of the Sahara Desert to exotic
                            Shanghai and the Australian wilds. If the campaign
                            is set in the modern era, a plane can move the
                            investigators from halfway around the world in a
                            day. If the campaign is set in the 1920s as written,
                            travel time increases greatly, for only the
                            steamship (or motorship) reliably spans the seas.
                        </p>

                        <h4 className="font-mono text-[10px] font-black text-black uppercase tracking-wider pt-2 border-b border-stone-300 pb-0.5">
                            STEAMSHIP TRAVEL TIMES
                        </h4>
                        <p>
                            Since the time available to foil Nyarlathotep may be
                            posed to the players as being limited, the time
                            needed to get from point A to point B can be
                            important. Keepers who wish to track elapsed time
                            may find the chart below to be of help.
                        </p>
                        <p>
                            The chart relates the six ports that are important
                            in <em>Masks of Nyarlathotep</em>. The vertical
                            column lists the departure ports. The arrival ports
                            are cross-referenced on the horizontal band running
                            across the top. Indexing the two gives the travel
                            time in days (24 hours) between the two ports. The
                            chart assumes the most favorable conditions and
                            direct connections. Potential lay-overs for
                            refueling, revictualing, repair, or a connecting
                            ship are ignored. Keepers interested in such matters
                            can routinely add three days per lay-over. (A direct
                            sailing from Southampton to Mombasa would be rare,
                            for instance--a connection at Port Said or Aden is
                            much more likely.)
                        </p>

                        <div className="border border-stone-400 bg-white p-3 space-y-2 mt-4 shadow-sm">
                            <span className="font-mono text-[9px] font-bold text-black uppercase block text-center border-b border-stone-200 pb-1">
                                TRAVEL TIME, IN NOMINAL GAME DAYS
                            </span>
                            <table className="w-full text-left font-mono text-[9px] text-stone-800">
                                <thead>
                                    <tr className="border-b border-black font-bold">
                                        <th className="py-1">Departure Port</th>
                                        <th className="py-1">NY</th>
                                        <th className="py-1">SOU</th>
                                        <th className="py-1">PS</th>
                                        <th className="py-1">MOM</th>
                                        <th className="py-1">DAR</th>
                                        <th className="py-1">SH</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-stone-200">
                                    <tr>
                                        <td className="py-1 font-bold text-black">
                                            New York (NY)
                                        </td>
                                        <td>--</td>
                                        <td>4</td>
                                        <td>8</td>
                                        <td>12</td>
                                        <td>21</td>
                                        <td>25</td>
                                    </tr>
                                    <tr>
                                        <td className="py-1 font-bold text-black">
                                            Southampton (SOU)
                                        </td>
                                        <td>4</td>
                                        <td>--</td>
                                        <td>3</td>
                                        <td>7</td>
                                        <td>16</td>
                                        <td>20</td>
                                    </tr>
                                    <tr>
                                        <td className="py-1 font-bold text-black">
                                            Port Said (PS)
                                        </td>
                                        <td>8</td>
                                        <td>3</td>
                                        <td>--</td>
                                        <td>3</td>
                                        <td>12</td>
                                        <td>16</td>
                                    </tr>
                                    <tr>
                                        <td className="py-1 font-bold text-black">
                                            Mombasa (MOM)
                                        </td>
                                        <td>12</td>
                                        <td>7</td>
                                        <td>3</td>
                                        <td>--</td>
                                        <td>8</td>
                                        <td>12</td>
                                    </tr>
                                    <tr>
                                        <td className="py-1 font-bold text-black">
                                            Darwin (DAR)
                                        </td>
                                        <td>21</td>
                                        <td>16</td>
                                        <td>12</td>
                                        <td>8</td>
                                        <td>--</td>
                                        <td>3</td>
                                    </tr>
                                    <tr>
                                        <td className="py-1 font-bold text-black">
                                            Shanghai (SH)
                                        </td>
                                        <td>25</td>
                                        <td>20</td>
                                        <td>16</td>
                                        <td>12</td>
                                        <td>3</td>
                                        <td>--</td>
                                    </tr>
                                </tbody>
                            </table>
                            <span className="font-mono text-[8px] text-stone-500 block leading-tight pt-1">
                                Notes: *the disembarkation ports for London are
                                either Liverpool or Southampton; express trains
                                for London are then taken. Port Hedland may be
                                substituted for Darwin without changing the
                                table's values.*
                            </span>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <p>
                            These travel times are necessarily approximate. They
                            assume a reputable passenger liner, a speed in
                            excess of 21 knots, and good sailing conditions. A
                            severe storm could add days to travel time. For
                            instance, March through June, monsoon storms are
                            common across the Indian Ocean and the East Indies
                            (Indonesia), while winter gales can severely affect
                            traffic across the North Atlantic or North Pacific.
                            If the investigators must take a freighter or a
                            tramp steamer (perhaps fleeing port in the middle of
                            the night) they can expect to add days or weeks to
                            their travel times.
                        </p>

                        <h4 className="font-sans font-black text-[11px] text-black uppercase tracking-wider border-b border-black pb-1 mt-6">
                            COST OF SHIPBOARD TRAVEL
                        </h4>
                        <p>
                            The cost of a ticket is a variable. Most of the
                            factors are too petty to be applied to a roleplaying
                            campaign. For our purposes, a simple formula
                            determines ticket cost:
                        </p>
                        <p className="font-mono text-[10px] pl-4 border-l border-stone-400">
                            * Cost of a one-way first-class ticket on a
                            passenger liner: multiply the days traveled by $30.
                            A New York to London trip is $120, London to Cairo
                            is $90, and so forth.
                            <br />
                            * Cost of a one-way steerage ticket on a passenger
                            liner: multiply the days traveled by $9. A New
                            York-London ticket costs $36, a London-Cairo ticket
                            costs $27, etc.
                            <br />* Interpolate prices for tourist or
                            third-class fares. Liners usually were designed to
                            accommodate a tier of classes. Freighters and tramp
                            steamers tended to offer a single class to
                            passengers, if they accepted passengers at all. Some
                            cargo ships might accept steerage or deck passengers
                            as well, but the posher liners will not.
                        </p>

                        <h4 className="font-mono text-[10px] font-black text-black uppercase tracking-wider pt-2 border-b border-stone-300 pb-0.5">
                            FREIGHTERS AND TRAMP STEAMERS
                        </h4>
                        <p>
                            If the players opt for the much slower freighter or
                            tramp steamer, their investigators can expect to pay
                            a fraction of the liner fare. The exact cost is best
                            left to the keeper and a Bargain roll by the
                            players, but as a guide the captain of a regularly
                            scheduled freighter might ask for a third to a half
                            of the cost of a first-class liner ticket, and then
                            Bargain the final price. The captain of a tramp
                            steamer might begin at the same fare, but then
                            haggle down with much greater flexibility. Some
                            tramp steamer captains might even be willing to take
                            on extra hands who are willing to work hard in
                            exchange for passage.
                        </p>
                        <p>
                            A distance that a passenger liner might cover in a
                            few days and that an eight-knot freighter might
                            negotiate in a couple of weeks may take a tramp
                            steamer six weeks, two months, or more. A regular
                            freighter has a scheduled departure date, so that
                            consigners of cargo can know when the vessel heads
                            toward its next scheduled port. A tramp steamer
                            charges less for carrying the same cargo, but it
                            sails at the convenience of its captain/owner. Such
                            a vessel might divert, detour, or stop unannounced
                            anywhere between its port of origin and its ultimate
                            destination, guided only by the force, finesse, and
                            intuition of her captain.
                        </p>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4">
                    INTRODUCTION * BOOK ONE: THE SECRET NAMES OF THE CRAWLING
                    CHAOS
                </div>
            </div>

            {/* ==================== PAGE 12 ==================== */}
            <div
                id="masks-page-12"
                className="border-4 border-black bg-[#FBF9F3] p-6 md:p-12 relative shadow-lg min-h-[900px] flex flex-col justify-between"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(0,0,0,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.015) 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                }}>
                <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black/5 to-transparent"></div>

                {/* Header */}
                <div className="border-b-2 border-black pb-3 mb-6 flex justify-between items-end">
                    <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-black">
                        Introduction
                    </span>
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        12
                    </span>
                </div>

                {/* Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-grow font-serif text-xs text-stone-900 leading-relaxed text-justify">
                    <div className="space-y-4">
                        <p className="font-mono text-[10px] uppercase pl-4 border-l border-stone-400">
                            * The principals of the expedition may not be dead,
                            for no Caucasian bodies ever were found.
                            <br />* Kenya and Egypt are key points, as are
                            London and Shanghai. Some point in Australia may be
                            important.
                        </p>
                        <p>
                            Once the New York chapter has been played through,
                            the investigators can select any of the other
                            chapter destinations. The numerical order of the
                            chapters represents an economical route of travel,
                            but any sequence or order will do. The investigators
                            might go to Shanghai first, or Kenya, or skip London
                            entirely. Be flexible. Don't force them where they
                            don't want to go. If a chapter of this campaign is
                            overlooked, a well planted clue probably can draw
                            them there later. An ultimately unused chapter can
                            be broken into discrete adventures and played as
                            individual games.
                        </p>
                        <p>
                            Chapters One through Six contain all necessary
                            background information. Historical accuracy has been
                            attempted, but do not represent the Nairobi or the
                            Shanghai city maps as accurate. Loosely sketch all
                            city locations: here is the river, here is where you
                            docked, here is your hotel, etc. Specific locations
                            can be added as events develop, but avoid being
                            pinned down to precise street names, exact
                            distances, and unnecessary geographic fiddle-faddle.
                            The play's the thing.
                        </p>
                        <p>
                            Keepers may feel more comfortable with the locales
                            after having read about London or Shanghai or New
                            York in a good encyclopedia or guidebook.
                            Present-day maps, histories, and rail guides can be
                            very useful. Though much has changed since 1925,
                            much more has not. Seeing a photo of the British
                            Museum or of the Great Sphinx allows a keeper to
                            detail impressions in his or her own words, lending
                            a conviction always more powerful than the best
                            written scenario.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <p>
                            Exotic locations are fun. Play them sympathetically,
                            but broadly and stereotypically. Scout libraries for
                            belly-dancing music to use in the Blue Pyramid or in
                            Cairo. "Living sound" recordings could provide
                            atmosphere for Kenyan back-country journeys or
                            strolls through Shanghai alleys.
                        </p>
                        <p>
                            It should be obvious, but sometimes is not: study
                            the contents of this book before presenting
                            adventures from it. Players have every right to
                            demand that the keeper know what's going on. By
                            understanding text and plot, keepers know what to
                            stress, what to skip over, what to hint at, what to
                            dismiss, what to threaten, what to paraphrase
                            delicately, and what to leer about. Know the full
                            meaning of every clue. When players ask questions,
                            be able to answer without hesitation. Confident
                            keepers make happy players. Though much of the
                            Cthulhu Mythos is best left unknown to mortal man,
                            that warning should not apply to campaign materials.
                        </p>
                        <p>
                            If you haven't enjoyed them yet, read Lovecraft's
                            "The Shadow Out of Time", "Imprisoned with the
                            Pharaohs" (alternately titled "Under the Pyramids"),
                            "The Haunter of the Dark", and the other great tales
                            from which this campaign grew. H.P. Lovecraft's
                            special vision and narrative focus must be
                            encountered first-hand before one can appreciatively
                            present <em>Call of Cthulhu</em> adventures.
                        </p>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4">
                    INTRODUCTION * BOOK ONE: THE SECRET NAMES OF THE CRAWLING
                    CHAOS
                </div>
            </div>

            {/* ==================== PAGE 13 ==================== */}
            <div
                id="masks-page-13"
                className="border-4 border-black bg-[#FBF9F3] p-6 md:p-12 relative shadow-lg min-h-[900px] flex flex-col justify-between"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(0,0,0,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.015) 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                }}>
                <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-l from-black/5 to-transparent"></div>

                {/* Header */}
                <div className="border-b-2 border-black pb-3 mb-6 flex justify-between items-end">
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        13
                    </span>
                    <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-black">
                        Introduction
                    </span>
                </div>

                {/* Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-grow font-serif text-xs text-stone-900 leading-relaxed text-justify">
                    <div className="space-y-4">
                        <h3 className="font-sans font-black text-[11px] text-black uppercase tracking-wider border-b border-black pb-1">
                            PLAYER EXPECTATIONS
                        </h3>
                        <p>
                            At times this campaign may frustrate your players
                            and baffle your investigators. Clues abound. Evil is
                            everywhere. In New York, the investigators don't
                            know what to look for, or why to look. In England,
                            Cairo, Kenya, Australia, and Shanghai, dangerous
                            side-adventures lack connection to the main plot. In
                            Cairo, the resurrection of Nitocris is peripheral to
                            the opening of the Great Gate, and so on. Do not
                            hesitate to adjust clues or re-motivate cultists to
                            keep the play entertaining. The investigators are
                            bound to run into the opposition, and then the
                            players will get the action which balances the
                            research and speculation central to{' '}
                            <em>Call of Cthulhu</em>. Don't throw deranged
                            cultists at investigators merely to cater to jaded
                            players--the cultists will show up soon enough.
                            Cultists such as Huston's group might pressure the
                            investigators in a specific direction, but not
                            often. Proceed logically, without haste. Keep your
                            integrity (and your pleasure) intact.
                        </p>

                        <h3 className="font-sans font-black text-[11px] text-black uppercase tracking-wider border-b border-black pb-1 mt-6">
                            REMINDERS
                        </h3>
                        <p>
                            In the mid-1920s, there are no intercontinental
                            airlines. It is headline news when an aircraft
                            staggers across the North Atlantic. Even local phone
                            calls must go through an operator. A connection for
                            a long-distance phone call may take an hour or more
                            to be established; the operator will call you back
                            when the line has been opened. There are no
                            intercontinental phone lines. The pace of postal
                            delivery is often excellent across town, but
                            leisurely at longer distances. Use telegrams for
                            quick communication. Land travel of any distance
                            depends on railroads. Only parts of western Europe
                            and eastern North America have road nets adequate to
                            lengthy automobile trips.
                        </p>
                        <p>
                            Travel can't be paid for by personal checks or
                            credit card. Only local currency pays the bills,
                            though bank letters of credit can be used to
                            replenish funds. If the investigators neglect
                            elementary precautions, strand them without mercy.
                            Kindly keepers have pawnshops at hand, run by greedy
                            proprietors. The British pound is the nearest to a
                            universally accepted currency, but it may not be
                            readily convertible in particular shops, even in
                            Egypt, Australia, or Shanghai. It will be accepted
                            in Kenya, of course. Bearers of paper money risk
                            being charged stiff conversion fees by local shops
                            and banks. Coins minted of silver or gold will be
                            eagerly accepted, however, sometimes at rates
                            remarkably favorable to the bearer.
                        </p>
                        <p>
                            Limit traveling investigators to that which they can
                            carry. Force the players to think ahead. That copy
                            of the <em>Necronomicon</em> can't be both safe at
                            home in Boston and at hand in Mombasa. The eight-ton
                            Hand of Ormolu (100% effective against fire
                            vampires, if only it existed!) won't fit into the
                            passenger compartment of any train. If investigators
                            leave their overcoats in London, it's reasonable to
                            require rolls to stifle night-time sneezes in
                            Derbyshire. If investigators must flee a country
                            without their luggage, work out with the players
                            what is being carried and what has been left behind.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <p>
                            Old books and overcoats may not interest border
                            guards, but ancient artifacts, items of obvious
                            artistic value, precious gems and metals, drugs, and
                            guns and other weapons get full attention.
                            Investigators must bow to the requirements of the
                            State, or devise ways to avoid the power of the
                            State. Do not encourage illegal activity. If
                            investigators are convicted in or ejected from one
                            nation, their bad reputations should precede them at
                            the next border.
                        </p>
                        <p>
                            May your investigators teeter on the brink of
                            madness; may your players tremble when they roll the
                            dice. Good hunting!
                        </p>

                        <h3 className="font-sans font-black text-[11px] text-black uppercase tracking-wider border-b border-black pb-1 mt-6">
                            CHARACTERS REGISTRY (A-C)
                        </h3>
                        <p className="italic text-[10px]">
                            These are the important people in Masks of
                            Nyarlathotep.
                        </p>

                        <div className="space-y-2 font-mono text-[10px] leading-relaxed">
                            <div>
                                <strong>al-Sayed, Tewfik</strong> -- London
                                spice-dealer and high priest of the Brotherhood
                                of the Black Pharaoh.
                            </div>
                            <div>
                                <strong>Atwright, Miriam</strong> -- a Harvard
                                research librarian who in the past has aided and
                                admired Jackson Elias' researches.
                            </div>
                            <div>
                                <strong>Baines, Reggie</strong> -- proprietor of
                                the best Nairobi hotel, Hampton House.
                            </div>
                            <div>
                                <strong>Barrington, Inspector James</strong> --
                                handling the so-called "Egyptian murders" for
                                the London CID.
                            </div>
                            <div>
                                <strong>Besart, Warren</strong> -- he acted as a
                                purchasing agent for Roger Carlyle in Cairo;
                                what he saw during his tenure with the Carlyle
                                Expedition left him a hashish addict and almost
                                insane.
                            </div>
                            <div>
                                <strong>Blackwell, Nigel</strong> --
                                unidentified, inaccessible author of{' '}
                                <em>Africa's Dark Sects</em>, which discusses
                                the Cult of the Bloody Tongue among other
                                organizations.
                            </div>
                            <div>
                                <strong>Brady, Jack "Brass"</strong> --
                                bodyguard for Roger Carlyle. Always faithful to
                                Carlyle since being saved by him from conviction
                                for murder. In Shanghai between Elias' death and
                                the date for the opening of the Gate.
                            </div>
                            <div>
                                <strong>Broadmoor, Agatha</strong> -- member of
                                the Clive Expedition, a psychic and medium hired
                                by Clive to contact Nitocris and unknowingly aid
                                in her resurrection.
                            </div>
                            <div>
                                <strong>Bumption, Sgt. Leonard</strong> -- inept
                                witness to the massacre site of the Carlyle
                                Expedition.
                            </div>
                            <div>
                                <strong>Bundari</strong> -- an African tribal
                                magician of great power who can help the
                                investigators if their quest leads to the
                                Mountain of the Black Wind. Bundari also has a
                                helper, Okomu.
                            </div>
                            <div>
                                <strong>Buckley, Bill</strong> -- murdered ten
                                years ago by the Slattery clan, his ghost still
                                haunts the area around Dingo Falls, not far from
                                Cuncudgerie.
                            </div>
                            <div>
                                <strong>Carlyle Expedition</strong> -- the
                                principal members were Roger Carlyle, Dr. Robert
                                Huston, Hypatia Masters, Sir Aubrey Penhew, and
                                Jack Brady.
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4">
                    INTRODUCTION * BOOK ONE: THE SECRET NAMES OF THE CRAWLING
                    CHAOS
                </div>
            </div>

            {/* ==================== PAGE 14 ==================== */}
            <div
                id="masks-page-14"
                className="border-4 border-black bg-[#FBF9F3] p-6 md:p-12 relative shadow-lg min-h-[900px] flex flex-col justify-between"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(0,0,0,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.015) 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                }}>
                <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black/5 to-transparent"></div>

                {/* Header */}
                <div className="border-b-2 border-black pb-3 mb-6 flex justify-between items-end">
                    <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-black">
                        Introduction
                    </span>
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        14
                    </span>
                </div>

                {/* Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-grow font-serif text-xs text-stone-900 leading-relaxed text-justify">
                    <div className="space-y-4">
                        <h4 className="font-sans font-black text-[11px] text-black uppercase tracking-wider border-b border-black pb-1">
                            CHARACTERS REGISTRY (C-G)
                        </h4>
                        <div className="space-y-2 font-mono text-[10px] leading-relaxed">
                            <div>
                                <strong>Carlyle, Erica</strong> -- sole heir to
                                the Carlyle millions since Roger Carlyle was
                                declared dead. She is willing to reopen the
                                investigation in order to learn the truth about
                                his death.
                            </div>
                            <div>
                                <strong>Carlyle, Roger</strong> -- leader of the
                                Carlyle Expedition and millionaire playboy. The
                                beautiful M'Weru offers him up to Nyarlathotep,
                                and young Carlyle is of too weak a character to
                                withstand the Dark God. Mistakenly thought dead
                                in a Kenyan massacre. Throughout this campaign
                                he languishes, insane, in a Hong Kong
                                sanitarium, placed there by Jack Brady.
                            </div>
                            <div>
                                <strong>Chabout, Punji</strong> -- criminal and
                                warehouse owner in London.
                            </div>
                            <div>
                                <strong>Choi, Mei-ling</strong> -- lover of Jack
                                Brady, and ready to give her life to protect
                                him. For a few days she is interrogated by the
                                sorcerer Carl Stanford.
                            </div>
                            <div>
                                <strong>Chu Min</strong> -- leader of Firm
                                Action, the most violent and best-armed wing of
                                the New China patriotic league.
                            </div>
                            <div>
                                <strong>Clive, Dr. Henry</strong> --
                                archaeologist and member of the Brotherhood of
                                the Black Pharaoh, aiding in the resurrection of
                                Nitocris.
                            </div>
                            <div>
                                <strong>Clive Expedition</strong> -- in Egypt,
                                it is secretly acting in behalf of Nyarlathotep.
                                The principal members are Henry Clive, Agatha
                                Broadmoor, James Gardner, Johannes Sprech, and
                                Martin Winfield.
                            </div>
                            <div>
                                <strong>Cory, Joe</strong> -- Erica Carlyle's
                                bodyguard. A tough mug.
                            </div>
                            <div>
                                <strong>Corydon, Roger</strong> -- Kenya's
                                colonial undersecretary for internal affairs,
                                who feels that no further investigation of the
                                Carlyle Expedition is warranted.
                            </div>
                            <div>
                                <strong>Cowles, Prof. Anthony</strong> -- from
                                the University of Sydney, currently a Fellow at
                                Miskatonic. He has seen amazing photos of
                                ancient ruins in the west of Australia which
                                were taken by Arthur MacWhirr.
                            </div>
                            <div>
                                <strong>Cowles, Ewa</strong> -- Anthony Cowles'
                                intelligent and beautiful daughter.
                            </div>
                            <div>
                                <strong>Crompton, Montgomery</strong> -- in the
                                early nineteenth century he wrote a diary since
                                known as <em>Life as a God</em>, praising
                                Nyarlathotep and revealing many secrets
                                concerning the Brotherhood of the Black Pharaoh.
                            </div>
                            <div>
                                <strong>Dodge, Dr. David</strong> -- young
                                professor of archaeology at the University of
                                Sydney, and an experienced hand in Western
                                Australia.
                            </div>
                            <div>
                                <strong>Elias, Jackson</strong> -- a
                                globe-trotting writer specializing in exposes of
                                death cults and other strange organizations. He
                                gets wind of Nyarlathotep's plan, but cultists
                                chase him down and kill him.
                            </div>
                            <div>
                                <strong>Emerson, Arthur</strong> -- an innocent
                                New Yorker. As an importer/exporter, he can
                                supply the address of Ju-Ju House, which Jackson
                                Elias intended to visit.
                            </div>
                            <div>
                                <strong>Efti, Nessim</strong> -- bearer of the
                                Sword of Akmallah, at the mosque Ibn Tulun.
                            </div>
                            <div>
                                <strong>Endicott, Col. Harry</strong> -- he runs
                                a game lodge not far from Nairobi; eventually he
                                does battle with some new residents in the area.
                            </div>
                            <div>
                                <strong>Gardner, James</strong> -- archaeologist
                                with the Clive Expedition. He has a theory about
                                an underground maze beneath the Sphinx.
                                Potential ally to the investigators.
                            </div>
                        </div>
                    </div>

                    {/* Cult Box */}
                    <div className="border border-stone-400 bg-white p-5 space-y-4">
                        <h4 className="font-mono text-xs font-black text-black uppercase tracking-wider border-b border-black pb-1 text-center">
                            THE CULTS OF NYARLATHOTEP
                        </h4>

                        {/* Samuel Araya Illustration Plate */}
                        <div className="border border-stone-300 bg-[#FAF8F5] p-2 space-y-2 rounded shadow-sm max-w-sm mx-auto">
                            <div className="relative group overflow-hidden bg-stone-950 border border-stone-200 rounded shadow h-56 flex items-center justify-center">
                                <img
                                    src={artworkSamuelAraya.src}
                                    alt="Cults of Nyarlathotep by Samuel Araya"
                                    className="object-cover w-full h-full opacity-90 transition-transform duration-300 group-hover:scale-[1.03] group-hover:opacity-100"
                                    referrerPolicy="no-referrer"
                                />
                            </div>
                            <span className="font-serif italic text-[9px] text-stone-600 text-center block leading-tight">
                                "The dread ascension ritual of the Crawling
                                Chaos, conducted by the priests of the Black
                                Pharaoh."
                                <br />
                                <span className="font-mono text-[7px] text-stone-400 block uppercase mt-0.5">
                                    Illustration by Samuel Araya
                                </span>
                            </span>
                        </div>

                        <p className="text-[11px] leading-relaxed text-stone-800">
                            Nyarlathotep has a thousand different aspects. The
                            investigators encounter four different cults of
                            Nyarlathotep during the campaign. These cults'
                            dress, rites, and names for their god also differ.
                            The investigators must come to understand this in
                            order to understand the central design of the
                            campaign. At the beginning of each chapter, boxed
                            text summarizes the new cult's activity, cult
                            weapon, and cult characteristics, along with
                            statistics for the average male cultist.
                        </p>
                        <p className="text-[11px] leading-relaxed text-stone-800">
                            Uniformly, cult members are primitive and
                            degenerate, controlled by intelligent and
                            sophisticated priests. These stereotypes reflect the
                            respective physical and magical attacks possible to
                            them.
                        </p>
                        <div className="space-y-1 text-[11px] font-mono text-stone-800 pl-2 border-l-2 border-stone-300">
                            <div>
                                <strong>
                                    Brotherhood of the Black Pharaoh
                                </strong>{' '}
                                -- Egypt and London.
                            </div>
                            <div>
                                <strong>Cult of the Bloody Tongue</strong> --
                                Kenya and New York City.
                            </div>
                            <div>
                                <strong>Cult of the Sand Bat</strong> --
                                Australia.
                            </div>
                            <div>
                                <strong>Order of the Bloated Woman</strong> --
                                China.
                            </div>
                        </div>
                        {/* Visual Vector Symbols */}
                        <div className="grid grid-cols-3 gap-2 border-t border-stone-200 pt-3 select-none">
                            <div className="flex flex-col items-center">
                                <svg
                                    className="w-8 h-8 text-black"
                                    viewBox="0 0 40 40"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5">
                                    <path
                                        d="M20,6 C15,6 15,12 20,12 C25,12 25,6 20,6 Z"
                                        fill="currentColor"
                                    />
                                    <path d="M20,12 L20,34 M12,24 L28,24" />
                                </svg>
                                <span className="text-[7px] font-mono text-stone-500 uppercase mt-1">
                                    Egypt/London
                                </span>
                            </div>
                            <div className="flex flex-col items-center">
                                <svg
                                    className="w-8 h-8 text-black"
                                    viewBox="0 0 40 40"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5">
                                    <circle cx="20" cy="15" r="7" />
                                    <line x1="20" y1="22" x2="20" y2="34" />
                                    <line x1="14" y1="28" x2="26" y2="28" />
                                </svg>
                                <span className="text-[7px] font-mono text-stone-500 uppercase mt-1">
                                    Kenya/NYC
                                </span>
                            </div>
                            <div className="flex flex-col items-center">
                                <div className="font-serif text-sm font-black text-black"></div>
                                <span className="text-[7px] font-mono text-stone-500 uppercase mt-1">
                                    China
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4">
                    INTRODUCTION * BOOK ONE: THE SECRET NAMES OF THE CRAWLING
                    CHAOS
                </div>
            </div>

            {/* ==================== PAGE 15 ==================== */}
            <div
                id="masks-page-15"
                className="border-4 border-black bg-[#FBF9F3] p-6 md:p-12 relative shadow-lg min-h-[900px] flex flex-col justify-between"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(0,0,0,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.015) 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                }}>
                <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-l from-black/5 to-transparent"></div>

                {/* Header */}
                <div className="border-b-2 border-black pb-3 mb-6 flex justify-between items-end">
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        15
                    </span>
                    <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-black">
                        Introduction
                    </span>
                </div>

                {/* Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-grow font-serif text-xs text-stone-900 leading-relaxed text-justify">
                    <div className="space-y-4">
                        <h4 className="font-sans font-black text-[11px] text-black uppercase tracking-wider border-b border-black pb-1">
                            CHARACTERS REGISTRY (G-M)
                        </h4>
                        <div className="space-y-2 font-mono text-[10px] leading-relaxed">
                            <div>
                                <strong>Gavigan, Edward</strong> -- director of
                                the London-based Penhew Foundation and high
                                priest in the Brotherhood of the Black Pharaoh.
                            </div>
                            <div>
                                <strong>Grey, Bradley</strong> -- Erica
                                Carlyle's New York City lawyer, a partner at
                                Dunstan, Whittleby, and Grey.
                            </div>
                            <div>
                                <strong>Grogan, Jeremy</strong> -- madman
                                survivor of a cult attack in the Great Sandy
                                Desert of Australia.
                            </div>
                            <div>
                                <strong>Hakim</strong> -- in Cairo, an ordinary
                                thief who poses as a guide and then robs his
                                charges.
                            </div>
                            <div>
                                <strong>Hetep</strong> -- Omar Shakti's vicious
                                cat-demon. It appears to be an ordinary white
                                Persian long-haired cat.
                            </div>
                            <div>
                                <strong>Ho Fung</strong> -- a Shanghai
                                importer/exporter, and secret high priest of the
                                Order of the Bloated Woman. The sorcerer Carl
                                Stanford is staying with him.
                            </div>
                            <div>
                                <strong>Ho Tzu-hsi</strong> -- Ho Fong's only
                                child, she is permanently insane.
                            </div>
                            <div>
                                <strong>Huston, Dr. Robert</strong> -- once a
                                fashionable Jungian analyst in New York, Huston
                                became the eager thrall of Nyarlathotep, and now
                                leads cultists across Australia, where he has
                                revived the cult of Sand Bat.
                            </div>
                            <div>
                                <strong>Isoge Taro</strong> -- disguised as a
                                factory foreman, Isoge is a Captain in the
                                Imperial Japanese Navy, investigating rumors
                                connecting a super-weapon with Jack Brady and
                                the Chinese Communists.
                            </div>
                            <div>
                                <strong>Jermyn, Neville</strong> -- descendant
                                of Sir Wade Jermyn. Neville wants to lead the
                                investigators on a long trek into the Belgian
                                Congo to find the White City.
                            </div>
                            <div>
                                <strong>Kafour, Dr. Ali</strong> -- in Cairo,
                                the Egyptian Museum's resident expert in matters
                                occult as well as archaeological. He is an
                                accomplished linguist.
                            </div>
                            <div>
                                <strong>Kakakatak</strong> -- a member of the
                                Great Race whom Huston has physically shifted
                                into the present. This entity can easily
                                outsmart Huston, but only if the investigators
                                get its full attention.
                            </div>
                            <div>
                                <strong>Kensington, Jonah</strong> -- owner and
                                chief editor for Prospero House, a small New
                                York firm. He is Jackson Elias' publisher.
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="space-y-2 font-mono text-[10px] leading-relaxed">
                            <div>
                                <strong>Kenyatta, Johnstone</strong> -- known by
                                Sam Mariga, Kenyatta is a local black leader who
                                brings the investigators to Old Bundari. Later
                                known as Jomo Kenyatta.
                            </div>
                            <div>
                                <strong>Lin Tang-yu</strong> -- a degenerate and
                                ruthless collector determined to obtain the{' '}
                                <em>Seven Cryptical Books of Hsan</em> for
                                aesthetic reasons. He knows of the Mythos, yet
                                does nothing to stop it.
                            </div>
                            <div>
                                <strong>Li Wen-cheng</strong> -- a young
                                Christian intellectual, an expert guide to
                                Shanghai.
                            </div>
                            <div>
                                <strong>Lung Yun</strong> -- a Shanghai
                                astrologer who mistakes the investigators for
                                demons from the Celestial Court.
                            </div>
                            <div>
                                <strong>Mackenzie, Robert B.F.</strong> -- a
                                resident of Port Hedland, he sent photos of
                                ruins in the Great Sandy Desert to Anthony
                                Cowles.
                            </div>
                            <div>
                                <strong>McChum</strong> -- Real name Fergus
                                Chum. Chinese owner of the Stumbling Tiger Bar,
                                Shanghai. He knows the whereabouts of Jack
                                Brady, the significance of Ho Fong, and much
                                else.
                            </div>
                            <div>
                                <strong>Mahoney, Mickey</strong> -- London
                                friend of Jackson Elias and publisher of a
                                scurrilous tabloid, <em>The Scoop</em>.
                            </div>
                            <div>
                                <strong>Ma'muhd</strong> -- orphaned street-boy
                                in Cairo, eleven years old, an expert guide.
                            </div>
                            <div>
                                <strong>Mariga, Sam</strong> -- in Nairobi, an
                                African nationalist who can direct the
                                investigators to Johnstone Kenyatta.
                            </div>
                            <div>
                                <strong>Masters, Hypatia</strong> -- a New York
                                society girl, she is a member of the Carlyle
                                Expedition, ostensibly to make its photographic
                                record. During the campaign she is the doomed
                                living incubator for the Spawn of Nyarlathotep.
                            </div>
                            <div>
                                <strong>Mu Hsien</strong> -- an assistant to the
                                curator of the Shanghai Museum with much
                                knowledge and many contacts, among them Chu Min.
                                Jack Brady lives in a closet-like secret room in
                                Mu's humble home.
                            </div>
                            <div>
                                <strong>Mukunga</strong> -- the high priest of
                                the Bloody Tongue in New York. The temple
                                occupies the basement of Ju-Ju House.
                            </div>
                            <div>
                                <strong>M'Weru</strong> -- high priestess of the
                                Bloody Tongue, seductress of Roger Carlyle, and
                                a powerful sorceress.
                            </div>
                            <div>
                                <strong>Najir, Faraz</strong> -- a Cairene
                                dealer of antiquities known to Roger Carlyle and
                                Warren Besart.
                            </div>
                            <div>
                                <strong>Nawisha, Abdul</strong> -- proprietor of
                                the Blue Pyramid nightclub in Soho, London.
                            </div>
                            <div>
                                <strong>Nelson, Bertram "Nails"</strong> -- in
                                Nairobi, a soldier of fortune who in 1923
                                reports seeing Jack Brady of the Carlyle
                                Expedition, years after the supposed massacre.
                            </div>
                            <div>
                                <strong>Nitocris</strong> -- an evil Queen of
                                Dynastic Egypt. The Black Brotherhood attempts
                                to resurrect Nitocris, so that she in turn may
                                begin to create a world-wide organization.
                            </div>
                            <div>
                                <strong>N'Kwane, Silas</strong> -- the
                                proprietor of Ju-Ju House, New York City.
                            </div>
                            <div>
                                <strong>Nyarlathotep</strong> -- one of the
                                great Outer Gods, powerful and cunning.
                            </div>
                            <div>
                                <strong>Nyiti of El Wasta</strong> -- though
                                tragically mutilated by Mythos attacks, she and
                                her son Unba have preserved a fragment of the
                                warding symbol that capped the Red Pyramid.
                            </div>
                            <div>
                                <strong>Old Bundari</strong> -- see Bundari.
                            </div>
                            <div>
                                <strong>Penhew, Sir Aubrey</strong> -- formerly
                                the director of the Penhew Foundation in London,
                                he now works feverishly for Nyarlathotep, and is
                                crucial to Nyarlathotep's plan to open the way
                                to new Mythos influence.
                            </div>
                            <div>
                                <strong>Poole, Lt. Martin, NYPD</strong> --
                                investigator of Jackson Elias' murder. He knows
                                that in the last two years, eight other people
                                have been killed in manners similar to Elias'
                                death.
                            </div>
                            <div>
                                <strong>Randolph, Toddy</strong> -- owner of the
                                Randolph Shipping Company in Darwin and/or Port
                                Hedland. Shipper/receiver for items significant
                                to Huston and his cultists at the City of the
                                Great Race.
                            </div>
                            <div>
                                <strong>Savoyard, Jules</strong> -- captain of
                                Sir Aubrey's yacht, the <em>Dark Mistress</em>.
                            </div>
                            <div>
                                <strong>Shakti, Omar</strong> -- Egyptian
                                plantation owner and high priest of the
                                Brotherhood of the Black Pharaoh. He is never
                                far from Hetep, his cat.
                            </div>
                            <div>
                                <strong>Shipley, Bertha</strong> -- seemingly
                                Miles Shipley's mother, she is actually
                                Sspathasaa, a serpent person. The real Mrs.
                                Shipley has been eaten.
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4">
                    INTRODUCTION * BOOK ONE: THE SECRET NAMES OF THE CRAWLING
                    CHAOS
                </div>
            </div>

            {/* ==================== PAGE 16 ==================== */}
            <div
                id="masks-page-16"
                className="border-4 border-black bg-[#FBF9F3] p-6 md:p-12 relative shadow-lg min-h-[900px] flex flex-col justify-between"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(0,0,0,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.015) 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                }}>
                <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black/5 to-transparent"></div>

                {/* Header */}
                <div className="border-b-2 border-black pb-3 mb-6 flex justify-between items-end">
                    <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-black">
                        Introduction
                    </span>
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        16
                    </span>
                </div>

                {/* Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-grow font-serif text-xs text-stone-900 leading-relaxed text-justify">
                    <div className="space-y-4">
                        <h4 className="font-sans font-black text-[11px] text-black uppercase tracking-wider border-b border-black pb-1">
                            CHARACTERS REGISTRY (S-Z)
                        </h4>
                        <div className="space-y-2 font-mono text-[10px] leading-relaxed">
                            <div>
                                <strong>Shipley, Miles</strong> -- mad young
                                artist and insane visionary, now collaborating
                                with Ssathasaa the serpent person.
                            </div>
                            <div>
                                <strong>Singh, Ahja</strong> -- a Mombasan
                                importer and exporter who cooperates in moving
                                Bloody Tongue artifacts and equipment.
                            </div>
                            <div>
                                <strong>Singh, Tandoor</strong> -- Nairobi
                                tea-seller and agent of the Bloody Tongue. He
                                mounts several magical attacks against the
                                investigators.
                            </div>
                            <div>
                                <strong>
                                    Slattery, Vern, Frank, and Jacko
                                </strong>{' '}
                                -- the father and two sons, each seemingly more
                                evil than the last. They eke out a living near
                                Cuncudgerie by mining gold and robbing
                                passersby.
                            </div>
                            <div>
                                <strong>Smythe-Forbes, Natalie</strong> --
                                publisher and editor of the{' '}
                                <em>Nairobi Star</em> newspaper.
                            </div>
                            <div>
                                <strong>Sprech, Johannes</strong> --
                                archaeologist with the Clive Expedition, a
                                cipher expert, and an enthusiastic Nazi party
                                member.
                            </div>
                            <div>
                                <strong>Ssathasaa</strong> -- a serpent person
                                who has magically acquired the appearance of
                                Bertha Shipley, Miles Shipley's mother.
                            </div>
                            <div>
                                <strong>Stanford, Carl</strong> -- expert
                                sorcerer, a servant of evil for centuries,
                                presently staying in Shanghai with Ho Fong.
                            </div>
                            <div>
                                <strong>Starret, Dr. Horace</strong> -- local
                                Nairobi physician who participated in the
                                medical examination of bodies found after the
                                Carlyle Expedition massacre.
                            </div>
                            <div>
                                <strong>Stratton, Rev. Jeremy</strong> -- vicar
                                for the Church of England in Lesser-Edale,
                                Derbyshire.
                            </div>
                            <div>
                                <strong>Torvak, Lars</strong> -- drunken
                                owner-captain of the <em>Ivory Wind</em>, a
                                tramp freighter carrying cultist items to and
                                from the Far East.
                            </div>
                            <div>
                                <strong>Tumwell, Constable Hubert</strong> --
                                the entire police force for Lesser-Edale,
                                Derbyshire.
                            </div>
                            <div>
                                <strong>Vane, Sir Arthur</strong> -- his castle
                                is on the heights above Lesser-Edale, in
                                Derbyshire. He is a knight of the realm, and
                                father to Lawrence and Eloise.
                            </div>
                            <div>
                                <strong>Vane, Eloise</strong> -- daughter of Sir
                                Arthur Vane, and unfortunate heiress to the
                                Curse of the Vanes.
                            </div>
                            <div>
                                <strong>Vane, Lawrence</strong> -- the male heir
                                to the title and properties of the noble Vanes.
                            </div>
                            <div>
                                <strong>Janwillem Vanheuvelen</strong> -- Dutch
                                archaeologist stranded in Cairo. His theft of a
                                Bast cult text angers the goddess and outrages
                                her priestess.
                            </div>
                            <div>
                                <strong>Wassif, Nigel</strong> -- anglophile
                                publisher of the <em>Cairo Bulletin</em>, an
                                English language daily newspaper.
                            </div>
                            <div>
                                <strong>Winfield, Martin</strong> --
                                archaeologist, member of the Clive Expedition,
                                member of the Brotherhood of the Black Pharaoh.
                            </div>
                            <div>
                                <strong>Wycroft, Mortimer</strong> -- an
                                outfitter in Cuncudgerie, Western Australia. An
                                agent of Sand Bat, though not a cultist.
                            </div>
                            <div>
                                <strong>Yalesha</strong> -- a belly-dancer at
                                the Blue Pyramid nightclub. She loves the feel
                                of five-pound notes on her skin.
                            </div>
                            <div>
                                <strong>Zehavi, Achmed</strong> -- nazir of the
                                mosque Ibn Tulun, protector of the Girdle of
                                Nitocris. *
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="border border-stone-400 bg-white p-4 space-y-3 shadow-sm text-[11px] leading-relaxed text-stone-800">
                            <span className="font-sans font-black text-[10px] text-black uppercase tracking-widest block text-center border-b border-stone-300 pb-1">
                                PRE-CAMPAIGN HANDOUT NOTES
                            </span>
                            <p>
                                Information on the ill-fated Carlyle Expedition
                                has been widely published in the press. The
                                following articles (Nyarlathotep Papers #3
                                through 10) are a sample of the most relevant
                                stories. They should be given to the players
                                prior to the beginning of the campaign, so that
                                the investigators can digest these important
                                facts.
                            </p>
                        </div>

                        {/* Paper 3 */}
                        <div className="border-2 border-stone-800 bg-[#FAF7EF] p-4 space-y-2 shadow relative">
                            <span className="font-mono text-[8px] font-black text-stone-500 absolute top-2 right-2">
                                NYARLATHOTEP PAPERS #3
                            </span>
                            <div className="text-center font-serif font-black text-xs uppercase tracking-wider text-stone-900 border-b border-stone-400 pb-1">
                                BIG APPLE DATELINE
                            </div>
                            <p className="font-serif text-[10px] italic text-stone-800 leading-relaxed">
                                ROGER CARLYLE, the playboy whom everybody
                                knows--or knows about--is quietly leaving New
                                York tomorrow to check out the tombs of Egypt!
                                You've seen the cuties ROGER has found in the
                                nightspots. Who can doubt he'll dig up
                                someone--er, something--equally fabulous from
                                the Egyptian sands?
                                <br />
                                <span className="block font-mono text-[8px] not-italic text-stone-600 uppercase text-right mt-1">
                                    --NEW YORK PILLAR/RIPOSTE, April 4, 1919
                                </span>
                            </p>
                        </div>

                        {/* Paper 4 */}
                        <div className="border-2 border-stone-800 bg-[#FAF7EF] p-4 space-y-2 shadow relative">
                            <span className="font-mono text-[8px] font-black text-stone-500 absolute top-2 right-2">
                                NYARLATHOTEP PAPERS #4
                            </span>
                            <div className="text-center font-serif font-black text-xs uppercase tracking-wider text-stone-900 border-b border-stone-400 pb-1">
                                CARLYLE EXPEDITION EMBARKS FOR ENGLAND
                            </div>
                            <div className="grid grid-cols-2 gap-4 font-serif text-[9px] text-stone-800 leading-relaxed text-justify">
                                <div>
                                    Led by the fabulously wealthy playboy Roger
                                    Carlyle, the Carlyle Expedition departed
                                    this morning for Southampton aboard the
                                    crack British steamship{' '}
                                    <em>Imperial Standard</em>. Contrary to
                                    earlier reports, the expedition will perform
                                    researches in London under the auspices of
                                    the Penhew Foundation before continuing to
                                    Egypt next month. Readers may recall the
                                    enormous party which Mr. Carlyle, now 24,
                                    gave at the Waldorf-Astoria Hotel upon
                                    reaching his majority. Since then, scandals
                                    and indelicate behavior have become
                                    Carlyle's trademark, but he never has become
                                    tarnished in the eyes of Manhattanites.
                                    Members of the expedition have been
                                    reluctant to reveal their purpose in Egypt.
                                </div>
                                <div>
                                    <strong>OTHER EXPEDITION MEMBERS</strong>
                                    <br />
                                    Renowned Egyptologist Sir Aubrey Penhew is
                                    assistant leader of the team, and in charge
                                    of excavations.
                                    <br />
                                    Dr. Robert Huston, a fashionable 'Freudian'
                                    psychologist, accompanies the expedition to
                                    pursue parallel researches into ancient
                                    pictographs.
                                    <br />
                                    Miss Hypatia Masters, linked in the past to
                                    Carlyle, will act as photographer and
                                    archivist.
                                    <br />
                                    Mr. Jack Brady, intimate to Mr. Carlyle,
                                    accompanies the group as general factotum.
                                    <br />
                                    Additional members may be secured while in
                                    London.
                                    <span className="block font-mono text-[8px] uppercase text-right mt-2 font-bold">
                                        --NEW YORK PILLAR/RIPOSTE, April 5, 1919
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4">
                    INTRODUCTION * BOOK ONE: THE SECRET NAMES OF THE CRAWLING
                    CHAOS
                </div>
            </div>

            {/* ==================== PAGE 17 ==================== */}
            <div
                id="masks-page-17"
                className="border-4 border-black bg-[#FBF9F3] p-6 md:p-12 relative shadow-lg min-h-[900px] flex flex-col justify-between"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(0,0,0,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.015) 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                }}>
                <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-l from-black/5 to-transparent"></div>

                {/* Header */}
                <div className="border-b-2 border-black pb-3 mb-6 flex justify-between items-end">
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        17
                    </span>
                    <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-black">
                        Introduction
                    </span>
                </div>

                {/* Content - 3 columns grid for the remaining papers */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 flex-grow">
                    {/* Paper 5 */}
                    <div className="border-2 border-stone-850 bg-[#FAF6EE] p-4 space-y-2 shadow-sm relative flex flex-col justify-between">
                        <span className="font-mono text-[7px] font-bold text-stone-500 uppercase block text-right">
                            PAPERS #5
                        </span>
                        <div className="space-y-1">
                            <h5 className="font-serif font-black text-[10px] text-stone-900 uppercase tracking-tight border-b border-stone-300 pb-0.5 text-center">
                                CARLYLE DEPARTS EGYPT
                            </h5>
                            <p className="font-serif text-[9px] text-stone-800 leading-relaxed text-justify">
                                CAIRO (AP)--Sir Aubrey Penhew, temporary
                                spokesman for the Carlyle Expedition, indicated
                                Monday that the leaders are taking ship to East
                                Africa for a 'well-earned rest.' Sir Aubrey
                                debunked rumors that the expedition had
                                discovered clues to the legendary wealth of lost
                                mines of King Solomon, maintaining that the
                                party was going on safari "in respite from our
                                sandy labors." Roger Carlyle, wealthy New York
                                leader of the expedition, was unavailable for
                                comment, still suffering from his recent
                                sunstroke. Discussing that unfortunate incident,
                                local experts declared Egypt entirely too hot
                                for Anglo-Saxons at this time of year, and
                                suggested that the young American had not been
                                well-served by his democratic enthusiasm,
                                rumored to have led him to personally wield pick
                                and shovel.
                            </p>
                        </div>
                        <span className="block font-mono text-[7px] text-stone-600 uppercase text-right border-t border-stone-200 pt-1 mt-2">
                            --PILLAR/RIPOSTE, July 3, 1919
                        </span>
                    </div>

                    {/* Paper 6 */}
                    <div className="border-2 border-stone-850 bg-[#FAF6EE] p-4 space-y-2 shadow-sm relative flex flex-col justify-between">
                        <span className="font-mono text-[7px] font-bold text-stone-500 uppercase block text-right">
                            PAPERS #6
                        </span>
                        <div className="space-y-1">
                            <h5 className="font-serif font-black text-[10px] text-stone-900 uppercase tracking-tight border-b border-stone-300 pb-0.5 text-center">
                                IMPORTANT VISITORS
                            </h5>
                            <p className="font-serif text-[9px] text-stone-800 leading-relaxed text-justify">
                                MOMBASA (Reuters)--Leading members of an
                                American archaeological expedition arrived here
                                on holiday from digs in Egypt's Nile Valley. Our
                                Under-Secretary, Mr. Royston Whittingdon, held a
                                welcoming dinner for them at Collingswood House,
                                where the wit of Sir Aubrey Penhew, expedition
                                co-leader, was much in evidence. Accompanying
                                Sir Aubrey are two Americans, youthful financier
                                Roger Carlyle and medical doctor Robert Huston.
                                The party leaves inland tomorrow, for Nairobi
                                and hunting.
                            </p>
                        </div>
                        <span className="block font-mono text-[7px] text-stone-600 uppercase text-right border-t border-stone-200 pt-1 mt-2">
                            --PILLAR/RIPOSTE, July 24, 1919
                        </span>
                    </div>

                    {/* Paper 7 */}
                    <div className="border-2 border-stone-850 bg-[#FAF6EE] p-4 space-y-2 shadow-sm relative flex flex-col justify-between">
                        <span className="font-mono text-[7px] font-bold text-stone-500 uppercase block text-right">
                            PAPERS #7
                        </span>
                        <div className="space-y-1">
                            <h5 className="font-serif font-black text-[10px] text-stone-900 uppercase tracking-tight border-b border-stone-300 pb-0.5 text-center">
                                CARLYLE EXPEDITION LOST
                            </h5>
                            <p className="font-serif text-[9px] text-stone-800 leading-relaxed text-justify">
                                MOMBASA (Reuters)--Uplands police
                                representatives today asked for public
                                assistance concerning the disappearance of the
                                Carlyle Expedition. No word of the party has
                                been received in nearly two months. The group
                                includes wealthy playboy Roger Carlyle and three
                                other American citizens, as well as respected
                                Egyptologist Sir Aubrey Penhew of the United
                                Kingdom. The expedition left Nairobi on August
                                3, ostensibly on camera safari, but rumor
                                insisted that they actually were after legendary
                                Biblical treasures. Carlyle and his party
                                reportedly intended to explore portions of the
                                Great Rift Valley, to the northwest of Nairobi.
                            </p>
                        </div>
                        <span className="block font-mono text-[7px] text-stone-600 uppercase text-right border-t border-stone-200 pt-1 mt-2">
                            --PILLAR/RIPOSTE, Oct. 15, 1919
                        </span>
                    </div>

                    {/* Paper 8 */}
                    <div className="border-2 border-stone-850 bg-[#FAF6EE] p-4 space-y-2 shadow-sm relative flex flex-col justify-between">
                        <span className="font-mono text-[7px] font-bold text-stone-500 uppercase block text-right">
                            PAPERS #8
                        </span>
                        <div className="space-y-1">
                            <h5 className="font-serif font-black text-[10px] text-stone-900 uppercase tracking-tight border-b border-stone-300 pb-0.5 text-center">
                                ERICA CARLYLE IN AFRICA
                            </h5>
                            <p className="font-serif text-[9px] text-stone-800 leading-relaxed text-justify">
                                MOMBASA (Reuters)--In response to clues, Miss
                                Erica Carlyle, sister to the American leader of
                                the lost Carlyle Expedition, arrived in port
                                today aboard the Egyptian vessel{' '}
                                <em>Fount of Life</em>. Several Kikuyu-villager
                                reports recently have been received concerning
                                the putative massacre of unnamed whites near
                                Aberdare Forest. Miss Carlyle declared her
                                intention to find her brother, regardless of the
                                effort needed. She brought with her the nucleus
                                of a large expedition. Detailing agents to
                                coordinate supply and other activities with
                                Colony representatives, Miss Carlyle and the
                                remainder of her party depart for Nairobi
                                tomorrow.
                            </p>
                        </div>
                        <span className="block font-mono text-[7px] text-stone-600 uppercase text-right border-t border-stone-200 pt-1 mt-2">
                            --PILLAR/RIPOSTE, March 11, 1920
                        </span>
                    </div>

                    {/* Paper 9 */}
                    <div className="border-2 border-stone-850 bg-[#FAF6EE] p-4 space-y-2 shadow-sm relative flex flex-col justify-between">
                        <span className="font-mono text-[7px] font-bold text-stone-500 uppercase block text-right">
                            PAPERS #9
                        </span>
                        <div className="space-y-1">
                            <h5 className="font-serif font-black text-[10px] text-stone-900 uppercase tracking-tight border-b border-stone-300 pb-0.5 text-center">
                                CARLYLE MASSACRE CONFIRMED
                            </h5>
                            <p className="font-serif text-[9px] text-stone-800 leading-relaxed text-justify">
                                NAIROBI (Reuters)--The massacre of the
                                long-missing Carlyle expedition was confirmed
                                today by district police representatives. Roger
                                Carlyle, New York's rollicking playboy, is
                                counted among the missing. Authorities blame
                                hostile Nandi tribesmen for the shocking
                                murders. Remains of at least two dozen
                                expedition members and bearers are thought found
                                in several concealed grave sites. Erica Carlyle,
                                Roger Carlyle's sister and apparent heiress to
                                the Carlyle family fortune, led the dangerous
                                search for her brother and his party. She
                                credited Kikuyu tribesmen for the discovery,
                                though police actually found the site.
                            </p>
                        </div>
                        <span className="block font-mono text-[7px] text-stone-600 uppercase text-right border-t border-stone-200 pt-1 mt-2">
                            --PILLAR/RIPOSTE, May 24, 1920
                        </span>
                    </div>

                    {/* Paper 10 */}
                    <div className="border-2 border-stone-850 bg-[#FAF6EE] p-4 space-y-2 shadow-sm relative flex flex-col justify-between">
                        <span className="font-mono text-[7px] font-bold text-stone-500 uppercase block text-right">
                            PAPERS #10
                        </span>
                        <div className="space-y-1">
                            <h5 className="font-serif font-black text-[10px] text-stone-900 uppercase tracking-tight border-b border-stone-300 pb-0.5 text-center">
                                MURDERERS HANGED
                            </h5>
                            <p className="font-serif text-[9px] text-stone-800 leading-relaxed text-justify">
                                NAIROBI (Reuters)--Five Nandi tribesmen,
                                convicted ringleaders of the vicious Carlyle
                                Expedition massacre, were executed this morning
                                after a short, expertly-conducted trial. To the
                                end, the tribesmen steadfastly refused to reveal
                                where they had hidden the bodies of the white
                                leaders of the expedition. Mr. Harvis, acting
                                for the Colony, cleverly implied throughout the
                                trial that the massacre was racial in
                                motivation, and that the fair-skinned victims
                                were taken to a secret location, there to suffer
                                the most savage treatment.
                            </p>
                        </div>
                        <span className="block font-mono text-[7px] text-stone-600 uppercase text-right border-t border-stone-200 pt-1 mt-2">
                            --PILLAR/RIPOSTE, June 19, 1920
                        </span>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4">
                    INTRODUCTION * BOOK ONE: THE SECRET NAMES OF THE CRAWLING
                    CHAOS
                </div>
            </div>
        </div>
    )
}
