import React from 'react'

export default function CityOfGreenWalls() {
    return (
        <div className="space-y-24">
            {/* EXCLUSIVE BOOK SEPARATOR */}
            <div className="border-y-4 border-stone-900 py-6 text-center my-8 bg-stone-100 shadow-sm">
                <h2 className="font-serif text-3xl md:text-4xl font-black tracking-widest uppercase text-stone-950">
                    BOOK II * CITY OF GREEN WALLS
                </h2>
                <p className="font-mono text-xs text-stone-500 uppercase tracking-widest mt-2">
                    Verbatim Reference Archive * Guide to the Map of Ryoko Owari
                </p>
            </div>

            {/* IMAGE 1: COVER PAGE */}
            <div
                id="col-green-walls-cover"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-12 md:p-20 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between min-h-[750px] font-serif">
                {/* Left and Right decorative mock xerox binders */}
                <div className="absolute top-0 bottom-0 left-2 w-1 border-r border-stone-400"></div>
                <div className="absolute top-0 bottom-0 right-2 w-1 border-l border-stone-400"></div>

                {/* L5R Logo Area & Five Coins */}
                <div className="flex flex-col items-center space-y-4">
                    <div className="flex space-x-1.5 justify-center items-center">
                        {/* Element Coins */}
                        <div className="w-10 h-10 rounded-full border-2 border-stone-700 bg-stone-200/50 flex items-center justify-center font-serif font-black text-sm text-stone-800 shadow-sm"></div>
                        <div className="w-10 h-10 rounded-full border-2 border-stone-700 bg-stone-200/50 flex items-center justify-center font-serif font-black text-sm text-stone-800 shadow-sm -mt-4"></div>
                        <div className="w-10 h-10 rounded-full border-2 border-stone-700 bg-stone-200/50 flex items-center justify-center font-serif font-black text-sm text-stone-800 shadow-sm -ml-2"></div>
                        <div className="w-10 h-10 rounded-full border-2 border-stone-700 bg-stone-200/50 flex items-center justify-center font-serif font-black text-sm text-stone-800 shadow-sm -mt-2"></div>
                        <div className="w-10 h-10 rounded-full border-2 border-stone-700 bg-stone-200/50 flex items-center justify-center font-serif font-black text-sm text-stone-800 shadow-sm -ml-4"></div>
                    </div>

                    <div className="text-center">
                        <h1 className="font-serif font-black tracking-widest text-lg md:text-xl uppercase text-stone-800">
                            Legend of the Five Rings
                        </h1>
                        <div className="h-[2px] w-24 bg-stone-800 mx-auto mt-1"></div>
                    </div>
                </div>

                {/* Title Content */}
                <div className="text-center my-8 space-y-6">
                    <h2 className="text-5xl md:text-6xl font-serif font-black tracking-tight text-stone-950 leading-none italic uppercase">
                        City of Green Walls
                    </h2>
                    <div className="w-16 h-1 bg-stone-800 mx-auto"></div>
                    <h3 className="text-2xl md:text-3xl font-serif font-bold text-stone-800 uppercase tracking-widest">
                        Guide to the Map <br />
                        of Ryoko Owari
                    </h3>
                </div>

                {/* Governor Quote Block */}
                <div className="max-w-xl mx-auto space-y-4 pt-4 border-t border-stone-300">
                    <p className="font-serif italic text-stone-800 text-sm leading-relaxed text-center">
                        &ldquo;Rokugan's most elegant cesspit; a monster of
                        beauty, a seductive lie cast in limestone and gold, a
                        treacherous maiden whose loveliness is exceeded only by
                        her brutality &ndash; that is my home. Ryoko Owari is a
                        grand tombstone for dead honor, where decadent children
                        caper and rejoice in their unholy freedom. I could live
                        nowhere else.&rdquo;
                    </p>
                    <div className="text-right text-xs">
                        <p className="font-bold text-stone-950">
                            &ndash; Shosuro Sokichi
                        </p>
                        <p className="text-[10px] text-stone-500 uppercase tracking-wider font-mono">
                            Thirteenth Governor of Ryoko Owari
                        </p>
                    </div>
                </div>

                {/* Copyright notice */}
                <div className="text-center text-[10px] text-stone-500 font-serif leading-relaxed max-w-xl mx-auto pt-8 border-t border-stone-300">
                    Legend of the Five Rings, The Emerald Empire of Rokugan and
                    all other related marks TM, &reg; and &copy; 1996-1998 Five
                    Rings Publishing Group, Incorporated, and are used here
                    under license. All Rights Reserved. Alderac Entertainment
                    Group, authorized user.
                </div>
            </div>

            {/* IMAGE 2: TABLE OF CONTENTS (PAGE 2) */}
            <div
                id="col-green-walls-toc-p2"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif min-h-[850px]">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF GREEN WALLS * RYOKO OWARI
                </div>

                <div className="space-y-8">
                    {/* Scroll Banner Box Title */}
                    <div className="border-2 border-stone-800 p-4 bg-[#ECE8DC] shadow-inner relative rounded-sm text-center max-w-md mx-auto">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            Table of Contents
                        </h3>
                    </div>

                    {/* Two-Column Index Layout */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 text-[11px] leading-relaxed">
                        {/* Column 1 */}
                        <div className="space-y-4">
                            <div className="flex justify-between items-end border-b border-stone-400 pb-1">
                                <span className="font-bold text-stone-950 uppercase text-xs">
                                    How to Use This Book
                                </span>
                                <span className="font-mono font-bold">4</span>
                            </div>

                            <div>
                                <div className="flex justify-between items-end font-bold text-stone-950 uppercase text-xs border-b border-stone-300 pb-1">
                                    <span>Yemon's Legacy</span>
                                    <span className="font-mono">5</span>
                                </div>
                                <div className="pl-3 space-y-1 mt-1 text-stone-700">
                                    <div className="flex justify-between items-end">
                                        <span>Part One</span>
                                        <span className="border-b border-dotted border-stone-500 flex-grow mx-1 mb-0.5"></span>
                                        <span className="font-mono">38</span>
                                    </div>
                                    <div className="flex justify-between items-end">
                                        <span>Part Two</span>
                                        <span className="border-b border-dotted border-stone-500 flex-grow mx-1 mb-0.5"></span>
                                        <span className="font-mono">47</span>
                                    </div>
                                    <div className="flex justify-between items-end">
                                        <span>Part Three</span>
                                        <span className="border-b border-dotted border-stone-500 flex-grow mx-1 mb-0.5"></span>
                                        <span className="font-mono">22</span>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <div className="flex justify-between items-end font-bold text-stone-950 uppercase text-xs border-b border-stone-300 pb-1">
                                    <span>Fisherman's Quarter</span>
                                    <span className="font-mono">6</span>
                                </div>
                                <div className="pl-3 space-y-2 mt-1.5 text-stone-700">
                                    {/* North Rim Sub-section */}
                                    <div>
                                        <div className="flex justify-between items-end font-bold text-stone-900">
                                            <span>THE NORTH RIM</span>
                                            <span className="border-b border-dotted border-stone-500 flex-grow mx-1 mb-0.5"></span>
                                            <span className="font-mono">9</span>
                                        </div>
                                        <div className="pl-3 space-y-1 text-stone-600">
                                            <div className="flex justify-between items-end">
                                                <span>The Northwest Dock</span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    9
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>Madame Yakkoku's</span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    10
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>
                                                    The Juniper Teahouse
                                                </span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    10
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>No Nose</span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    10
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>Happy</span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    10
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Crab Caves Sub-section */}
                                    <div>
                                        <div className="flex justify-between items-end font-bold text-stone-900">
                                            <span>THE CRAB CAVES</span>
                                            <span className="border-b border-dotted border-stone-500 flex-grow mx-1 mb-0.5"></span>
                                            <span className="font-mono">
                                                11
                                            </span>
                                        </div>
                                        <div className="pl-3 space-y-1 text-stone-600">
                                            <div className="flex justify-between items-end">
                                                <span>
                                                    The House of Lean Meat
                                                </span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    11
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>
                                                    The Fisherman's Dock
                                                </span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    12
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>Madame Karaku's Inn</span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    12
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>Madame Karaku</span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    12
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>Bigger</span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    12
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Loops Sub-section */}
                                    <div>
                                        <div className="flex justify-between items-end font-bold text-stone-900">
                                            <span>THE LOOPS</span>
                                            <span className="border-b border-dotted border-stone-500 flex-grow mx-1 mb-0.5"></span>
                                            <span className="font-mono">
                                                13
                                            </span>
                                        </div>
                                        <div className="pl-3 space-y-1 text-stone-600">
                                            <div className="flex justify-between items-end">
                                                <span>The Ash Street Dock</span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    13
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>The Timber Dock</span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    13
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>The Blossom Dock</span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    13
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>Mad Nuiko</span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    14
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <div className="flex justify-between items-end font-bold text-stone-950 uppercase text-xs border-b border-stone-300 pb-1">
                                    <span>The Rumor Mill</span>
                                    <span className="font-mono">15</span>
                                </div>
                                <div className="pl-3 space-y-1 mt-1 text-stone-700">
                                    <div className="flex justify-between items-end">
                                        <span>Rumors 1-3</span>
                                        <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                        <span className="font-mono">15</span>
                                    </div>
                                    <div className="flex justify-between items-end">
                                        <span>Rumor 4</span>
                                        <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                        <span className="font-mono">31</span>
                                    </div>
                                    <div className="flex justify-between items-end">
                                        <span>Rumor 5</span>
                                        <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                        <span className="font-mono">38</span>
                                    </div>
                                    <div className="flex justify-between items-end">
                                        <span>Rumor 6</span>
                                        <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                        <span className="font-mono">40</span>
                                    </div>
                                    <div className="flex justify-between items-end">
                                        <span>Rumors 7-12</span>
                                        <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                        <span className="font-mono">41</span>
                                    </div>
                                    <div className="flex justify-between items-end">
                                        <span>Rumor 13</span>
                                        <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                        <span className="font-mono">47</span>
                                    </div>
                                    <div className="flex justify-between items-end">
                                        <span>Rumors 14-15</span>
                                        <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                        <span className="font-mono">54</span>
                                    </div>
                                    <div className="flex justify-between items-end">
                                        <span>Rumors 16-18</span>
                                        <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                        <span className="font-mono">55</span>
                                    </div>
                                    <div className="flex justify-between items-end">
                                        <span>Rumors 19-20</span>
                                        <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                        <span className="font-mono">56</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Column 2 */}
                        <div className="space-y-4">
                            <div>
                                <div className="flex justify-between items-end font-bold text-stone-950 uppercase text-xs border-b border-stone-300 pb-1">
                                    <span>Leatherworkers' Quarter</span>
                                    <span className="font-mono">16</span>
                                </div>
                                <div className="pl-3 space-y-2 mt-1.5 text-stone-700">
                                    {/* Dragon's Shadow */}
                                    <div>
                                        <div className="flex justify-between items-end font-bold text-stone-900">
                                            <span>DRAGON'S SHADOW</span>
                                            <span className="border-b border-dotted border-stone-500 flex-grow mx-1 mb-0.5"></span>
                                            <span className="font-mono">
                                                19
                                            </span>
                                        </div>
                                        <div className="pl-3 space-y-1 text-stone-600">
                                            <div className="flex justify-between items-end">
                                                <span>The Great House</span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    19
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>The Well</span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    19
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>Treasure</span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    19
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>Cutter</span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    19
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Festering Pit */}
                                    <div>
                                        <div className="flex justify-between items-end font-bold text-stone-900">
                                            <span>THE FESTERING PIT</span>
                                            <span className="border-b border-dotted border-stone-500 flex-grow mx-1 mb-0.5"></span>
                                            <span className="font-mono">
                                                20
                                            </span>
                                        </div>
                                        <div className="pl-3 space-y-1 text-stone-600">
                                            <div className="flex justify-between items-end">
                                                <span>Blossom Hill</span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    20
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>The Marketplace</span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    21
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>Crafty</span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    21
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>Dreamer</span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    21
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Little Shadowlands */}
                                    <div>
                                        <div className="flex justify-between items-end font-bold text-stone-900">
                                            <span>THE LITTLE SHADOWLANDS</span>
                                            <span className="border-b border-dotted border-stone-500 flex-grow mx-1 mb-0.5"></span>
                                            <span className="font-mono">
                                                21
                                            </span>
                                        </div>
                                        <div className="pl-3 space-y-1 text-stone-600">
                                            <div className="flex justify-between items-end">
                                                <span>The Crematorium</span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    22
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>The Burning Gate</span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    22
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>
                                                    The Houses of the Torturers
                                                </span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    22
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>Vision</span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    22
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <div className="flex justify-between items-end font-bold text-stone-950 uppercase text-xs border-b border-stone-300 pb-1">
                                    <span>Merchant Quarter</span>
                                    <span className="font-mono">26</span>
                                </div>
                                <div className="pl-3 space-y-2 mt-1.5 text-stone-700">
                                    {/* Two Gates */}
                                    <div>
                                        <div className="flex justify-between items-end font-bold text-stone-900">
                                            <span>TWO GATES</span>
                                            <span className="border-b border-dotted border-stone-500 flex-grow mx-1 mb-0.5"></span>
                                            <span className="font-mono">
                                                27
                                            </span>
                                        </div>
                                        <div className="pl-3 space-y-1 text-stone-600">
                                            <div className="flex justify-between items-end">
                                                <span>
                                                    L19: The Unicorn Gate
                                                </span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    27
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>
                                                    L18: The Gate of Increasing
                                                    Fortune
                                                </span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    27
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>Southern Treasures</span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    27
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>Third</span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    28
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Wharves */}
                                    <div>
                                        <div className="flex justify-between items-end font-bold text-stone-900">
                                            <span>THE WHARVES</span>
                                            <span className="border-b border-dotted border-stone-500 flex-grow mx-1 mb-0.5"></span>
                                            <span className="font-mono">
                                                28
                                            </span>
                                        </div>
                                        <div className="pl-3 space-y-1 text-stone-600">
                                            <div className="flex justify-between items-end">
                                                <span>The Northeast Wharf</span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    29
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>The Iron Wharf</span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    29
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>The Grand Wharf</span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    29
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Downhill */}
                                    <div>
                                        <div className="flex justify-between items-end font-bold text-stone-900">
                                            <span>DOWNHILL</span>
                                            <span className="border-b border-dotted border-stone-500 flex-grow mx-1 mb-0.5"></span>
                                            <span className="font-mono">
                                                29
                                            </span>
                                        </div>
                                        <div className="pl-3 space-y-1 text-stone-600">
                                            <div className="flex justify-between items-end">
                                                <span>
                                                    L15: The Little Gate
                                                </span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    30
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>The Little Dock</span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    30
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>Seven Corners</span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    30
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>Jotomon's Dojo</span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    30
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>
                                                    Climbing Towards Heaven
                                                </span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    31
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>Hiroshi</span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    31
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Fields of Gold */}
                                    <div>
                                        <div className="flex justify-between items-end font-bold text-stone-900">
                                            <span>FIELDS OF GOLD</span>
                                            <span className="border-b border-dotted border-stone-500 flex-grow mx-1 mb-0.5"></span>
                                            <span className="font-mono">
                                                32
                                            </span>
                                        </div>
                                        <div className="pl-3 space-y-1 text-stone-600">
                                            <div className="flex justify-between items-end">
                                                <span>
                                                    L17: Daikoku's Garden
                                                </span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    32
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>Star of Silver</span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    32
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>
                                                    Speed of the Northlands
                                                </span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    32
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>Takai-san</span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    32
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>Henjo</span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    33
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* PAGE FOOTER */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>2 * Ryoko Owari &mdash; City of Green Walls</span>
                    <span>CITY OF GREEN WALLS TABLE OF CONTENTS</span>
                </div>
            </div>

            {/* IMAGE 3: TABLE OF CONTENTS (PAGE 3) */}
            <div
                id="col-green-walls-toc-p3"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif min-h-[850px]">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF GREEN WALLS * MAP GUIDE
                </div>

                <div className="space-y-8">
                    {/* Scroll Banner Box Title */}
                    <div className="border-2 border-stone-800 p-4 bg-[#ECE8DC] shadow-inner relative rounded-sm text-center max-w-md mx-auto">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            Table of Contents
                        </h3>
                    </div>

                    {/* Two-Column Layout */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 text-[11px] leading-relaxed">
                        {/* Column 1 */}
                        <div className="space-y-4">
                            <div>
                                <div className="flex justify-between items-end font-bold text-stone-950 uppercase text-xs border-b border-stone-300 pb-1">
                                    <span>Temple Quarter</span>
                                    <span className="font-mono">34</span>
                                </div>
                                <div className="pl-3 space-y-2 mt-1.5 text-stone-700">
                                    {/* Daikoku's Shadow */}
                                    <div>
                                        <div className="flex justify-between items-end font-bold text-stone-900">
                                            <span>DAIKOKU'S SHADOW</span>
                                            <span className="border-b border-dotted border-stone-500 flex-grow mx-1 mb-0.5"></span>
                                            <span className="font-mono">
                                                37
                                            </span>
                                        </div>
                                        <div className="pl-3 space-y-1 text-stone-600">
                                            <div className="flex justify-between items-end">
                                                <span>
                                                    L13: The Temple of Amaterasu
                                                </span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    37
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>
                                                    L12: The Temple of Daikoku
                                                </span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    37
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>
                                                    L14: The Gate of Oni's Teeth
                                                </span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    38
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Small Holies */}
                                    <div>
                                        <div className="flex justify-between items-end font-bold text-stone-900">
                                            <span>THE SMALL HOLIES</span>
                                            <span className="border-b border-dotted border-stone-500 flex-grow mx-1 mb-0.5"></span>
                                            <span className="font-mono">
                                                39
                                            </span>
                                        </div>
                                        <div className="pl-3 space-y-1 text-stone-600">
                                            <div className="flex justify-between items-end">
                                                <span>
                                                    The Temple of Sadahako
                                                </span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    39
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>
                                                    The Old Temple of Shosuro
                                                </span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    39
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>Emori</span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    40
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>Yusrah</span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    40
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <div className="flex justify-between items-end font-bold text-[#1c1917] uppercase text-xs border-b border-stone-300 pb-1">
                                    <span>Licensed Quarter</span>
                                    <span className="font-mono">42</span>
                                </div>
                                <div className="pl-3 space-y-1 mt-1 text-stone-700">
                                    <div className="flex justify-between items-end">
                                        <span>Syrup</span>
                                        <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                        <span className="font-mono">45</span>
                                    </div>
                                    <div className="flex justify-between items-end">
                                        <span>Ginako</span>
                                        <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                        <span className="font-mono">45</span>
                                    </div>
                                    <div className="flex justify-between items-end">
                                        <span>Oko</span>
                                        <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                        <span className="font-mono">45</span>
                                    </div>
                                    <div className="flex justify-between items-end">
                                        <span>Jitsuyoteki Masato</span>
                                        <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                        <span className="font-mono">45</span>
                                    </div>
                                    <div className="flex justify-between items-end">
                                        <span>The Island Dock</span>
                                        <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                        <span className="font-mono">45</span>
                                    </div>
                                    <div className="flex justify-between items-end">
                                        <span>L20: Swords Polished</span>
                                        <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                        <span className="font-mono">46</span>
                                    </div>
                                    <div className="flex justify-between items-end">
                                        <span>L21: The Island Garden</span>
                                        <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                        <span className="font-mono">46</span>
                                    </div>
                                    <div className="flex justify-between items-end">
                                        <span>
                                            L22: The House of Foreign Stories
                                        </span>
                                        <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                        <span className="font-mono">46</span>
                                    </div>
                                    <div className="flex justify-between items-end">
                                        <span>
                                            The House of the Plum Blossom
                                        </span>
                                        <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                        <span className="font-mono">46</span>
                                    </div>
                                    <div className="flex justify-between items-end">
                                        <span>
                                            L23: The House of the Morning Star
                                        </span>
                                        <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                        <span className="font-mono">47</span>
                                    </div>
                                </div>
                            </div>

                            {/* TWO CLAN MONS (SVG) */}
                            <div className="pt-6 border-t border-stone-300 flex justify-center space-x-12">
                                {/* Scorpion Mon */}
                                <div className="flex flex-col items-center">
                                    <svg
                                        viewBox="0 0 100 100"
                                        className="w-16 h-16 text-stone-850">
                                        <circle
                                            cx="50"
                                            cy="50"
                                            r="46"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                        />
                                        <circle
                                            cx="50"
                                            cy="50"
                                            r="41"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1"
                                            strokeDasharray="3 2"
                                        />
                                        {/* Stylized Scorpion Body & Claws */}
                                        <path
                                            d="M 50 15 C 47 25 45 40 45 60 C 45 75 55 75 55 60 C 55 40 53 25 50 15 Z"
                                            fill="currentColor"
                                        />
                                        <path
                                            d="M 50 15 Q 35 15 35 30 Q 35 35 44 38 Q 42 32 50 25 Z"
                                            fill="currentColor"
                                        />
                                        <path
                                            d="M 50 15 Q 65 15 65 30 Q 65 35 56 38 Q 58 32 50 25 Z"
                                            fill="currentColor"
                                        />
                                        {/* Scorpion tail curve */}
                                        <path
                                            d="M 50 72 Q 40 85 50 90 Q 65 85 50 70"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="3"
                                        />
                                        {/* Legs */}
                                        <path
                                            d="M 45 42 Q 25 40 20 48 M 45 50 Q 22 50 18 60 M 45 58 Q 25 60 22 70"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                        />
                                        <path
                                            d="M 55 42 Q 75 40 80 48 M 55 50 Q 78 50 82 60 M 55 58 Q 75 60 78 70"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                        />
                                    </svg>
                                    <span className="font-mono text-[9px] text-stone-500 uppercase mt-1">
                                        Scorpion Clan Mon
                                    </span>
                                </div>

                                {/* Unicorn/Dragon Mon */}
                                <div className="flex flex-col items-center">
                                    <svg
                                        viewBox="0 0 100 100"
                                        className="w-16 h-16 text-stone-850">
                                        <circle
                                            cx="50"
                                            cy="50"
                                            r="46"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                        />
                                        <circle
                                            cx="50"
                                            cy="50"
                                            r="41"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1"
                                            strokeDasharray="3 2"
                                        />
                                        {/* Dragon/Ki-rin dynamic silhouette */}
                                        <path
                                            d="M 30 75 Q 25 50 45 35 Q 50 25 45 15 Q 60 22 55 35 Q 75 45 70 70 Q 55 60 30 75 Z"
                                            fill="currentColor"
                                        />
                                        <path
                                            d="M 55 35 Q 65 25 75 28 Q 70 38 55 35 Z"
                                            fill="currentColor"
                                            stroke="currentColor"
                                            strokeWidth="1"
                                        />
                                        <path
                                            d="M 30 75 Q 40 85 55 85 Q 70 85 75 70"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="3"
                                        />
                                    </svg>
                                    <span className="font-mono text-[9px] text-stone-500 uppercase mt-1">
                                        Dragon Clan Mon
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Column 2 */}
                        <div className="space-y-4">
                            <div>
                                <div className="flex justify-between items-end font-bold text-stone-950 uppercase text-xs border-b border-stone-300 pb-1">
                                    <span>Noble Quarter</span>
                                    <span className="font-mono">48</span>
                                </div>
                                <div className="pl-3 space-y-2 mt-1.5 text-stone-700">
                                    {/* Old Section */}
                                    <div>
                                        <div className="flex justify-between items-end font-bold text-stone-900">
                                            <span>THE OLD SECTION</span>
                                            <span className="border-b border-dotted border-stone-500 flex-grow mx-1 mb-0.5"></span>
                                            <span className="font-mono">
                                                50
                                            </span>
                                        </div>
                                        <div className="pl-3 space-y-1 text-stone-600">
                                            <div className="flex justify-between items-end">
                                                <span>
                                                    The Estate of Asako Kinto
                                                    (P31)
                                                </span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    50
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>
                                                    L5: The Scorpion Garden
                                                </span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    50
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>
                                                    L3: The Shosuro Palace
                                                </span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    51
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>L7: The Civil Hall</span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    51
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>
                                                    L10: The Dragon's Gate
                                                </span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    52
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* New Section */}
                                    <div>
                                        <div className="flex justify-between items-end font-bold text-stone-900">
                                            <span>THE NEW SECTION</span>
                                            <span className="border-b border-dotted border-stone-500 flex-grow mx-1 mb-0.5"></span>
                                            <span className="font-mono">
                                                52
                                            </span>
                                        </div>
                                        <div className="pl-3 space-y-1 text-stone-600">
                                            <div className="flex justify-between items-end">
                                                <span>
                                                    L4: The Ide Residence
                                                </span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    52
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>
                                                    L6: The Magistrate Residence
                                                </span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    53
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>The Bettaku</span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    53
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <div className="flex justify-between items-end font-bold text-stone-950 uppercase text-xs border-b border-stone-300 pb-1">
                                    <span>Appendix</span>
                                    <span className="font-mono">55</span>
                                </div>
                                <div className="pl-3 space-y-2 mt-1.5 text-stone-700">
                                    {/* Outside the Walls */}
                                    <div>
                                        <div className="flex justify-between items-end font-bold text-stone-900">
                                            <span>OUTSIDE THE WALLS</span>
                                            <span className="border-b border-dotted border-stone-500 flex-grow mx-1 mb-0.5"></span>
                                            <span className="font-mono">
                                                55
                                            </span>
                                        </div>
                                        <div className="pl-3 space-y-1 text-stone-600">
                                            <div className="flex justify-between items-end">
                                                <span>
                                                    L28: The Towers of the Eyes
                                                </span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    55
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>
                                                    L30: The Great Lunar Cave
                                                </span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    56
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>
                                                    The Northern Goblin's Rest
                                                    Road
                                                </span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    56
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>
                                                    The Southern Goblin's Rest
                                                    Road
                                                </span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    56
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span>
                                                    The Road Once Hidden
                                                </span>
                                                <span className="border-b border-dotted border-stone-400 flex-grow mx-1 mb-0.5"></span>
                                                <span className="font-mono">
                                                    56
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* BOTANICAL FLORAL ILLUSTRATION (SVG line-art) */}
                            <div className="pt-6 border-t border-stone-300 flex justify-center">
                                <svg
                                    viewBox="0 0 200 120"
                                    className="w-40 h-24 text-stone-500"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.2"
                                    strokeLinecap="round">
                                    {/* Curved flower vines replicating the original look */}
                                    <path d="M 30 110 Q 50 50 100 60 T 170 20" />
                                    <path d="M 30 110 Q 70 80 120 100 T 180 80" />
                                    {/* Leaves */}
                                    <path
                                        d="M 60 78 Q 50 65 62 60 Q 68 70 60 78 Z"
                                        fill="stone-200"
                                    />
                                    <path
                                        d="M 90 62 Q 85 45 95 40 Q 102 50 90 62 Z"
                                        fill="stone-200"
                                    />
                                    <path
                                        d="M 125 72 Q 135 60 128 50 Q 118 60 125 72 Z"
                                        fill="stone-200"
                                    />
                                    {/* Flowers with circular petals */}
                                    <circle
                                        cx="100"
                                        cy="60"
                                        r="4"
                                        fill="currentColor"
                                    />
                                    <circle cx="95" cy="55" r="3" />
                                    <circle cx="105" cy="55" r="3" />
                                    <circle cx="105" cy="65" r="3" />
                                    <circle cx="95" cy="65" r="3" />

                                    <circle
                                        cx="140"
                                        cy="35"
                                        r="4"
                                        fill="currentColor"
                                    />
                                    <circle cx="135" cy="30" r="3" />
                                    <circle cx="145" cy="30" r="3" />
                                    <circle cx="145" cy="40" r="3" />
                                    <circle cx="135" cy="40" r="3" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>

                {/* PAGE FOOTER */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>City Map Guide</span>
                    <span>3</span>
                </div>
            </div>

            {/* IMAGE 4: HOW TO USE THIS BOOK & YEMON'S LEGACY (PAGE 4) */}
            <div
                id="col-green-walls-p4"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif min-h-[950px]">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF GREEN WALLS * GM'S GUIDE
                </div>

                <div className="space-y-8">
                    {/* Scroll Header for "How to Use This Book" */}
                    <div className="border-2 border-stone-800 p-4 bg-[#ECE8DC] shadow-inner relative rounded-sm text-center max-w-md mx-auto">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            How to Use This Book
                        </h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-[11px] leading-relaxed text-justify">
                        {/* Left Column: How to Use This Book Text */}
                        <div className="space-y-4">
                            <p className="first-letter:text-4xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-2 first-letter:text-stone-950">
                                The book &ldquo;City of Stories&rdquo; presents
                                Ryoko Owari from a magistrate's point of view
                                &ndash; it's the book for players. &ldquo;City
                                of Green Walls&rdquo; is also a GM book, but
                                where &ldquo;City of Lies&rdquo; concentrates on
                                the city as a whole, this book breaks Ryoko
                                Owari down Quarter by Quarter and neighborhood
                                by neighborhood to present a more detailed
                                picture.
                            </p>
                            <p>
                                The wrong way to use this book is to dive for it
                                every time the players are going to a particular
                                area and make everyone wait while you look up
                                exactly what that neighborhood is supposed to be
                                like. If the players are going there pursuing a
                                plot, there's no need to throw new stuff at
                                them. You can gloss over the neighborhood
                                politics and concerns.
                            </p>
                            <p>
                                Here's the right way to use this book; skim it
                                once before your heroes reach the city. Re-read
                                any bits you particularly liked (or which
                                confused you). Ignore anything that you don't
                                care for.{' '}
                                <span className="font-bold">
                                    Change whatever you want.
                                </span>{' '}
                                If you know your characters are going into a
                                specific neighborhood next session, familiarize
                                yourself with that area. Use the book to give
                                flavor and impressions &ndash; where
                                appropriate. Don't feel like you have to throw
                                everything in a neighborhood or Quarter at your
                                players the first time they go there; give them
                                a clue or two about the plots or concerns that
                                interest you the most, and let them follow the
                                paths that interest them. That way they get a
                                sense that they're slowly becoming more familiar
                                with the city &ndash; winding their way towards
                                the heart of its secrets.
                            </p>
                            <p>
                                That said, here's a peek at the skeleton of this
                                book. There are six chapters, covering the six
                                Quarters of the city. (Does that make Ryoko
                                Owari a city and a half?) Each chapter starts
                                out with an overview of the Quarter as a whole.
                                Then there's a section on &ldquo;local
                                concerns&rdquo; &ndash; meaning issues of
                                governance or local life that most interest the
                                citizens. This doesn't mean that everyone who
                                lives in the Fisherman's Quarter is worried
                                about fighting{' '}
                                <span className="italic">kajinin</span> gangs;
                                but most people have an opinion and know about
                                the conflict between the Moment's Edge Firemen
                                and the Fire Eaters.
                            </p>
                            <p>
                                Next, there's a section discussing the important
                                people in the Quarter. Everyone from &ldquo;City
                                of Stories&rdquo; is given a place in the city
                                here (except the dead, of course). They may also
                                be placed more specifically in a particular
                                neighborhood. After this overview of each
                                Quarter, there are descriptions of the
                                neighborhoods in that Quarter. Each neighborhood
                                includes noteworthy locations, residents of that
                                area (who may be minor characters without their
                                own entries in other books) and neighborhood
                                concerns.
                            </p>
                            <p>
                                Finally, scattered throughout the book are plot
                                hooks. These are in the familiar
                                &ldquo;Challenge/Focus/Strike&rdquo; format.
                            </p>
                        </div>

                        {/* Right Column: Yemon's Legacy Part 1 */}
                        <div className="space-y-4">
                            <div className="border-b-2 border-stone-800 pb-1 mb-2">
                                <h4 className="font-serif font-black text-lg uppercase tracking-wider text-stone-950">
                                    Yemon's Legacy
                                </h4>
                            </div>

                            <p className="first-letter:text-4xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-2 first-letter:text-stone-950">
                                On pages 38, 47, and 22 are a triad of plot
                                seeds that are a little more developed than the
                                others. That's because they're linked, part of a
                                story called Yemon's Legacy. Part One takes
                                place at the Gate of Oni's Teeth (L14), Part Two
                                takes place in the Island Garden (L21), and the
                                climax occurs in the shadow of the city's
                                crematorium.
                            </p>
                            <p>
                                Here's the brief rundown; many years ago, Kaiu
                                Yemon built a vault to protect something. Yemon
                                didn't know where he built it, other than
                                desolate granite mountains. (They blindfolded
                                him for over a week while they traveled &ndash;
                                sometimes by boat, sometimes on horseback).
                                Yemon didn't know what he was protecting &ndash;
                                other than something valuable. He didn't even
                                know the details of the interior of the
                                structure. He built the outside walls, and was
                                told to spare no expense to making them secure.
                            </p>
                            <p>
                                Yemon was handsomely paid, taken home
                                blindfolded, and promptly kidnapped by a man who
                                refused to identify himself but whom Yemon
                                recognized as a Shosuro by his accent. The
                                Scorpion tortured Yemon until he'd drawn a map
                                of his part of the project. Then the mysterious
                                Shosuro killed him.
                            </p>
                            <p>
                                That all happened about five hundred years ago.
                                Last year, a Mantis clan merchant named Hoji
                                Bokusui engaged the services of a shady shugenja
                                named Yogo Senko. Bokusui was on the trail of a
                                fortune in jade &ndash; if only he could find
                                the vault and enter it safely. He needed Senko
                                to raise the ghost of Yemon, which she did (with
                                some help from her lover, a shugenja named Kuni
                                Hyakken). Yemon was not a cooperative ghost; he
                                told them only that the Shosuros had the map
                                they sought. A few discreet inquiries by Senko
                                eventually attracted the attention of Shosuro
                                Mina &ndash; a descendant of Shosuro Sanzo, the
                                man who extorted the map out of Yemon.
                            </p>
                            <p>
                                What Mina told them was that she suspected she
                                knew where the map was hidden &ndash; but that
                                she didn't know what it led to. Furthermore, she
                                thought her ancestor might have guarded the map,
                                either by mundane or magical means. She
                                suggested they meet in Ryoko Owari to discuss a
                                partnership of mutual advantage. Mina was not
                                being entirely honest with Senko, Bokusui and
                                Hyakken. Stories about the map have been passed
                                through her family for generations, along with
                                severe but
                            </p>
                        </div>
                    </div>
                </div>

                {/* PAGE FOOTER */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>Ryoko Owari &mdash; City of Green Walls</span>
                    <span>4</span>
                </div>
            </div>

            {/* IMAGE 5: YEMON'S LEGACY CONT. & THE CHARACTERS (PAGE 5) */}
            <div
                id="col-green-walls-p5"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif min-h-[950px]">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF GREEN WALLS * THE CHARACTERS
                </div>

                <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-[11px] leading-relaxed text-justify">
                        {/* Left Column: Legacy cont & Characters intro */}
                        <div className="space-y-4">
                            <p className="italic text-stone-700">
                                maddeningly imprecise threats about what dangers
                                will ensue if it's ever used. The map is hidden
                                in Sanzo's burial urn; she plans to use the
                                three conspirators to get the map out of the
                                trapped crypt and urn, then kill them and hide
                                the map somewhere else.
                            </p>
                            <p>
                                There's an onion in the ointment, however;
                                Yemon's ghost didn't just settle when Senko and
                                Hyakken's spell ended. Awakened, he feels
                                terrible remorse for drawing the map in the
                                first place, and has begun haunting his last
                                lineal descendant, a surly youth named Kaiu
                                Joji. Badgered by Yemon, Joji has abandoned his
                                post in the Shadowlands and made his way to
                                Ryoko Owari, intent on finding and destroying
                                the map.
                            </p>
                            <p>
                                In the first plot seed, the magistrates meet
                                Joji. In the second, he busts up the meeting
                                between Mina and Bokusui's cabal &ndash; with
                                fatal results. In the third scene, the
                                magistrates have to confront the survivor(s) in
                                the graveyard and fight for the map.
                            </p>
                            <p>That's the story of Yemon's Legacy.</p>
                            <p className="font-bold">
                                Oh, the map? <br />
                                That's another story &ndash; a bigger one.{' '}
                                <br />
                                Wait.
                            </p>

                            {/* Character Details section begins */}
                            <div className="pt-4 border-t-2 border-stone-800 mt-4">
                                <h4 className="font-serif font-black text-xl uppercase tracking-tight text-stone-950 mb-2">
                                    The Characters of Yemon's Legacy
                                </h4>
                                <p className="text-stone-800">
                                    To make things a little simpler, the
                                    principals are described briefly here, along
                                    with what they know. No stats are given for
                                    them; if I stat them up definitely, they'll
                                    be too tough for some groups and too wimpy
                                    for others. Instead, a general idea of their
                                    ability is given in comparison with your
                                    characters, so that you can build them
                                    tailor made.
                                </p>
                            </div>

                            {/* CHARACTER: KAIU JOJI */}
                            <div className="border border-stone-400 p-3 bg-stone-100/50 rounded-sm space-y-2 mt-4 shadow-sm">
                                <h5 className="font-serif font-bold text-sm uppercase text-stone-950 border-b border-stone-300 pb-0.5">
                                    Kaiu Joji
                                </h5>
                                <p className="text-[10px]">
                                    <span className="font-bold uppercase tracking-wider text-[9px] text-stone-500 block">
                                        Description:
                                    </span>
                                    A hulking, sallow man with greasy hair,
                                    bloodshot eyes and black gums receding from
                                    prominent teeth. He looks like he's just
                                    come off a five day bender. He's surly and
                                    uncooperative. Any Crab can recognize
                                    &ldquo;the taint&rdquo; on an Awareness
                                    check of 10 or higher.
                                </p>
                                <p className="text-[10px]">
                                    <span className="font-bold uppercase tracking-wider text-[9px] text-stone-500 block">
                                        Comparative Toughness:
                                    </span>
                                    Take the highest Insight of any of the
                                    magistrates, add another ten points and
                                    that's Joji. A lot of his points should be
                                    invested in Earth and Strength. He's
                                    probably got the Advantages of Large, and
                                    maybe Strength of the Earth. He's got the
                                    Shadowlands taint at Rank 2 or 3. However,
                                    he's also got a Permanent Injury (internal
                                    bleeding &ndash; in an attempt to alleviate
                                    his taint, he's been grinding up jade and
                                    eating it).{' '}
                                    <span className="font-bold">
                                        Honor: 1. Glory: 1.
                                    </span>
                                </p>
                                <p className="text-[10px] bg-[#ECE8DC] p-1.5 rounded-xs border-l-2 border-stone-600">
                                    <span className="font-bold uppercase tracking-wider text-[9px] text-stone-700 block">
                                        What He Knows:
                                    </span>
                                    His ancestor Yemon built some kind of vault
                                    or fortress. A Shosuro tortured him until he
                                    drew a map, then killed him. Bokusui, Senko
                                    and Hyakken are trying to get the map.
                                </p>
                            </div>
                        </div>

                        {/* Right Column: Characters cont. */}
                        <div className="space-y-4">
                            {/* CHARACTER: HOJI BOKUSUI */}
                            <div className="border border-stone-400 p-3 bg-stone-100/50 rounded-sm space-y-2 shadow-sm">
                                <h5 className="font-serif font-bold text-sm uppercase text-stone-950 border-b border-stone-300 pb-0.5">
                                    Hoji Bokusui
                                </h5>
                                <p className="text-[10px]">
                                    <span className="font-bold uppercase tracking-wider text-[9px] text-stone-500 block">
                                        Description:
                                    </span>
                                    A tough young man who's already wealthy, and
                                    who enjoys the power wealth brings. He's got
                                    sharp eyes, stylish clothes, but the eyes
                                    and mouth of a peasant.
                                </p>
                                <p className="text-[10px]">
                                    <span className="font-bold uppercase tracking-wider text-[9px] text-stone-500 block">
                                        Comparative Toughness:
                                    </span>
                                    Take the lowest Insight of any of the
                                    magistrates and build Bokusui at five points
                                    lower. If you're worried that his conspiracy
                                    won't challenge your PCs (a real possibility
                                    if there are more than three magistrates),
                                    equip him with 2-4 ronin bodyguards.{' '}
                                    <span className="font-bold">
                                        Honor: 1. Glory: 0.
                                    </span>
                                </p>
                                <p className="text-[10px] bg-[#ECE8DC] p-1.5 rounded-xs border-l-2 border-stone-600">
                                    <span className="font-bold uppercase tracking-wider text-[9px] text-stone-700 block">
                                        What He Knows:
                                    </span>
                                    Five hundred years ago, a fortune in jade
                                    was purchased from one of his ancestors. The
                                    treasure vault to hide it in was designed in
                                    part by Kaiu Yemon, who drew a map for
                                    someone from the Shosuro family before his
                                    death.
                                </p>
                            </div>

                            {/* CHARACTER: YOGO SENKO */}
                            <div className="border border-stone-400 p-3 bg-stone-100/50 rounded-sm space-y-2 shadow-sm">
                                <h5 className="font-serif font-bold text-sm uppercase text-stone-950 border-b border-stone-300 pb-0.5">
                                    Yogo Senko
                                </h5>
                                <p className="text-[10px]">
                                    <span className="font-bold uppercase tracking-wider text-[9px] text-stone-500 block">
                                        Description:
                                    </span>
                                    A tall, extremely slender woman in her late
                                    forties. She's still good looking, in a
                                    haughty way, but the bloom is off the rose.
                                    She exhibits a good deal of superior
                                    attitude, but in a kind of sexy way. Her
                                    mask consists of three lengths of black
                                    cord, connected at each end to a headband,
                                    so that they dangle and overlap over her
                                    face without really concealing it.
                                </p>
                                <p className="text-[10px]">
                                    <span className="font-bold uppercase tracking-wider text-[9px] text-stone-500 block">
                                        Comparative Toughness:
                                    </span>
                                    She should have Insight equal to the highest
                                    Insight of any of your characters. She knows{' '}
                                    <span className="italic">maho</span>, and in
                                    addition to her other abilities, she has a{' '}
                                    <span className="italic">nemuranai</span>{' '}
                                    &ndash; a ring that allows her to walk on
                                    water. She's got Shadowlands taint of 2 or
                                    3.{' '}
                                    <span className="font-bold">
                                        Honor: 1. Glory: 1.
                                    </span>
                                </p>
                                <p className="text-[10px] bg-[#ECE8DC] p-1.5 rounded-xs border-l-2 border-stone-600">
                                    <span className="font-bold uppercase tracking-wider text-[9px] text-stone-700 block">
                                        What She Knows:
                                    </span>
                                    What Bokusui knows.
                                </p>
                            </div>

                            {/* CHARACTER: KUNI HYAKKEN */}
                            <div className="border border-stone-400 p-3 bg-stone-100/50 rounded-sm space-y-2 shadow-sm">
                                <h5 className="font-serif font-bold text-sm uppercase text-stone-950 border-b border-stone-300 pb-0.5">
                                    Kuni Hyakken
                                </h5>
                                <p className="text-[10px]">
                                    <span className="font-bold uppercase tracking-wider text-[9px] text-stone-500 block">
                                        Description:
                                    </span>
                                    A burly young man whose pallor is just a
                                    little too stark to be attractive. He's got
                                    a long mustache and beard, and he's plaited
                                    them into two braids after the Unicorn
                                    fashion.
                                </p>
                                <p className="text-[10px]">
                                    <span className="font-bold uppercase tracking-wider text-[9px] text-stone-500 block">
                                        Comparative Toughness:
                                    </span>
                                    He has Insight that's about average for one
                                    of your magistrates. He knows a little{' '}
                                    <span className="italic">maho</span>, he
                                    probably has a fairly high Earth ring, and
                                    he's got a touch of Shadowlands taint (just
                                    a point or so.){' '}
                                    <span className="font-bold">
                                        Honor: 1. Glory: 1.
                                    </span>
                                </p>
                                <p className="text-[10px] bg-[#ECE8DC] p-1.5 rounded-xs border-l-2 border-stone-600">
                                    <span className="font-bold uppercase tracking-wider text-[9px] text-stone-700 block">
                                        What He Knows:
                                    </span>
                                    What Senko knows.
                                </p>
                            </div>

                            {/* CHARACTER: SHOSURO MINA */}
                            <div className="border border-stone-400 p-3 bg-stone-100/50 rounded-sm space-y-2 shadow-sm">
                                <h5 className="font-serif font-bold text-sm uppercase text-stone-950 border-b border-stone-300 pb-0.5">
                                    Shosuro Mina
                                </h5>
                                <p className="text-[10px]">
                                    <span className="font-bold uppercase tracking-wider text-[9px] text-stone-500 block">
                                        Description:
                                    </span>
                                    A plain young woman &ndash; the kind who
                                    never rates a second glance. Her mask is a
                                    blue gauze veil, and she tends to accent her
                                    clan colors with blue.
                                </p>
                                <p className="text-[10px]">
                                    <span className="font-bold uppercase tracking-wider text-[9px] text-stone-500 block">
                                        Comparative Toughness:
                                    </span>
                                    Doesn't matter, since she only shows up for
                                    her death scene.{' '}
                                    <span className="font-bold">
                                        Honor: 2. Glory: 1.
                                    </span>
                                </p>
                                <p className="text-[10px] bg-[#ECE8DC] p-1.5 rounded-xs border-l-2 border-stone-600">
                                    <span className="font-bold uppercase tracking-wider text-[9px] text-stone-700 block">
                                        What She Knows:
                                    </span>
                                    She knows her ancestor Shosuro Sanzo had a
                                    map that showed part of how to get at
                                    something very dangerous. He ordered that
                                    the map be hidden in his funeral urn, and
                                    that anyone outside the family who tried to
                                    steal it should be killed. She also knows
                                    that it's guarded by a riddle, and the key
                                    is to answer like a Shosuro.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* PAGE FOOTER */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>City Map Guide</span>
                    <span>5</span>
                </div>
            </div>

            {/* IMAGE 6: FISHERMAN'S QUARTER / NORTH RIM MAP */}
            <div
                id="col-green-walls-map-p6"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif min-h-[950px]">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CARTOGRAPHIC OVERVIEW * FISHERMAN'S QUARTER
                </div>

                <div className="space-y-6">
                    {/* Scroll Map Header */}
                    <div className="border-2 border-stone-800 p-4 bg-[#ECE8DC] shadow-inner relative rounded-sm text-center max-w-xl mx-auto">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            The Fisherman's Quarter
                        </h3>
                        <p className="font-mono text-[10px] text-stone-600 uppercase mt-1">
                            The North Rim, The Crab Caves & The Docks Districts
                        </p>
                    </div>

                    {/* HIGH FIDELITY GEOMETRICAL VECTOR MAP */}
                    <div className="border-2 border-stone-700 bg-[#EFECE0] p-4 rounded-sm shadow-inner relative overflow-hidden">
                        <svg
                            viewBox="0 0 800 700"
                            className="w-full h-auto bg-[#ECE8DC] rounded border border-stone-400">
                            {/* Grid Lines for Old Document Feel */}
                            <rect
                                width="100%"
                                height="100%"
                                fill="url(#mapGrid)"
                            />

                            {/* Water Way: Docks & River mass bounding the right side */}
                            <path
                                d="M 500 0 C 450 150 500 350 480 480 C 460 550 420 620 380 700 L 800 700 L 800 0 Z"
                                fill="#cad5d6"
                                stroke="#8da4a6"
                                strokeWidth="2.5"
                            />

                            {/* RIVER RIPPLE LINES */}
                            <path
                                d="M 550 50 Q 580 45 620 52"
                                stroke="#8da4a6"
                                strokeWidth="1"
                                fill="none"
                                opacity="0.6"
                            />
                            <path
                                d="M 510 180 Q 560 170 600 185"
                                stroke="#8da4a6"
                                strokeWidth="1"
                                fill="none"
                                opacity="0.6"
                            />
                            <path
                                d="M 530 320 Q 590 310 650 325"
                                stroke="#8da4a6"
                                strokeWidth="1"
                                fill="none"
                                opacity="0.6"
                            />
                            <path
                                d="M 510 460 Q 550 455 610 470"
                                stroke="#8da4a6"
                                strokeWidth="1"
                                fill="none"
                                opacity="0.6"
                            />
                            <path
                                d="M 460 580 Q 520 570 580 590"
                                stroke="#8da4a6"
                                strokeWidth="1"
                                fill="none"
                                opacity="0.6"
                            />

                            {/* THE DISTRICT OUTER WALLS (Thick black/gray lines bounding the left) */}
                            <path
                                d="M 280 0 L 150 160 L 110 320 L 130 500 L 320 660"
                                fill="none"
                                stroke="#292524"
                                strokeWidth="7"
                            />
                            <path
                                d="M 280 0 L 150 160 L 110 320 L 130 500 L 320 660"
                                fill="none"
                                stroke="#e7e5e4"
                                strokeWidth="2"
                            />

                            {/* PEASANT'S WALL DIVIDER (Internal wall separating North Rim and Crab Caves) */}
                            <path
                                d="M 150 160 C 250 180 350 200 490 220"
                                fill="none"
                                stroke="#44403c"
                                strokeWidth="3.5"
                                strokeDasharray="6 3"
                            />

                            {/* INNER BLOCK GRIDS - THE HOUSE BLOCKS (Hundreds of mini-shapes replicating the dense map) */}

                            {/* NORTH RIM HOUSE BLOCKS (Top Left section) */}
                            <g
                                fill="#FAF7F0"
                                stroke="#78716c"
                                strokeWidth="0.75"
                                opacity="0.8">
                                {/* Block 1 */}
                                <rect
                                    x="250"
                                    y="30"
                                    width="30"
                                    height="20"
                                    rx="1"
                                />
                                <rect
                                    x="290"
                                    y="25"
                                    width="25"
                                    height="18"
                                    rx="1"
                                />
                                <rect
                                    x="325"
                                    y="35"
                                    width="30"
                                    height="22"
                                    rx="1"
                                />
                                <rect
                                    x="365"
                                    y="30"
                                    width="22"
                                    height="18"
                                    rx="1"
                                />

                                {/* Block 2 */}
                                <rect
                                    x="210"
                                    y="70"
                                    width="32"
                                    height="22"
                                    rx="1"
                                />
                                <rect
                                    x="252"
                                    y="65"
                                    width="28"
                                    height="20"
                                    rx="1"
                                />
                                <rect
                                    x="290"
                                    y="75"
                                    width="35"
                                    height="25"
                                    rx="1"
                                />
                                <rect
                                    x="335"
                                    y="70"
                                    width="25"
                                    height="20"
                                    rx="1"
                                />
                                <rect
                                    x="370"
                                    y="75"
                                    width="30"
                                    height="22"
                                    rx="1"
                                />
                                <rect
                                    x="410"
                                    y="65"
                                    width="24"
                                    height="18"
                                    rx="1"
                                />

                                {/* Block 3 */}
                                <rect
                                    x="180"
                                    y="110"
                                    width="28"
                                    height="18"
                                    rx="1"
                                />
                                <rect
                                    x="215"
                                    y="105"
                                    width="30"
                                    height="22"
                                    rx="1"
                                />
                                <rect
                                    x="255"
                                    y="115"
                                    width="35"
                                    height="25"
                                    rx="1"
                                />
                                <rect
                                    x="300"
                                    y="110"
                                    width="24"
                                    height="20"
                                    rx="1"
                                />
                                <rect
                                    x="335"
                                    y="120"
                                    width="32"
                                    height="22"
                                    rx="1"
                                />
                                <rect
                                    x="375"
                                    y="115"
                                    width="28"
                                    height="20"
                                    rx="1"
                                />
                                <rect
                                    x="410"
                                    y="125"
                                    width="30"
                                    height="24"
                                    rx="1"
                                />
                            </g>

                            {/* CRAB CAVES HOUSE BLOCKS (Bottom section) */}
                            <g
                                fill="#FAF7F0"
                                stroke="#78716c"
                                strokeWidth="0.75"
                                opacity="0.8">
                                {/* Row 1 */}
                                <rect
                                    x="140"
                                    y="240"
                                    width="26"
                                    height="18"
                                    rx="1"
                                />
                                <rect
                                    x="175"
                                    y="235"
                                    width="30"
                                    height="22"
                                    rx="1"
                                />
                                <rect
                                    x="215"
                                    y="245"
                                    width="28"
                                    height="20"
                                    rx="1"
                                />
                                <rect
                                    x="250"
                                    y="230"
                                    width="32"
                                    height="24"
                                    rx="1"
                                />
                                <rect
                                    x="290"
                                    y="240"
                                    width="25"
                                    height="18"
                                    rx="1"
                                />
                                <rect
                                    x="325"
                                    y="245"
                                    width="30"
                                    height="22"
                                    rx="1"
                                />
                                <rect
                                    x="360"
                                    y="235"
                                    width="28"
                                    height="20"
                                    rx="1"
                                />

                                {/* Row 2 */}
                                <rect
                                    x="135"
                                    y="295"
                                    width="28"
                                    height="20"
                                    rx="1"
                                />
                                <rect
                                    x="170"
                                    y="290"
                                    width="32"
                                    height="24"
                                    rx="1"
                                />
                                <rect
                                    x="210"
                                    y="300"
                                    width="25"
                                    height="18"
                                    rx="1"
                                />
                                <rect
                                    x="245"
                                    y="295"
                                    width="30"
                                    height="22"
                                    rx="1"
                                />
                                <rect
                                    x="285"
                                    y="305"
                                    width="35"
                                    height="25"
                                    rx="1"
                                />
                                <rect
                                    x="330"
                                    y="295"
                                    width="28"
                                    height="20"
                                    rx="1"
                                />
                                <rect
                                    x="365"
                                    y="300"
                                    width="30"
                                    height="22"
                                    rx="1"
                                />

                                {/* Row 3 */}
                                <rect
                                    x="140"
                                    y="355"
                                    width="30"
                                    height="22"
                                    rx="1"
                                />
                                <rect
                                    x="180"
                                    y="350"
                                    width="25"
                                    height="18"
                                    rx="1"
                                />
                                <rect
                                    x="215"
                                    y="360"
                                    width="35"
                                    height="25"
                                    rx="1"
                                />
                                <rect
                                    x="260"
                                    y="355"
                                    width="28"
                                    height="20"
                                    rx="1"
                                />
                                <rect
                                    x="295"
                                    y="365"
                                    width="32"
                                    height="22"
                                    rx="1"
                                />
                                <rect
                                    x="335"
                                    y="355"
                                    width="24"
                                    height="18"
                                    rx="1"
                                />
                                <rect
                                    x="370"
                                    y="360"
                                    width="30"
                                    height="22"
                                    rx="1"
                                />

                                {/* Row 4 */}
                                <rect
                                    x="145"
                                    y="415"
                                    width="28"
                                    height="20"
                                    rx="1"
                                />
                                <rect
                                    x="180"
                                    y="420"
                                    width="32"
                                    height="22"
                                    rx="1"
                                />
                                <rect
                                    x="220"
                                    y="410"
                                    width="24"
                                    height="18"
                                    rx="1"
                                />
                                <rect
                                    x="255"
                                    y="425"
                                    width="35"
                                    height="25"
                                    rx="1"
                                />
                                <rect
                                    x="300"
                                    y="415"
                                    width="28"
                                    height="20"
                                    rx="1"
                                />
                                <rect
                                    x="335"
                                    y="420"
                                    width="30"
                                    height="22"
                                    rx="1"
                                />

                                {/* Row 5 */}
                                <rect
                                    x="150"
                                    y="475"
                                    width="32"
                                    height="24"
                                    rx="1"
                                />
                                <rect
                                    x="190"
                                    y="470"
                                    width="28"
                                    height="20"
                                    rx="1"
                                />
                                <rect
                                    x="225"
                                    y="480"
                                    width="30"
                                    height="22"
                                    rx="1"
                                />
                                <rect
                                    x="265"
                                    y="475"
                                    width="25"
                                    height="18"
                                    rx="1"
                                />
                                <rect
                                    x="295"
                                    y="485"
                                    width="35"
                                    height="25"
                                    rx="1"
                                />
                                <rect
                                    x="340"
                                    y="475"
                                    width="28"
                                    height="20"
                                    rx="1"
                                />

                                {/* Row 6 */}
                                <rect
                                    x="160"
                                    y="535"
                                    width="30"
                                    height="22"
                                    rx="1"
                                />
                                <rect
                                    x="198"
                                    y="530"
                                    width="25"
                                    height="18"
                                    rx="1"
                                />
                                <rect
                                    x="230"
                                    y="540"
                                    width="35"
                                    height="25"
                                    rx="1"
                                />
                                <rect
                                    x="275"
                                    y="535"
                                    width="28"
                                    height="20"
                                    rx="1"
                                />
                                <rect
                                    x="310"
                                    y="545"
                                    width="32"
                                    height="22"
                                    rx="1"
                                />

                                {/* Row 7 */}
                                <rect
                                    x="180"
                                    y="595"
                                    width="28"
                                    height="20"
                                    rx="1"
                                />
                                <rect
                                    x="215"
                                    y="590"
                                    width="32"
                                    height="24"
                                    rx="1"
                                />
                                <rect
                                    x="255"
                                    y="600"
                                    width="25"
                                    height="18"
                                    rx="1"
                                />
                                <rect
                                    x="290"
                                    y="595"
                                    width="30"
                                    height="22"
                                    rx="1"
                                />
                            </g>

                            {/* INDIVIDUAL DOCK DISTRICT OUTLINES (Docks along water side) */}

                            {/* Northwest Dock (Top right water edge) */}
                            <path
                                d="M 430 40 L 490 20 L 485 65 L 420 85 Z"
                                fill="#b1a79d"
                                stroke="#57534e"
                                strokeWidth="1"
                                opacity="0.6"
                            />
                            {/* Ash Street Dock */}
                            <path
                                d="M 440 130 L 490 120 L 480 170 L 425 175 Z"
                                fill="#b1a79d"
                                stroke="#57534e"
                                strokeWidth="1"
                                opacity="0.6"
                            />
                            {/* Blossom Dock */}
                            <path
                                d="M 410 240 L 490 230 L 480 270 L 400 275 Z"
                                fill="#b1a79d"
                                stroke="#57534e"
                                strokeWidth="1"
                                opacity="0.6"
                            />
                            {/* Timber Dock */}
                            <path
                                d="M 390 350 L 475 350 L 470 410 L 380 410 Z"
                                fill="#b1a79d"
                                stroke="#57534e"
                                strokeWidth="1"
                                opacity="0.6"
                            />
                            {/* Fisherman's Dock */}
                            <path
                                d="M 360 480 L 450 480 L 440 535 L 350 535 Z"
                                fill="#b1a79d"
                                stroke="#57534e"
                                strokeWidth="1"
                                opacity="0.6"
                            />

                            {/* LABELED DISTRICT ZONES */}

                            {/* The North Rim */}
                            <rect
                                x="200"
                                y="4"
                                width="80"
                                height="18"
                                fill="#F5F2E9"
                                stroke="#292524"
                                strokeWidth="1"
                            />
                            <text
                                x="240"
                                y="16"
                                fill="#1c1917"
                                fontSize="8"
                                fontWeight="bold"
                                fontFamily="serif"
                                textAnchor="middle">
                                THE NORTH RIM
                            </text>

                            {/* The Docks */}
                            <rect
                                x="680"
                                y="320"
                                width="70"
                                height="30"
                                fill="#EFECE0"
                                stroke="#292524"
                                strokeWidth="1.5"
                            />
                            <text
                                x="715"
                                y="40"
                                fill="#1c1917"
                                fontSize="11"
                                fontWeight="bold"
                                fontFamily="serif"
                                italic="true"
                                textAnchor="middle">
                                The Docks
                            </text>

                            {/* The Crab Caves */}
                            <rect
                                x="650"
                                y="580"
                                width="110"
                                height="40"
                                fill="#EFECE0"
                                stroke="#292524"
                                strokeWidth="1.5"
                            />
                            <text
                                x="705"
                                y="598"
                                fill="#1c1917"
                                fontSize="12"
                                fontWeight="black"
                                fontFamily="serif"
                                textAnchor="middle">
                                The Crab
                            </text>
                            <text
                                x="705"
                                y="612"
                                fill="#1c1917"
                                fontSize="12"
                                fontWeight="black"
                                fontFamily="serif"
                                textAnchor="middle">
                                Caves
                            </text>

                            {/* BRIDGES */}
                            {/* Moment's Edge Bridge (L24) */}
                            <path
                                d="M 480 15 L 530 0 L 535 8 L 485 24 Z"
                                fill="#78716c"
                                stroke="#292524"
                                strokeWidth="1.5"
                            />
                            {/* Bridge of Drunken Lovers (L16) */}
                            <path
                                d="M 330 650 L 400 680 L 395 690 L 325 660 Z"
                                fill="#78716c"
                                stroke="#292524"
                                strokeWidth="1.5"
                            />

                            {/* MAP LABELS AND CONNECTOR LINES */}
                            <g stroke="#1c1917" strokeWidth="1" fill="none">
                                {/* Mme. Yakkoku's */}
                                <path d="M 330 20 L 310 50" />
                                <circle
                                    cx="310"
                                    cy="50"
                                    r="1.5"
                                    fill="#1c1917"
                                />

                                {/* Juniper Teahouse */}
                                <path d="M 460 30 L 420 60" />
                                <circle
                                    cx="420"
                                    cy="60"
                                    r="1.5"
                                    fill="#1c1917"
                                />

                                {/* Fisherman's Gate L25 */}
                                <path d="M 230 45 L 210 80" />
                                <circle
                                    cx="210"
                                    cy="80"
                                    r="1.5"
                                    fill="#1c1917"
                                />

                                {/* The House of Lean Meat P50 */}
                                <path d="M 160 140 L 190 120" />
                                <circle
                                    cx="190"
                                    cy="120"
                                    r="1.5"
                                    fill="#1c1917"
                                />

                                {/* Peasant's Gate L26 */}
                                <path d="M 90 220 L 140 230" />
                                <circle
                                    cx="140"
                                    cy="230"
                                    r="1.5"
                                    fill="#1c1917"
                                />

                                {/* Wretched Gate L27 */}
                                <path d="M 90 560 L 135 520" />
                                <circle
                                    cx="135"
                                    cy="520"
                                    r="1.5"
                                    fill="#1c1917"
                                />

                                {/* Mme. Karaku's Inn */}
                                <path d="M 230 650 L 250 610" />
                                <circle
                                    cx="250"
                                    cy="610"
                                    r="1.5"
                                    fill="#1c1917"
                                />
                            </g>

                            {/* MAP TEXT CALLOUTS */}
                            <g
                                fill="#1c1917"
                                fontSize="8"
                                fontWeight="bold"
                                fontFamily="sans-serif">
                                {/* Moment's Edge Bridge */}
                                <text x="620" y="20" textAnchor="middle">
                                    MOMENT'S EDGE BRIDGE
                                </text>
                                <text
                                    x="620"
                                    y="30"
                                    textAnchor="middle"
                                    fontSize="7"
                                    fill="#78716c">
                                    (L24)
                                </text>

                                {/* Mme. Yakkoku's */}
                                <text x="335" y="15" textAnchor="middle">
                                    MME. YAKKOKU'S
                                </text>

                                {/* Juniper Teahouse */}
                                <text x="490" y="28" textAnchor="middle">
                                    JUNIPER TEAHOUSE
                                </text>

                                {/* Fisherman's Quarter handwritten tag */}
                                <text
                                    x="440"
                                    y="100"
                                    fontSize="11"
                                    italic="true"
                                    fill="#44403c"
                                    fontFamily="serif">
                                    Fisherman's Quarter
                                </text>

                                {/* Northwest Dock */}
                                <text x="560" y="65">
                                    NORTHWEST DOCK
                                </text>

                                {/* Fisherman's Gate L25 */}
                                <text x="230" y="40" textAnchor="middle">
                                    FISHERMAN'S GATE (L25)
                                </text>

                                {/* Ash Street Dock */}
                                <text x="560" y="150">
                                    ASH STREET DOCK
                                </text>

                                {/* The House of Lean Meat P50 */}
                                <text x="145" y="160" textAnchor="middle">
                                    THE HOUSE OF
                                </text>
                                <text x="145" y="170" textAnchor="middle">
                                    LEAN MEAT
                                </text>
                                <text
                                    x="145"
                                    y="180"
                                    textAnchor="middle"
                                    fontSize="7"
                                    fill="#78716c">
                                    (P50)
                                </text>

                                {/* Peasant's Gate L26 */}
                                <text x="85" y="210" textAnchor="middle">
                                    PEASANT'S
                                </text>
                                <text x="85" y="220" textAnchor="middle">
                                    GATE
                                </text>
                                <text
                                    x="85"
                                    y="230"
                                    textAnchor="middle"
                                    fontSize="7"
                                    fill="#78716c">
                                    (L26)
                                </text>

                                {/* Blossom Dock */}
                                <text x="550" y="260">
                                    BLOSSOM DOCK
                                </text>

                                {/* Timber Dock */}
                                <text x="540" y="380">
                                    TIMBER DOCK
                                </text>

                                {/* Fisherman's Dock */}
                                <text x="520" y="500">
                                    FISHERMAN'S DOCK
                                </text>

                                {/* Wretched Gate L27 */}
                                <text x="85" y="550" textAnchor="middle">
                                    WRETCHED
                                </text>
                                <text x="85" y="560" textAnchor="middle">
                                    GATE (L27)
                                </text>

                                {/* Mme. Karaku's Inn */}
                                <text x="210" y="665" textAnchor="middle">
                                    MME. KARAKU'S INN
                                </text>

                                {/* Bridge of Drunken Lovers L16 */}
                                <text x="440" y="650">
                                    BRIDGE OF DRUNKEN
                                </text>
                                <text x="440" y="660">
                                    LOVERS (L16)
                                </text>
                            </g>
                        </svg>
                    </div>
                </div>

                {/* PAGE FOOTER */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>Ryoko Owari &mdash; City of Green Walls</span>
                    <span>6 * CARTOGRAPHY DEPT</span>
                </div>
            </div>

            {/* PAGE 9: THE NORTH RIM & NORTHWEST DOCK */}
            <div
                id="col-green-walls-p9"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif min-h-[950px] mt-12">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF GREEN WALLS * THE NORTH RIM
                </div>

                <div className="space-y-8">
                    {/* Scroll Header */}
                    <div className="border-2 border-stone-800 p-4 bg-[#ECE8DC] shadow-inner relative rounded-sm text-center max-w-lg mx-auto">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            The Fisherman's Quarter: The North Rim
                        </h3>
                    </div>

                    {/* Page Content Columns */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-justify">
                        {/* Left Column - Intro and Northwest Dock */}
                        <div className="space-y-6">
                            {/* Previous Page Run-Over Text */}
                            <div className="p-3 bg-[#ECE8DC]/50 border-l-2 border-stone-500 italic text-stone-700 space-y-2 mb-4">
                                <p>
                                    ...their warehouses of opium poppies.
                                    Watchful's warehouses are spread throughout
                                    the Quarter, but most of them are in the
                                    North Rim or the Loops. Sharp has one
                                    central warehouse near the southwest dock.
                                </p>
                                <p>
                                    Yellow (P52), captain of the Bullfrog and
                                    suspected smuggler, has a small house in the
                                    Loops close to the northwest dock. She
                                    spends little of her time there, however,
                                    preferring the Floating World and the
                                    Merchant Quarter.
                                </p>
                                <p>
                                    Shortcut (P51) the rickshaw driver resides
                                    in the Crab Caves and plies his trade up and
                                    down both sides of the bay. One of his
                                    neighbors is the gambler Lean Meat (P50).
                                </p>
                            </div>

                            <p className="first-letter:text-4xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-2 first-letter:text-stone-950">
                                From the Moment's Edge Bridge (L24) down to
                                Timber Street stretches a neighborhood known as
                                the North Rim. This is where the Moment's Edge
                                Firemen are officially responsible for fire
                                fighting &mdash; and unofficially responsible
                                for just about every type of illegal activity.
                            </p>

                            <div className="space-y-3">
                                <h4 className="font-bold text-stone-950 uppercase border-b border-stone-400 pb-1 text-[11px] tracking-wide">
                                    THE NORTHWEST DOCK
                                </h4>
                                <p>
                                    This is the cleanest and most well-ordered
                                    wharf on its side of the river. (This isn't
                                    saying much &mdash; there's still enough
                                    rats and fish guts to feed a goblin army.)
                                    It's primarily used by small vessels
                                    carrying import items from Unicorn territory
                                    and light cargoes (silk, spices, sake, some
                                    pottery) north on the return journey.
                                    Because this dock is not very deep, larger
                                    barges (such as those used for rice and
                                    timber) cannot easily dock here. Because it
                                    specializes in more expensive items (and
                                    sometimes items that are easier to slip
                                    under a kimono and steal), the warehouses
                                    nearby are in better shape than most in the
                                    Quarter.
                                </p>
                                <p>
                                    In addition to the guards hired by the
                                    captains or merchants, the Moment's Edge
                                    Firemen are often tipped handsomely to make
                                    sure no fires occur in these warehouses.
                                    Merchants willing to accept some pilfering
                                    prefer to eliminate the middleman and hire
                                    the kajinin as guards. (All they ask is that
                                    the Firemen do their stealing before the tax
                                    assessors visit.)
                                </p>
                            </div>
                        </div>

                        {/* Right Column - Adventure Hooks */}
                        <div className="space-y-6">
                            <h4 className="font-serif font-black text-xs text-stone-500 uppercase tracking-widest border-b border-stone-400 pb-1">
                                ADVENTURE HOOKS & PLOTS
                            </h4>

                            {/* Plot Hook 1 */}
                            <div className="p-4 bg-[#ECE8DC] border border-stone-400 rounded-sm space-y-2">
                                <span className="font-mono text-[9px] font-bold text-stone-600 block uppercase tracking-wider">
                                    PLOT HOOK I: THE EMERALD SHIELD
                                </span>
                                <p>
                                    <strong className="text-stone-950">
                                        Challenge:
                                    </strong>{' '}
                                    Agasha Ogoie, a visiting dignitary from the
                                    Dragon Clan, storms into the Magistrate's
                                    residence demanding protection under Part
                                    Two, Section Three of the Emerald
                                    Magistrate's Charter. He claims to have been
                                    threatened by a gang of thugs, and says that
                                    Osako (P10) told him it was a matter for the
                                    Emerald Magistrates.
                                </p>
                                <p>
                                    <strong className="text-stone-950">
                                        Focus:
                                    </strong>{' '}
                                    Ogoie is of high station and is known to
                                    have influence in Otosan Uchi; he's not a
                                    good man to anger. However, the man is a
                                    terrible boor, insisting that the
                                    magistrates accompany him as he boozes and
                                    wenches up and down the length of Teardrop
                                    Island. He keeps looking for a game of dice,
                                    but most gamblers avoid playing with him.
                                    Eventually it comes out that Ogoie lost a
                                    lot of money to a gambler in the Fisherman
                                    Quarter and refused to pay. The gambler
                                    called on some of his Fire Eater friends to
                                    rough Ogoie up, and Ogoie retaliated by
                                    having his servants find the gambler's young
                                    daughter. Then Ogoie killed her.
                                </p>
                                <p>
                                    <strong className="text-stone-950">
                                        Strike:
                                    </strong>{' '}
                                    Ogoie makes no effort to hide what he did;
                                    as far as he (and the letter of the law) is
                                    concerned, it's no big deal. The Fire Eaters
                                    are bound and determined to kill him. Osako
                                    isn't going to stand in their way, since she
                                    has to deal with them once Ogoie leaves town
                                    (one way or the other). So &mdash; do the
                                    magistrates protect a cowardly murderer,
                                    earning the enmity of Ryoko Owari's
                                    gamblers, or do they bungle their job as
                                    bodyguards?
                                </p>
                            </div>

                            {/* Plot Hook 2 */}
                            <div className="p-4 bg-[#ECE8DC] border border-stone-400 rounded-sm space-y-2">
                                <span className="font-mono text-[9px] font-bold text-stone-600 block uppercase tracking-wider">
                                    PLOT HOOK II: THE OPIUM PURGE
                                </span>
                                <p>
                                    <strong className="text-stone-950">
                                        Challenge:
                                    </strong>{' '}
                                    A hotheaded Dragon samurai comes to town
                                    with a dozen men at arms, intent on avenging
                                    the death of his sister, who overdosed on
                                    opium. He's not subtle; he goes to the
                                    Fisherman Quarter and starts killing
                                    everyone he can find who's selling, using,
                                    carrying, or processing opium. This quickly
                                    turns into a riot.
                                </p>
                                <p>
                                    <strong className="text-stone-950">
                                        Focus:
                                    </strong>{' '}
                                    The Emerald Magistrates hear about this at
                                    the same time as Osako (P10), and can either
                                    handle it themselves or leave it to her. If
                                    they leave it to her, she charges in with
                                    the Samurai Squad and arrests the Dragon.
                                    Otherwise, they have a conflict with Osako
                                    (who wants to stop this threat to the opium
                                    trade), both groups of kajinin (who likewise
                                    want to stop him) and the samurai himself.
                                </p>
                                <p>
                                    <strong className="text-stone-950">
                                        Strike:
                                    </strong>{' '}
                                    Regardless of what happens, the samurai
                                    claims he did nothing wrong &mdash; they
                                    were only heimin, after all. Hyobu (G9, P1)
                                    wants him dead to protect the opium trade,
                                    but he claims the right to be tried by the
                                    Emerald Magistrates. They can get involved,
                                    find him guilty, kill him and look good to
                                    Hyobu (but bad to the Dragon clan). Or they
                                    can spare his life, annoy Hyobu and gain an
                                    unpredictable ally. Or they can refuse to
                                    try him and let Osako do whatever she wants.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* PAGE FOOTER */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>Ryoko Owari &mdash; City of Green Walls</span>
                    <span>9</span>
                </div>
            </div>

            {/* PAGE 10: NOTABLE LOCATIONS & PROFILES */}
            <div
                id="col-green-walls-p10"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif min-h-[950px] mt-12">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF GREEN WALLS * THE NORTH RIM
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-2">
                        <h3 className="font-serif font-black text-xl text-stone-950 uppercase tracking-widest">
                            Locations & Residents of the North Rim
                        </h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-justify">
                        {/* Left Column */}
                        <div className="space-y-6">
                            <div className="space-y-3">
                                <h4 className="font-bold text-stone-950 uppercase border-b border-stone-400 pb-1 text-[11px] tracking-wide">
                                    MADAME YAKKOKU'S
                                </h4>
                                <p>
                                    There's a footpath that cuts east from the
                                    Fisherman's Gate (L25) to Teak Street. On
                                    this path there is a small, tidy house that
                                    stands out because it has a garden. This is
                                    Madame Yakkoku's.
                                </p>
                                <p>
                                    Yakkoku herself is an ancient crone who
                                    dispenses herbs and home-brewed medicine.
                                    While the kajinin scoff at her skills, the
                                    people who live and work in the North Rim
                                    know who to come to for the relief of a
                                    fever or to make sure a bone sets straight.
                                </p>
                            </div>

                            <div className="space-y-3">
                                <h4 className="font-bold text-stone-950 uppercase border-b border-stone-400 pb-1 text-[11px] tracking-wide">
                                    THE JUNIPER TEAHOUSE
                                </h4>
                                <p>
                                    This large building is innocuous on the
                                    outside; it's exceptional only because it is
                                    tall (three stories) and very well
                                    maintained. It ought to be; this is the
                                    headquarters of the Moment's Edge Firemen.
                                </p>
                                <p>
                                    Inside, it's a one-stop shop for vice. The
                                    unadorned &ldquo;teahouse&rdquo; on the
                                    first floor dispenses unlicensed sake openly
                                    &mdash; the first drink is free for off-duty
                                    Thunder Guards. Kajinin pimps sit at tables
                                    surrounded by the farm girls they've
                                    purchased and painted into garish geisha
                                    parodies. Stronger stuff is available in the
                                    attic, where the floor is covered with
                                    filthy mattresses and the ceiling is hidden
                                    by a fog of opium smoke. In between, on the
                                    second floor, the chiefs of the kajinin make
                                    their homes.
                                </p>
                                <p>
                                    The first time magistrates approach the
                                    Juniper openly, they see and hear a wave of
                                    fleeing, stumbling people &mdash; opium
                                    dozers, johns and illegal drinkers desperate
                                    to avoid being caught inside. The Moment's
                                    Edge Firemen make some effort to conceal the
                                    true nature of the establishment, but only
                                    enough that magistrates can ignore it if
                                    they choose. They are cordial; they offer
                                    drinks and prepare to get down to the
                                    business of bribes. Magistrates making a
                                    bust are greeted with mild surprise but no
                                    resistance; the kajinin have faith that
                                    Osako (P10) won't let them rot in jail for
                                    long.
                                </p>
                                <p>
                                    Every Fire Eater dreams of watching the
                                    Juniper Teahouse burn to the ground. No Fire
                                    Eater has ever walked into the Juniper
                                    without getting badly thrashed.
                                </p>
                            </div>

                            <div className="p-3 bg-stone-100 border border-stone-300 rounded text-[11px]">
                                <strong className="text-stone-950 uppercase block mb-1">
                                    Neighborhood Residents:
                                </strong>
                                <ul className="list-disc pl-4 space-y-1 text-stone-800 font-serif">
                                    <li>
                                        Watchful (P42) can sometimes be found
                                        here overseeing her opium works, but she
                                        is not a resident.
                                    </li>
                                    <li>
                                        Yellow (P52), the captain of the
                                        Bullfrog and a suspected smuggler, has a
                                        small dwelling here, but she usually
                                        only goes there to sleep.
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* Right Column */}
                        <div className="space-y-6">
                            <div className="p-4 border border-stone-400 bg-[#ECE8DC]/40 rounded-sm space-y-3">
                                <div className="flex justify-between items-baseline border-b border-stone-400 pb-1">
                                    <h4 className="font-bold text-stone-950 uppercase text-[11px] tracking-wide">
                                        NO NOSE (HANA MIRATANARI)
                                    </h4>
                                    <span className="font-mono text-[9px] text-stone-500 font-bold">
                                        P41
                                    </span>
                                </div>
                                <p>
                                    No Nose (or &ldquo;Hana&rdquo;, as he's
                                    called by his few close friends) is the
                                    leader of the Moment's Edge Firemen. Every
                                    time one of them is involved in gambling,
                                    extortion, black marketeering or any other
                                    crime, a portion of the profit goes to No
                                    Nose.
                                </p>
                                <p>
                                    He's tough; he lost his nose in a fight at
                                    age thirteen and has never looked back. He
                                    can pound the hell out of any of his
                                    subordinates, and is probably a match for
                                    many unarmed samurai. His real strength,
                                    however, lies in his vision. He plans,
                                    considers and consolidates where other
                                    criminals simply act. Under his guidance,
                                    the Moment's Edge Firemen have come to
                                    include &ldquo;specialists&rdquo; who are
                                    technically kajinin but who don't have any
                                    duty to fight fires. These
                                    &ldquo;specialists&rdquo; get to wear the
                                    horn, but their only jobs are to be fences,
                                    pimps or pushers. The Strong Arm and Fire
                                    Eater gangs single out these &ldquo;fake
                                    firemen&rdquo; for special punishment when
                                    they catch one alone.
                                </p>
                            </div>

                            <div className="p-4 border border-stone-400 bg-[#ECE8DC]/40 rounded-sm space-y-3">
                                <div className="flex justify-between items-baseline border-b border-stone-400 pb-1">
                                    <h4 className="font-bold text-stone-950 uppercase text-[11px] tracking-wide">
                                        HAPPY (YAKI)
                                    </h4>
                                    <span className="font-mono text-[9px] text-stone-500 font-bold">
                                        P42
                                    </span>
                                </div>
                                <p>
                                    Happy is No Nose's girlfriend. Before her he
                                    had a string of pretty, forgettable lady
                                    companions, but she's different. They've
                                    been together for three years now, and
                                    unlike the others she is deeply interested
                                    in the gang and how it's run. To his
                                    surprise, No Nose has found it very useful
                                    to have Happy with him as a &ldquo;friendly
                                    face&rdquo; for the kajinin. She's sweet and
                                    unfailingly cheerful. Together, they have
                                    the &ldquo;good cop/bad cop&rdquo; routine
                                    down pat. She's helped bring in a lot of
                                    business for them, has recruited
                                    &ldquo;specialists&rdquo; and &mdash;
                                    perhaps most importantly &mdash; has given
                                    No Nose an excuse for when he wants to let
                                    someone off with a warning.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Decorative Illustration (North Rim) */}
                    <div className="pt-4">
                        <svg
                            viewBox="0 0 600 120"
                            className="w-full h-auto bg-[#ECE8DC]/50 border border-stone-400 rounded-sm shadow-inner opacity-90 my-2">
                            <circle
                                cx="500"
                                cy="40"
                                r="15"
                                fill="none"
                                stroke="#78716c"
                                strokeWidth="1"
                                strokeDasharray="3 3"
                            />
                            <line
                                x1="10"
                                y1="90"
                                x2="590"
                                y2="90"
                                stroke="#44403c"
                                strokeWidth="2"
                            />
                            <path
                                d="M20 98 Q 40 94, 60 98 T 100 98 T 140 98 T 180 98 T 220 98 T 260 98 T 300 98 T 340 98 T 380 98 T 420 98 T 460 98 T 500 98 T 540 98 T 580 98"
                                fill="none"
                                stroke="#78716c"
                                strokeWidth="1"
                            />
                            <line
                                x1="80"
                                y1="70"
                                x2="80"
                                y2="110"
                                stroke="#44403c"
                                strokeWidth="3"
                            />
                            <line
                                x1="95"
                                y1="75"
                                x2="95"
                                y2="110"
                                stroke="#44403c"
                                strokeWidth="3"
                            />
                            <rect
                                x="70"
                                y="65"
                                width="120"
                                height="8"
                                fill="#ECE8DC"
                                stroke="#44403c"
                                strokeWidth="2"
                            />
                            <path
                                d="M350 90 L360 75 L420 75 L435 90 Z"
                                fill="#ECE8DC"
                                stroke="#44403c"
                                strokeWidth="2"
                            />
                            <line
                                x1="390"
                                y1="75"
                                x2="390"
                                y2="40"
                                stroke="#44403c"
                                strokeWidth="2"
                            />
                            <path
                                d="M390 45 L415 55 L390 65 Z"
                                fill="none"
                                stroke="#44403c"
                                strokeWidth="1.5"
                            />
                            <path
                                d="M150 65 L180 40 L210 65 Z"
                                fill="#ECE8DC"
                                stroke="#44403c"
                                strokeWidth="1.5"
                            />
                            <path
                                d="M205 65 L225 45 L245 65 Z"
                                fill="#ECE8DC"
                                stroke="#44403c"
                                strokeWidth="1.5"
                            />
                            <text
                                x="20"
                                y="30"
                                className="font-mono text-[9px] fill-stone-500 uppercase tracking-widest">
                                Illustration: Riverbank of the North Rim
                            </text>
                        </svg>
                    </div>
                </div>

                {/* PAGE FOOTER */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>Ryoko Owari &mdash; City of Green Walls</span>
                    <span>10</span>
                </div>
            </div>

            {/* PAGE 11: THE CRAB CAVES & CONCERNS */}
            <div
                id="col-green-walls-p11"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif min-h-[950px] mt-12">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF GREEN WALLS * THE CRAB CAVES
                </div>

                <div className="space-y-8">
                    {/* Scroll Header */}
                    <div className="border-2 border-stone-800 p-4 bg-[#ECE8DC] shadow-inner relative rounded-sm text-center max-w-lg mx-auto">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            The Fisherman's Quarter: The Crab Caves
                        </h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-justify">
                        {/* Left Column - Concerns & Plots */}
                        <div className="space-y-6">
                            <div className="space-y-3">
                                <h4 className="font-bold text-stone-950 uppercase border-b border-stone-400 pb-1 text-[11px] tracking-wide">
                                    NEIGHBORHOOD CONCERNS
                                </h4>
                                <p>
                                    Many people in the North Rim are allied with
                                    the Moment's Edge Firemen (or at least
                                    tolerate them) and have become increasingly
                                    nervous and upset over incursions by the
                                    Strong Arm Firemen from across the river.
                                    Their attitude towards the Moment's Edge
                                    Firemen usually ranges from admiration to
                                    grudging acceptance (&ldquo;Yeah, they're
                                    scum, but they're our scum &mdash; and at
                                    least they aren't too pushy about
                                    it.&rdquo;) The Strong Arm are seen as
                                    dangerous, unpredictable and violent
                                    interlopers.
                                </p>
                                <p>
                                    This concern is especially keen on the part
                                    of those legitimate merchants and residents
                                    who would like to see their neighborhood get
                                    a little nicer. To achieve that end, they
                                    hope to attract more merchants (and a better
                                    class of them), as well as possibly the
                                    interest of nobles. (It's unlikely, but it
                                    could happen.) They have some advantages
                                    &mdash; the Moment's Edge Firemen may be
                                    violent and intolerant, but they're
                                    predictable and would understand the value
                                    of keeping a low profile. Furthermore, the
                                    Northeast Dock has already made some decent
                                    merchants familiar with the North Rim. The
                                    citizens who want to see the neighborhood
                                    improve are extremely courteous and helpful
                                    to any wealthy-looking merchant who visits,
                                    and absolutely abase themselves before
                                    samurai.
                                </p>
                            </div>

                            {/* Plots Box */}
                            <div className="p-4 border border-stone-400 bg-[#ECE8DC]/40 rounded-sm space-y-3">
                                <span className="font-mono text-[9px] font-bold text-stone-600 block uppercase tracking-wider border-b border-stone-300 pb-1">
                                    NEIGHBORHOOD PLOTS
                                </span>
                                <p>
                                    <strong className="text-stone-950">
                                        Challenge:
                                    </strong>{' '}
                                    The Magistrates hear that there's a fire in
                                    the North Rim and that the Moment's Edge
                                    Firemen are doing nothing to quench it.
                                </p>
                                <p>
                                    <strong className="text-stone-950">
                                        Focus:
                                    </strong>{' '}
                                    When they arrive on the scene, they see the
                                    kajinin gang dividing their efforts between
                                    preventing the spread of the fire (which is
                                    consuming a small warehouse near the city
                                    wall), and keeping a growing crowd away. As
                                    they get nearer, they see that Osako (P10)
                                    is on the scene with the Thunder Guard
                                    (G10), busily trying to control the crowd.
                                    She's grateful for any assistance the
                                    Emerald Magistrates can offer. She can also
                                    explain why no one can get too close to the
                                    fire; the warehouse was full of opium.
                                </p>
                                <p>
                                    <strong className="text-stone-950">
                                        Strike:
                                    </strong>{' '}
                                    If they investigate, the Emerald Magistrates
                                    learn some curious facts. There was a tunnel
                                    between the warehouse and a poppy field
                                    outside the city, enabling the warehouse's
                                    owners to skim from the fields at night and
                                    process the opium during the day. They all
                                    died in the fire &mdash; but were apparently
                                    beaten to death before the blaze started.
                                    Furthermore, witnesses and clues indicate
                                    the fire was started by the local kajinin.
                                    Figuring out why the Moment's Edge firemen
                                    were destroying an opium operation, instead
                                    of skimming from it or annexing it, can
                                    provide the magistrates with their first
                                    hints about who really runs the cartels...
                                </p>
                            </div>
                        </div>

                        {/* Right Column - Crab Caves Intro & Lean Meat */}
                        <div className="space-y-6">
                            <p className="first-letter:text-4xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-2 first-letter:text-stone-950">
                                The neighborhood called the Crab Caves was the
                                location of Ryoko Owari's first red light
                                district. When the city was young, prostitutes,
                                actors and other unsavory types were chased out
                                by the magistrates but tolerated on the other
                                side of the river, where only those corrupt
                                souls who sought them out would be tempted by
                                their lascivious wiles.
                            </p>
                            <p>
                                By the time the city walls were built, there was
                                a bridge across the river to make the
                                aforementioned wiles more readily accessible.
                                This is the neighborhood where the Crab army of
                                Hida Atsushige (G4) was seduced and broken. It
                                has been called &ldquo;The Crab Caves&rdquo;
                                ever since.
                            </p>
                            <p>
                                Since the licensing of Teardrop Island, the Crab
                                Caves have become the only thing worse than a
                                nightless city &mdash; a second-rate nightless
                                city. From sunset to sunup, this is the domain
                                of inferior courtesans, cut-rate fences,
                                bumbling grifters and penny-ante pushers. During
                                the day they scuttle back indoors to make room
                                for the city's biggest (and many say best) fish
                                market, which stretches from the Bridge of
                                Drunken Lovers (L16) up West Bay Avenue towards
                                the Fisherman's Dock (see The Loops, page 13).
                            </p>
                            <p>
                                The Crab Caves lie between the Wretched Gate
                                (L27) and Timber Street.
                            </p>

                            <div className="space-y-3 pt-4 border-t border-stone-300">
                                <h4 className="font-bold text-stone-950 uppercase border-b border-stone-400 pb-1 text-[11px] tracking-wide">
                                    THE HOUSE(S) OF LEAN MEAT
                                </h4>
                                <p>
                                    As the gambler Lean Meat (P50) became more
                                    prosperous, he bought two run-down houses
                                    near the Peasant's Gate (L26) and moved his
                                    younger brothers and sisters into them.
                                    Since that time, he's knocked down two
                                    outside walls and joined the houses
                                    together, making one large and awkward
                                    structure out of two. Despite its odd
                                    appearance, the house of Lean Meat is always
                                    busy, swarming with the many friends,
                                    associates, relatives and debtors of the
                                    popular gambler. Almost against his will,
                                    Lean Meat is becoming something of a
                                    neighborhood authority. Lean Meat has never
                                    hosted his weekly dice game in his house,
                                    and he never will.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* PAGE FOOTER */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>Ryoko Owari &mdash; City of Green Walls</span>
                    <span>11</span>
                </div>
            </div>

            {/* PAGE 12: THE CRAB CAVES MAP & PROFILES */}
            <div
                id="col-green-walls-p12"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif min-h-[950px] mt-12">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF GREEN WALLS * CRAB CAVES
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-2">
                        <h3 className="font-serif font-black text-xl text-stone-950 uppercase tracking-widest">
                            Crab Caves Cartography & Residents
                        </h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-justify">
                        {/* Left Column - Map & Fisherman's Dock / Karaku Inn */}
                        <div className="space-y-4">
                            {/* Crab Caves Vector Map */}
                            <div className="border border-stone-800 rounded p-1 bg-[#ECE8DC]/50 shadow-inner">
                                <svg
                                    viewBox="0 0 400 240"
                                    className="w-full h-auto bg-[#ECE8DC]/70 border border-stone-400 rounded-sm shadow-inner p-2">
                                    <path
                                        d="M 0 0 C 150 50, 250 150, 400 200 L 400 240 L 0 240 Z"
                                        fill="#E2DDD0"
                                        opacity="0.5"
                                    />
                                    <path
                                        d="M 0 0 C 150 50, 250 150, 400 200"
                                        fill="none"
                                        stroke="#78716c"
                                        strokeWidth="2"
                                        strokeDasharray="4 4"
                                    />
                                    <line
                                        x1="20"
                                        y1="20"
                                        x2="250"
                                        y2="160"
                                        stroke="#44403c"
                                        strokeWidth="12"
                                        strokeLinecap="round"
                                        opacity="0.15"
                                    />
                                    <text
                                        x="130"
                                        y="90"
                                        className="font-mono text-[8px] fill-stone-600 rotate-[31deg] tracking-wider">
                                        WEST BAY AVENUE
                                    </text>
                                    <rect
                                        x="230"
                                        y="170"
                                        width="16"
                                        height="16"
                                        fill="#F5F2E9"
                                        stroke="#44403c"
                                        strokeWidth="2"
                                    />
                                    <text
                                        x="252"
                                        y="180"
                                        className="font-serif text-[8px] font-bold fill-stone-900">
                                        Peasant's Gate (L26)
                                    </text>
                                    <rect
                                        x="180"
                                        y="130"
                                        width="30"
                                        height="20"
                                        fill="#F5F2E9"
                                        stroke="#44403c"
                                        strokeWidth="1.5"
                                    />
                                    <text
                                        x="185"
                                        y="142"
                                        className="font-serif text-[7px] font-bold fill-stone-800">
                                        Lean Meat (P50)
                                    </text>
                                    <rect
                                        x="50"
                                        y="30"
                                        width="40"
                                        height="10"
                                        fill="#F5F2E9"
                                        stroke="#44403c"
                                        strokeWidth="1.5"
                                    />
                                    <text
                                        x="52"
                                        y="38"
                                        className="font-serif text-[7px] font-bold fill-stone-800">
                                        Fisherman's Dock
                                    </text>
                                    <rect
                                        x="100"
                                        y="70"
                                        width="35"
                                        height="18"
                                        fill="#F5F2E9"
                                        stroke="#44403c"
                                        strokeWidth="1.5"
                                    />
                                    <text
                                        x="102"
                                        y="81"
                                        className="font-serif text-[7px] font-bold fill-stone-800">
                                        Karaku's Inn
                                    </text>
                                    <text
                                        x="250"
                                        y="220"
                                        className="font-serif italic text-[10px] fill-stone-500">
                                        River of Gold
                                    </text>
                                    <text
                                        x="10"
                                        y="230"
                                        className="font-mono text-[7px] fill-stone-400">
                                        CRAB CAVES DISTRICT REFERENCE MAP
                                    </text>
                                </svg>
                            </div>

                            <div className="space-y-3 pt-2">
                                <h4 className="font-bold text-stone-950 uppercase border-b border-stone-400 pb-1 text-[11px] tracking-wide">
                                    THE FISHERMAN'S DOCK
                                </h4>
                                <p>
                                    The small fishing boats that ply the river
                                    dock here to unload their wares, which is
                                    why the fish market in this neighborhood is
                                    known for freshness. Boats are coming and
                                    going at all hours, making this a busy place
                                    &mdash; and a dangerous one for anyone who
                                    isn't used to walking on wet, rotted wood
                                    that's been sliced down by the slime and
                                    blood of countless fish. It quiets down
                                    substantially at night, but there are still
                                    a few boats that go out at night to hunt the
                                    elusive moonfish. (Raw moonfish eyes are
                                    prized as aphrodisiacs by some connoisseurs.
                                    The rest of the fish tastes terrible, but
                                    can still be unloaded to those who can't
                                    afford to be choosy. The eyes alone can pay
                                    for the price of landing a moonfish &mdash;
                                    selling the meat is just extra.)
                                </p>
                            </div>

                            <div className="space-y-3">
                                <h4 className="font-bold text-stone-950 uppercase border-b border-stone-400 pb-1 text-[11px] tracking-wide">
                                    MADAME KARAKU'S INN
                                </h4>
                                <p>
                                    This ugly place is where old, used-up
                                    prostitutes go. It is the cheapest, and
                                    arguably most depressing, den of sin in a
                                    city known for them. Something about the
                                    very building seems to suck every spark of
                                    life and vitality out of the unfortunate
                                    women who work here, leaving them dead-eyed
                                    husks serving the lusts of men who are
                                    almost as poor, desperate and wasted as they
                                    themselves. There are rumors around the
                                    neighborhood that Madame Karaku is an evil
                                    sorceress who drains the lifeblood from her
                                    charges on a nightly basis. This isn't true;
                                    it just looks that way. When women fall long
                                    and far, this is where they land.
                                </p>
                                <p className="italic text-stone-700">
                                    The ronin Jaw (P35) is sometimes seen around
                                    Madame Karaku's, though he denies it &mdash;
                                    and if confronted with proof, denies being a
                                    client.
                                </p>
                            </div>
                        </div>

                        {/* Right Column - Residents Profiles & Concerns */}
                        <div className="space-y-6">
                            <div className="p-3 bg-stone-100 border border-stone-300 rounded text-[11px] space-y-1">
                                <strong className="text-stone-950 uppercase block mb-1">
                                    Neighborhood Residents:
                                </strong>
                                <ul className="list-disc pl-4 space-y-1 text-stone-800">
                                    <li>
                                        Lean Meat (P50) lives here in his
                                        peculiar house(s).
                                    </li>
                                    <li>
                                        The ronin Jaw (P35) also makes this
                                        neighborhood his home.
                                    </li>
                                    <li>
                                        The ronin Ample (P32) is living here
                                        while he tries to get employment as a
                                        deputy again.
                                    </li>
                                    <li>
                                        Shortcut (P51), a onetime ally of Matsu
                                        Shigeko, has a dwelling here.
                                    </li>
                                </ul>
                            </div>

                            <div className="p-4 border border-stone-400 bg-[#ECE8DC]/40 rounded-sm space-y-3">
                                <div className="flex justify-between items-baseline border-b border-stone-400 pb-1">
                                    <h4 className="font-bold text-stone-950 uppercase text-[11px] tracking-wide">
                                        MADAME KARAKU
                                    </h4>
                                    <span className="font-mono text-[9px] text-stone-500 font-bold">
                                        P51
                                    </span>
                                </div>
                                <p>
                                    A sharp-eyed old woman who looks as if she's
                                    never seen a good deed done, Madame Karaku
                                    has managed to put together a comfortable
                                    life by scraping together the pennies earned
                                    by her wretched flock. She's known for her
                                    bad temper and the duration of her grudges.
                                    The Fire Eaters offer her some protection
                                    for her money, but even they don't like her.
                                </p>
                            </div>

                            <div className="p-4 border border-stone-400 bg-[#ECE8DC]/40 rounded-sm space-y-3">
                                <div className="flex justify-between items-baseline border-b border-stone-400 pb-1">
                                    <h4 className="font-bold text-stone-950 uppercase text-[11px] tracking-wide">
                                        BIGGER (HIROI)
                                    </h4>
                                    <span className="font-mono text-[9px] text-stone-500 font-bold">
                                        P50
                                    </span>
                                </div>
                                <p>
                                    The man called Bigger is the leader of the
                                    Fire Eaters, inasmuch as they have a leader.
                                    This doesn't mean he makes plans for them,
                                    the way that No Nose (page 10) makes plans
                                    for the Moment's Edge Firemen. It just means
                                    that when Bigger says to do something, the
                                    other kajinin do it and don't argue. It also
                                    means that he can punish those Fire Eaters
                                    who do something he doesn't like &mdash; but
                                    this doesn't mean they have to ask his
                                    permission before doing anything. They just
                                    have to respect his opinion.
                                </p>
                                <p>
                                    Lately, Bigger has been feeling insecure.
                                    He's almost thirty. His mighty physique is
                                    starting to turn soft where it should be
                                    strong, and is getting tight and sore where
                                    it once obeyed his every whim. He's started
                                    to think some of his lieutenants could beat
                                    him in a fair fight &mdash; which has only
                                    made him more desperate to prove that he's
                                    still as tough as he ever was. In short,
                                    Bigger needs to somehow change himself from
                                    the top dog in a chaotic pack into a genuine
                                    leader &mdash; someone who's the smartest,
                                    not just the toughest. Until he does, he
                                    (and the Fire Eaters) are vulnerable.
                                </p>
                            </div>

                            <div className="space-y-2 border-t border-stone-300 pt-4 text-[11px]">
                                <strong className="text-stone-950 uppercase block">
                                    NEIGHBORHOOD CONCERNS:
                                </strong>
                                <p>
                                    The biggest issue among the residents of the
                                    Crab Caves concerns the Wretched Gate (L27).
                                    Currently, the gate is not sealed after
                                    nightfall, although it is guarded. This
                                    means that eta from the Leatherworker's
                                    Quarter have free access to the neighborhood
                                    at all hours.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* PAGE FOOTER */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>Ryoko Owari &mdash; City of Green Walls</span>
                    <span>12</span>
                </div>
            </div>

            {/* PAGE 13: THE LOOPS & PLOTS */}
            <div
                id="col-green-walls-p13"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif min-h-[950px] mt-12">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF GREEN WALLS * THE LOOPS
                </div>

                <div className="space-y-8">
                    {/* Scroll Header */}
                    <div className="border-2 border-stone-800 p-4 bg-[#ECE8DC] shadow-inner relative rounded-sm text-center max-w-lg mx-auto">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            The Fisherman's Quarter: The Loops
                        </h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-justify">
                        {/* Left Column - Concerns Cont & Loops Intro */}
                        <div className="space-y-6">
                            <div className="space-y-3">
                                <p>
                                    Some people think this is just great. After
                                    all, the eta have money to spend just like
                                    everyone else. Unlike most others, they
                                    can't go to Teardrop Island. This makes eta
                                    &ldquo;tourists&rdquo; a foundation of the
                                    Crab Caves' night time industries. The
                                    pushers, pimps and prostitutes are happy to
                                    see the gate stay open, and so far they've
                                    had decisive pull with the Fire Eaters.
                                </p>
                                <p>
                                    On the other hand, there are a lot of people
                                    in the area who don't have many they can
                                    look down on &mdash; but they can look down
                                    on an eta. Especially a drunk, debauched
                                    eta. These people (many of whom are the
                                    backbone of the neighborhood's legitimate
                                    and legal economy) see the leatherworkers as
                                    a necessary evil during the day, but an
                                    odious nuisance at night. They want them
                                    out, and have been pleading to the Fire
                                    Eaters, the Thunder Guard and any
                                    magistrates they can find to shut the gate
                                    &mdash; and thus shut down much of the vice
                                    in the Crab Caves.
                                </p>
                            </div>

                            {/* Plots Box */}
                            <div className="p-4 border border-stone-400 bg-[#ECE8DC]/40 rounded-sm space-y-3">
                                <span className="font-mono text-[9px] font-bold text-stone-600 block uppercase tracking-wider border-b border-stone-300 pb-1">
                                    NEIGHBORHOOD PLOTS
                                </span>
                                <p>
                                    <strong className="text-stone-950">
                                        Challenge:
                                    </strong>{' '}
                                    An order comes down from the Emerald
                                    Champion that all city gates are to be shut
                                    at nightfall to increase national security.
                                    However, local Emerald Magistrates may issue
                                    exceptions to the law for gates that are
                                    &ldquo;obviously secure&rdquo; and which
                                    would pose no threat to local or national
                                    security if left open.
                                </p>
                                <p>
                                    <strong className="text-stone-950">
                                        Focus:
                                    </strong>{' '}
                                    Various groups begin petitioning the Emerald
                                    Magistrates to issue exceptions. The loudest
                                    requests &mdash; both for and against an
                                    exception &mdash; refer to the Wretched
                                    Gate.
                                </p>
                                <p>
                                    <strong className="text-stone-950">
                                        Strike:
                                    </strong>{' '}
                                    Hyobu would prefer the Gate stay open, but
                                    this is one time that going against her will
                                    won't even result in a shift on the
                                    Popularity Chart. A conflict between eta and
                                    heimin really is beneath her notice.
                                    Eyebrows wants it shut, but a lot of other
                                    eta want it open. What will the magistrates
                                    decide?
                                </p>
                            </div>

                            <p className="first-letter:text-4xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-2 first-letter:text-stone-950 border-t border-stone-300 pt-4">
                                This small neighborhood covers the dockside
                                around the three wharves between Juniper Loop
                                and Pine Loop. It extends back as far as Salmon
                                Avenue. Although the Loops overlap both the
                                territories of the Fire Eaters (G12) and of the
                                Moment's Edge gang, the Loops really have a
                                different flavor than either the Crab Caves or
                                the North Rim neighborhoods.
                            </p>
                        </div>

                        {/* Right Column - Loops Docks details */}
                        <div className="space-y-6">
                            <p>
                                This flavor comes from the sailors and
                                stevedores who make up the bulk of the
                                neighborhood's people. The transient nature of
                                the sailors gives this area a cosmopolitan
                                flavor missing in much of the city &mdash;
                                rumors from up and down Rokugan's coast can be
                                heard here, along with the latest stories
                                floating along the River of Gold.
                            </p>

                            <div className="space-y-3 pt-4 border-t border-stone-300">
                                <h4 className="font-bold text-stone-950 uppercase border-b border-stone-400 pb-1 text-[11px] tracking-wide">
                                    THE ASH STREET DOCK
                                </h4>
                                <p>
                                    The dock off of Ash Street is primarily used
                                    for the transport of rice and other
                                    foodstuffs. Sometimes barges dock here
                                    before carrying truly heroic shipments of
                                    sake downstream, but mostly the business
                                    here is rice. In addition to the dock, there
                                    are a great number of coopers and warehouses
                                    around. There are also several good sized
                                    sake brewers here, several of whom have
                                    licenses to sell their wares to thirsty
                                    passers-by.
                                </p>
                            </div>

                            <div className="space-y-3">
                                <h4 className="font-bold text-stone-950 uppercase border-b border-stone-400 pb-1 text-[11px] tracking-wide">
                                    THE TIMBER DOCK
                                </h4>
                                <p>
                                    Oddly enough, the Timber Dock is not the
                                    dock at the end of Timber Street; that's the
                                    Blossom Dock. Timber Street is an old one,
                                    which predates the city wall. Logs used to
                                    be hauled straight down Timber Street to the
                                    dock, and were there sent up or downstream
                                    for construction. However, when the city
                                    wall was built a coalition of merchants from
                                    Forest Street (which was then called Arrow
                                    Road) lobbied successfully to have the gate
                                    put by their street. It then became much
                                    easier for the foresters to bring their
                                    wares to the dock at the end of that street.
                                    However, the demand for timber became so
                                    great that most of the merchants on Arrow
                                    Road went out of business because no one
                                    wanted to try to get past the carts of
                                    timber that were always clogging the street.
                                    The thoroughfare was renamed Forest Street,
                                    and timber has been hauled down it ever
                                    since.
                                </p>
                            </div>

                            <div className="space-y-3">
                                <h4 className="font-bold text-stone-950 uppercase border-b border-stone-400 pb-1 text-[11px] tracking-wide">
                                    THE BLOSSOM DOCK
                                </h4>
                                <p>
                                    The dock at the end of Timber Street
                                    technically belongs to the merchant Sharp
                                    (P40), but everyone knows its true master is
                                    Bayushi Korechika (P5). Though the samurai
                                    never openly visits except during times of
                                    trouble, there are perpetual rumors that he
                                    appears in disguise to keep an eye on his
                                    business. This business is, of course, the
                                    storage and transport of opium poppies.
                                </p>
                                <p>
                                    The business Korechika conducts within Ryoko
                                    Owari is completely legal; the poppies are
                                    only processed into illegal form downstream
                                    at Necessary Village. Here the legal poppies
                                    are stored and shipped under the watchful
                                    eye of his hired muscle.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* PAGE FOOTER */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>Ryoko Owari &mdash; City of Green Walls</span>
                    <span>13</span>
                </div>
            </div>

            {/* PAGE 14: THE LOOPS MAP & RESIDENTS */}
            <div
                id="col-green-walls-p14"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif min-h-[950px] mt-12">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF GREEN WALLS * THE LOOPS
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-2">
                        <h3 className="font-serif font-black text-xl text-stone-950 uppercase tracking-widest">
                            The Loops Cartography & Residents
                        </h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-justify">
                        {/* Left Column - Blossom Dock cont, Residents, Mad Nuiko */}
                        <div className="space-y-6">
                            <p>
                                The Fire Eaters have an extremely close
                                understanding with Sharp and Korechika, and
                                their presence in this area is heavy. They
                                protect his warehouses against fire and against
                                other threats, in return for a piece of the
                                action. The wharf is dark with the smudged
                                remains of the raw opium packed here, and
                                sometimes desperate addicts have been known to
                                sweep up the chaff from the street and docks to
                                smoke it.
                            </p>

                            <div className="p-3 bg-stone-100 border border-stone-300 rounded text-[11px] space-y-1">
                                <strong className="text-stone-950 uppercase block mb-1">
                                    Neighborhood Residents:
                                </strong>
                                <ul className="list-disc pl-4 space-y-1 text-stone-800">
                                    <li>
                                        While the merchant Sharp (P40) does not
                                        live here, he is sometimes seen around,
                                        watching over his valuable property.
                                    </li>
                                    <li>
                                        The same can be said of Bayushi
                                        Korechika (P5), though his visits are
                                        extremely rare and usually mean trouble.
                                    </li>
                                    <li>
                                        When he's in town, the sailor Shrimp
                                        (P34) stays at a small inn in this area.
                                    </li>
                                </ul>
                            </div>

                            <div className="p-4 border border-stone-400 bg-[#ECE8DC]/40 rounded-sm space-y-3">
                                <div className="flex justify-between items-baseline border-b border-stone-400 pb-1">
                                    <h4 className="font-bold text-stone-950 uppercase text-[11px] tracking-wide">
                                        MAD NUIKO
                                    </h4>
                                    <span className="font-mono text-[9px] text-stone-500 font-bold">
                                        P52
                                    </span>
                                </div>
                                <p>
                                    This beggar woman is known for her loud
                                    voice, funny accent, crazed ranting, and
                                    disturbing eyes. She wanders the streets of
                                    the Loops, loudly decrying the samurai who
                                    despoiled her of her honor. When asked who
                                    it was, she refuses to name him, saying she
                                    took an oath to confront him only to his
                                    face. She claims that she's of noble birth
                                    and that she took poison after her lover
                                    spurned her. The poison didn't work, however
                                    &mdash; it only blinded her, leaving her
                                    eyes filmed over by a sickly grey-green
                                    sheen.
                                </p>
                                <p>
                                    No one's sure how she's survived so long,
                                    since she's blind and obviously insane.
                                    There are a number of area residents who
                                    believe her story (though they'd never admit
                                    it). They give her a little food when they
                                    can spare it and let her sleep in their
                                    homes. There aren't many who believe her,
                                    but there are enough to keep her alive.
                                </p>
                            </div>

                            <div className="space-y-2 border-t border-stone-300 pt-4 text-[11px]">
                                <strong className="text-stone-950 uppercase block">
                                    NEIGHBORHOOD CONCERNS:
                                </strong>
                                <p>
                                    The permanent settlers in this area share
                                    the concerns of the North Rim &mdash; they
                                    worry about the rivalry between the two
                                    kajinin gangs. Since this is a fairly rich
                                    area for vice (with a lot of sailors coming
                                    through and getting paid), both gangs covet
                                    it, so conflicts between them are frequent
                                    here.
                                </p>
                                <p>
                                    The biggest concern of the sailors and
                                    captains (other than the perpetual question
                                    of the best place to get drunk) is the gates
                                    of the Moment's Edge Bridge (L24). These
                                    gates go down into the water and are there
                                    to prevent warships from entering the city
                                    from upstream. These gates are locked at
                                    night and opened during the day, but there
                                    are often delays in the morning, causing
                                    backups that can lose a crew hours and hours
                                    of sailing time. It's even worse if they're
                                    late arriving in the evening. If a boat
                                    arrives to find the gates closed, they
                                    either have to wait until morning (and risk
                                    piracy) or turn around and go miles upstream
                                    to the closest village with a dock.
                                </p>
                            </div>
                        </div>

                        {/* Right Column - Map & Plots */}
                        <div className="space-y-4">
                            {/* Loops Vector Map */}
                            <div className="border border-stone-800 rounded p-1 bg-[#ECE8DC]/50 shadow-inner">
                                <svg
                                    viewBox="0 0 400 240"
                                    className="w-full h-auto bg-[#ECE8DC]/70 border border-stone-400 rounded-sm shadow-inner p-2">
                                    <path
                                        d="M 0 200 C 150 180, 250 80, 400 40 L 400 0 L 0 0 Z"
                                        fill="#E2DDD0"
                                        opacity="0.5"
                                    />
                                    <path
                                        d="M 0 200 C 150 180, 250 80, 400 40"
                                        fill="none"
                                        stroke="#78716c"
                                        strokeWidth="2"
                                        strokeDasharray="4 4"
                                    />
                                    <line
                                        x1="80"
                                        y1="180"
                                        x2="60"
                                        y2="130"
                                        stroke="#44403c"
                                        strokeWidth="4"
                                    />
                                    <text
                                        x="35"
                                        y="125"
                                        className="font-serif text-[7px] font-bold fill-stone-800">
                                        Ash Street Dock
                                    </text>
                                    <line
                                        x1="200"
                                        y1="140"
                                        x2="185"
                                        y2="90"
                                        stroke="#44403c"
                                        strokeWidth="4"
                                    />
                                    <text
                                        x="155"
                                        y="85"
                                        className="font-serif text-[7px] font-bold fill-stone-800">
                                        Timber Dock
                                    </text>
                                    <line
                                        x1="310"
                                        y1="100"
                                        x2="295"
                                        y2="50"
                                        stroke="#44403c"
                                        strokeWidth="4"
                                    />
                                    <text
                                        x="265"
                                        y="45"
                                        className="font-serif text-[7px] font-bold fill-stone-800">
                                        Blossom Dock
                                    </text>
                                    <text
                                        x="150"
                                        y="190"
                                        className="font-mono text-[7px] fill-stone-600 rotate-[-12deg]">
                                        SALMON AVENUE
                                    </text>
                                    <text
                                        x="280"
                                        y="130"
                                        className="font-serif text-[8px] fill-stone-500">
                                        Timber Street
                                    </text>
                                    <text
                                        x="10"
                                        y="230"
                                        className="font-mono text-[7px] fill-stone-400">
                                        THE LOOPS DISTRICT REFERENCE MAP
                                    </text>
                                </svg>
                            </div>

                            {/* Plots Box */}
                            <div className="p-4 border border-stone-400 bg-[#ECE8DC]/40 rounded-sm space-y-3">
                                <span className="font-mono text-[9px] font-bold text-stone-600 block uppercase tracking-wider border-b border-stone-300 pb-1">
                                    NEIGHBORHOOD PLOTS
                                </span>
                                <p>
                                    <strong className="text-stone-950">
                                        Challenge:
                                    </strong>{' '}
                                    The magistrates are accosted by Mad Nuiko
                                    while visiting the area. She insists that
                                    they listen to her complaint, and thrusts a
                                    dingy scrap of paper into their hands.
                                </p>
                                <p>
                                    <strong className="text-stone-950">
                                        Focus:
                                    </strong>{' '}
                                    The paper is a barely coherent request for
                                    redress of injury by the Emerald
                                    Magistrates. However, it is written in the
                                    high script &mdash; something no ordinary
                                    peasant would know, let alone a mad
                                    beggarwoman.
                                </p>
                                <p>
                                    <strong className="text-stone-950">
                                        Strike:
                                    </strong>{' '}
                                    Nuiko's life on the street has marked her
                                    face enough that no one from court
                                    recognizes her. (At least, no one will admit
                                    it...) She refuses to identify herself or
                                    her former lover until she can confront him.
                                    Can the magistrates find the man who ruined
                                    her and see that justice is done?
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* PAGE FOOTER */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>Ryoko Owari &mdash; City of Green Walls</span>
                    <span>14</span>
                </div>
            </div>

            {/* PAGE 15: THE RUMOR MILL */}
            <div
                id="col-green-walls-p15"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif min-h-[950px] mt-12">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF GREEN WALLS * THE RUMOR MILL
                </div>

                <div className="space-y-8">
                    {/* Scroll Header */}
                    <div className="border-2 border-stone-800 p-4 bg-[#ECE8DC] shadow-inner relative rounded-sm text-center max-w-lg mx-auto">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            The Rumor Mill
                        </h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-justify">
                        {/* Left Column - Intro and format instructions */}
                        <div className="space-y-6">
                            <p className="first-letter:text-4xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-2 first-letter:text-stone-950">
                                The citizens of Ryoko Owari thrive on gossip,
                                just like people in a high school, a business or
                                any other situation where there's constant
                                pressure to engage in casual slander. To help
                                you simulate this, what follows is a series of
                                rumor templates that provide you with handy
                                stories to put in the mouths of talebearing
                                snitches.
                            </p>
                            <p>
                                It's up to you to decide if a particular story
                                is true or not; either way, you can use it as a
                                springboard for a plot. If it's true, how did
                                the news get out &mdash; and what's going to
                                happen? If it's not true, who stands to benefit
                                from spreading the false rumor?
                            </p>
                            <p>
                                Just in case there's a reader out there who's
                                unfamiliar with the format, here's how it works.
                                Cover up the paragraph in quotes and pick
                                specific things for each general category in
                                brackets. Then uncover the paragraph and stick
                                in the words you picked.
                            </p>
                            <p>
                                For example, rumor #3 has the following things
                                in brackets: (essential item), (family),
                                (group), (character), (item of clothing).
                                Reading this, you might pick &ldquo;lamp
                                oil&rdquo;, &ldquo;Agasha&rdquo;, &ldquo;Crab
                                Clan Magistrates&rdquo;, &ldquo;Doji
                                Sukemara&rdquo; and &ldquo;hat&rdquo;. When you
                                stick them in the paragraph, the rumor you get
                                is as follows... &ldquo;Best stock up on LAMP
                                OIL. I hear the AGASHA family is angling to get
                                the price here pushed up, and they may even have
                                help from the CRAB CLAN MAGISTRATES to do it.
                                Honestly, you'd think they'd be more mature
                                &mdash; it's all because DOJI SUKEMARA said
                                something snide about somebody's HAT.&rdquo;
                                See? Simple. Now start gossiping!
                            </p>
                        </div>

                        {/* Right Column - Rumor templates */}
                        <div className="space-y-6">
                            <h4 className="font-serif font-black text-xs text-stone-500 uppercase tracking-widest border-b border-stone-400 pb-1">
                                GOSSIP TEMPLATES
                            </h4>

                            {/* Rumor 1 */}
                            <div className="p-4 bg-[#ECE8DC] border border-stone-400 rounded-sm space-y-3">
                                <span className="font-mono text-[9px] font-bold text-stone-600 block uppercase tracking-wider border-b border-stone-300 pb-1">
                                    RUMOR MILL NO. 1
                                </span>
                                <div className="text-[10px] font-mono text-stone-500 space-y-0.5">
                                    <div>Categories:</div>
                                    <div className="text-stone-700">
                                        (NOBLE CHARACTER) (SOMETHING IN NATURE)
                                        (CHARACTER) (CHARACTER)
                                    </div>
                                </div>
                                <p className="font-serif text-[11px] font-bold text-stone-900 border-l-2 border-stone-600 pl-3 italic uppercase leading-normal">
                                    &ldquo;HAVE YOU READ (NOBLE CHARACTER)'S
                                    MOST RECENT POEM? I PERSONALLY THINK IT'S
                                    ABOUT (SOMETHING IN NATURE), BUT (CHARACTER)
                                    THINKS IT'S ABOUT (CHARACTER) &mdash; AND IS
                                    VERY UPSET!&rdquo;
                                </p>
                            </div>

                            {/* Rumor 2 */}
                            <div className="p-4 bg-[#ECE8DC] border border-stone-400 rounded-sm space-y-3">
                                <span className="font-mono text-[9px] font-bold text-stone-600 block uppercase tracking-wider border-b border-stone-300 pb-1">
                                    RUMOR MILL NO. 2
                                </span>
                                <div className="text-[10px] font-mono text-stone-500 space-y-0.5">
                                    <div>Categories:</div>
                                    <div className="text-stone-700">
                                        (MARRIED FEMALE CHARACTER) (MALE
                                        CHARACTER)
                                    </div>
                                </div>
                                <p className="font-serif text-[11px] font-bold text-stone-900 border-l-2 border-stone-600 pl-3 italic uppercase leading-normal">
                                    &ldquo;(MARRIED FEMALE CHARACTER) HAS BEEN
                                    BURNING INCENSE AT THE TEMPLE OF HIYOKUKO. I
                                    HEAR &mdash; THE FORTUNE OF FERTILITY. I
                                    WONDER WHAT HER HUSBAND HAS TO SAY ABOUT
                                    THAT &mdash; NOT TO MENTION (MALE
                                    CHARACTER)...&rdquo;
                                </p>
                            </div>

                            {/* Rumor 3 */}
                            <div className="p-4 bg-[#ECE8DC] border border-stone-400 rounded-sm space-y-3">
                                <span className="font-mono text-[9px] font-bold text-stone-600 block uppercase tracking-wider border-b border-stone-300 pb-1">
                                    RUMOR MILL NO. 3
                                </span>
                                <div className="text-[10px] font-mono text-stone-500 space-y-0.5">
                                    <div>Categories:</div>
                                    <div className="text-stone-700">
                                        (ESSENTIAL ITEM) (FAMILY) (GROUP)
                                        (CHARACTER) (ITEM OF CLOTHING)
                                    </div>
                                </div>
                                <p className="font-serif text-[11px] font-bold text-stone-900 border-l-2 border-stone-600 pl-3 italic uppercase leading-normal">
                                    &ldquo;BEST STOCK UP ON (ESSENTIAL ITEM). I
                                    HEAR THE (FAMILY) FAMILY IS ANGLING TO GET
                                    THE PRICE HERE PUSHED UP, AND THEY MAY EVEN
                                    HAVE HELP FROM THE (GROUP) TO DO IT.
                                    HONESTLY, YOU'D THINK THEY'D BE MORE MATURE
                                    &mdash; IT'S ALL BECAUSE (CHARACTER) SAID
                                    SOMETHING SNIDE ABOUT SOMEBODY'S (ITEM OF
                                    CLOTHING).&rdquo;
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* PAGE FOOTER */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>Ryoko Owari &mdash; City of Green Walls</span>
                    <span>15</span>
                </div>
            </div>

            {/* PAGE 16/18: LEATHERWORKERS' QUARTER MAP */}
            <div
                id="col-green-walls-p16"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif min-h-[950px] mt-12">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF GREEN WALLS * LEATHERWORKERS' QUARTER
                </div>

                <div className="space-y-8">
                    {/* Section Header */}
                    <div className="border-2 border-stone-800 p-4 bg-[#ECE8DC] shadow-inner relative rounded-sm text-center max-w-lg mx-auto">
                        <span className="font-mono text-[9px] font-bold text-stone-600 block uppercase tracking-widest mb-1">
                            Chapter II * Map Reference
                        </span>
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            Leatherworkers' Quarter
                        </h3>
                    </div>

                    <p className="text-xs leading-relaxed text-justify text-stone-800 max-w-2xl mx-auto">
                        Below is the verified cartographical outline of the
                        **Leatherworkers' Quarter** of Ryoko Owari, also known
                        as the outcasts' enclave. This district, bound tightly
                        to the south side of the River of Gold, contains the
                        city's leatherworking shops, the crematorium, and the
                        houses of the torturers. It is a place of heavy odors,
                        thick smoke, and desperate fortunes.
                    </p>

                    {/* High Fidelity SVG Vector Map */}
                    <div className="border-2 border-stone-800 rounded p-2 bg-[#ECE8DC]/50 shadow-inner max-w-2xl mx-auto">
                        <svg
                            viewBox="0 0 600 450"
                            className="w-full h-auto bg-[#ECE8DC] border border-stone-400 rounded-sm">
                            {/* River of Gold */}
                            <path
                                d="M 0 100 C 200 120, 400 280, 600 320 L 600 450 L 0 450 Z"
                                fill="#DFD9C9"
                            />
                            <path
                                d="M 0 100 C 200 120, 400 280, 600 320"
                                fill="none"
                                stroke="#44403c"
                                strokeWidth="3"
                            />
                            <path
                                d="M 0 110 C 200 130, 400 290, 600 330"
                                fill="none"
                                stroke="#44403c"
                                strokeWidth="1"
                                strokeDasharray="3 3"
                            />

                            {/* Dragon Bridge (L11) */}
                            <g transform="translate(100, 95) rotate(5)">
                                <rect
                                    x="-8"
                                    y="-30"
                                    width="16"
                                    height="60"
                                    fill="#F5F2E9"
                                    stroke="#44403c"
                                    strokeWidth="2"
                                />
                                <line
                                    x1="-8"
                                    y1="-30"
                                    x2="8"
                                    y2="30"
                                    stroke="#44403c"
                                    strokeWidth="1"
                                />
                                <text
                                    x="12"
                                    y="5"
                                    className="font-serif text-[9px] font-bold fill-stone-900">
                                    DRAGON BRIDGE (L11)
                                </text>
                            </g>

                            {/* Bridge of Drunken Lovers (L16) */}
                            <g transform="translate(430, 280) rotate(35)">
                                <rect
                                    x="-6"
                                    y="-25"
                                    width="12"
                                    height="50"
                                    fill="#F5F2E9"
                                    stroke="#44403c"
                                    strokeWidth="2"
                                />
                                <text
                                    x="10"
                                    y="5"
                                    className="font-serif text-[9px] font-bold fill-stone-900">
                                    BRIDGE OF DRUNKEN LOVERS (L16)
                                </text>
                            </g>

                            {/* Dragon's Shadow Quarter */}
                            <g transform="translate(80, 160)">
                                <rect
                                    x="0"
                                    y="0"
                                    width="120"
                                    height="70"
                                    fill="none"
                                    stroke="#78716c"
                                    strokeWidth="1"
                                    strokeDasharray="2 2"
                                />
                                <text
                                    x="10"
                                    y="22"
                                    className="font-mono text-[9px] font-bold fill-stone-600 tracking-wider">
                                    DRAGON'S SHADOW
                                </text>
                                <text
                                    x="10"
                                    y="42"
                                    className="font-serif text-[8px] italic fill-stone-500">
                                    The Great House
                                </text>
                                <circle cx="95" cy="40" r="3" fill="#44403c" />
                                <text
                                    x="75"
                                    y="38"
                                    className="font-serif text-[7px] fill-stone-500">
                                    The Well
                                </text>
                            </g>

                            {/* Festering Pit */}
                            <g transform="translate(230, 200)">
                                <rect
                                    x="0"
                                    y="0"
                                    width="120"
                                    height="70"
                                    fill="none"
                                    stroke="#78716c"
                                    strokeWidth="1"
                                    strokeDasharray="2 2"
                                />
                                <text
                                    x="15"
                                    y="22"
                                    className="font-mono text-[9px] font-bold fill-stone-600 tracking-wider">
                                    THE FESTERING PIT
                                </text>
                                <text
                                    x="15"
                                    y="42"
                                    className="font-serif text-[8px] fill-stone-500">
                                    The Marketplace
                                </text>
                                <text
                                    x="15"
                                    y="55"
                                    className="font-serif text-[8px] fill-stone-500">
                                    Blossom Hill
                                </text>
                            </g>

                            {/* Little Shadowlands */}
                            <g transform="translate(420, 100)">
                                <rect
                                    x="0"
                                    y="0"
                                    width="145"
                                    height="100"
                                    fill="none"
                                    stroke="#78716c"
                                    strokeWidth="1"
                                    strokeDasharray="2 2"
                                />
                                <text
                                    x="10"
                                    y="22"
                                    className="font-mono text-[9px] font-bold fill-stone-600 tracking-wider">
                                    THE LITTLE SHADOWLANDS
                                </text>
                                <text
                                    x="10"
                                    y="42"
                                    className="font-serif text-[8px] fill-stone-500">
                                    Crematorium
                                </text>
                                <text
                                    x="10"
                                    y="55"
                                    className="font-serif text-[8px] fill-stone-500">
                                    The Burning Gate
                                </text>
                                <text
                                    x="10"
                                    y="68"
                                    className="font-serif text-[8px] fill-stone-500">
                                    Houses of the Torturers
                                </text>
                            </g>

                            {/* Wretched Gate (L27) */}
                            <g transform="translate(530, 80)">
                                <rect
                                    x="-8"
                                    y="-12"
                                    width="16"
                                    height="24"
                                    fill="#F5F2E9"
                                    stroke="#44403c"
                                    strokeWidth="2"
                                />
                                <text
                                    x="-115"
                                    y="4"
                                    className="font-serif text-[9px] font-bold fill-stone-900">
                                    WRETCHED GATE (L27)
                                </text>
                            </g>

                            {/* Labels */}
                            <text
                                x="300"
                                y="45"
                                className="font-serif text-lg font-black tracking-widest fill-stone-950 text-center">
                                LEATHERWORKERS' QUARTER
                            </text>
                            <text
                                x="310"
                                y="390"
                                className="font-serif italic text-sm fill-stone-500">
                                River of Gold
                            </text>

                            {/* To Blossom Hill indicator */}
                            <g transform="translate(30, 320)">
                                <line
                                    x1="0"
                                    y1="0"
                                    x2="30"
                                    y2="0"
                                    stroke="#44403c"
                                    strokeWidth="1.5"
                                />
                                <polyline
                                    points="10,-5 0,0 10,5"
                                    fill="none"
                                    stroke="#44403c"
                                    strokeWidth="1.5"
                                />
                                <text
                                    x="35"
                                    y="4"
                                    className="font-serif text-[8px] fill-stone-600">
                                    To Blossom Hill
                                </text>
                            </g>
                        </svg>
                    </div>

                    <div className="max-w-2xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 text-[10px] leading-relaxed text-stone-600 pt-4 border-t border-stone-300">
                        <div>
                            <strong className="text-stone-900 uppercase block mb-1">
                                DRAGON'S SHADOW:
                            </strong>
                            The western end of the quarter, dominated by the
                            Great House and the ancient district well. It sits
                            directly under the shadow of the Dragon Bridge.
                        </div>
                        <div>
                            <strong className="text-stone-900 uppercase block mb-1">
                                THE FESTERING PIT:
                            </strong>
                            The central market area and tanneries, characterized
                            by the strong chemical stenches of leather curing.
                            Blossom Hill rises immediately to the south.
                        </div>
                        <div>
                            <strong className="text-stone-900 uppercase block mb-1">
                                THE LITTLE SHADOWLANDS:
                            </strong>
                            The eastern outcast area near the Wretched Gate,
                            containing the burning grounds/crematorium and the
                            grim houses of the city's official torturers.
                        </div>
                    </div>
                </div>

                {/* PAGE FOOTER */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>Ryoko Owari &mdash; City of Green Walls</span>
                    <span>18 * CARTOGRAPHY DEPT</span>
                </div>
            </div>
        </div>
    )
}
