import React from 'react'
import {
    BookOpen,
    MapPin,
    Scroll,
    Skull,
    Shield,
    Eye,
    Droplet,
    Award,
    Flame,
    ChevronRight,
} from 'lucide-react'

export default function LeatherworkersQuarter() {
    return (
        <div className="space-y-24">
            {/* EXCLUSIVE BOOK SEPARATOR */}
            <div className="border-y-4 border-stone-900 py-6 text-center my-8 bg-stone-100 shadow-sm">
                <h2 className="font-serif text-3xl md:text-4xl font-black tracking-widest uppercase text-stone-950">
                    BOOK II * CHAPTER TWO & DISTRICT CARTOGRAPHY
                </h2>
                <p className="font-mono text-xs text-stone-500 uppercase tracking-widest mt-2">
                    Verbatim Reference Archive * Comprehensive Pages 18 - 23 &
                    City Map Guide
                </p>
            </div>

            {/* DISTRICT MAP PAGE: TWO GATES / THE WHARVES / FIELDS OF GOLD / DOWNHILL */}
            <div
                id="col-district-map-page"
                className="border-8 border-double border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-2xl max-w-4xl mx-auto flex flex-col justify-between font-serif min-h-[1050px]">
                {/* Left and Right decorative mock xerox binders */}
                <div className="absolute top-0 bottom-0 left-2 w-1 border-r border-stone-400"></div>
                <div className="absolute top-0 bottom-0 right-2 w-1 border-l border-stone-400"></div>

                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY MAP GUIDE * RYOKO OWARI DISTRICTS
                </div>

                <div className="space-y-6">
                    {/* Header */}
                    <div className="text-center space-y-2">
                        <h3 className="font-serif font-black text-3xl uppercase tracking-widest text-stone-950">
                            City Map Guide
                        </h3>
                        <div className="h-[2px] w-32 bg-stone-800 mx-auto"></div>
                        <p className="font-mono text-[10px] text-stone-500 uppercase tracking-widest">
                            Cartographic Plate * Four Quarters of the Lower City
                        </p>
                    </div>

                    {/* High Fidelity SVG City Map */}
                    <div className="border-4 border-stone-900 rounded p-3 bg-[#ECE8DC]/60 shadow-inner max-w-2xl mx-auto relative">
                        <svg
                            viewBox="0 0 600 820"
                            className="w-full h-auto bg-[#ECE8DC] border-2 border-stone-400 rounded-sm">
                            {/* Outer double border on SVG */}
                            <rect
                                x="5"
                                y="5"
                                width="590"
                                height="810"
                                fill="none"
                                stroke="#78716c"
                                strokeWidth="1"
                            />
                            <rect
                                x="8"
                                y="8"
                                width="584"
                                height="804"
                                fill="none"
                                stroke="#78716c"
                                strokeWidth="0.5"
                            />

                            {/* Waterway / River of Gold curving around the wharf */}
                            <path
                                d="M 50 810 C 70 650, 150 450, 260 300 C 330 200, 310 100, 310 0 L 0 0 L 0 810 Z"
                                fill="#DFD9C9"
                                opacity="0.8"
                            />
                            <path
                                d="M 50 810 C 70 650, 150 450, 260 300 C 330 200, 310 100, 310 0"
                                fill="none"
                                stroke="#44403c"
                                strokeWidth="3"
                            />
                            <path
                                d="M 40 810 C 60 650, 140 450, 250 300 C 320 200, 300 100, 300 0"
                                fill="none"
                                stroke="#44403c"
                                strokeWidth="1"
                                strokeDasharray="4 4"
                            />

                            {/* Street grid system for districts */}
                            <path
                                d="M 310 100 C 350 110, 480 120, 550 150 M 310 170 C 400 185, 450 190, 520 220 M 285 240 C 350 250, 420 270, 490 320 M 240 330 C 320 370, 380 430, 460 480 M 200 420 C 280 480, 350 560, 420 650 M 170 510 C 230 580, 300 680, 380 770 M 120 630 C 180 690, 250 760, 300 810"
                                fill="none"
                                stroke="#a8a29e"
                                strokeWidth="1.5"
                                strokeDasharray="2 2"
                            />
                            <path
                                d="M 380 110 L 320 810 M 440 130 L 390 810 M 500 150 L 450 750"
                                fill="none"
                                stroke="#a8a29e"
                                strokeWidth="1"
                                strokeDasharray="3 3"
                            />

                            {/* Major District Banner 1: Two Gates */}
                            <g transform="translate(430, 40)">
                                <rect
                                    x="-70"
                                    y="-15"
                                    width="140"
                                    height="30"
                                    fill="#F5F2E9"
                                    stroke="#44403c"
                                    strokeWidth="2"
                                />
                                <rect
                                    x="-66"
                                    y="-11"
                                    width="132"
                                    height="22"
                                    fill="none"
                                    stroke="#78716c"
                                    strokeWidth="0.5"
                                />
                                <text
                                    x="0"
                                    y="5"
                                    className="font-serif font-black text-center text-xs tracking-widest fill-stone-900"
                                    textAnchor="middle">
                                    TWO GATES
                                </text>
                            </g>

                            {/* Major District Banner 2: The Wharves */}
                            <g transform="translate(180, 350)">
                                <rect
                                    x="-80"
                                    y="-15"
                                    width="160"
                                    height="30"
                                    fill="#F5F2E9"
                                    stroke="#44403c"
                                    strokeWidth="2"
                                />
                                <rect
                                    x="-76"
                                    y="-11"
                                    width="152"
                                    height="22"
                                    fill="none"
                                    stroke="#78716c"
                                    strokeWidth="0.5"
                                />
                                <text
                                    x="0"
                                    y="5"
                                    className="font-serif font-black text-center text-xs tracking-widest fill-stone-900"
                                    textAnchor="middle">
                                    THE WHARVES
                                </text>
                            </g>

                            {/* Major District Banner 3: Fields of Gold */}
                            <g transform="translate(480, 750)">
                                <rect
                                    x="-80"
                                    y="-15"
                                    width="160"
                                    height="30"
                                    fill="#F5F2E9"
                                    stroke="#44403c"
                                    strokeWidth="2"
                                />
                                <rect
                                    x="-76"
                                    y="-11"
                                    width="152"
                                    height="22"
                                    fill="none"
                                    stroke="#78716c"
                                    strokeWidth="0.5"
                                />
                                <text
                                    x="0"
                                    y="5"
                                    className="font-serif font-black text-center text-xs tracking-widest fill-stone-900"
                                    textAnchor="middle">
                                    FIELDS OF GOLD
                                </text>
                            </g>

                            {/* Major District Banner 4: Downhill */}
                            <g transform="translate(110, 750)">
                                <rect
                                    x="-60"
                                    y="-15"
                                    width="120"
                                    height="30"
                                    fill="#F5F2E9"
                                    stroke="#44403c"
                                    strokeWidth="2"
                                />
                                <rect
                                    x="-56"
                                    y="-11"
                                    width="112"
                                    height="22"
                                    fill="none"
                                    stroke="#78716c"
                                    strokeWidth="0.5"
                                />
                                <text
                                    x="0"
                                    y="5"
                                    className="font-serif font-black text-center text-xs tracking-widest fill-stone-900"
                                    textAnchor="middle">
                                    DOWNHILL
                                </text>
                            </g>

                            {/* Locations & Connectors: TWO GATES */}
                            {/* Southern Treasures */}
                            <circle cx="390" cy="120" r="4" fill="#44403c" />
                            <line
                                x1="390"
                                y1="120"
                                x2="340"
                                y2="100"
                                stroke="#44403c"
                                strokeWidth="0.75"
                            />
                            <text
                                x="240"
                                y="98"
                                className="font-serif text-[10px] font-black fill-stone-900">
                                SOUTHERN TREASURES
                            </text>

                            {/* Moment's Edge Bridge (L24) */}
                            <g transform="translate(290, 140) rotate(-15)">
                                <rect
                                    x="-5"
                                    y="-15"
                                    width="10"
                                    height="30"
                                    fill="#F5F2E9"
                                    stroke="#44403c"
                                    strokeWidth="1.5"
                                />
                                <line
                                    x1="0"
                                    y1="-15"
                                    x2="0"
                                    y2="15"
                                    stroke="#44403c"
                                    strokeWidth="0.5"
                                />
                            </g>
                            <line
                                x1="285"
                                y1="140"
                                x2="235"
                                y2="160"
                                stroke="#44403c"
                                strokeWidth="0.75"
                            />
                            <text
                                x="145"
                                y="158"
                                className="font-serif text-[9px] font-bold fill-stone-800">
                                MOMENT'S EDGE
                            </text>
                            <text
                                x="145"
                                y="168"
                                className="font-serif text-[9px] font-bold fill-stone-800">
                                BRIDGE (L24)
                            </text>

                            {/* Unicorn Gate (L19) */}
                            <g transform="translate(530, 110) rotate(25)">
                                <line
                                    x1="-8"
                                    y1="0"
                                    x2="8"
                                    y2="0"
                                    stroke="#44403c"
                                    strokeWidth="3"
                                />
                                <line
                                    x1="-5"
                                    y1="-6"
                                    x2="-5"
                                    y2="6"
                                    stroke="#44403c"
                                    strokeWidth="1"
                                />
                                <line
                                    x1="5"
                                    y1="-6"
                                    x2="5"
                                    y2="6"
                                    stroke="#44403c"
                                    strokeWidth="1"
                                />
                            </g>
                            <line
                                x1="535"
                                y1="105"
                                x2="510"
                                y2="85"
                                stroke="#44403c"
                                strokeWidth="0.75"
                            />
                            <text
                                x="515"
                                y="80"
                                className="font-serif text-[9px] font-black fill-stone-900">
                                UNICORN GATE (L19)
                            </text>

                            {/* Merchant Quarter */}
                            <text
                                x="365"
                                y="85"
                                className="font-serif text-[9px] italic fill-stone-600 tracking-wider">
                                MERCHANT QUARTER
                            </text>

                            {/* Northeast Wharf */}
                            <line
                                x1="230"
                                y1="210"
                                x2="190"
                                y2="250"
                                stroke="#44403c"
                                strokeWidth="0.75"
                            />
                            <text
                                x="195"
                                y="260"
                                className="font-serif text-[9px] font-black fill-stone-900">
                                NORTHEAST WHARF
                            </text>

                            {/* Locations & Connectors: THE WHARVES */}
                            {/* Iron Wharf */}
                            <circle cx="190" cy="300" r="3" fill="#44403c" />
                            <line
                                x1="190"
                                y1="300"
                                x2="225"
                                y2="290"
                                stroke="#44403c"
                                strokeWidth="0.75"
                            />
                            <text
                                x="230"
                                y="292"
                                className="font-serif text-[9px] font-bold fill-stone-800">
                                IRON WHARF
                            </text>

                            {/* Grand Wharf */}
                            <circle cx="140" cy="380" r="3" fill="#44403c" />
                            <line
                                x1="140"
                                y1="380"
                                x2="175"
                                y2="395"
                                stroke="#44403c"
                                strokeWidth="0.75"
                            />
                            <text
                                x="180"
                                y="405"
                                className="font-serif text-[9px] font-bold fill-stone-800">
                                GRAND WHARF
                            </text>

                            {/* Seven Corners */}
                            <circle cx="160" cy="460" r="3.5" fill="#44403c" />
                            <line
                                x1="160"
                                y1="460"
                                x2="120"
                                y2="445"
                                stroke="#44403c"
                                strokeWidth="0.75"
                            />
                            <text
                                x="75"
                                y="440"
                                className="font-serif text-[9px] font-black fill-stone-900">
                                SEVEN CORNERS
                            </text>

                            {/* Bridge of Drunken Lovers (L16) */}
                            <g transform="translate(130, 520) rotate(45)">
                                <rect
                                    x="-4"
                                    y="-12"
                                    width="8"
                                    height="24"
                                    fill="#F5F2E9"
                                    stroke="#44403c"
                                    strokeWidth="1.5"
                                />
                            </g>
                            <line
                                x1="125"
                                y1="520"
                                x2="95"
                                y2="495"
                                stroke="#44403c"
                                strokeWidth="0.75"
                            />
                            <text
                                x="98"
                                y="475"
                                className="font-serif text-[9px] font-bold fill-stone-800">
                                BRIDGE OF
                            </text>
                            <text
                                x="98"
                                y="485"
                                className="font-serif text-[9px] font-bold fill-stone-800">
                                DRUNKEN
                            </text>
                            <text
                                x="98"
                                y="495"
                                className="font-serif text-[9px] font-bold fill-stone-800">
                                LOVERS (L16)
                            </text>

                            {/* Little Gate (L15) */}
                            <g transform="translate(90, 620) rotate(-35)">
                                <line
                                    x1="-6"
                                    y1="0"
                                    x2="6"
                                    y2="0"
                                    stroke="#44403c"
                                    strokeWidth="2.5"
                                />
                            </g>
                            <line
                                x1="85"
                                y1="620"
                                x2="55"
                                y2="590"
                                stroke="#44403c"
                                strokeWidth="0.75"
                            />
                            <text
                                x="40"
                                y="565"
                                className="font-serif text-[9px] font-bold fill-stone-800">
                                LITTLE
                            </text>
                            <text
                                x="40"
                                y="575"
                                className="font-serif text-[9px] font-bold fill-stone-800">
                                GATE
                            </text>
                            <text
                                x="40"
                                y="585"
                                className="font-serif text-[9px] font-bold fill-stone-800">
                                (L15)
                            </text>

                            {/* Little Wharf */}
                            <circle cx="70" cy="650" r="3" fill="#44403c" />
                            <line
                                x1="70"
                                y1="650"
                                x2="45"
                                y2="640"
                                stroke="#44403c"
                                strokeWidth="0.75"
                            />
                            <text
                                x="15"
                                y="635"
                                className="font-serif text-[9px] font-bold fill-stone-800">
                                LITTLE WHARF
                            </text>

                            {/* Locations & Connectors: DOWNHILL */}
                            {/* Climbing Towards Heaven */}
                            <circle cx="160" cy="660" r="3" fill="#44403c" />
                            <line
                                x1="160"
                                y1="660"
                                x2="195"
                                y2="695"
                                stroke="#44403c"
                                strokeWidth="0.75"
                            />
                            <text
                                x="175"
                                y="708"
                                className="font-serif text-[9px] font-black fill-stone-900">
                                CLIMBING
                            </text>
                            <text
                                x="175"
                                y="718"
                                className="font-serif text-[9px] font-black fill-stone-900">
                                TOWARDS
                            </text>
                            <text
                                x="175"
                                y="728"
                                className="font-serif text-[9px] font-black fill-stone-900">
                                HEAVEN
                            </text>

                            {/* Gate of Condescension (L9) */}
                            <g transform="translate(260, 710) rotate(5)">
                                <line
                                    x1="-8"
                                    y1="0"
                                    x2="8"
                                    y2="0"
                                    stroke="#44403c"
                                    strokeWidth="3"
                                />
                            </g>
                            <line
                                x1="260"
                                y1="715"
                                x2="260"
                                y2="755"
                                stroke="#44403c"
                                strokeWidth="0.75"
                            />
                            <text
                                x="210"
                                y="768"
                                className="font-serif text-[9px] font-black fill-stone-900">
                                GATE OF CONDESCENSION (L9)
                            </text>

                            {/* Jotomon's Dojo */}
                            <circle cx="210" cy="600" r="3.5" fill="#44403c" />
                            <line
                                x1="210"
                                y1="600"
                                x2="270"
                                y2="640"
                                stroke="#44403c"
                                strokeWidth="0.75"
                            />
                            <text
                                x="275"
                                y="645"
                                className="font-serif text-[9px] font-black fill-stone-900">
                                JOTOMON'S DOJO
                            </text>

                            {/* Locations & Connectors: FIELDS OF GOLD */}
                            {/* Star of Silver */}
                            <circle cx="340" cy="540" r="3" fill="#44403c" />
                            <line
                                x1="340"
                                y1="540"
                                x2="420"
                                y2="560"
                                stroke="#44403c"
                                strokeWidth="0.75"
                            />
                            <text
                                x="425"
                                y="565"
                                className="font-serif text-[9px] font-black fill-stone-900">
                                STAR OF SILVER
                            </text>

                            {/* Speed of the Northlands */}
                            <circle cx="390" cy="460" r="3" fill="#44403c" />
                            <line
                                x1="390"
                                y1="460"
                                x2="455"
                                y2="490"
                                stroke="#44403c"
                                strokeWidth="0.75"
                            />
                            <text
                                x="460"
                                y="495"
                                className="font-serif text-[9px] font-bold fill-stone-800">
                                SPEED OF THE NORTHLANDS
                            </text>

                            {/* Daikoku's Garden (L17) */}
                            <ellipse
                                cx="450"
                                cy="360"
                                rx="35"
                                ry="50"
                                fill="#c2bdae"
                                stroke="#78716c"
                                strokeWidth="1"
                            />
                            <line
                                x1="450"
                                y1="360"
                                x2="495"
                                y2="390"
                                stroke="#44403c"
                                strokeWidth="0.75"
                            />
                            <text
                                x="500"
                                y="395"
                                className="font-serif text-[9px] font-black fill-stone-900">
                                DAIKOKU'S GARDEN (L17)
                            </text>

                            {/* Gate of Increasing Fortune (L18) */}
                            <g transform="translate(550, 270) rotate(-45)">
                                <line
                                    x1="-8"
                                    y1="0"
                                    x2="8"
                                    y2="0"
                                    stroke="#44403c"
                                    strokeWidth="3"
                                />
                            </g>
                            <line
                                x1="550"
                                y1="265"
                                x2="515"
                                y2="235"
                                stroke="#44403c"
                                strokeWidth="0.75"
                            />
                            <text
                                x="450"
                                y="210"
                                className="font-serif text-[9px] font-black fill-stone-900 text-right">
                                GATE OF
                            </text>
                            <text
                                x="450"
                                y="220"
                                className="font-serif text-[9px] font-black fill-stone-900 text-right">
                                INCREASING
                            </text>
                            <text
                                x="450"
                                y="230"
                                className="font-serif text-[9px] font-black fill-stone-900 text-right">
                                FORTUNE (L18)
                            </text>

                            {/* Mountain's Shadow Pass Road */}
                            <path
                                d="M 450 360 C 420 220, 480 180, 520 115"
                                fill="none"
                                stroke="#78716c"
                                strokeWidth="1.2"
                                strokeDasharray="3 3"
                            />
                            <text
                                x="475"
                                y="260"
                                className="font-mono text-[6px] fill-stone-500 rotate-[-55deg]">
                                Mountain's Shadow Pass Road
                            </text>
                        </svg>
                    </div>

                    {/* Description Block */}
                    <div className="max-w-2xl mx-auto grid grid-cols-2 gap-6 text-[10.5px] leading-relaxed text-stone-700 pt-4 border-t border-stone-300">
                        <div className="space-y-2">
                            <p>
                                <strong className="text-stone-950 block">
                                    TWO GATES & THE WHARVES:
                                </strong>
                                The upper district boundaries of Ryoko Owari's
                                outer loop, showing the convergence of shipping
                                lines at the Northeast, Iron, and Grand Wharves.
                                Moment's Edge Bridge controls naval ingress,
                                while the Merchant Quarter feeds raw material
                                down into the artisan streets.
                            </p>
                        </div>
                        <div className="space-y-2">
                            <p>
                                <strong className="text-stone-950 block">
                                    DOWNHILL & FIELDS OF GOLD:
                                </strong>
                                The agricultural and residential sectors of the
                                southern flats. Daikoku's Garden stands as an
                                oasis of curated beauty, separating the military
                                compound at Jotomon's Dojo from the sprawling
                                trade hubs of the Gate of Increasing Fortune and
                                the Unicorn Gate.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Page Footer */}
                <div className="border-t border-stone-400 mt-8 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>Ryoko Owari &mdash; City of Green Walls</span>
                    <span>17 * DISTRICT CARTOGRAPHY</span>
                </div>
            </div>

            {/* CHAPTER TWO TITLE COVER PAGE */}
            <div
                id="col-chapter-two-divider"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-16 md:p-24 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-center items-center min-h-[600px] font-serif">
                {/* Left and Right decorative mock xerox binders */}
                <div className="absolute top-0 bottom-0 left-2 w-1 border-r border-stone-400"></div>
                <div className="absolute top-0 bottom-0 right-2 w-1 border-l border-stone-400"></div>

                <div className="text-center space-y-8 max-w-lg">
                    <h3 className="font-serif font-black text-3xl md:text-4xl italic text-stone-800 tracking-widest uppercase">
                        Chapter Two
                    </h3>
                    <div className="w-24 h-[3px] bg-stone-950 mx-auto"></div>
                    <h2 className="font-serif font-black text-4xl md:text-5xl lg:text-6xl uppercase tracking-tight text-stone-950 leading-tight">
                        The Leatherworkers' <br />
                        Quarter
                    </h2>
                    <p className="font-mono text-xs text-stone-500 uppercase tracking-widest pt-4">
                        Official Guide to the Outcasts & Tanners of Ryoko Owari
                    </p>
                </div>
            </div>

            {/* PAGE 18: THE SMELL, THE LAYOUT & QUARTER CONCERNS */}
            <div
                id="col-chapter-two-page-18"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif min-h-[1050px]">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF GREEN WALLS * CHAPTER II
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-3">
                        <h3 className="font-serif font-black text-xl text-stone-950 uppercase tracking-widest">
                            An Aroma of Outcast Blood & Bone
                        </h3>
                        <p className="font-mono text-[9px] text-stone-500 uppercase mt-1">
                            Page 18 * General Guide to the Leatherworkers
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-justify text-stone-850">
                        {/* Left Column */}
                        <div className="space-y-6">
                            <p className="first-letter:text-4xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-2 first-letter:text-stone-950">
                                Like the Fisherman's Quarter, this part of town
                                has a distinctive smell. In this case, it comes
                                from all the human refuse that's hauled through
                                the area day in, day out, every day of the year.
                                However, the stench is relieved by the
                                prevailing winds (in this, perhaps, the eta are
                                fortunate to be outside the city walls).
                            </p>
                            <p>
                                The houses here are simple mud and timber
                                affairs, but they're farther apart than those in
                                the Fisherman Quarter - in fact, many of the
                                leatherworkers grow flowers (but not poppies)
                                around their homes in an attempt to freshen
                                things up. The clay soil makes this tough if
                                they don't fertilize, but since the fertilizer
                                is the cause of the problem, most content
                                themselves with unimpressive blossoms.
                            </p>
                            <p>
                                A visitor's second impression (after the aroma)
                                is likely to run something like this; flat,
                                brown, bright. It's flat because there are few
                                structures above one story. It's brown because
                                the roads are unpaved, the buildings are covered
                                with mud, and the inhabitants aren't allowed to
                                dye their clothes. Finally, it's bright, because
                                the houses are spread out and this lets a lot of
                                daylight into the area, making it a contrast to
                                the cramped, dim city interior.
                            </p>
                            <p>
                                It's also comparatively quiet - or at least it
                                gets quiet real fast when outsiders visit. When
                                those outsiders are samurai, the only sound is
                                the squelch of knees and foreheads hitting the
                                ground.
                            </p>
                            <p>
                                A samurai who enters an eta's house (which is
                                almost unthinkable) may be surprised to find it
                                clean, tidy and pleasant (albeit very plain).
                                The leatherworkers tend towards extremes about
                                cleanliness; some never give it a second
                                thought, while others are very fastidious and
                                never enter their houses without a good wash.
                                (After all, if you work in filth all day, you
                                don't want to come home to it.)
                            </p>

                            {/* Quarter Concerns */}
                            <div className="pt-4 border-t border-stone-300 space-y-4">
                                <h4 className="font-serif font-black text-xs uppercase tracking-widest text-stone-950 border-b border-stone-400 pb-1 flex items-center gap-2">
                                    <Droplet className="w-3.5 h-3.5 text-stone-800" />{' '}
                                    Quarter Concerns
                                </h4>
                                <p>
                                    <strong className="text-stone-950">
                                        Opium:
                                    </strong>{' '}
                                    Opium, of course, is a significant concern
                                    (as discussed in the GM book, page 7). The
                                    eta suffer from an odd predicament; they
                                    make reliable money, but have little they're
                                    permitted to spend it on. This has led to
                                    one of the highest addiction rates in the
                                    city, despite the hard line that Eyebrows
                                    (P53), Raspy (P54) and Pitiful (P55) take
                                    towards eta who sell drugs in the Quarter.
                                    (They get cremated. If they're caught when
                                    Pitiful is on duty, he's kind enough to kill
                                    them first.)
                                </p>
                                <p>
                                    <strong className="text-stone-950">
                                        Teardrop Island:
                                    </strong>{' '}
                                    Another concern is Teardrop Island, which
                                    does not allow leatherworkers to enter. A
                                    few eta live there to take care of necessary
                                    tasks, but since Teardrop Island is
                                    downstream of the rest of the city, it's
                                    easy for them to simply dump their refuse
                                    instead of selling it. Although this is
                                    technically illegal, no one cares; it
                                    doesn't hurt the city, it only hurts the
                                    leatherworkers. Besides, most samurai would
                                    prefer their pleasure district to have as
                                    few eta present as possible.
                                </p>
                            </div>
                        </div>

                        {/* Right Column */}
                        <div className="space-y-6">
                            <p>
                                <strong className="text-stone-950">
                                    Division within ranks:
                                </strong>{' '}
                                A final concern is a question of division within
                                their own ranks. Some eta believe that those who
                                handle animal carcasses are less contaminated
                                than those who work with dead humans, and that
                                those who haul dung for a living are a third
                                category altogether. The idea of dividing the
                                Quarter up by profession (which convenience has
                                already done, to a large extent) appalls some
                                and appeals to others.
                            </p>

                            {/* Quarter Residents Section */}
                            <div className="p-4 bg-[#ECE8DC]/40 border border-stone-400 rounded-sm space-y-3">
                                <h4 className="font-serif font-black text-[11px] uppercase tracking-wider text-stone-950 border-b border-stone-400 pb-1 flex items-center gap-1.5">
                                    <Skull className="w-3.5 h-3.5 text-stone-800" />{' '}
                                    Quarter Residents
                                </h4>
                                <ul className="space-y-2 text-[11px] list-disc pl-4">
                                    <li>
                                        <strong className="text-stone-950">
                                            Raspy (P54):
                                        </strong>{' '}
                                        The leader of the eta, lives in a fairly
                                        large house in Dragon's Shadow (page
                                        19).
                                    </li>
                                    <li>
                                        <strong className="text-stone-950">
                                            Eyebrows (P53):
                                        </strong>{' '}
                                        His lieutenant (and a close ally of
                                        previous Emerald Magistrates), lives
                                        close by.
                                    </li>
                                    <li>
                                        <strong className="text-stone-950">
                                            Pitiful (P55):
                                        </strong>{' '}
                                        Lives in one particular area of the
                                        Little Shadowlands (page 22) that has
                                        historically been the dwelling-place of
                                        torturers. It is here that he makes his
                                        home.
                                    </li>
                                </ul>
                            </div>

                            {/* Adventure Hook: The Sneaking Eta */}
                            <div className="p-4 bg-stone-100 border border-stone-300 rounded space-y-3">
                                <span className="font-mono text-[9px] font-black text-amber-900 block uppercase tracking-widest border-b border-stone-300 pb-1">
                                    * ADVENTURE HOOK: THE SNEAKING ETA
                                </span>
                                <p>
                                    <strong className="text-stone-950">
                                        Challenge:
                                    </strong>{' '}
                                    A magistrate from the Shosuro family visits
                                    Ryoko Owari and complains that eta are
                                    sneaking downstream from Ryoko Owari without
                                    papers and establishing themselves as loan
                                    sharks in the villages along the River of
                                    Gold.
                                </p>
                                <p>
                                    <strong className="text-stone-950">
                                        Focus:
                                    </strong>{' '}
                                    Osako (P10) is all in favor of just riding
                                    in and handing out some punishment to the
                                    eta community at random; after all, she
                                    can't be bothered to tell them apart, can
                                    she? However, if the Emerald Magistrates
                                    have a better idea, she's glad to unload the
                                    problem in their lap.
                                </p>
                                <p>
                                    <strong className="text-stone-950">
                                        Strike:
                                    </strong>{' '}
                                    What's occurring (as any friendly
                                    leatherworker leaders will tell them) is
                                    that families are pooling their extra funds
                                    and using that capital as the basis for
                                    money lending. However, no magistrate is
                                    willing to let these would-be moneylenders
                                    travel into their territory (since no one
                                    wants more eta hanging around, especially
                                    those from a criminal hellhole like Ryoko
                                    Owari).
                                </p>
                            </div>

                            {/* Dragon's Shadow Mini-Map */}
                            <div className="border border-stone-400 p-2 bg-[#ECE8DC]/50 rounded-sm space-y-2">
                                <span className="font-mono text-[8px] font-bold text-stone-500 block uppercase tracking-widest text-center">
                                    DRAGON'S SHADOW DISTRICT BOUNDARY
                                </span>
                                <svg
                                    viewBox="0 0 200 120"
                                    className="w-full h-auto bg-[#ECE8DC] border border-stone-300 rounded">
                                    <path
                                        d="M 10 90 C 40 85, 70 80, 110 50 C 130 30, 150 20, 180 15 L 190 50 L 140 110 L 50 110 Z"
                                        fill="#E2DDD0"
                                        opacity="0.6"
                                    />
                                    <path
                                        d="M 10 90 C 40 85, 70 80, 110 50 C 130 30, 150 20, 180 15"
                                        fill="none"
                                        stroke="#78716c"
                                        strokeWidth="2"
                                    />
                                    <text
                                        x="100"
                                        y="65"
                                        className="font-serif text-[10px] font-bold fill-stone-850"
                                        textAnchor="middle">
                                        DRAGON'S SHADOW
                                    </text>
                                    <text
                                        x="100"
                                        y="75"
                                        className="font-mono text-[6px] fill-stone-500"
                                        textAnchor="middle">
                                        (Upstream boundary reference)
                                    </text>
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Page Footer */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>Ryoko Owari &mdash; City of Green Walls</span>
                    <span>18</span>
                </div>
            </div>

            {/* PAGE 19: NEIGHBORHOOD OF DRAGON'S SHADOW */}
            <div
                id="col-chapter-two-page-19"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif min-h-[1050px]">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF GREEN WALLS * CHAPTER II
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-3">
                        <h3 className="font-serif font-black text-xl text-stone-950 uppercase tracking-widest">
                            Dragon's Shadow: Wealth & Well-Water
                        </h3>
                        <p className="font-mono text-[9px] text-stone-500 uppercase mt-1">
                            Page 19 * Dragon's Shadow Detailed Reference
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-justify text-stone-850">
                        {/* Left Column */}
                        <div className="space-y-6">
                            <p>
                                Consequently, the moneylenders are forced to
                                smuggle themselves and set up operations
                                illegally - otherwise, their money and effort
                                just go to waste. Now, if they had travel papers
                                from an Emerald Magistrate, they couldn't even
                                be questioned - other than the question of why
                                an Emerald Magistrate would bother writing
                                papers for an eta...
                            </p>

                            {/* Scroll Banner Box */}
                            <div className="border-2 border-stone-800 p-4 bg-[#ECE8DC] shadow-inner relative rounded-sm text-center max-w-md mx-auto my-4">
                                <span className="font-mono text-[8px] font-bold text-stone-600 block uppercase tracking-widest mb-1">
                                    Neighborhood Reference
                                </span>
                                <h4 className="font-serif font-black text-lg uppercase tracking-widest text-stone-950">
                                    Dragon's Shadow
                                </h4>
                            </div>

                            <p>
                                This neighborhood stretches about a mile
                                upstream and a half mile downstream from the
                                Bridge of the Dragon (L11). Because of its
                                proximity to the Noble Quarter, and the
                                beautiful bridge, this is the most desired
                                location for an eta to make a home. The houses
                                here tend to be of better quality, and have been
                                in families for generations. Most residents are
                                involved in the leather trade. Saddlemakers are
                                generally among the wealthiest of the residents
                                here.
                            </p>

                            {/* Locations */}
                            <div className="space-y-4 pt-4 border-t border-stone-300">
                                <h4 className="font-serif font-black text-xs uppercase tracking-widest text-stone-950">
                                    Locations in Dragon's Shadow
                                </h4>

                                <div className="space-y-2">
                                    <h5 className="font-bold text-stone-900 uppercase text-[11px] tracking-wide flex items-center gap-1">
                                        <ChevronRight className="w-3 h-3 text-stone-800" />{' '}
                                        THE GREAT HOUSE
                                    </h5>
                                    <p>
                                        This is where Raspy (P54) lives, and it
                                        is also the seat of what
                                        &ldquo;government&rdquo; the
                                        leatherworkers have. It is a two story
                                        building with an enclosed courtyard,
                                        very close to the bridge. It is, in
                                        fact, one of the few structures that
                                        escaped destruction at the hands of an
                                        invading Lion clan army many years ago;
                                        it used to be a large stable, and it was
                                        only luck that saved it from the flames.
                                    </p>
                                    <p>
                                        This is where the leatherworkers meet to
                                        discuss their problems and voice their
                                        concerns. Between noon and sunset, the
                                        house is open to all eta, who can come
                                        in and air their grievances to Raspy or
                                        some other authority figure. Between
                                        sunrise and noon, Raspy generally meets
                                        with other community leaders to discuss
                                        matters.
                                    </p>
                                </div>

                                <div className="space-y-2">
                                    <h5 className="font-bold text-stone-900 uppercase text-[11px] tracking-wide flex items-center gap-1">
                                        <ChevronRight className="w-3 h-3 text-stone-800" />{' '}
                                        THE WELL
                                    </h5>
                                    <p>
                                        Towards the northwestern edge of the
                                        neighborhood is a well, dating back to
                                        before the Lion invasion. The water
                                        within is exceptionally pure and clear,
                                        and the eta are pleased to have it (even
                                        though it's only a third of a mile from
                                        the river).
                                    </p>
                                    <p>
                                        The well has become a meeting place for
                                        the leatherworkers. People gather there
                                        at almost any time of day or night when
                                        they have a little leisure time (which
                                        isn't often in the busy life of an eta).
                                        Here they sit, discuss the world, smoke
                                        pipes, eat, and generally behave like
                                        human beings.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Right Column */}
                        <div className="space-y-6">
                            {/* Neighborhood Residents */}
                            <div className="p-3 bg-stone-100 border border-stone-300 rounded text-[11px] space-y-2">
                                <strong className="text-stone-950 uppercase block border-b border-stone-300 pb-1">
                                    Neighborhood Residents:
                                </strong>
                                <ul className="list-disc pl-4 space-y-1.5 text-stone-800">
                                    <li>
                                        <strong>Raspy (P54)</strong> lives here
                                        with his family.
                                    </li>
                                    <li>
                                        <strong>Eyebrows (P53)</strong> also
                                        makes his home nearby. (He's unmarried
                                        and considered quite a catch by most of
                                        the mortuary and stinker (G1) families.)
                                    </li>
                                </ul>
                            </div>

                            {/* Treasure / Takara */}
                            <div className="p-4 border border-stone-400 bg-[#ECE8DC]/40 rounded-sm space-y-3">
                                <div className="flex justify-between items-baseline border-b border-stone-400 pb-1">
                                    <h4 className="font-bold text-stone-950 uppercase text-[11px] tracking-wide flex items-center gap-1">
                                        <Award className="w-3.5 h-3.5 text-stone-850" />{' '}
                                        TREASURE / TAKARA
                                    </h4>
                                    <span className="font-mono text-[9px] text-stone-500 font-bold">
                                        P54 / SON
                                    </span>
                                </div>
                                <p>
                                    Treasure is Raspy's son - a man in his
                                    twenties, confident and charismatic among
                                    his own kind. He helps his father and
                                    Eyebrows with the governance of the
                                    Leatherworker's Quarter and almost never
                                    goes into the city proper, except to pick up
                                    opium.
                                </p>
                                <p>
                                    Raspy would be devastated to learn that his
                                    own son was smoking opium, but the truth is
                                    even worse. Treasure isn't using; he's
                                    selling. His close connection to Eyebrows
                                    and Raspy ensures that he's above suspicion,
                                    even as it allows him to track and subtly
                                    sabotage anything that might uncover his
                                    activities.
                                </p>
                                <p>
                                    Strangely enough, Treasure isn't even sure
                                    why he does it. It's not really the money -
                                    there's not much he can spend it on. He
                                    really loves his father, and knows that what
                                    he's doing is abominable. Perhaps he only
                                    wants to find something that no one else can
                                    do as well.
                                </p>
                            </div>

                            {/* Cutter / Kiru */}
                            <div className="p-4 border border-stone-400 bg-[#ECE8DC]/40 rounded-sm space-y-3">
                                <div className="flex justify-between items-baseline border-b border-stone-400 pb-1">
                                    <h4 className="font-bold text-stone-950 uppercase text-[11px] tracking-wide flex items-center gap-1">
                                        <Award className="w-3.5 h-3.5 text-stone-850" />{' '}
                                        CUTTER / KIRU
                                    </h4>
                                    <span className="font-mono text-[9px] text-stone-500 font-bold">
                                        PROSPEROUS
                                    </span>
                                </div>
                                <p>
                                    Cutter is a large, powerfully built man who
                                    is only a few years younger than Raspy.
                                    However, while age has only seemed to make
                                    Raspy smaller, Cutter is still the big, loud
                                    man he always was. He got his name for his
                                    skill and speed at stripping the skin off a
                                    carcass, and he has prospered making and
                                    selling leather goods.
                                </p>
                                <p>
                                    He's also a snob. Cutter believes that not
                                    all eta are created equal in the celestial
                                    order. Those who work with animal carcasses
                                    are somewhat impure, but not as bad as those
                                    who haul feces (the stinkers or kageshiru)
                                    or those who have to touch human corpses
                                    (the mortuary workers). Lowest of the low
                                    are torturers, who can't even expect
                                    improvement in their next lives.
                                </p>
                                <p>
                                    Cutter accepts that the samurai and heimin
                                    look down on him (or says he does, anyway -
                                    like Treasure, he doesn't leave the Quarter
                                    much). All he wants is license to look down
                                    on others. Specifically, he believes that
                                    the Quarter should be divided by profession,
                                    with the mortuary workers staying near the
                                    cemetery, the kageshiru keeping to the
                                    south, and the &ldquo;proper&rdquo; leather
                                    workers living in the Dragon's Shadow.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Page Footer */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>Ryoko Owari &mdash; City of Green Walls</span>
                    <span>19</span>
                </div>
            </div>

            {/* PAGE 20: NEIGHBORHOOD OF THE FESTERING PIT */}
            <div
                id="col-chapter-two-page-20"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif min-h-[1050px]">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF GREEN WALLS * CHAPTER II
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-3">
                        <h3 className="font-serif font-black text-xl text-stone-950 uppercase tracking-widest">
                            The Festering Pit: Dung & Debris
                        </h3>
                        <p className="font-mono text-[9px] text-stone-500 uppercase mt-1">
                            Page 20 * Segregation, Body on Shore & The Pit
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-justify text-stone-850">
                        {/* Left Column */}
                        <div className="space-y-6">
                            <p>
                                In fact, these divisions are reality, for the
                                most part. Cutter just wants it formalized, and
                                has been trying to play the stinkers and the
                                mortuary families off against each other to get
                                them to agree. So far Raspy's opposition has
                                been enough to stop his plans, but if something
                                were to happen to Raspy (for instance, if he
                                were to die of grief and shock after finding out
                                his son's a drug dealer), Cutter might well give
                                Eyebrows serious competition for leadership of
                                the eta.
                            </p>

                            {/* Neighborhood Concerns */}
                            <div className="space-y-2 border-t border-stone-300 pt-4">
                                <strong className="text-stone-950 uppercase block text-xs tracking-wider">
                                    Neighborhood Concerns:
                                </strong>
                                <p>
                                    The biggest neighborhood concern is the
                                    segregation question. The majority of the
                                    area residents strip cattle for leather;
                                    they'd like to have the area to themselves
                                    without worrying about dung haulers and
                                    mortuary tenders. Raspy is from an old
                                    leather goods family, and his pressure on
                                    behalf of integration has been steady. It
                                    doesn't hurt that two mortuary workers
                                    (Pitiful and Eyebrows) rub shoulders with
                                    samurai and are consequently prestigious.
                                    Still, a lot of people would like to see the
                                    area &ldquo;purified&rdquo;.
                                </p>
                            </div>

                            {/* Neighborhood Plots: The Strange Body */}
                            <div className="p-4 bg-stone-100 border border-stone-300 rounded space-y-3">
                                <span className="font-mono text-[9px] font-black text-amber-900 block uppercase tracking-widest border-b border-stone-300 pb-1">
                                    * PLOTS: THE STRANGE BODY ON SHORE
                                </span>
                                <p>
                                    <strong className="text-stone-950">
                                        Challenge:
                                    </strong>{' '}
                                    A body washes up on shore - a strange
                                    looking body.
                                </p>
                                <p>
                                    <strong className="text-stone-950">
                                        Focus:
                                    </strong>{' '}
                                    The eta don't want to touch it, since its
                                    skin and hair are strangely colored. They
                                    report it to Osako, who doesn't care; she
                                    tells the Emerald Magistrates that it might
                                    be a dead oni, so they should go check it
                                    out.
                                </p>
                                <p>
                                    <strong className="text-stone-950">
                                        Strike:
                                    </strong>{' '}
                                    It's not an oni; it's a young foreign woman
                                    - possibly from Magda's country. No one from
                                    Teardrop Island is willing to identify her -
                                    so where did the body of a foreigner come
                                    from?
                                </p>
                            </div>

                            {/* Scroll Banner Box */}
                            <div className="border-2 border-stone-800 p-4 bg-[#ECE8DC] shadow-inner relative rounded-sm text-center max-w-md mx-auto my-4">
                                <span className="font-mono text-[8px] font-bold text-stone-600 block uppercase tracking-widest mb-1">
                                    Neighborhood Reference
                                </span>
                                <h4 className="font-serif font-black text-lg uppercase tracking-widest text-stone-950">
                                    The Festering Pit
                                </h4>
                            </div>

                            <p>
                                The neighborhood called &ldquo;the Festering
                                Pit&rdquo; or simply &ldquo;the Pit&rdquo; lies
                                in the southwest of the Leatherworker's Quarter.
                                The aroma here is a great deal stronger, as this
                                is where the stinkers (G1) gather their wares
                                before selling them to the local farmers or
                                carrying them up the west wall of the city.
                                (Night soil from the east half of the city is
                                sold on that side, but there is no centralized
                                collection point; it has to be hauled at least a
                                mile from a city gate before it can legally be
                                sold to farmers.)
                            </p>
                        </div>

                        {/* Right Column */}
                        <div className="space-y-6">
                            <p>
                                This is the neighborhood of the kageshiru -
                                those who haul trash for money. In addition to
                                feces, these eta also carry off everything else
                                that gets thrown out in the Noble Quarter. (In
                                other Quarters, the local beggars usually make
                                short work of anything of possible value.)
                                Consequently, these leatherworkers often have
                                the finest goods in the Quarter - even if they
                                are damaged or crudely repaired.
                            </p>
                            <p>
                                Some envy the kageshiru because they can get
                                cast off samurai property that other eta aren't
                                allowed to even buy - anything that gets broken
                                and can't be burned is tossed out for the eta.
                                However, they pay for their wealth with very
                                real danger - at least a dozen eta are killed by
                                samurai every year for offenses real or
                                imagined.
                            </p>

                            {/* Locations */}
                            <div className="space-y-3 pt-4 border-t border-stone-300">
                                <h4 className="font-serif font-black text-xs uppercase tracking-widest text-stone-950">
                                    Locations in the Festering Pit
                                </h4>
                                <div className="space-y-1">
                                    <h5 className="font-bold text-stone-900 uppercase text-[11px] tracking-wide flex items-center gap-1">
                                        <ChevronRight className="w-3 h-3 text-stone-800" />{' '}
                                        BLOSSOM HILL
                                    </h5>
                                    <p>
                                        This small hill is off to the west,
                                        actually outside the Quarter. It's not
                                        very tall, but it's upwind of the
                                        marketplace and it provides a
                                        magnificent view of the poppy fields
                                        when they're in bloom. Few farmers have
                                        time to take in such views, and
                                        consequently few even know about Blossom
                                        Hill's existence. Only the dung haulers
                                        come here.
                                    </p>
                                </div>
                            </div>

                            {/* The Festering Pit Mini-Map */}
                            <div className="border border-stone-400 p-2 bg-[#ECE8DC]/50 rounded-sm space-y-2">
                                <span className="font-mono text-[8px] font-bold text-stone-500 block uppercase tracking-widest text-center">
                                    THE FESTERING PIT CARTOGRAPHY OUTLINE
                                </span>
                                <svg
                                    viewBox="0 0 200 160"
                                    className="w-full h-auto bg-[#ECE8DC] border border-stone-300 rounded">
                                    {/* Curvy shape resembling the image map */}
                                    <path
                                        d="M 60 10 C 20 20, 10 50, 40 80 C 60 100, 120 120, 140 150 L 180 140 L 150 70 L 110 20 Z"
                                        fill="#E2DDD0"
                                        opacity="0.6"
                                    />
                                    <path
                                        d="M 60 10 C 20 20, 10 50, 40 80 C 60 100, 120 120, 140 150"
                                        fill="none"
                                        stroke="#78716c"
                                        strokeWidth="2"
                                    />
                                    <text
                                        x="110"
                                        y="80"
                                        className="font-serif text-[10px] font-black fill-stone-850"
                                        textAnchor="middle">
                                        THE FESTERING PIT
                                    </text>
                                    <text
                                        x="110"
                                        y="92"
                                        className="font-mono text-[6px] fill-stone-500"
                                        textAnchor="middle">
                                        (Southwest boundary outline)
                                    </text>
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Page Footer */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>Ryoko Owari &mdash; City of Green Walls</span>
                    <span>20</span>
                </div>
            </div>

            {/* PAGE 21: THE MARKETPLACE & THE LITTLE SHADOWLANDS */}
            <div
                id="col-chapter-two-page-21"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif min-h-[1050px]">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF GREEN WALLS * CHAPTER II
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-3">
                        <h3 className="font-serif font-black text-xl text-stone-950 uppercase tracking-widest">
                            The Little Shadowlands: Smoke & Secrets
                        </h3>
                        <p className="font-mono text-[9px] text-stone-500 uppercase mt-1">
                            Page 21 * Marketplace, Crafty, Dreamer & Money
                            Lending
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-justify text-stone-850">
                        {/* Left Column */}
                        <div className="space-y-6">
                            {/* The Marketplace */}
                            <div className="space-y-2">
                                <h4 className="font-serif font-black text-xs uppercase tracking-widest text-stone-950 border-b border-stone-400 pb-1 flex items-center gap-1.5">
                                    <MapPin className="w-3.5 h-3.5 text-stone-800" />{' '}
                                    THE MARKETPLACE
                                </h4>
                                <p>
                                    Almost everything that gets collected by the
                                    eta winds up here. The main stock in trade
                                    is fertilizer, and farmers bring carts from
                                    miles around to keep their clay fields
                                    blooming.
                                </p>
                                <p>
                                    There's also a small but thriving trade in
                                    samurai cast-offs. What the eta don't want
                                    or can't fix, they sell to the farmers, who
                                    make do with what they can. (There's an
                                    amusing anecdote about a samurai who saw a
                                    farmer's horse using one of his old quivers
                                    as a feed bag. The samurai had a good laugh
                                    about it after he killed the farmer and the
                                    horse.)
                                </p>
                            </div>

                            {/* Neighborhood Residents */}
                            <div className="pt-4 border-t border-stone-300 space-y-4">
                                <h4 className="font-serif font-black text-xs uppercase tracking-widest text-stone-950">
                                    Residents of the Festering Pit
                                </h4>

                                {/* Crafty / Shokukuin */}
                                <div className="p-4 border border-stone-400 bg-[#ECE8DC]/40 rounded-sm space-y-3">
                                    <div className="flex justify-between items-baseline border-b border-stone-400 pb-1">
                                        <h5 className="font-bold text-stone-950 uppercase text-[11px] tracking-wide flex items-center gap-1">
                                            <Award className="w-3.5 h-3.5 text-stone-850" />{' '}
                                            CRAFTY / SHOKUKUIN
                                        </h5>
                                        <span className="font-mono text-[9px] text-stone-500 font-bold">
                                            REPAIRMAN & DEALER
                                        </span>
                                    </div>
                                    <p>
                                        Crafty got his nickname because he's
                                        very skilled at repairing what has been
                                        thrown out. He's part carpenter, part
                                        weaver and part potter. Consequently,
                                        his services are in such high demand
                                        that he doesn't have to go out and
                                        collect - people bring him broken items
                                        and he repairs them in return for a fee
                                        or a large cut of the resale value.
                                    </p>
                                    <p>
                                        His stationary location and prosperity
                                        have enabled him to do two things. One
                                        is become a local leader; he sees what's
                                        going on and has a chance to speak to
                                        most of his neighbors. The respect they
                                        have for his skill has lead them to
                                        respect his opinion in most matters.
                                    </p>
                                    <p>
                                        The second thing he's done is to become
                                        a local opium supplier. This has made
                                        him wealthier yet; he has started
                                        thinking about sneaking down river and
                                        becoming a moneylender, taking up life
                                        as a heimin. His plans will probably
                                        come to nothing, though; he's begun
                                        taking opium himself.
                                    </p>
                                </div>

                                {/* Dreamer / Yumiko */}
                                <div className="p-4 border border-stone-400 bg-[#ECE8DC]/40 rounded-sm space-y-3">
                                    <div className="flex justify-between items-baseline border-b border-stone-400 pb-1">
                                        <h5 className="font-bold text-stone-950 uppercase text-[11px] tracking-wide flex items-center gap-1">
                                            <Award className="w-3.5 h-3.5 text-stone-850" />{' '}
                                            DREAMER / YUMIKO
                                        </h5>
                                        <span className="font-mono text-[9px] text-stone-500 font-bold">
                                            SNAKE CULTIST
                                        </span>
                                    </div>
                                    <p>
                                        Dreamer was never a very practical girl,
                                        but she did have a good eye for broken
                                        things. As one of the cleaners for the
                                        Noble Quarter she did fairly well, and
                                        expected little out of life. She
                                        certainly never expected a nobleman to
                                        talk to her (other than to order her
                                        around) but one did.
                                    </p>
                                    <p>
                                        That nobleman was Asako Kinto (P31), who
                                        spoke to her as if she were his equal.
                                        No one had ever spoken about
                                        spirituality with her before, or
                                        anything other than the concerns of
                                        daily living. But Kinto claimed to have
                                        a new way, a path of ancient wisdom,
                                        that was open to any who would walk upon
                                        it.
                                    </p>
                                    <p>
                                        She was one of the first converts to
                                        Kinto's snake cult, and has slowly
                                        brought along a few of her friends. Some
                                        of them are in it only for the largesse
                                        of a samurai patron (even the food Kinto
                                        throws out is better than much of what
                                        an eta can buy) but a few have become
                                        true believers.
                                    </p>
                                    <p>
                                        Those in the neighborhood have noticed a
                                        change in Dreamer lately. She's more
                                        confident - almost commanding - without
                                        losing her otherworldly quality. She
                                        acts like one who is learning to make
                                        her dreams into reality.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Right Column */}
                        <div className="space-y-6">
                            {/* Money Lending Concern */}
                            <div className="space-y-2 border-b border-stone-300 pb-4">
                                <strong className="text-stone-950 uppercase block text-xs tracking-wider">
                                    Neighborhood Concerns: Money Lending
                                </strong>
                                <p>
                                    The biggest area concern is money lending.
                                    Several local families have discovered that
                                    farmers are willing to swallow their pride
                                    and take loans from them at interest. Many
                                    traditional eta are dubious about this idea,
                                    but the families that are lending money have
                                    been doing well for themselves. Their only
                                    problem has been collections, but they've
                                    found a few burly lads willing to see to
                                    that end of things.
                                </p>
                                <p>
                                    The moneylenders are encouraging their
                                    neighbors to get into the business (figuring
                                    that the more people involved, the easier
                                    collections will become). The conservatives
                                    are terrified that the magistrates will find
                                    out and start taxing them heavily - or worse
                                    yet, punish the whole community for the
                                    greed of a few.
                                </p>
                            </div>

                            {/* Scroll Banner Box */}
                            <div className="border-2 border-stone-800 p-4 bg-[#ECE8DC] shadow-inner relative rounded-sm text-center max-w-md mx-auto my-4">
                                <span className="font-mono text-[8px] font-bold text-stone-600 block uppercase tracking-widest mb-1">
                                    Neighborhood Reference
                                </span>
                                <h4 className="font-serif font-black text-lg uppercase tracking-widest text-stone-950">
                                    The Little Shadowlands
                                </h4>
                            </div>

                            <p>
                                This is the neighborhood bordered on the west by
                                the city cemetery, and on the northeast by the
                                city wall. The smell here is not so much of
                                excrement - more of smoke and wind. The smoke
                                comes from the crematorium - a three-story
                                building that dominates the landscape.
                            </p>
                            <p>
                                It's a quiet neighborhood. This is partly
                                because the mortuary families who dominate it
                                are taciturn by nature, and partly because opium
                                abuse is more open here than in any other part
                                of the Quarter (thought it is just as frequent
                                in the Pit).
                            </p>
                            <p>
                                The mud huts of the eta make a sharp contrast
                                with the stone crypts and vaults where the noble
                                families put the ashes of their deceased. These
                                elegant buildings lie to the north of the
                                cemetery, where nobles can visit them through
                                the Peasant's Gate during the Bon Festival. The
                                farther south and west one goes in the cemetery,
                                the simpler the structures and monuments become,
                                until one finds the wooden stumps where the
                                leatherworkers have tried to memorialize their
                                deceased kin.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Page Footer */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>Ryoko Owari &mdash; City of Green Walls</span>
                    <span>21</span>
                </div>
            </div>

            {/* PAGE 22: THE LITTLE SHADOWLANDS & LEMON'S LEGACY PANELS */}
            <div
                id="col-chapter-two-page-22"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif min-h-[1050px]">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF GREEN WALLS * CHAPTER II
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-3">
                        <h3 className="font-serif font-black text-xl text-stone-950 uppercase tracking-widest">
                            The Little Shadowlands Map & Vault Panels
                        </h3>
                        <p className="font-mono text-[9px] text-stone-500 uppercase mt-1">
                            Page 22 * Crematorium, Torturers, Vision & Sanzo's
                            Urn Panels
                        </p>
                    </div>

                    {/* Detailed SVG Map of the Little Shadowlands */}
                    <div className="border border-stone-400 p-2 bg-[#ECE8DC]/50 rounded-sm max-w-xl mx-auto relative my-2">
                        <span className="font-mono text-[8px] font-bold text-stone-500 block uppercase tracking-widest text-center mb-1">
                            THE LITTLE SHADOWLANDS CARTOGRAPHY REFERENCE
                        </span>
                        <svg
                            viewBox="0 0 400 200"
                            className="w-full h-auto bg-[#ECE8DC] border border-stone-300 rounded">
                            <path
                                d="M 50 15 C 100 15, 120 40, 180 30 C 230 20, 260 50, 310 30 L 350 160 L 100 180 Z"
                                fill="#E2DDD0"
                                opacity="0.6"
                            />
                            <path
                                d="M 50 15 C 100 15, 120 40, 180 30 C 230 20, 260 50, 310 30"
                                fill="none"
                                stroke="#78716c"
                                strokeWidth="2"
                            />
                            {/* Crematorium Symbol */}
                            <rect
                                x="160"
                                y="60"
                                width="30"
                                height="30"
                                fill="#c2bdae"
                                stroke="#44403c"
                                strokeWidth="1.5"
                            />
                            <line
                                x1="175"
                                y1="60"
                                x2="175"
                                y2="45"
                                stroke="#44403c"
                                strokeWidth="1.5"
                            />
                            <text
                                x="175"
                                y="105"
                                className="font-serif text-[8px] font-bold fill-stone-850"
                                textAnchor="middle">
                                THE CREMATORIUM
                            </text>
                            {/* Burning Gate */}
                            <circle cx="280" cy="80" r="4" fill="#44403c" />
                            <text
                                x="280"
                                y="95"
                                className="font-serif text-[8px] font-bold fill-stone-850"
                                textAnchor="middle">
                                THE BURNING GATE
                            </text>
                            {/* Houses of Torturers */}
                            <rect
                                x="80"
                                y="110"
                                width="15"
                                height="15"
                                fill="#c2bdae"
                                stroke="#44403c"
                                strokeWidth="1"
                            />
                            <text
                                x="88"
                                y="140"
                                className="font-serif text-[8px] font-bold fill-stone-850"
                                textAnchor="middle">
                                TORTURER HOUSES
                            </text>
                            <text
                                x="200"
                                y="185"
                                className="font-mono text-[6px] fill-stone-500"
                                textAnchor="middle">
                                (The Cemetery boundaries lie directly west)
                            </text>
                        </svg>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-justify text-stone-850">
                        {/* Left Column */}
                        <div className="space-y-6">
                            {/* Locations */}
                            <div className="space-y-4">
                                <h4 className="font-serif font-black text-xs uppercase tracking-widest text-stone-950 border-b border-stone-400 pb-1">
                                    Locations in the Little Shadowlands
                                </h4>

                                <div className="space-y-1">
                                    <h5 className="font-bold text-stone-900 uppercase text-[11px] tracking-wide flex items-center gap-1">
                                        <ChevronRight className="w-3 h-3 text-stone-800" />{' '}
                                        THE CREMATORIUM
                                    </h5>
                                    <p>
                                        This is the center of the mortuary
                                        families' business. Those who aren't
                                        bringing the bodies here are laying them
                                        out, or burning them, or interring them
                                        once they're ashes. It is a tall and
                                        austere structure - one of the few stone
                                        buildings in the whole Quarter. It dates
                                        from after the Lion conquest, and has a
                                        long, plain flight of steps that
                                        mourners can ascend to the second floor,
                                        where bodies are viewed and prepared.
                                        The third floor is storage, both for
                                        bodies and for funeral trappings. The
                                        lowest floor houses the great furnaces,
                                        and it is said that no noble has ever
                                        set foot in there.
                                    </p>
                                </div>

                                <div className="space-y-1">
                                    <h5 className="font-bold text-stone-900 uppercase text-[11px] tracking-wide flex items-center gap-1">
                                        <ChevronRight className="w-3 h-3 text-stone-800" />{' '}
                                        THE BURNING GATE
                                    </h5>
                                    <p>
                                        The area right outside the Wretched Gate
                                        (L27) is called the Burning Gate by area
                                        residents, for the predominance of opium
                                        smoking that happens there every night,
                                        right out in the open. The gate guards
                                        don't care about opium, but they chase
                                        off any uppity eta who tries to enforce
                                        the law within their sight.
                                    </p>
                                </div>

                                <div className="space-y-1">
                                    <h5 className="font-bold text-stone-900 uppercase text-[11px] tracking-wide flex items-center gap-1">
                                        <ChevronRight className="w-3 h-3 text-stone-800" />{' '}
                                        THE HOUSES OF THE TORTURERS
                                    </h5>
                                    <p>
                                        This is a tiny part of the neighborhood
                                        - just a small cluster of nondescript
                                        homes - but even the mortuary families
                                        shun it. This are the homes of those who
                                        make their living as torturers, either
                                        for Osako (P10) and the Thunder Guard
                                        (G10), or for the Emerald Magistrates.
                                        Every morning they can be seen making
                                        their way towards the Dragon Bridge -
                                        the six city torturers walking, and
                                        Pitiful (P55) pulling himself along with
                                        his hands. They do not talk, and their
                                        tread is slow and measured.
                                    </p>
                                </div>
                            </div>

                            {/* Neighborhood Residents */}
                            <div className="p-3 bg-stone-100 border border-stone-300 rounded text-[11px] space-y-1.5">
                                <strong className="text-stone-950 uppercase block border-b border-stone-300 pb-1">
                                    Neighborhood Residents:
                                </strong>
                                <p>
                                    <strong>Pitiful (P55):</strong> The official
                                    torturer for the Emerald Magistrates,
                                    resides here.
                                </p>
                            </div>

                            {/* Vision / Shiryoku */}
                            <div className="p-4 border border-stone-400 bg-[#ECE8DC]/40 rounded-sm space-y-3">
                                <div className="flex justify-between items-baseline border-b border-stone-400 pb-1">
                                    <h4 className="font-bold text-stone-950 uppercase text-[11px] tracking-wide flex items-center gap-1">
                                        <Eye className="w-3.5 h-3.5 text-stone-850" />{' '}
                                        VISION / SHIRYOKU
                                    </h4>
                                    <span className="font-mono text-[9px] text-stone-500 font-bold">
                                        P54 / OLD WOMAN
                                    </span>
                                </div>
                                <p>
                                    The old woman called Vision is regarded with
                                    respect bordering on fear. The oldest member
                                    of the oldest mortuary family, she knows the
                                    residents of the area better than anyone
                                    else, and has the ear of Raspy (P54) as well
                                    as Pitiful (P55). She has been a strident
                                    opponent to drug use in &ldquo;her&rdquo;
                                    area, and those who've defied her have paid
                                    for it - often, it is whispered, with their
                                    lives.
                                </p>
                                <p>
                                    Some people say she has dark powers. They're
                                    right. Vision's family has worshiped Lord
                                    Moon for generations, and she is prominent
                                    within his cult. She believes that one day
                                    the new moon will blot out the sun, and then
                                    the children of Hantei will pay for the
                                    indignities they have heaped upon her. Until
                                    that day, however, she is patient, meek,
                                    respectful... and unforgiving.
                                </p>
                            </div>
                        </div>

                        {/* Right Column */}
                        <div className="space-y-6">
                            {/* Neighborhood Concerns */}
                            <div className="space-y-2 border-b border-stone-300 pb-4">
                                <strong className="text-stone-950 uppercase block text-xs tracking-wider">
                                    Neighborhood Concerns: Opium & The Wretched
                                    Gate
                                </strong>
                                <p>
                                    The biggest neighborhood concern is opium,
                                    specifically as it affects the opening or
                                    closing of the Wretched Gate (L27) at night
                                    (see above). Many area conservatives are in
                                    favor of closing the gate, arguing that it
                                    will keep the impure influences of the city
                                    away from leatherworker youths. Others argue
                                    that shutting the gate only emphasizes what
                                    the heimin and samurai have believed all
                                    along - that the eta are a disease to be
                                    quarantined.
                                </p>
                            </div>

                            {/* Lemon's Legacy: Part Three */}
                            <div className="p-4 bg-stone-100 border border-stone-300 rounded space-y-3">
                                <span className="font-mono text-[9px] font-black text-amber-900 block uppercase tracking-widest border-b border-stone-300 pb-1 flex items-center gap-1">
                                    <Scroll className="w-3.5 h-3.5 text-amber-900" />{' '}
                                    LEMON'S LEGACY: PART THREE
                                </span>
                                <p>
                                    <strong className="text-stone-950">
                                        Challenge:
                                    </strong>{' '}
                                    The magistrates have learned from Joji or
                                    Mina that the mysterious map is in the
                                    funeral urn of Shosuro Sanzo. When they
                                    arrive at the cemetery, they may find some
                                    (or all) of Bokusui's cabal waiting for them
                                    (if you're in the mood to run a big fight
                                    scene). Or they may find them lying in the
                                    cemetery vault - all dead. If Joji is along,
                                    he may also cause trouble for the
                                    magistrates - either right away (if he alone
                                    survived to get to the crypt) or later (when
                                    he tries to destroy the map).
                                </p>
                                <p>
                                    <strong className="text-stone-950">
                                        Focus:
                                    </strong>{' '}
                                    Once the conspirators are taken care of
                                    (either by the magistrates, Joji or the
                                    tomb's trap), the magistrates can take a
                                    crack at it. Sanzo's urn is concealed behind
                                    a door with nine panels on it. Closer
                                    examination reveals that they're built to be
                                    pushed in. Each panel has a short phrase on
                                    it. Written across the top of the door is
                                    the question &ldquo;What Is The Measure Of A
                                    Noble Soul?&rdquo; This was a question that
                                    Shinsei asked the seven Kami - a question
                                    that none could answer to his satisfaction.
                                    The nine panels offer different answers.
                                </p>

                                {/* The Panels 1-7 List */}
                                <div className="p-3 bg-[#ECE8DC]/50 rounded border border-stone-300 text-[10.5px] space-y-1">
                                    <strong className="text-stone-950 block border-b border-stone-300 pb-0.5">
                                        THE NINE PANELS OF SHINSEI'S KOAN:
                                    </strong>
                                    <ol className="list-decimal pl-4 space-y-1 font-bold text-stone-900 italic">
                                        <li>&ldquo;Courage&rdquo;</li>
                                        <li>
                                            &ldquo;The Deeds It
                                            Accomplished&rdquo;
                                        </li>
                                        <li>&ldquo;Its Lies&rdquo;</li>
                                        <li>
                                            &ldquo;Honor Is The Measure&rdquo;
                                        </li>
                                        <li>&ldquo;Power&rdquo;</li>
                                        <li>
                                            &ldquo;Measure A Soul By The Quality
                                            Of Its Enemies&rdquo;
                                        </li>
                                        <li>
                                            &ldquo;The Secrets It Kept, And
                                            Those It Gave Away&rdquo;
                                        </li>
                                    </ol>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Page Footer */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>Ryoko Owari &mdash; City of Green Walls</span>
                    <span>22</span>
                </div>
            </div>

            {/* PAGE 23: PANELS 8-9, STRIKE, POISONS & YOREI OF SANZO */}
            <div
                id="col-chapter-two-page-23"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif min-h-[1050px]">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF GREEN WALLS * CHAPTER II
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-3">
                        <h3 className="font-serif font-black text-xl text-stone-950 uppercase tracking-widest">
                            Shinsei's Riddle & Sanzo's Wraith
                        </h3>
                        <p className="font-mono text-[9px] text-stone-500 uppercase mt-1">
                            Page 23 * Poison Gases, Crypt Intrusion & Ghostly
                            Duels
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-justify text-stone-850">
                        {/* Left Column */}
                        <div className="space-y-6">
                            {/* Panels 8-9 */}
                            <div className="p-3 bg-[#ECE8DC]/50 rounded border border-stone-300 text-[10.5px] space-y-1">
                                <strong className="text-stone-950 block border-b border-stone-300 pb-0.5">
                                    THE FINAL PANELS:
                                </strong>
                                <ol
                                    start={8}
                                    className="list-decimal pl-4 space-y-1 font-bold text-stone-900 italic">
                                    <li>&ldquo;Wisdom&rdquo;</li>
                                    <li>
                                        &ldquo;Each Soul Sets Its Own
                                        Measure&rdquo;
                                    </li>
                                </ol>
                            </div>

                            {/* Strike & Trap Description */}
                            <p>
                                <strong className="text-stone-950">
                                    Strike:
                                </strong>{' '}
                                The correct answer is #3 - measure a soul by the
                                quality of its own lies. Pushing button #3
                                reveals the urn.
                            </p>
                            <p>
                                One chance in nine seems pretty slim, and any
                                dead bodies around would argue against poking at
                                random. Hitting the wrong button results in a
                                spray of poison gas from one of the cracks
                                between bricks in the walls. (Different poisons
                                come from different cracks, so good luck trying
                                to plug them all.)
                            </p>
                            <p>
                                Anyone who breathes the poison (meaning only the
                                person who hit the switch, for simplicity's
                                sake) has to make a TN 15 Earth roll or drop
                                three Wound Ranks. Additional effects from
                                different poisons are given below - along with a
                                roll any character might make to get a clue that
                                it's wrong.
                            </p>

                            {/* Poisons Table/List */}
                            <div className="space-y-3 pt-4 border-t border-stone-300">
                                <h4 className="font-serif font-black text-xs uppercase tracking-widest text-stone-950 flex items-center gap-1">
                                    <Flame className="w-3.5 h-3.5 text-stone-850" />{' '}
                                    Poison Gas Traps list
                                </h4>

                                <div className="space-y-2 text-[10.5px] leading-relaxed">
                                    <p>
                                        <strong>
                                            1. &ldquo;Courage&rdquo;:
                                        </strong>{' '}
                                        This was Akodo's answer to Shinsei's
                                        riddle, as anyone who makes a TN 15
                                        Theology roll would know. The additional
                                        effect of this poison is vomiting;
                                        anything the character tries for the
                                        next ten minutes or so, have them roll a
                                        die. If it's a 1, they puke instead of
                                        taking their action.
                                    </p>
                                    <p>
                                        <strong>
                                            2. &ldquo;The Deeds It
                                            Accomplished&rdquo;:
                                        </strong>{' '}
                                        There's no historical anecdote here, but
                                        anyone who looks close and makes a TN 15
                                        Perception roll notices that the dust on
                                        this button has been smudged. (This
                                        assumes that someone before the PCs is
                                        dead on the floor.) The additional
                                        poison effect is extreme pain; take 1
                                        die of Wounds, which return after an
                                        hour.
                                    </p>
                                    <p>
                                        <strong>
                                            4. &ldquo;Honor Is The
                                            Measure&rdquo;:
                                        </strong>{' '}
                                        There's no clue for this one (other than
                                        it's the last thing a Shosuro would
                                        believe). The poison effect is
                                        hallucinations - the victim has -2
                                        Awareness for an hour or so.
                                    </p>
                                    <p>
                                        <strong>5. &ldquo;Power&rdquo;:</strong>{' '}
                                        Anyone who makes a TN 15 Heraldry roll
                                        knows that when Bayushi Anjo destroyed a
                                        rebellious monastery in the reign of
                                        Hantei the Fifteenth, he had a sign
                                        erected over the rubble that said
                                        &ldquo;No quality of soul matters more
                                        than power&rdquo; - a slogan that's
                                        appeared (rarely) on Bayushi war banners
                                        ever since. Anyone who pushes this
                                        button gets inflicted with a terrible
                                        panicky sensation, and cannot spend Void
                                        points for the next half hour.
                                    </p>
                                    <p>
                                        <strong>
                                            6. &ldquo;Measure A Soul By The
                                            Quality Of Its Enemies&rdquo;:
                                        </strong>{' '}
                                        This is a quote from the play &ldquo;The
                                        Floating World&rdquo; by Yasuki Satsume.
                                        It's spoken by a corrupt shugenja from
                                        the Yogo family. It's a TN 20 Bard roll
                                        to remember this, or TN 10 if anyone has
                                        Theater Lore. Pushing this button
                                        results in a terrible headache, which
                                        gives a -1 Perception penalty for about
                                        a day.
                                    </p>
                                    <p>
                                        <strong>
                                            7. &ldquo;The Secrets It Kept, And
                                            Those It Gave Away&rdquo;:
                                        </strong>{' '}
                                        A TN 20 History roll lets someone
                                        remember that &ldquo;judge me only by
                                        the secrets I kept, and those I gave
                                        away&rdquo; were the dying words of
                                        Soshi Sawako. This difficulty is reduced
                                        by 5 for Scorpions, and by 10 for
                                        Scorpion Shugenja. This button's venom
                                        also causes facial tics and
                                        uncontrollable tremors, giving a -1
                                        Agility penalty for twelve hours.
                                    </p>
                                    <p>
                                        <strong>
                                            8. &ldquo;Wisdom&rdquo;:
                                        </strong>{' '}
                                        This was Shiba's answer to Shinsei, as a
                                        TN 15 Theology roll would reveal. Those
                                        who push this button anyway are
                                        afflicted with a severe fever for
                                        several days until the poison passes.
                                        During this time, their Intelligence is
                                        at -1.
                                    </p>
                                    <p>
                                        <strong>
                                            9. &ldquo;Each Soul Sets Its Own
                                            Measure&rdquo;:
                                        </strong>{' '}
                                        The monk Rikohai proposed this reply to
                                        Shinsei's classic koan in his commentary
                                        on the Tao of Shinsei. Knowing this
                                        trivia tidbit requires a TN 20 Shintao
                                        roll (TN 15 for Dragon clan characters,
                                        or TN 10 for any monk). Anyone who picks
                                        this button is afflicted with dim,
                                        blurry vision for 6-8 hours, giving them
                                        -1 Perception.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Right Column */}
                        <div className="space-y-6">
                            {/* Ways Out & Shosuro Crypt */}
                            <div className="space-y-3">
                                <h4 className="font-serif font-black text-xs uppercase tracking-widest text-stone-950 flex items-center gap-1">
                                    <Shield className="w-3.5 h-3.5 text-stone-850" />{' '}
                                    Sidestepping the Trap
                                </h4>
                                <p>
                                    Naturally, the most dramatic solution to
                                    this trap is to have the PCs plotting and
                                    poking at the buttons, but canny magistrates
                                    may take an easy way out. The most obvious
                                    easy ways out are (1) press gang some
                                    luckless peasant and make him push the damn
                                    buttons or (2) hire Builder (P44) to
                                    dismantle the crypt.
                                </p>
                                <p>
                                    These are easier said than done, and the
                                    biggest barrier is the Shosuro family.
                                    (Remember them? They kind of run the city?)
                                    Hyobu (G9, P1) isn't going to be crazy about
                                    the idea of peasants poking around in her
                                    holy family crypt, and she's going to be
                                    even less amused if they're in there taking
                                    it apart. Furthermore, she'll definitely be
                                    curious about what the Emerald Magistrates
                                    are seeking...
                                </p>
                            </div>

                            {/* The Ghost of Sanzo */}
                            <div className="p-4 border border-stone-400 bg-[#ECE8DC]/40 rounded-sm space-y-3 pt-4 border-t border-stone-300">
                                <div className="flex justify-between items-baseline border-b border-stone-400 pb-1">
                                    <h4 className="font-bold text-stone-950 uppercase text-[11px] tracking-wide flex items-center gap-1.5">
                                        <Skull className="w-3.5 h-3.5 text-stone-800" />{' '}
                                        THE GHOST OF SHOSURO SANZO
                                    </h4>
                                    <span className="font-mono text-[9px] text-stone-500 font-bold">
                                        YOREI
                                    </span>
                                </div>
                                <p>
                                    Assuming they can find a way around that
                                    problem, there's also the ghost. Did I
                                    mention the ghost? Oh, there's a ghost;
                                    specifically, the Yorei of Shosuro Sanzo.
                                    There are two ways Sanzo will appear.
                                </p>

                                <div className="space-y-3 text-[11px] leading-relaxed">
                                    <div className="space-y-1">
                                        <strong className="text-stone-900 block">
                                            1) If Peasant NPCs Were Poking The
                                            Buttons While The Magistrates Took
                                            Their Leisure Outside:
                                        </strong>
                                        <p>
                                            Any peasant NPC who sees Yorei Sanzo
                                            dies of fright on the spot. (You can
                                            make exceptions as you see fit;
                                            Pitiful (P55) and Eyebrows (P53) are
                                            certainly too tough to be scared
                                            dead like that.) The PCs hear a
                                            terrified scream from inside the
                                            crypt. Then they see Yorei Sanzo
                                            stalking out, scroll in hand and
                                            contemptuous sneer on his face. He
                                            gives them some kind of lecture
                                            about being cowardly, and then
                                            challenges one of them to an
                                            iaijutsu duel for the map. (He's got
                                            Void 3, Agility 2, Iaijutsu 3.)
                                            Yorei Sanzo can't be hurt by mortal
                                            weapons, but if he loses he says the
                                            following;
                                        </p>
                                        <p className="italic font-bold text-stone-900 border-l-2 border-stone-600 pl-3 uppercase leading-tight my-2">
                                            &ldquo;Despite your caution, you
                                            have proven an able warrior.
                                            Therefore I lay on you this charge;
                                            defend the map, and the vault it
                                            defends, from all who would despoil
                                            it. Guard it well, for a terrible
                                            doom shall befall Rokugan if the
                                            secrets within are revealed!&rdquo;
                                        </p>
                                        <p>
                                            If Yorei Sanzo wins the duel, give
                                            the loser a painful icy scar on his
                                            throat (where Sanzo's sword hit) and
                                            turn his hair permanently white.
                                            Then Sanzo tells the duelist that
                                            because he lost the duel, he has to
                                            protect the map from all who would
                                            despoil it, etc. Later, if someone
                                            steals the map or copies it, you can
                                            have the neck wound start bleeding
                                            (a little - not enough to do damage)
                                            until the crisis is over.
                                        </p>
                                    </div>

                                    <div className="space-y-1">
                                        <strong className="text-stone-900 block">
                                            2) If The Magistrates Picked The
                                            Right Button Themselves:
                                        </strong>
                                        <p>
                                            Yorei Sanzo appears and demands to
                                            know who dares disturb his grave,
                                            and why. He then charges them with
                                            the defense of the map. If any of
                                            the magistrates are from the Shosuro
                                            family, he gives it to that person
                                            specifically.
                                        </p>
                                        <p>
                                            In any event, the map should end up
                                            in the hands of the Magistrates.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Page Footer */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>Ryoko Owari &mdash; City of Green Walls</span>
                    <span>23</span>
                </div>
            </div>
        </div>
    )
}
