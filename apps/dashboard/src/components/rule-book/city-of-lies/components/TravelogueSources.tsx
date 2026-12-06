import React from 'react'

export default function TravelogueSources() {
    return (
        <div className="space-y-24">
            {/* SECTION BANNER */}
            <div className="border-y-4 border-black py-4 text-center my-8 bg-stone-100">
                <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-widest uppercase">
                    PART IV * TRAVELOGUE SOURCES
                </h2>
                <p className="font-mono text-xs text-stone-500 uppercase tracking-widest mt-1">
                    The Historical Records & Personal Testimonies of Ryoko Owari
                </p>
            </div>

            {/* PAGE 17 (Travelogue Sources) */}
            <div
                id="col-travelogue-page"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    RYOKO OWARI - CITY OF STORIES
                </div>

                <div className="space-y-8">
                    {/* Scroll Header */}
                    <div className="border-2 border-stone-700 p-3 bg-[#ECE8DC] shadow-inner relative rounded-sm text-center">
                        <h3 className="font-serif font-black text-xl uppercase tracking-widest text-stone-900">
                            Travelogue Sources
                        </h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm leading-relaxed text-justify">
                        {/* Left Column */}
                        <div className="space-y-4">
                            <p className="first-letter:text-4xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-2 first-letter:text-stone-950">
                                Esteemed magistrates - it has been my privilege
                                to compile for you a dossier on the city to
                                which you will soon (no doubt) bring the
                                blessings of public order. I have labored to
                                provide a complete and comprehensive overview of
                                Ryoko Owari, which should provide the background
                                needed for you to complete the missions assigned
                                to you by the Emerald Champion (described in the
                                final chapter of this book).
                            </p>
                            <p>
                                The information in this travelogue comes from
                                four sources, each of whom looks upon Ryoko
                                Owari from a unique perspective. That you may
                                better judge and evaluate the descriptions given
                                (for, sadly, they do not always concur) I have
                                taken the liberty of composing a short
                                description of each.
                            </p>

                            <div className="space-y-2 pt-4 border-t border-stone-300">
                                <h4 className="font-serif text-lg font-bold text-stone-950 uppercase tracking-tight">
                                    Matsu Shigeko's Dossier
                                </h4>
                                <p>
                                    As you are surely aware, your predecessor in
                                    Ryoko Owari was the magistrate Ashidaka
                                    Naritoki (P25). Before Naritoki, the
                                    magistrate was a woman named Matsu Shigeko,
                                    who resigned her office due to a
                                    self-perceived inability to effectively
                                    police the City of Stories.
                                </p>
                                <p>
                                    Before retiring from her office, she
                                    prepared a dossier for her successor
                                    (Naritoki) including information on various
                                    individuals and locations throughout the
                                    city. Due to the honorable Naritoki's
                                    unforeseen demise, he was unable to provide
                                    the same service to you; therefore, her
                                    dossier has been included. Keep in mind that
                                    Shigeko's comments are three years old;
                                    observations in them may no longer be
                                    completely current.
                                </p>
                                <p>
                                    Shigeko-san was first and foremost a warrior
                                    - a samurai-ko whose code of behavior was
                                    particularly strict. Naritoki had nothing
                                    but respect for her, but (on occasion)
                                    expressed an opinion that she had been
                                    unable to adapt to Ryoko Owari because she
                                    lacked "flexibility". When regarding her
                                    entries, keep in mind that she saw all
                                    things in highly charged terms - either good
                                    and virtuous or evil and corrupt. There is
                                    little room for ambiguity in Shigeko's view
                                    of the city.
                                </p>
                            </div>
                        </div>

                        {/* Right Column */}
                        <div className="space-y-4 flex flex-col justify-between">
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <h4 className="font-serif text-lg font-bold text-stone-950 uppercase tracking-tight">
                                        "A History of Ryoko Owari"{' '}
                                        <br className="hidden lg:block" />
                                        <span className="text-stone-700 text-sm italic font-normal">
                                            by Yogo Morosuke
                                        </span>
                                    </h4>
                                    <p>
                                        Composed one hundred and four years ago
                                        by Yogo Morosuke, this book has never
                                        been widely copied or collected. A
                                        powerful shugenja, Morosuke's unorthodox
                                        views of his clan's history were
                                        tolerated in his lifetime and quietly
                                        buried after his death. Only recently
                                        has a copy of his book been found
                                        outside the Scorpion clan libraries. (I
                                        owe a debt of gratitude to Iuchi Karasu
                                        for allowing me to peruse and copy his
                                        edition.)
                                    </p>
                                    <p>
                                        Morosuke shows an unusual willingness to
                                        believe the worst about people (even
                                        historical and ancestral figures) and to
                                        commit even the most scandalous stories
                                        to paper. While many of his accounts are
                                        dismissed as folk stories by his own
                                        clan, many in my own Asako family, along
                                        with the venerable Ikoma historians,
                                        find his accounts compelling and (in
                                        several cases at least) probably
                                        factual.
                                    </p>
                                </div>

                                <div className="space-y-2 pt-4 border-t border-stone-300">
                                    <h4 className="font-serif text-lg font-bold text-stone-950 uppercase tracking-tight">
                                        "Memoirs of an Opium Eater"{' '}
                                        <br className="hidden lg:block" />
                                        <span className="text-stone-700 text-sm italic font-normal">
                                            by Shiba Shonagon
                                        </span>
                                    </h4>
                                    <p>
                                        This is the most recent source available
                                        for this travelogue. Sadly, it has
                                        become available only with the death of
                                        its author.
                                    </p>
                                    <p>
                                        As you may be aware, "Memoirs of an
                                        Opium Eater" is currently being read
                                        with much interest throughout Rokugan,
                                        having been published anonymously. The
                                        popular version names no names; we have
                                        been fortunate enough to acquire an
                                        intact edition, which attaches actual
                                        names to individuals and events.
                                    </p>
                                </div>
                            </div>

                            {/* Decorative Shiba Shonagon Woodblock Illustration */}
                            <div className="border border-stone-500 p-4 bg-stone-100 flex flex-col items-center shadow-inner mt-4">
                                <div className="w-full max-w-[200px] aspect-[4/5] bg-stone-200 border-2 border-stone-600 flex flex-col items-center justify-center p-4 relative overflow-hidden">
                                    <svg
                                        className="w-20 h-20 text-stone-800"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="1"
                                            d="M12 4a4 4 0 00-4 4c0 1.5 1 3 2 4l-3 5h10l-3-5c1-1 2-2.5 2-4a4 4 0 00-4-4z"
                                        />
                                        {/* Geisha hair loop and fan lines */}
                                        <path
                                            d="M10 3a2 2 0 014 0"
                                            strokeWidth="1.5"
                                        />
                                        <path
                                            d="M8 12c1 0 3 .5 4 2s1 2 2 2"
                                            strokeWidth="1"
                                        />
                                        <path
                                            d="M5 19s3-2 7-2 7 2 7 2"
                                            strokeWidth="1.5"
                                        />
                                    </svg>
                                    <span className="font-serif text-xs font-bold text-stone-950 mt-2 uppercase tracking-widest border-t border-stone-400 pt-1">
                                        SHIBA SHONAGON
                                    </span>
                                    <span className="text-[10px] text-stone-600 italic">
                                        Author of the Memoirs
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* PAGE FOOTER */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>10 * Ryoko Owari - City of Stories</span>
                    <span>TRAVELOGUE SOURCES</span>
                </div>
            </div>
        </div>
    )
}
