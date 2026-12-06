import React from 'react'

export default function HandoutsPart3() {
    return (
        <div id="masks-handouts-part3" className="space-y-12">
            {/* ==================== HANDOUTS PAGE 220 ==================== */}
            <div
                id="handouts-page-220"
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
                        220
                    </span>
                </div>

                {/* Page Content */}
                <div className="space-y-8 flex-grow">
                    <div className="border-b border-black pb-2">
                        <h3 className="font-sans font-black text-xs text-black uppercase tracking-wider">
                            SHANGHAI NEWS CLIPS & ROCKET LOG HANDOUTS
                        </h3>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                        {/* Column 1: Courier Clippings (NP #39, NP #40) */}
                        <div className="space-y-6 lg:col-span-1 flex flex-col justify-between">
                            {/* NP #39 */}
                            <div className="border border-stone-400 bg-white p-4 relative shadow-md font-serif text-[10px] leading-relaxed text-stone-900 flex-grow">
                                <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[8px] px-1.5 py-0.5 uppercase tracking-widest font-bold">
                                    NP #39
                                </div>
                                <div className="space-y-2">
                                    <div className="border-b border-stone-200 pb-1 text-center font-sans font-bold text-[8.5px] text-stone-500 uppercase">
                                        SHANGHAI COURIER * TRAGIC CONFLAGRATION
                                    </div>
                                    <h4 className="font-black text-[11px] uppercase tracking-tight text-center">
                                        Fire on Chin-Ling Road
                                    </h4>
                                    <p className="text-justify text-stone-950">
                                        Three monks have been found dead in a
                                        pavilion fire in the Garden of the
                                        Purple Clouds of Autumn. They are
                                        thought to have died because of an
                                        overturned brazier.
                                    </p>
                                    <p className="text-justify">
                                        The names of the deceased have not yet
                                        been released, but a reliable source
                                        indicates that all three were respected
                                        scholars of T'ang, Five Dynasties, and
                                        Sung literature, a profound loss to all
                                        who value China's great heritage.
                                    </p>
                                    <p className="text-justify font-bold text-red-800">
                                        Eyewitnesses remarked that the evening
                                        fire leapt in an uncanny fashion from
                                        one blazing structure to follow the
                                        fleeing monks into the second pavilion.
                                        "A floating cloud of fire followed
                                        them," according to Mr. Liu Chen-dai of
                                        Brilliant Poppy lane.
                                    </p>
                                    <p className="text-justify italic text-stone-700">
                                        A European was seen leaving the vicinity
                                        of the conflagration. Police
                                        respectfully ask his assistance in their
                                        investigation.
                                    </p>
                                </div>
                            </div>

                            {/* NP #40 */}
                            <div className="border border-stone-400 bg-white p-4 relative shadow-md font-serif text-[10px] leading-relaxed text-stone-900 flex-grow">
                                <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[8px] px-1.5 py-0.5 uppercase tracking-widest font-bold">
                                    NP #40
                                </div>
                                <div className="space-y-2">
                                    <div className="border-b border-stone-200 pb-1 text-center font-sans font-bold text-[8.5px] text-stone-500 uppercase">
                                        SHANGHAI COURIER * WATERFRONT MURDERS
                                    </div>
                                    <h4 className="font-black text-[11px] uppercase tracking-tight text-center text-red-700">
                                        Violent Incident on Lantern Street
                                    </h4>
                                    <p className="text-justify text-stone-950">
                                        Police report murders at Number 88
                                        Lantern Street, "sometime after
                                        midnight" last night. The victims are
                                        identified as Miss Reparita Wong,
                                        resident at the address, and Mr. Chin
                                        Hsi-chou, address unavailable at the
                                        time of publication.
                                    </p>
                                    <p className="text-justify">
                                        Police inspector Chong indicates that
                                        the slayings were unusually violent. He
                                        requests information from anyone with
                                        knowledge either of Miss Wong or Mr.
                                        Chin.
                                    </p>
                                    <p className="text-justify font-bold text-red-800">
                                        Even Lantern Street habitues, normally
                                        not noted for compassion, were taken
                                        aback by the cruelty of the crimes. One
                                        witness was so distraught that she
                                        identified the killer as a giant bat.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Column 2: Astrologer Ad & Short Notes (NP #41) */}
                        <div className="border border-stone-400 bg-amber-50/5 p-5 relative shadow-md lg:col-span-1 flex flex-col justify-between font-serif">
                            <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[8px] px-2 py-0.5 uppercase tracking-widest font-bold">
                                NP #41
                            </div>
                            <div className="border-4 border-stone-900 p-4 space-y-4 flex-grow flex flex-col justify-between text-center bg-white">
                                <div className="flex justify-between items-center text-[10px] border-b border-stone-300 pb-2">
                                    <span> HEAVENLY STEM</span>
                                    <span> EARTHLY BRANCH</span>
                                </div>

                                <div className="space-y-3">
                                    <h3 className="font-black text-sm uppercase tracking-tight text-stone-900 leading-tight">
                                        THE STARS ARE RIGHT!
                                    </h3>
                                    <div className="w-12 h-0.5 bg-black mx-auto"></div>
                                    <p className="text-[10px] leading-relaxed text-stone-850 text-justify">
                                        Do not allow dark fate to overwhelm you!
                                        Worry not that evil rivals seem to
                                        possess secret knowledge that you lack!
                                        The answer is in the stars! Consult the
                                        Heavenly Stem and the Earthly Branch for
                                        the answers. A most auspicious future is
                                        guaranteed!
                                    </p>
                                </div>

                                <div className="space-y-1 text-[9px] font-mono text-stone-800 border-t border-stone-200 pt-3">
                                    <div className="font-bold">
                                        Contact Shanghai's Famous Astrologer:
                                    </div>
                                    <div className="font-black text-stone-950 text-[11px]">
                                        MISTER LUNG
                                    </div>
                                    <div className="text-stone-600">
                                        129 Kaoyang St. * No appointment
                                        necessary
                                    </div>
                                    <div className="text-[8px] text-stone-500 italic">
                                        Open daily any time before 10:00 P.M.
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Column 3: Black Pharaoh Logs (NP #45) */}
                        <div className="border border-stone-400 bg-white p-5 relative shadow-md lg:col-span-1 font-serif text-[10px] leading-relaxed text-stone-950">
                            <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[8px] px-2 py-0.5 uppercase tracking-widest font-bold">
                                NP #45
                            </div>
                            <div className="space-y-3">
                                <h4 className="font-sans font-black text-[10px] uppercase tracking-wider text-black border-b border-stone-300 pb-1 text-left">
                                    Rocket Warhead Cult Logs (Blackletter
                                    Script)
                                </h4>
                                <div className="space-y-2.5 h-[450px] overflow-visible text-[9.5px] leading-relaxed text-justify italic">
                                    <p className="font-sans font-bold text-[8.5px] text-stone-600 border-b border-dashed border-stone-200 pb-0.5">
                                        "Hail Pharaoh of Darkness. Hail
                                        Nyarlathotep. Cthulhu fhtagn.
                                        Nyarlathotep thi'ga, shamesh, shamesh.
                                        Nyarlathotep thi'ga. Cthulhu fhtagn!"
                                    </p>
                                    <p>
                                        <strong>13th June, 1921:</strong> At
                                        last I have arrived to begin the task of
                                        my lord and master, the Black Pharaoh.
                                        He has given me my dreams, given me
                                        Egypt, and I will duly repay him by
                                        giving him the world of men. The power,
                                        the beauty, none can appreciate who do
                                        not witness. I know the power, the
                                        beauty; I bear the beauty of a life
                                        devoted to him....
                                    </p>
                                    <p>
                                        <strong>30th August, 1921:</strong>{' '}
                                        Huston has at last sent the plans. Very
                                        complex and fascinating. It will take
                                        some time to grasp their meaning and
                                        begin building. I have been promised the
                                        knowledge necessary, and my faith is
                                        strong....
                                    </p>
                                    <p>
                                        <strong>7th September, 1921:</strong>{' '}
                                        The first shipments have arrived. All of
                                        us know great joy. The deep ones have
                                        arrived to stay. The work begins....
                                    </p>
                                    <p>
                                        <strong>15th January, 1922:</strong> The
                                        first phase is complete. Shipments are
                                        arriving more quickly now. I must begin
                                        work on the warhead soon....
                                    </p>
                                    <p>
                                        <strong>8th April, 1923:</strong> The
                                        rods have been drawn, but more knowledge
                                        is needed. Huston is worthy--I never
                                        would have thought it possible....
                                    </p>
                                    <p>
                                        <strong>4th October, 1923:</strong> Work
                                        on the guidance system has halted.
                                        Huston must open a deeper level, and
                                        that will take time. Our Master has
                                        promised to aid him by bringing one of
                                        the Great Race. How I long to speak to
                                        one of those....
                                    </p>
                                    <p>
                                        <strong>19th January, 1924:</strong>{' '}
                                        With joy we begin work again. Soon is
                                        the day....
                                    </p>
                                    <p>
                                        <strong>29th September, 1924:</strong>{' '}
                                        The missile is complete. but the warhead
                                        baffles me. I must pray for guidance. Ho
                                        Fong warns of someone who knows our
                                        plans -- is that nursling Carlyle still
                                        alive? Will Our Master deign to tell me?
                                    </p>
                                    <p>
                                        <strong>11th February, 1925:</strong>{' '}
                                        All is ready. Now we simply await the
                                        Great Day When the Great Gate Opens.
                                        None can baffle His will.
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

            {/* ==================== HANDOUTS PAGE 221 ==================== */}
            <div
                id="handouts-page-221"
                className="border-4 border-black bg-[#FBF9F3] p-6 md:p-12 relative shadow-lg flex flex-col justify-between">
                <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black/5 to-transparent"></div>

                {/* Header */}
                <div className="border-b-2 border-black pb-3 mb-6 flex justify-between items-end">
                    <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-stone-900">
                        Handouts
                    </span>
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        221
                    </span>
                </div>

                {/* Page Content */}
                <div className="space-y-8 flex-grow">
                    {/* Jack Brady's Statement (NP #43) */}
                    <div className="border border-stone-400 bg-white p-8 relative shadow-md font-serif text-[11px] leading-relaxed text-stone-900">
                        <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[8px] px-2 py-0.5 uppercase tracking-widest font-bold">
                            NP #43
                        </div>
                        <div className="space-y-4">
                            <div className="border-b border-black pb-2">
                                <h3 className="font-sans font-black text-sm uppercase tracking-wider text-black">
                                    Jack Brady's Statement (Shanghai Refuge)
                                </h3>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-[10.5px] leading-relaxed text-justify text-stone-950">
                                <div className="space-y-3">
                                    <p>
                                        "I'm Jack Brady. I hear you've been
                                        looking for me. I got a minute, and you
                                        got some questions. I gather you never
                                        got to talk to Jackson Elias. If it's
                                        all the same, I'll talk now, and you can
                                        ask your questions later."
                                    </p>
                                    <p>
                                        "As far as I can make out, we're all in
                                        a lot of trouble. The more I learn about
                                        the situation, the scareder I get. When
                                        I spilled the beans to Jackson Elias, I
                                        figured people would read his book and
                                        do something about this cult. Sorry he
                                        ended up that way--you guys friends of
                                        his? All the same, I did warn him, and I
                                        didn't hold nothing back. I'm warning
                                        you guys, too: the cult plays for keeps.
                                        Or maybe mugs like you already know
                                        that." (He laughs.)
                                    </p>
                                    <p>
                                        "Well, right from the start I knew that
                                        Roger's nigger-girl was trouble. She was
                                        as tough as they come, and she had him
                                        around her finger. He must have known
                                        she was trouble, too, because the more
                                        he saw her, the more crazy dreams he
                                        had. I thought it was great when he
                                        wanted to go to Egypt--that'd be the end
                                        of her, see, and things would get back
                                        to normal. I liked the guy, and I owed
                                        him a lot."
                                    </p>
                                    <p>
                                        "It seemed for a while that everything
                                        would work out. London was a lot of fun,
                                        but once we got to Cairo, Roger started
                                        having dreams again about meeting a god,
                                        and crap like that. But now he wasn't
                                        drinking, and the girl wasn't around,
                                        and the gentlemen Roger had asked along
                                        started acting nuttier than Roger did,
                                        and so I said to myself, 'trouble is
                                        somewhere up the road.'"
                                    </p>
                                    <p>
                                        "After I paid Faraz Najir for his junk,
                                        Roger spent some time with it. He went
                                        off the deep end. There was a black kind
                                        of head-and-shoulder statue that he'd
                                        stare at for hours. And there was a map
                                        that he'd study and study, like a normal
                                        guy would check out a beautiful dame. He
                                        started telling me that we could meet
                                        the god as soon as he destroyed the eye
                                        and opened the path."
                                    </p>
                                    <p>
                                        "That hotshot Dr. Huston should have
                                        talked Roger down, but he only
                                        encouraged him. So the first night that
                                        we were up the Nile at Dhashur, Roger
                                        snuck out and climbed up the Red
                                        Pyramid. Any of you guys ever climbed a
                                        pyramid? They're steep! Roger started up
                                        that pile like a monkey. Never looked
                                        back or hesitated once, which proved to
                                        me that the poor bugger was absolutely
                                        crazy. But I followed him up." (He
                                        laughs again.) "I was crazy, too."
                                    </p>
                                    <p>
                                        "For about two-thirds of the way up the
                                        Red Pyramid, you just climb up and over
                                        big blocks, sort of like something some
                                        dumb kid could make by piling up a
                                        million great big construction blocks.
                                        The pyramid builders filled in all the
                                        gaps with nice smooth stone, but then
                                        later people stole that nice stone from
                                        around the bottom of the pyramid--the
                                        high stuff was too hard to grab, and
                                        they couldn't finish the job. Well,
                                        Roger zipped right up this part, too,
                                        with me still behind, my eyes bulging
                                        out 'cause I could barely find handholds
                                        to keep from bouncing down the whole
                                        damn pyramid."
                                    </p>
                                </div>

                                <div className="space-y-3">
                                    <p>
                                        "There's a little flat place at the tip
                                        of the pyramid. When Roger reached the
                                        flat place, he put on some kind of robe
                                        and started making weird sounds, as
                                        though he had flipped for good. But then
                                        there was a hell of an explosion with
                                        all kinds of funny echoes and screams
                                        with it, and a big red flash of light.
                                        Well, I lay there for a minute until it
                                        seemed safe to go on. He looked at me
                                        and said, 'The eye is gone, Jack. Now we
                                        can be gods.'"
                                    </p>
                                    <p className="bg-[#FAF8EF] border-l-4 border-red-700 p-3 italic text-[10px] text-stone-800">
                                        "Well, that was just Roger talk, you
                                        know, but beside him there was a big
                                        patch ripped right out of the stone, and
                                        it looked fresh. When I went back the
                                        next day, the patch had been filled in,
                                        as though the pyramid had repaired
                                        itself. But near the base of the
                                        pyramid, I found part of a rock which
                                        looked like it could have been in that
                                        patch originally, and it had this sign
                                        on it." (Brady sketches a
                                        mysterious-looking sign; this is the Eye
                                        of Light and Darkness..)
                                    </p>
                                    <p>
                                        "Two days later, the whole gang--Penhew,
                                        Roger, Huston, and Patty--gave me the
                                        slip and disappeared in the Bent
                                        Pyramid. Some of the messenger boys went
                                        to find them, and they came out
                                        shrieking that the pyramid had eaten the
                                        respected scientists, woe, woe, woe.
                                        Bingo, the workers run in all
                                        directions! The whole dig was deserted.
                                        In five minutes the only person left in
                                        the whole area was me. Well, I went in.
                                        Sure enough, nobody was inside. I was
                                        worried. But, a long time later, out
                                        come all the missing people from the
                                        pyramid. Roger says they'd been to
                                        Egypt, to the real Egypt. And that was
                                        about the most sensible thing he said.
                                        Penhew looked like he had lost about
                                        five years. And Patty and Huston both
                                        seemed somehow changed. Nobody would
                                        explain where they'd been, and nobody
                                        cared that after that it was hard to
                                        hire workmen."
                                    </p>
                                    <p>
                                        "After that, when I'd wake up in the
                                        nights, the rest of the gang would be
                                        talking creepy lingo like I'd never
                                        heard before. Then one evening Roger
                                        said that he was going to show me the
                                        power of what they'd learned. We went
                                        out into the desert with a passel of
                                        Arabs. Everybody started screaming weird
                                        words and songs, and Penhew beat the
                                        drum that we got from Najir. When
                                        creatures started coming out of the
                                        ground and eating the Arabs, and the
                                        reader and the others started laughing,
                                        why I took my leave, as they say, and
                                        went on a real toot. Roger found me the
                                        next day, and warned me that I'd better
                                        change my attitude. Well, I owed the
                                        kid, and I wouldn't desert him, but
                                        after that I started thinking real
                                        good."
                                    </p>
                                    <p className="font-bold">
                                        "Then we went to Kenya, and Roger filled
                                        me in during the trip. We had found a
                                        true god, he said, who would rule the
                                        Earth, and we would rule with that god,
                                        for we were the chosen of the god. The
                                        god had picked us to open the way for
                                        his return. And there was enough in what
                                        they said--and in what I saw--to make me
                                        listen. Every week, Penhew seemed a
                                        little younger and a little livelier.
                                        Patty was sick a lot. We were going to
                                        leave Nairobi for some place in the
                                        mountains where there was no river, no
                                        railway, no telegraph, no police, and
                                        nobody who looked friendly. I figured
                                        that Jack Brady wouldn't live very long
                                        there, so I made some arrangements. On
                                        the last night, in Nairobi, I drugged
                                        Roger, kyped the cash box (it was all
                                        Roger's money, anyway), and got me and
                                        them aboard an unscheduled deadhead
                                        freight to Mombasa."
                                    </p>
                                    <p className="italic text-stone-700">
                                        "Anyway, my arrangements went off
                                        without a hitch--that happens when you
                                        think small and carry a lot of cash.
                                        When we got to Mombasa, we got off
                                        before the causeway and found a
                                        fisherman who was willing to go to
                                        Zanzibar for a few dollars. From there
                                        we hopped a coastal trader to Durban,
                                        and in Durban we dyed our hair, got some
                                        decent clothes, and sailed for Perth."
                                    </p>
                                    <p>
                                        "Now, on the train to Mombasa, Roger got
                                        some sleep, and he seemed to wake up a
                                        different person. I guess that being
                                        away from the influence of those other
                                        people let him return to his old self. I
                                        told him we were in of trouble, and that
                                        we needed to hide out, and reminded him
                                        about the Arabs being killed in Egypt,
                                        and the god stuff, and so on, and he
                                        could remember it all right, although it
                                        didn't seem very important, somehow. But
                                        he understood the logic of the
                                        situation. After a week or so, though,
                                        his nightmares started, and he began to
                                        go off the deep end. He was beginning to
                                        realize some of the things he had done."
                                    </p>
                                    <p className="text-red-800 font-bold">
                                        "I was in Shanghai while I was in the
                                        Marines, and I had a fair number of
                                        friends here. By the time our ship put
                                        into Hong Kong, Roger could go no
                                        farther. He began shrieking at shadows
                                        and everything that moved. So I put him
                                        in a sanitarium there--I had to use up
                                        most of the remaining money to get him
                                        settled. Then I went on to Shanghai,
                                        believing that I'd never again see any
                                        member but Roger of that damned
                                        expedition. So I thought, until I looked
                                        through naval glasses at a certain
                                        yacht, and saw Sir Aubrey Penhew
                                        preening on the deck of the Dark
                                        Mistress."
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

            {/* ==================== HANDOUTS PAGE 222 ==================== */}
            <div
                id="handouts-page-222"
                className="border-4 border-black bg-[#FBF9F3] p-6 md:p-12 relative shadow-lg flex flex-col justify-between">
                <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black/5 to-transparent"></div>

                {/* Header */}
                <div className="border-b-2 border-black pb-3 mb-6 flex justify-between items-end">
                    <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-stone-900">
                        Handouts
                    </span>
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        222
                    </span>
                </div>

                {/* Page Content */}
                <div className="space-y-8 flex-grow">
                    {/* Seven Cryptical Books of Hsan (NP #44) */}
                    <div className="border-4 double border-stone-800 bg-[#FCFAF5] p-6 relative shadow-md font-serif text-[10.5px] leading-relaxed text-stone-900">
                        <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[8px] px-2 py-0.5 uppercase tracking-widest font-bold">
                            NP #44
                        </div>

                        <div className="border border-stone-400 p-6 bg-white shadow-inner space-y-6">
                            <div className="text-center border-b-2 border-stone-800 pb-3">
                                <h3 className="font-sans font-black text-xs uppercase tracking-widest text-black">
                                    Translation from The Seven Cryptical Books
                                    of Hsan
                                </h3>
                                <p className="text-[9px] text-stone-500 font-mono mt-1 uppercase">
                                    Elder Sign & Eye of Light and Darkness
                                    Construction Schema
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-serif text-[10px] leading-relaxed text-justify text-stone-950">
                                {/* Column 1 */}
                                <div className="space-y-2 border-r border-stone-200 pr-4">
                                    <p>
                                        * The ineffable Eye must be worked into
                                        natural substance which is naturally
                                        hard.
                                    </p>
                                    <p>
                                        * The unrivalled light of the marvellous
                                        Eye transcends taint if all evil
                                        presences have been dispatched or
                                        dispelled.
                                    </p>
                                    <p>
                                        * The blood for the pupil of the
                                        winnowing Eye must be fresh.
                                    </p>
                                    <p>
                                        * Only one incorruptible Eye may guard a
                                        location.
                                    </p>
                                </div>

                                {/* Column 2: Center core */}
                                <div className="space-y-2 font-bold px-2 bg-stone-50 p-3 border border-stone-200 shadow-sm text-center italic text-stone-900">
                                    <p>
                                        "Of those signs effectively sealing the
                                        festerings of the dark god, the most
                                        potent is the Eye of Light and Darkness.
                                        Inscribed into the substance of a high
                                        place near the haunts of evil, and no
                                        further than 30 li from them, expels the
                                        evil strength for so long as the sign
                                        exists."
                                    </p>
                                    <p>
                                        "The Eye must be created the afternoon
                                        before the full moon rises. At moonrise,
                                        the blood of an innocent must fill the
                                        pupil of the Eye once per drumbeat from
                                        then to moonset. As the first blood is
                                        given, chant the words 'sa-ma, sa-ma,
                                        te-yo, sa-ma,' and continue until the
                                        moon sets. When next the moon rises, the
                                        Eye opens to ward and to guard. Gather
                                        the friends of good to work this wisdom,
                                        for too few shall surely fail."
                                    </p>
                                </div>

                                {/* Column 3 */}
                                <div className="space-y-2 border-l border-stone-200 pl-4">
                                    <p>
                                        * The wondrous Eye must not first burn
                                        where evil beings or creatures lurk.
                                    </p>
                                    <p>
                                        * He who first chants must be able to
                                        create the gift of the Elder Sign.
                                    </p>
                                    <p>* All who chant must detest evil.</p>
                                    <p className="font-sans font-bold text-[9px] text-stone-500 uppercase pt-4 text-right">
                                        -- Chou Teh
                                    </p>
                                </div>
                            </div>

                            <div className="text-[9px] text-stone-500 border-t border-stone-200 pt-3 italic text-center">
                                "Along the edges of the scroll are written small
                                red-ink commentaries signed by the monk Chou
                                Teh"
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-4 mt-6">
                    BOOK FOUR: THE PAPERS * HANDOUT COMPILATION
                </div>
            </div>

            {/* ==================== HANDOUTS PAGE 223 ==================== */}
            <div
                id="handouts-page-223"
                className="border-4 border-black bg-[#FBF9F3] p-6 md:p-12 relative shadow-lg flex flex-col justify-between">
                <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black/5 to-transparent"></div>

                {/* Header */}
                <div className="border-b-2 border-black pb-3 mb-6 flex justify-between items-end">
                    <span className="font-serif font-extrabold text-sm uppercase tracking-widest text-stone-900">
                        Handouts
                    </span>
                    <span className="font-serif font-black text-2xl tracking-tighter text-black">
                        223
                    </span>
                </div>

                {/* Page Content */}
                <div className="space-y-8 flex-grow font-serif">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                        {/* NP #42 & NP #37 */}
                        <div className="space-y-6 lg:col-span-1 flex flex-col justify-between">
                            {/* NP #42 */}
                            <div className="border border-stone-400 bg-white p-5 relative shadow-md text-[10.5px] leading-relaxed">
                                <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[8px] px-2 py-0.5 uppercase tracking-widest font-bold">
                                    NP #42
                                </div>
                                <div
                                    className="space-y-2 p-1 bg-stone-50 border border-stone-200 rounded shadow-inner italic"
                                    style={{ fontFamily: 'Georgia, serif' }}>
                                    <p className="font-bold">Min, my man --</p>
                                    <p className="indent-4 text-justify">
                                        Have to go underground to finish the
                                        work. Get your Firmies ready; we'll go
                                        soon. Will contact you in the usual
                                        manner.
                                    </p>
                                    <p className="text-right font-bold mt-4">
                                        Jack
                                    </p>
                                </div>
                            </div>

                            {/* NP #37 */}
                            <div className="border border-stone-400 bg-white p-5 relative shadow-md text-[10px] leading-relaxed">
                                <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[8px] px-2 py-0.5 uppercase tracking-widest font-bold">
                                    NP #37
                                </div>
                                <div className="space-y-3">
                                    <span className="font-sans font-bold text-[9px] text-stone-500 uppercase block border-b border-stone-200 pb-0.5">
                                        Acolyte Message Slips -- Kenya Cult
                                        Intercepts
                                    </span>

                                    <div className="p-3 bg-red-50/50 border border-red-200 rounded font-mono text-[9px] text-stone-800 space-y-1">
                                        <p>
                                            <strong>TO:</strong> All Acolytes
                                        </p>
                                        <p>
                                            <strong>SUBJECT:</strong> Learning
                                            Magic | DATE: - 1925
                                        </p>
                                        <p className="font-serif text-[10px] italic py-1 text-stone-900 text-justify">
                                            "your Shrivelling abilities takes
                                            necessary to spell-casting. A test
                                            of prompt and persistent practice of
                                            their duty to their god includes the
                                            MESSAGE: Acolytes are reminded that
                                            the shrivelling takes place two
                                            weeks from today."
                                        </p>
                                        <p className="text-right font-bold text-stone-600">
                                            RH
                                        </p>
                                    </div>

                                    <div className="p-3 bg-red-50/50 border border-red-200 rounded font-mono text-[9px] text-stone-800 space-y-1">
                                        <p>
                                            <strong>TO:</strong> All Acolytes
                                        </p>
                                        <p>
                                            <strong>SUBJECT:</strong> Our Recent
                                            Hunt | DATE: - 1925
                                        </p>
                                        <p className="font-serif text-[10px] italic py-1 text-stone-900 text-justify">
                                            "We still have not found our last
                                            '2-legged deer.' There is utterly no
                                            excuse for not being able to find an
                                            unarmed human who has neither food,
                                            nor water, nor magic. Remind the
                                            Line-walkers to be alert."
                                        </p>
                                        <p className="text-right font-bold text-stone-600">
                                            RH
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Jackson Elias' Nairobi Notes (NP #21) */}
                        <div className="border border-stone-400 bg-[#FCFAF4] p-6 relative shadow-md lg:col-span-2 text-[10px] leading-relaxed text-stone-900">
                            <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[8px] px-2 py-0.5 uppercase tracking-widest font-bold">
                                NP #21
                            </div>
                            <div className="space-y-3">
                                <h3 className="font-sans font-black text-xs uppercase tracking-wider text-black border-b border-black pb-1">
                                    The Nairobi Notes of Jackson Elias
                                </h3>
                                <p className="italic text-stone-600 text-[9.5px]">
                                    Sheets of plain paper, each covered on one
                                    side only with Elias' neat printing, and
                                    paperclipped together into sets by Jonah
                                    Kensington. They are reasonably
                                    well-organized, and seem in many ways
                                    complete, yet are remarkable for the absence
                                    of conclusions, connections, and
                                    clearly-defined themes. The hand is strong
                                    and bold.
                                </p>

                                <div className="space-y-3 h-[420px] overflow-visible pr-1 text-stone-950 text-justify">
                                    <p>
                                        <strong>SET ONE</strong> of the Nairobi
                                        notes sets forth the offices, officials,
                                        and tribes which Elias visited,
                                        searching for material concerning cults
                                        and cult rituals. Nothing conclusive was
                                        learned, though Elias discounts the
                                        official version of the Carlyle
                                        massacre.
                                    </p>
                                    <p>
                                        <strong>SET TWO</strong> describes his
                                        trip to the massacre site. He notes
                                        particularly that the earth there is
                                        completely barren, and that all the
                                        tribes of the region avoid the place,
                                        saying it is cursed by the God of the
                                        Black Winds, whose home is the mountain
                                        top.
                                    </p>
                                    <p>
                                        <strong>SET THREE</strong> is an
                                        interview with a Johnstone Kenyatta, who
                                        says that the Carlyle murders may have
                                        been performed by the cult of the Bloody
                                        Tongue. He says that the cult reputedly
                                        is based in the mountains, and that its
                                        high priestess is a part of the Mountain
                                        of the Black Winds. Elias is politely
                                        skeptical, but Kenyatta insists upon the
                                        point. In quotes, Elias records that
                                        regional tribes fear and hate the Bloody
                                        Tongue, that tribal magic is of no
                                        protection against the cult, and that
                                        the cult's god is not of Africa.
                                    </p>
                                    <p>
                                        <strong>SET FOUR</strong> follows up on
                                        the Kenyatta interview. Elias confirms
                                        from several good sources that the
                                        Bloody Tongue exists, though he finds no
                                        first-hand evidence of it. Tales include
                                        children stolen for sacrifice. Creatures
                                        with great wings are said to come down
                                        from the Mountain of the Black Winds to
                                        carry off people. The cult worships a
                                        god unknown to folklorists, one fitting
                                        no traditional African pattern. Elias in
                                        particular cites "Sam Mariga, rr-sta."
                                    </p>
                                    <p>
                                        <strong>SET FIVE</strong> is a single
                                        sheet reminding Elias that the
                                        Cairo-based portion of the Carlyle
                                        itinerary must be examined carefully. He
                                        believes that the reason which prompted
                                        Carlyle's Kenyan sidetrip is on the
                                        Nile.
                                    </p>
                                    <p>
                                        <strong>SET SIX</strong> is a long
                                        interview with Lt. Mark Selkirk, leader
                                        of the men who actually found the
                                        remains of the Carlyle Expedition, and a
                                        Kenya hand since the Great War and the
                                        fight against the resourceful von
                                        Lettow. Importantly, Selkirk says that
                                        the bodies were remarkably undecayed for
                                        the length of time which they lay in the
                                        open--"almost as if decay itself
                                        wouldn't come near the place." Secondly,
                                        the men had been torn apart, as if by
                                        animals, though what sorts of animals
                                        would pull apart bodies so
                                        systematically he could not guess.
                                        "Unimaginable. Inexplicable." Selkirk
                                        agrees that the Nandis may have had
                                        something to do with the episode, but
                                        suspects that the charges against the
                                        ringleaders were trumped-up. "It
                                        wouldn't be the first time," he says
                                        cynically. Finally, Selkirk confirms
                                        that no caucasians were found among the
                                        dead--only corpses of the Kenyan bearers
                                        were scattered across the barren plain.
                                    </p>
                                    <p>
                                        <strong>SET SEVEN</strong> is another
                                        single sheet. Elias ran into Nails
                                        Nelson at the Victoria Bar in Nairobi.
                                        Nelson had been a mercenary for the
                                        Italians on the Somali-Abyssinian
                                        border, and had escaped into Kenya after
                                        double-crossing his employers. Nelson
                                        claimed to have seen Jack Brady alive
                                        (March of 1923) in Hong Kong, less than
                                        two years before Elias was in Kenya and
                                        long after the Kenyan court declared
                                        that Brady and the rest of the
                                        expedition were dead. Brady was
                                        friendly, though guarded and taciturn.
                                        Nelson didn't press the conversation.
                                        From this report Elias deduced that
                                        other members of the expedition might
                                        still live.
                                    </p>
                                    <p>
                                        <strong>SET EIGHT</strong> discusses a
                                        possible structure for the Carlyle book,
                                        but is mostly featureless, with entries
                                        like "tell what happened" and "explain
                                        why."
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
