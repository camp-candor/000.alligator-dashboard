import React from 'react'

export default function HandoutsPart2() {
    return (
        <div id="masks-handouts-part2" className="space-y-12">
            {/* ==================== HANDOUTS PAGE 215 ==================== */}
            <div
                id="handouts-page-215"
                className="border-4 border-black bg-[#FBF9F3] p-6 md:p-12 relative shadow-lg flex flex-col justify-between"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(0,0,0,0.012) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.012) 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                }}>
                <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black/5 to-transparent"></div>

                {/* Header */}
                <div className="border-b-2 border-black pb-3 mb-6 flex justify-between items-end">
                    <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-stone-900">
                        Handouts
                    </span>
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        215
                    </span>
                </div>

                {/* Page Content */}
                <div className="space-y-8 flex-grow">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                        {/* NP #16 */}
                        <div className="border border-stone-400 bg-white p-6 relative shadow-md font-serif text-[11px] leading-relaxed">
                            <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[8px] px-2 py-0.5 uppercase tracking-widest font-bold">
                                NP #16
                            </div>
                            <div className="space-y-4 p-2">
                                <div className="flex justify-between items-center border-b border-stone-200 pb-2">
                                    <div className="font-sans font-black text-[9px] text-stone-850 uppercase tracking-wider">
                                        HARVARD UNIVERSITY LIBRARY
                                    </div>
                                    <div className="text-[9px] font-mono text-stone-500">
                                        Nov. 7, 1924
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <p>Mr. Jackson Elias</p>
                                    <p>c/o Prospero House Publishers</p>
                                    <p>Lexington Avenue, New York City</p>
                                </div>

                                <div className="space-y-2 text-justify">
                                    <p>Dear Mr. Elias,</p>
                                    <p className="indent-4">
                                        The book about which you inquired is no
                                        longer in our collection. The
                                        information you seek may be found here
                                        in other volumes. If you will contact me
                                        upon arrival, I will be most happy to
                                        further assist you.
                                    </p>
                                </div>

                                <div className="pt-4 text-right space-y-1">
                                    <p>As Always,</p>
                                    <p className="font-black italic text-stone-950 text-xs">
                                        Miriam Atwright
                                    </p>
                                    <p className="text-[9px] font-mono text-stone-500">
                                        Miriam Atwright, Curator of Rare
                                        Manuscripts
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* NP #19 */}
                        <div className="border border-stone-400 bg-[#FCFAF5] p-6 relative shadow-md font-serif text-[11px] leading-relaxed flex flex-col justify-between">
                            <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[8px] px-2 py-0.5 uppercase tracking-widest font-bold">
                                NP #19
                            </div>
                            <div className="space-y-4">
                                <h4 className="font-sans font-black text-[10px] uppercase tracking-wider text-black border-b border-stone-300 pb-1">
                                    Life as a God -- Diary of Montgomery
                                    Crompton
                                </h4>
                                <div className="bg-[#FAF8F2] border-l-4 border-red-700 p-4 shadow-inner space-y-2 text-stone-950 italic text-justify text-[10.5px]">
                                    <p>
                                        "Its angles were magnificent, and most
                                        strange; by their hideous beauty I was
                                        enraptured and enthralled, and I thought
                                        myself of the daylight fools who
                                        adjudged the housing of this room as
                                        mistaken. I laughed for the glory they
                                        missed."
                                    </p>
                                    <p>
                                        "When the six lights lit and the great
                                        words said, then He came, in all the
                                        grace and splendour of the Higher
                                        Planes, and I longed to sever my veins
                                        so that my life might flow into his
                                        being, and make part of me a god!"
                                    </p>
                                </div>
                                <div className="text-[9px] text-stone-500 font-mono uppercase tracking-wider text-right">
                                    -- Excerpt recovered from burnt chest
                                    archives
                                </div>
                            </div>
                        </div>

                        {/* NP #20 */}
                        <div className="border border-stone-400 bg-white p-6 relative shadow-md font-serif text-[11px] leading-relaxed">
                            <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[8px] px-2 py-0.5 uppercase tracking-widest font-bold">
                                NP #20
                            </div>
                            <div className="space-y-4">
                                <div className="flex justify-between font-mono text-[9px] text-stone-600 border-b border-stone-200 pb-1">
                                    <span>Nairobi Office</span>
                                    <span>August 8, 1924</span>
                                </div>
                                <div
                                    className="space-y-2 text-stone-950 italic"
                                    style={{ fontFamily: 'Georgia, serif' }}>
                                    <p>Dear Jonah,</p>
                                    <p className="indent-4 text-justify">
                                        Big news! There is a possibility that
                                        not all of the members of the Carlyle
                                        Expedition died. I have a lead. Though
                                        the authorities here deny the cult
                                        angle, the natives sing a different
                                        tune. You wouldn't believe the stories!
                                        Some juicy notes coming your way!
                                    </p>
                                    <p className="indent-4 text-justify">
                                        This one may make us all rich!
                                    </p>
                                </div>
                                <div
                                    className="text-right space-y-1 text-stone-950 font-bold"
                                    style={{ fontFamily: 'Georgia, serif' }}>
                                    <p>Blood and kisses,</p>
                                    <p className="text-xs italic">J.</p>
                                    <p className="text-[9px] font-mono text-stone-500 font-bold">
                                        P.S. I'll need advance money to follow
                                        this one up. More later.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* NP #22 */}
                        <div className="border border-stone-400 bg-[#FAF9F5] p-6 relative shadow-md font-serif">
                            <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[8px] px-2 py-0.5 uppercase tracking-widest font-bold">
                                NP #22
                            </div>
                            <div className="space-y-3 p-4 bg-[#FAF7EF] border border-dashed border-stone-300 shadow-inner rounded-md">
                                <span className="font-mono text-[9px] text-red-700 font-bold block uppercase tracking-wider">
                                    [!] JACKSON ELIAS' SCRAWLED NOTES --
                                    HANDWRITTEN
                                </span>
                                <div className="text-[10px] text-stone-900 leading-relaxed font-serif italic text-justify whitespace-pre-line space-y-1">
                                    Many names, many forms, but all the same and
                                    towards one end -- need help -- Too big, too
                                    ghostly, those dreams, -- Dreams like
                                    Carlyle's -- those in psychol-analyst's
                                    files -- all of them cooked with it! They'll
                                    open the gate. Why? -- so the power and the
                                    drug is real. They -- many threads beginning
                                    -- The dirty one in Carlyle's safe -- Coming
                                    for me. Will the screen protect? -- the
                                    things with wings make most fall and make
                                    reckless balance. Who'd I scream for them?
                                    No! Let's scream Together
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4 mt-6">
                    BOOK FOUR: THE PAPERS * HANDOUT COMPILATION
                </div>
            </div>

            {/* ==================== HANDOUTS PAGE 216 ==================== */}
            <div
                id="handouts-page-216"
                className="border-4 border-black bg-[#FBF9F3] p-6 md:p-12 relative shadow-lg flex flex-col justify-between">
                <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black/5 to-transparent"></div>

                {/* Header */}
                <div className="border-b-2 border-black pb-3 mb-6 flex justify-between items-end">
                    <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-stone-900">
                        Handouts
                    </span>
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        216
                    </span>
                </div>

                {/* Page Content */}
                <div className="space-y-8 flex-grow">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                        {/* NP #24 */}
                        <div className="border border-stone-400 bg-white p-5 relative shadow-md lg:col-span-2 font-serif text-[11px] leading-relaxed text-stone-900">
                            <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[8px] px-2 py-0.5 uppercase tracking-widest font-bold">
                                NP #24
                            </div>
                            <div className="space-y-4">
                                <div className="border-b border-black pb-1.5 flex justify-between items-end">
                                    <h3 className="font-sans font-black text-xs uppercase tracking-wider text-black">
                                        Dr. Robert Huston -- Psychotherapy Case
                                        Files
                                    </h3>
                                    <span className="font-mono text-[9px] text-stone-600 font-bold">
                                        Subject: Roger V. W. Carlyle
                                    </span>
                                </div>

                                <div className="space-y-3 text-justify">
                                    <div className="bg-stone-50 p-2 border-l-2 border-stone-500 font-mono text-[9.5px] text-stone-800">
                                        <strong>
                                            First Meeting Jan. 11, 1918
                                        </strong>{' '}
                                        | Reference: Erica Carlyle | Closest
                                        Relative: Erica Carlyle
                                    </div>
                                    <p>
                                        At his sister's insistence, Mr. Roger
                                        Vane Worthington Carlyle visited me this
                                        morning. He deprecates the importance of
                                        his state of mind, but concedes that he
                                        has had some trouble sleeping due to a
                                        recurring dream in which he hears a
                                        distant voice calling his name.
                                        (Interestingly the voice uses Mr.
                                        Carlyle's second given name, Vane, by
                                        which Mr. Carlyle admits he always
                                        thinks of himself.) Carlyle moves
                                        towards the voice, and has to struggle
                                        through a web-like mist in which the
                                        caller is understood to stand.
                                    </p>
                                    <p>
                                        The caller is a man--tall, gaunt, dark.
                                        An inverted ankh blazes in his forehead.
                                        Following the Egyptian theme (C. has had
                                        no conscious interest in things
                                        Egyptian, he says), the man extends his
                                        hands to C., his palms held upward.
                                        Pictured on his left palm C. discovers
                                        his own face; on the right palm C. sees
                                        an unusual, asymmetric pyramid.
                                    </p>
                                    <p>
                                        The caller then brings his hands
                                        together, and C. feels himself float off
                                        the ground into space. He halts before
                                        an assemblage of monstrous figures,
                                        figures of humans with animal limbs,
                                        with fangs and talons, or of no
                                        particular shape at all. All of them
                                        circle a pulsating ball of yellow
                                        energy, which C. recognizes as another
                                        aspect of the calling man. The ball
                                        draws him in; he becomes part of it, and
                                        sees through eyes not his own. A great
                                        triangle appears in the void, asymmetric
                                        in the same fashion as the vision of the
                                        pyramid. C. then hears the caller say,
                                        'And become with me a god.' As millions
                                        of odd shapes and forms rush into the
                                        triangle, C. wakes.
                                    </p>
                                    <p>
                                        C. does not consider this dream a
                                        nightmare, although it upsets his sleep.
                                        He says that he revels in it and that it
                                        is a genuine calling, although my strong
                                        impression is that he actually is
                                        undecided about it. An inability to
                                        choose seems to characterize much of his
                                        life.
                                    </p>
                                    <p className="text-red-800 font-bold border-t border-stone-200 pt-2">
                                        <strong>September 18, 1918.</strong> He
                                        calls her M'Weru, Anastasia, and My
                                        Priestess. He is obsessive about her, as
                                        well he might be--exterior devotion is
                                        certainly one way to ease the tensions
                                        of megalomaniacal contradictions. She is
                                        certainly a rival to my authority.
                                    </p>
                                    <p className="text-red-800 font-bold border-t border-stone-200 pt-2">
                                        <strong>December 3, 1918.</strong> If I
                                        do not go C. threatens exposure. If I do
                                        go, all pretense of analysis surely will
                                        be lost. What then will be my role?
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* NP #28 & NP #30 */}
                        <div className="space-y-6 lg:col-span-1 flex flex-col justify-between">
                            {/* NP #28 */}
                            <div className="border border-stone-400 bg-white p-5 relative shadow-md font-serif text-[10.5px] leading-relaxed flex-grow">
                                <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[8px] px-2 py-0.5 uppercase tracking-widest font-bold">
                                    NP #28
                                </div>
                                <div className="space-y-3">
                                    <h4 className="font-sans font-black text-[10px] uppercase tracking-wider text-black border-b border-stone-300 pb-1">
                                        "IT ALMOST HAD ME!"
                                    </h4>
                                    <p className="font-mono text-[9px] text-stone-500 uppercase tracking-widest">
                                        By Alan Groot, Victim
                                    </p>
                                    <p className="text-stone-900 italic text-justify shadow-inner bg-stone-50 p-3 border border-stone-200 rounded">
                                        "It was like turning suddenly, knowing
                                        something was there, only to find
                                        nothing -- a nothing possessing hideous
                                        life! The dank water smell of the
                                        cloying fog was replaced by a foul scent
                                        of smouldering hair which somehow
                                        reached out and filled my lungs, driving
                                        itself deep into my body. I began to
                                        choke. It meant to kill me. I cannot
                                        describe the terrible feeling of
                                        invasion by those foggy tendrils. And
                                        still I could see nothing!"
                                    </p>
                                    <p className="text-[9px] text-stone-600 italic">
                                        -- excerpt from longer article
                                        ghost-written by Mickey Mahoney months
                                        before the investigators arrive.
                                    </p>
                                </div>
                            </div>

                            {/* NP #30 */}
                            <div className="border border-stone-400 bg-[#FCFAF5] p-5 relative shadow-md font-serif text-[11px] leading-relaxed">
                                <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[8px] px-2 py-0.5 uppercase tracking-widest font-bold">
                                    NP #30
                                </div>
                                <div className="space-y-3">
                                    <span className="font-sans font-bold text-[9px] text-stone-500 uppercase block border-b border-stone-200 pb-0.5">
                                        Sir Aubrey's Note to Omar Shakti
                                    </span>
                                    <div
                                        className="p-3 bg-white border border-stone-300 shadow-inner rounded italic text-stone-950"
                                        style={{
                                            fontFamily: 'Georgia, serif',
                                        }}>
                                        <p>My Dear Omar,</p>
                                        <p className="indent-4 py-2">
                                            The scarab is magnificent. If the
                                            matching pieces could find, I would
                                            be most appreciative.
                                        </p>
                                        <p className="text-right font-bold mt-2">
                                            A.P.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4 mt-6">
                    BOOK FOUR: THE PAPERS * HANDOUT COMPILATION
                </div>
            </div>

            {/* ==================== HANDOUTS PAGE 217 ==================== */}
            <div
                id="handouts-page-217"
                className="border-4 border-black bg-[#FBF9F3] p-6 md:p-12 relative shadow-lg flex flex-col justify-between">
                <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black/5 to-transparent"></div>

                {/* Header */}
                <div className="border-b-2 border-black pb-3 mb-6 flex justify-between items-end">
                    <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-stone-900">
                        Handouts
                    </span>
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        217
                    </span>
                </div>

                {/* Page Content */}
                <div className="space-y-8 flex-grow">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                        {/* NP #25 */}
                        <div className="border border-stone-400 bg-white p-6 relative shadow-md font-serif text-[10.5px] leading-relaxed text-stone-900">
                            <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[8px] px-2 py-0.5 uppercase tracking-widest font-bold">
                                NP #25
                            </div>
                            <div className="space-y-4">
                                <div className="border-b border-black pb-1.5 text-center font-sans font-black text-[9px] tracking-widest text-stone-600 uppercase">
                                    THE SCOOP * LOCAL CRITIQUE
                                </div>
                                <h3 className="font-black text-xs uppercase tracking-tight text-center">
                                    Shocking Canvases Bring Recognition
                                </h3>
                                <h4 className="font-sans font-bold text-[9px] text-stone-800 text-center uppercase tracking-wide">
                                    Local Artist's Monstrous Scenes Mock
                                    'Surrealists'
                                </h4>

                                <div className="space-y-3 text-justify text-stone-950">
                                    <p>
                                        <strong>NOW COLLECTORS CAN BUY</strong>{' '}
                                        savage scenes which rival or surpass the
                                        worst nightmares of the Great War, but
                                        which are far more exotic than that grim
                                        business.
                                    </p>
                                    <p>
                                        London artist Mr. Miles Shipley's work
                                        is being sought out by collectors, who
                                        have paid up to GBP 300 for individual
                                        paintings.
                                    </p>
                                    <p>
                                        This correspondent has seen dozens of
                                        the works of artist Miles Shipley, and
                                        finds them repulsive beyond belief.
                                        Maidens ravished, monsters ripping out a
                                        man's innards, shadowy grotesque
                                        landscapes, and faces grimacing in
                                        horror represent only a fraction of
                                        Shipley's work.
                                    </p>
                                    <p className="font-bold">
                                        Withal their repellent content, these
                                        works are conceived and executed with
                                        uncanny verisimilitude, almost as though
                                        the artist had worked from photographs
                                        of alien places surely never on this
                                        Earth!
                                    </p>
                                    <p>
                                        The artist reportedly is in contact with
                                        'other dimensions' in which powerful
                                        beings exist, and says he merely renders
                                        visible his visions. Mr. Shipley is a
                                        working-class man without formal
                                        artistic training, who has nonetheless
                                        made good where thousands have failed.
                                    </p>
                                    <p className="italic text-stone-700">
                                        Art critics say that Shipley provides an
                                        English answer to the Continental
                                        artistic movement of 'surrealism,' whose
                                        controversial practitioners have still
                                        to convince John Bull that the way in
                                        which a thing is painted is more
                                        important than what is painted. A tip of
                                        the hat to Miles Shipley for exposing
                                        those frauds!
                                    </p>
                                </div>
                                <div className="text-right text-[8px] font-mono text-stone-400 border-t border-stone-200 pt-2">
                                    -- THE SCOOP, LONDON
                                </div>
                            </div>
                        </div>

                        {/* NP #26 & NP #35 */}
                        <div className="space-y-6">
                            {/* NP #26 */}
                            <div className="border border-stone-400 bg-white p-6 relative shadow-md font-serif text-[10.5px] leading-relaxed text-stone-900">
                                <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[8px] px-2 py-0.5 uppercase tracking-widest font-bold">
                                    NP #26
                                </div>
                                <div className="space-y-3">
                                    <div className="border-b border-black pb-1 text-center font-sans font-black text-[9px] text-stone-650 uppercase">
                                        THE SCOOP * MIDLANDS CRIME BULLETIN
                                    </div>
                                    <h3 className="font-black text-xs uppercase tracking-tight text-center text-red-700">
                                        POLICE BAFFLED BY MONSTROUS MURDERS!
                                    </h3>
                                    <h4 className="font-sans font-bold text-[9px] text-stone-800 text-center uppercase tracking-wide">
                                        Inhuman Killer Shot But Still Alive?
                                    </h4>
                                    <div className="space-y-2 text-justify text-stone-950">
                                        <p>
                                            <strong>
                                                VALLEY OF THE DERWENT RESIDENTS
                                            </strong>
                                            , shocked several months ago by two
                                            murders and a serious assault on a
                                            third victim, are still without
                                            explanation or perpetrator of the
                                            dreadful attacks.
                                        </p>
                                        <p>
                                            At that time, Lesser-Edale farmer
                                            George Osgood and resident Miss
                                            Lydia Perkins were torn to shreds in
                                            apparently-unrelated murders on
                                            consecutive nights. On the third
                                            night, wheelwright Harold Short was
                                            nearly killed but managed to drive
                                            off a grisly creature which he swore
                                            to be man-like but not human.
                                        </p>
                                        <p className="font-bold text-red-800 bg-red-50 p-2 border border-red-200 rounded">
                                            Constable Tumwell, also of
                                            Lesser-Edale, believes that he shot
                                            and killed the beast on the night Mr
                                            Short was attacked. Other residents
                                            of the region have claimed to have
                                            seen the thing since. Lesser-Edale
                                            endures to this hour the bizarre
                                            wailings of the beast on nights near
                                            the full moon.
                                        </p>
                                        <p className="italic text-stone-700">
                                            Readers of The Scoop are reminded of
                                            their esteemed journal's
                                            long-standing Danger Protocols, and
                                            are advised that the picturesque
                                            cloughs surrounding The Peak have
                                            been declared by The Scoop to be a
                                            Zone of High Danger! Residents of
                                            the Midlands are advised to remain
                                            indoors at night, and to report all
                                            mysterious happenings to the police
                                            and to The Scoop.
                                        </p>
                                    </div>
                                    <div className="text-right text-[8px] font-mono text-stone-400 border-t border-stone-200 pt-2">
                                        -- THE SCOOP, LONDON
                                    </div>
                                </div>
                            </div>

                            {/* NP #35 */}
                            <div className="border border-stone-400 bg-amber-50/10 p-5 relative shadow-md font-serif text-[11px] leading-relaxed">
                                <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[8px] px-2 py-0.5 uppercase tracking-widest font-bold">
                                    NP #35
                                </div>
                                <div className="space-y-3">
                                    <span className="font-sans font-black text-[9.5px] text-red-700 block uppercase tracking-wider border-b border-stone-200 pb-0.5">
                                        PROPHECY TRANSLATION -- THE CTHAAT
                                        AQUADINGEN
                                    </span>
                                    <p className="font-mono text-[9px] text-stone-500 uppercase">
                                        Translated from the ancient Hindi
                                        version:
                                    </p>
                                    <p className="italic text-stone-950 bg-stone-50 border-l-4 border-black p-3 text-justify shadow-inner">
                                        "And then shall the gate be opened, as
                                        the sun is blotted out. Thus the Small
                                        Crawler will awaken those who dwell
                                        beyond and bring them. The sea shall
                                        swallow them and spit them up and the
                                        leopard shall eat of the flesh in
                                        Rudraprayag in the Spring."
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4 mt-6">
                    BOOK FOUR: THE PAPERS * HANDOUT COMPILATION
                </div>
            </div>

            {/* ==================== HANDOUTS PAGE 218 ==================== */}
            <div
                id="handouts-page-218"
                className="border-4 border-black bg-[#FBF9F3] p-6 md:p-12 relative shadow-lg flex flex-col justify-between">
                <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black/5 to-transparent"></div>

                {/* Header */}
                <div className="border-b-2 border-black pb-3 mb-6 flex justify-between items-end">
                    <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-stone-900">
                        Handouts
                    </span>
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        218
                    </span>
                </div>

                {/* Page Content */}
                <div className="space-y-8 flex-grow">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                        {/* Left Column: Articles & Symbols */}
                        <div className="space-y-6">
                            {/* NP #27 */}
                            <div className="border border-stone-400 bg-white p-5 relative shadow-md font-serif text-[10.5px] leading-relaxed text-stone-900">
                                <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[8px] px-2 py-0.5 uppercase tracking-widest font-bold">
                                    NP #27
                                </div>
                                <div className="space-y-2">
                                    <div className="border-b border-black pb-1 text-center font-sans font-black text-[9px] text-stone-600 uppercase">
                                        THE SCOOP * LONDON DAILY REPORT
                                    </div>
                                    <h3 className="font-black text-xs uppercase tracking-tight text-center text-red-700">
                                        SLAUGHTER CONTINUES! Scoop Offers
                                        Reward!
                                    </h3>
                                    <p className="text-justify text-stone-950">
                                        <strong>
                                            AN UNIDENTIFIED FOREIGNER
                                        </strong>{' '}
                                        was found floating in the Thames this
                                        Tuesday, the 24th victim in a series of
                                        bizarre slayings.
                                    </p>
                                    <p className="text-justify">
                                        Though Inspector James Barrington of the
                                        Yard had no immediate comment, sources
                                        exclusive to The Scoop agreed that the
                                        victim had been beaten severely by one
                                        or more assailants, and then stabbed
                                        through the heart.
                                    </p>
                                    <p className="text-justify italic">
                                        This series of murders has continued
                                        over the space of three years, to the
                                        bafflement of our faithful
                                        Metropolitans. Must we hope that Mr.
                                        Sherlock Holmes, though reported by Mr.
                                        Doyle to be in retirement, will one last
                                        time rise to the defense of our majestic
                                        isles?
                                    </p>
                                    <p className="text-justify text-red-800 font-bold">
                                        Readers of The Scoop are reminded that
                                        this esteemed journal has a standing
                                        reward for information leading to the
                                        apprehension and conviction of the
                                        perpetrators, in an amount now risen to
                                        GBP 24 with the latest death. Be on
                                        guard!
                                    </p>
                                </div>
                            </div>

                            {/* NP #32 */}
                            <div className="border border-stone-400 bg-white p-5 relative shadow-md font-serif text-[10.5px] leading-relaxed text-stone-900">
                                <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[8px] px-2 py-0.5 uppercase tracking-widest font-bold">
                                    NP #32
                                </div>
                                <div className="space-y-2">
                                    <div className="border-b border-stone-200 pb-1 text-center font-sans font-bold text-[8.5px] text-stone-500 uppercase">
                                        CAIRO BULLETIN * ARCHAEOLOGICAL ACCIDENT
                                    </div>
                                    <h3 className="font-black text-xs uppercase tracking-tight text-center">
                                        Tragedy at the Mosque of Tulun
                                    </h3>
                                    <p className="text-justify">
                                        Six of Ibn Tulun's most respected
                                        scholars died last night in the collapse
                                        of the ceiling of their study room. The
                                        cause of these tragic deaths is being
                                        investigated.
                                    </p>
                                    <p className="text-justify font-bold text-red-800">
                                        Still missing, but presumed dead, is
                                        Nessim Efti. The nazir of Ibn Tulun,
                                        Achmed Zehavi, survived, but was taken
                                        to hospital in shock.
                                    </p>
                                    <p className="text-justify text-stone-700 italic">
                                        The collapse occurred in a building
                                        adjacent to Ibn Tulun itself; the
                                        historic structure is undamaged.
                                    </p>
                                </div>
                            </div>

                            {/* NP #33 */}
                            <div className="border border-stone-400 bg-[#FCFAF5] p-5 relative shadow-md text-center">
                                <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[8px] px-2 py-0.5 uppercase tracking-widest font-bold">
                                    NP #33
                                </div>
                                <div className="space-y-3 font-sans">
                                    <h4 className="font-black text-[10px] uppercase tracking-wider text-black border-b border-stone-300 pb-1 text-left">
                                        Brotherhood of the Black Pharaoh Symbol
                                    </h4>
                                    <div className="w-20 h-20 bg-stone-100 rounded-full mx-auto flex items-center justify-center border-2 border-stone-900 shadow-sm font-mono text-3xl font-black"></div>
                                    <p className="font-serif text-[10px] text-stone-700 text-justify italic px-3">
                                        "A stylized, ancient Egyptian symbol
                                        representing the Eye of Nitocris or the
                                        Black Pharaoh: curved lashes matching a
                                        protective horizontal curve, terminating
                                        in a coiled spiral at the bottom right."
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: MacWhirr's Journal (NP #36) */}
                        <div className="border border-stone-400 bg-white p-6 relative shadow-md font-serif text-[11px] leading-relaxed text-stone-900">
                            <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[8px] px-2 py-0.5 uppercase tracking-widest font-bold">
                                NP #36
                            </div>
                            <div className="space-y-4">
                                <h3 className="font-sans font-black text-xs uppercase tracking-wider text-black border-b border-black pb-1.5">
                                    Arthur MacWhirr -- Journal Excerpts
                                    (Australia)
                                </h3>

                                <div className="space-y-4 text-justify">
                                    <div className="border-l-2 border-stone-600 pl-4 space-y-2">
                                        <p className="font-bold">Mar. 7</p>
                                        <p className="italic text-stone-850">
                                            "Jock Kuburaga says that abos are
                                            following us. Most unusual if true.
                                            Primitives have every reason to fear
                                            guns--and our bush ranger
                                            predilection for using them. In the
                                            past, I have always known them to
                                            head the other way as soon as they
                                            sight white men."
                                        </p>
                                    </div>

                                    <div className="border-l-2 border-stone-600 pl-4 space-y-2">
                                        <p className="font-bold">Mar. 21</p>
                                        <p className="italic text-stone-850">
                                            "We are about equally distant from
                                            Joanna Spring and Separation Well,
                                            east of an awful line of dry lakes.
                                            The heat is terrible. Our hopes are
                                            low--there is nothing here,
                                            certainly not quartz reefs! L.'s
                                            notations are in systematic error.
                                            He is a complete duffer as a
                                            surveyor."
                                        </p>
                                        <p className="italic text-stone-850 font-bold text-red-800">
                                            "Today we sighted several enormous
                                            birds flying lazily far above us.
                                            How did they get here, and where can
                                            they be going?"
                                        </p>
                                    </div>

                                    <div className="border-l-2 border-stone-600 pl-4 space-y-2">
                                        <p className="font-bold">Mar. 22</p>
                                        <p className="italic text-stone-850">
                                            "At about noon today we found Jock,
                                            partly buried in a gully. His body
                                            was scoured and covered with
                                            hundreds of small punctures, as
                                            though somebody had sandblasted him.
                                            We buried him, of course. I shall
                                            miss his counsel, and he was an
                                            excellent hand with the camels."
                                        </p>
                                    </div>

                                    <div className="border-l-2 border-stone-600 pl-4 space-y-2">
                                        <p className="font-bold">Mar. 23</p>
                                        <p className="italic text-stone-850">
                                            "We have discovered what appears to
                                            be remnants of an ancient city,
                                            rising from the shifting sands! I
                                            believe I have secured several good
                                            photographs of this amazing find,
                                            though the heat has ruined all but
                                            six of my photographic plates. By
                                            the pitting of the stone, the blocks
                                            and pillars appear to be more than
                                            10,000 years old! Incredible!"
                                        </p>
                                    </div>

                                    <div className="border-l-2 border-stone-600 pl-4 space-y-2">
                                        <p className="font-bold">Mar. 24</p>
                                        <p className="italic text-stone-850">
                                            "Four camels killed in the attack
                                            last night. I saw at least two abos,
                                            and more must have been skulking out
                                            there. I'm sure I hit one. That ends
                                            this trip--we'll have to head back
                                            to Cuncudgerie and report this
                                            incident."
                                        </p>
                                        <p className="italic text-stone-950 font-bold border-t border-dashed border-stone-300 pt-2">
                                            "More than men were out there last
                                            night. I saw shapes much bigger than
                                            men during the attack. My evidence
                                            is the body of Old Sam the camel,
                                            punctured and scraped is the best
                                            way I can described the remains,
                                            just like poor Jock. Since the
                                            attack lasted only a couple of
                                            minutes, it's hard for me to believe
                                            that anything human could have done
                                            so much damage so quickly. But then
                                            what was it?"
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4 mt-6">
                    BOOK FOUR: THE PAPERS * HANDOUT COMPILATION
                </div>
            </div>

            {/* ==================== HANDOUTS PAGE 219 ==================== */}
            <div
                id="handouts-page-219"
                className="border-4 border-black bg-[#FBF9F3] p-6 md:p-12 relative shadow-lg flex flex-col justify-between">
                <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black/5 to-transparent"></div>

                {/* Header */}
                <div className="border-b-2 border-black pb-3 mb-6 flex justify-between items-end">
                    <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-stone-900">
                        Handouts
                    </span>
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        219
                    </span>
                </div>

                {/* Page Content */}
                <div className="space-y-8 flex-grow">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                        {/* Left Column: NP #34 & NP #38 */}
                        <div className="space-y-6">
                            {/* NP #34 */}
                            <div className="border border-stone-400 bg-white p-5 relative shadow-md font-serif text-[10.5px] leading-relaxed text-stone-900">
                                <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[8px] px-2 py-0.5 uppercase tracking-widest font-bold">
                                    NP #34
                                </div>
                                <div className="space-y-4">
                                    <h3 className="font-sans font-black text-xs uppercase tracking-wider text-black border-b border-black pb-1">
                                        Sgt. Bumption's Statement (Kenya Police)
                                    </h3>
                                    <div className="bg-[#FAF8F0] border-l-4 border-red-700 p-4 shadow-inner space-y-2 text-stone-950 italic text-justify text-[11px] leading-relaxed">
                                        "It were right 'orrible. I seen nothin'
                                        to match it. Bodies everywhere--not
                                        bodies, mind, but bits o' bodies. An
                                        'ead 'ere, an arm there, torn to shreds
                                        like you would a newspaper. Something
                                        grabbed those poor blokes and chewed the
                                        'ell out of them, beggin' your pardon,
                                        ma'am. You woulda thought the jackals
                                        and buzzards woulda et 'em down to the
                                        bone by the time we arrived, but the
                                        niggers said the animals shied off and
                                        wouldn't touch the free meal. Even
                                        animals get bad feelin's, I'm thinking.
                                        Well, I never want sight o' such a thing
                                        again."
                                    </div>
                                    <div className="flex items-center space-x-4 border-t border-stone-200 pt-3">
                                        <div className="w-10 h-10 bg-stone-200 rounded-full flex items-center justify-center font-serif text-[8px] font-bold border border-stone-400 text-stone-600 uppercase"></div>
                                        <div className="font-sans text-[9px] text-stone-500 uppercase">
                                            <strong>
                                                -- Record of Testimony
                                            </strong>
                                            <br />
                                            Recorded by Erica Carlyle Expedition
                                            Officers (Nairobi Star)
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* NP #38 */}
                            <div className="border border-stone-400 bg-white p-5 relative shadow-md font-serif text-[10.5px] leading-relaxed text-stone-900">
                                <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[8px] px-2 py-0.5 uppercase tracking-widest font-bold">
                                    NP #38
                                </div>
                                <div className="space-y-2">
                                    <div className="border-b border-stone-200 pb-1 text-center font-sans font-bold text-[8.5px] text-stone-500 uppercase">
                                        SHANGHAI COURIER * WATERFRONT REPORT
                                    </div>
                                    <h3 className="font-black text-xs uppercase tracking-tight text-center">
                                        Seamens Club Damaged
                                    </h3>
                                    <p className="text-justify text-stone-950">
                                        A portion of the Seamens Club was
                                        destroyed late night, and inspectors
                                        report considerable damage to the river
                                        side of the institution "in excess of
                                        8,000 pounds sterling," according to
                                        underwriters.
                                    </p>
                                    <p className="text-justify">
                                        No injury or loss of life is reported.
                                    </p>
                                    <p className="text-justify font-bold text-red-800">
                                        According to unconfirmed though informed
                                        speculation, seepage undermined a
                                        portion of the embankment area upon
                                        which the famous club stands, causing
                                        the collapse. Inebriates congregating
                                        along the bank swear that strange
                                        creatures emerged from the river shortly
                                        before the collapse.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Warren Besart's Statement (NP #31) */}
                        <div className="border border-stone-400 bg-[#FCFAF4] p-6 relative shadow-md font-serif text-[10.5px] leading-relaxed text-stone-900">
                            <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[8px] px-2 py-0.5 uppercase tracking-widest font-bold">
                                NP #31
                            </div>
                            <div className="space-y-3">
                                <h3 className="font-sans font-black text-xs uppercase tracking-wider text-black border-b border-black pb-1">
                                    Warren Besart's Statement (Cairo)
                                </h3>
                                <div className="space-y-3 text-justify text-stone-950 text-[10px] leading-relaxed h-[500px] overflow-visible pr-1">
                                    <p>
                                        "A lawyer contacted me. I agreed to act
                                        as purchasing agent for Mr. Roger
                                        Carlyle of the United States, who was
                                        represented to me as a wealthy American.
                                        On written instructions from Mr.
                                        Carlyle, I purchased certain artifacts
                                        from Faraz Najir, an antiquities dealer,
                                        and illegally shipped them out of Egypt
                                        to Sir Aubrey Penhew in London. I know
                                        the artifacts were ancient, but nothing
                                        more."
                                    </p>
                                    <p>
                                        "When the Carlyle Expedition came to
                                        Egypt, I arranged for all their
                                        equipment and permits. Their main site
                                        was at Dhashur, in the area of the Bent
                                        Pyramid. One day at Dhashur, Jack Brady
                                        came to me and told me that Carlyle,
                                        Hypatia Masters, Sir Aubrey, and Dr.
                                        Huston had entered the Bent Pyramid and
                                        then vanished. Brady was excited and
                                        suspected foul play, since the diggers
                                        already had fled the site and work had
                                        come to a stand-still. We did not know
                                        what to do, so we drank."
                                    </p>
                                    <p>
                                        "The next morning, Carlyle and the
                                        others reappeared. They were excited by
                                        some tremendous find, but what it was,
                                        they would not say, nor did I learn, for
                                        Sir Aubrey was a fiend for secrecy. All
                                        of them had changed in some inexplicable
                                        way, and a way not for the better; I did
                                        not ask further."
                                    </p>
                                    <p className="font-bold text-red-900">
                                        "That evening, an old Egyptian woman
                                        visited me. She said that her son had
                                        been one of the diggers. She said the
                                        diggers had fled because Carlyle and the
                                        others had consorted with an ancient
                                        evil, the Messenger of the Black Wind.
                                        She said that she could recognize that
                                        the souls of all the Europeans but Brady
                                        and myself were lost. If I wanted proof,
                                        I should go to the Collapsed Pyramid at
                                        Meidum at the time when the moon is
                                        slimmest--the night before the dark of
                                        the moon. God help me, I went!"
                                    </p>
                                    <p>
                                        "I took one of the trucks, pretending to
                                        leave for a night in the pleasure
                                        quarter of Cairo. But instead I drove
                                        the twenty miles south to Meidum, and
                                        secreted myself where she advised. There
                                        in the midnight blackness I saw Carlyle
                                        and the others disport themselves in
                                        obscene rituals with a hundred madmen.
                                        The very desert came alive, crawling and
                                        undulating toward the ruins of the
                                        pyramid. To my horror, the stone ruins
                                        themselves became a skeletal,
                                        bulging-eyed thing!"
                                    </p>
                                    <p>
                                        "Strange creatures emerged from the
                                        sands, grasped the dancing celebrants,
                                        and, one by one, tore out their throats,
                                        killing all until only the Europeans
                                        (and one other robed celebrant)
                                        remained. Something more loomed out of
                                        the sand, the size of an elephant but
                                        with five separate shaggy heads. Then I
                                        realized what it was--but it is madness
                                        to speak it! I saw it rise and in a
                                        great ravening swallow as one all the
                                        torn corpses and their hideous
                                        murderers, leaving alive only five
                                        people amidst the stench of the
                                        blood-soaked sands."
                                    </p>
                                    <p className="italic text-stone-700 font-bold border-t border-dashed border-stone-300 pt-2">
                                        "I fainted. When I recovered, I wandered
                                        into the desert. There further horrors
                                        awaited me. Stumbling up a rise before
                                        dawn, I saw beyond hundreds of dark
                                        sphinxes, rank upon rank drawn up and
                                        waiting for the hour of madness when
                                        they will spring to devour the world! I
                                        fainted again, and this time I left the
                                        world for many months. A man found me;
                                        for two years he and his mother cared
                                        for me--me, a man mindless and returned.
                                        I came back to Cairo. But I began to
                                        dream! Only hashish helps now, or opium
                                        if it can be found. My supply is low
                                        again, and my life is intolerable
                                        without it. Will you gentlemen please
                                        contribute? Only strong drugs keep me
                                        from insanity. Everything, gentlemen,
                                        everything is lost. There is no hope for
                                        any of us. Everywhere they wait. Perhaps
                                        you will join me in a pipe?"
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4 mt-6">
                    BOOK FOUR: THE PAPERS * HANDOUT COMPILATION
                </div>
            </div>
        </div>
    )
}
