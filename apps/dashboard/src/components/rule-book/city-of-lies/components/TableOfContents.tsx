import React from 'react'

export default function TableOfContents() {
    return (
        <div className="space-y-24">
            {/* SECTION BANNER */}
            <div className="border-y-4 border-black py-4 text-center my-8 bg-stone-100">
                <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-widest uppercase">
                    PART II * TABLE OF CONTENTS
                </h2>
                <p className="font-mono text-xs text-stone-500 uppercase tracking-widest mt-1">
                    Complete Index of Locations, Chapters & Threats
                </p>
            </div>

            {/* PAGE 9 (Table of Contents Part 1) */}
            <div
                id="col-toc-page-1"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    RYOKO OWARI - CITY OF STORIES
                </div>

                <div className="space-y-8">
                    {/* Scroll Header Table of Contents */}
                    <div className="border-2 border-stone-700 p-3 bg-[#ECE8DC] shadow-inner relative rounded-sm text-center">
                        <h3 className="font-serif font-black text-xl uppercase tracking-widest text-stone-900">
                            Table of Contents
                        </h3>
                    </div>

                    {/* Table of Contents Major Entries */}
                    <div className="font-serif space-y-2 max-w-2xl mx-auto border-b border-stone-400 pb-6">
                        <div className="flex justify-between items-end">
                            <span className="font-bold text-stone-950">
                                Charter of the Emerald Magistrate
                            </span>
                            <span className="border-b border-dotted border-stone-800 flex-grow mx-2 mb-1"></span>
                            <span className="font-mono font-bold">4</span>
                        </div>
                        <div className="flex justify-between items-end">
                            <span className="font-bold text-stone-950">
                                Travelogue Sources
                            </span>
                            <span className="border-b border-dotted border-stone-800 flex-grow mx-2 mb-1"></span>
                            <span className="font-mono font-bold">10</span>
                        </div>
                        <div className="flex justify-between items-end">
                            <span className="font-bold text-stone-950">
                                Ways of the City
                            </span>
                            <span className="border-b border-dotted border-stone-800 flex-grow mx-2 mb-1"></span>
                            <span className="font-mono font-bold">11</span>
                        </div>
                    </div>

                    {/* Section: Ways of the City Detailed Grid */}
                    <div className="space-y-4">
                        <h4 className="font-mono text-xs font-bold text-stone-500 uppercase tracking-widest">
                            WAYS OF THE CITY DETAILS
                        </h4>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left font-serif text-xs border-collapse">
                                <thead>
                                    <tr className="border-b-2 border-stone-800 font-mono text-[10px] text-stone-600 uppercase">
                                        <th className="py-2 w-16">I.D. No.</th>
                                        <th className="py-2">NAME</th>
                                        <th className="py-2 text-right w-16">
                                            PAGE
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-stone-300">
                                    <tr>
                                        <td className="py-2 font-mono">G1</td>
                                        <td className="py-2 font-bold text-stone-950">
                                            The Colorful Language of Ryoko Owari
                                        </td>
                                        <td className="py-2 text-right font-mono">
                                            11
                                        </td>
                                    </tr>
                                    <tr className="bg-stone-100/50">
                                        <td
                                            colSpan={3}
                                            className="py-2 px-2 font-bold text-stone-700 italic">
                                            Local Customs and Holidays:
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 font-mono">G2</td>
                                        <td className="py-2">Your Own Cup</td>
                                        <td className="py-2 text-right font-mono">
                                            12
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 font-mono">G3</td>
                                        <td className="py-2">The First Boar</td>
                                        <td className="py-2 text-right font-mono">
                                            13
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 font-mono">G4</td>
                                        <td className="py-2">Liberation Day</td>
                                        <td className="py-2 text-right font-mono">
                                            14
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 font-mono">G5</td>
                                        <td className="py-2">
                                            Porridge Stick Day
                                        </td>
                                        <td className="py-2 text-right font-mono">
                                            15
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 font-mono">G6</td>
                                        <td className="py-2">
                                            Days of Generosity
                                        </td>
                                        <td className="py-2 text-right font-mono">
                                            16
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 font-mono">G7</td>
                                        <td className="py-2">Bribes</td>
                                        <td className="py-2 text-right font-mono">
                                            17
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 font-mono">G8</td>
                                        <td className="py-2">
                                            The Patronage System
                                        </td>
                                        <td className="py-2 text-right font-mono">
                                            18
                                        </td>
                                    </tr>
                                    <tr className="bg-stone-100/50">
                                        <td
                                            colSpan={3}
                                            className="py-2 px-2 font-bold text-stone-700 italic">
                                            A Political Overview:
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 font-mono">G9</td>
                                        <td className="py-2">The Governor</td>
                                        <td className="py-2 text-right font-mono">
                                            21
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 font-mono">G10</td>
                                        <td className="py-2">
                                            The Thunder Guard
                                        </td>
                                        <td className="py-2 text-right font-mono">
                                            21
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 font-mono">G11</td>
                                        <td className="py-2">The Nobles</td>
                                        <td className="py-2 text-right font-mono">
                                            22
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 font-mono">G12</td>
                                        <td className="py-2">
                                            The Firemen/Kajinin
                                        </td>
                                        <td className="py-2 text-right font-mono">
                                            23
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 font-mono">G13</td>
                                        <td className="py-2">
                                            The Leatherworkers
                                        </td>
                                        <td className="py-2 text-right font-mono">
                                            24
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 font-mono">G14</td>
                                        <td className="py-2">
                                            A Word on the Opium Situation
                                        </td>
                                        <td className="py-2 text-right font-mono">
                                            25
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Section: The City Locations (Part 1) */}
                    <div className="space-y-4 pt-4 border-t border-stone-400">
                        <div className="flex justify-between items-end">
                            <h4 className="font-serif text-lg font-bold text-stone-950 uppercase tracking-tight">
                                THE CITY (Begins)
                            </h4>
                            <span className="font-mono text-xs font-bold text-stone-600">
                                PAGE 28
                            </span>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left font-serif text-xs border-collapse">
                                <thead>
                                    <tr className="border-b-2 border-stone-800 font-mono text-[10px] text-stone-600 uppercase">
                                        <th className="py-2 w-16">I.D. No.</th>
                                        <th className="py-2">NAME</th>
                                        <th className="py-2 w-28">QUARTER</th>
                                        <th className="py-2 text-right w-16">
                                            PAGE
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-stone-300">
                                    <tr>
                                        <td className="py-2 font-mono">L1</td>
                                        <td className="py-2 font-bold text-stone-950">
                                            The City Wall
                                        </td>
                                        <td className="py-2 text-stone-600">
                                            --
                                        </td>
                                        <td className="py-2 text-right font-mono">
                                            30
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 font-mono">L2</td>
                                        <td className="py-2 font-bold text-stone-950">
                                            The Bay of Drowned Honor
                                        </td>
                                        <td className="py-2 text-stone-600">
                                            --
                                        </td>
                                        <td className="py-2 text-right font-mono">
                                            30
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 font-mono">L3</td>
                                        <td className="py-2">
                                            The Shosuro Palace
                                        </td>
                                        <td className="py-2 text-stone-850 font-bold">
                                            Noble
                                        </td>
                                        <td className="py-2 text-right font-mono">
                                            31
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 font-mono">L4</td>
                                        <td className="py-2">
                                            The Ide Residence
                                        </td>
                                        <td className="py-2 text-stone-850 font-bold">
                                            Noble
                                        </td>
                                        <td className="py-2 text-right font-mono">
                                            31
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 font-mono">L5</td>
                                        <td className="py-2">
                                            The Scorpion Garden
                                        </td>
                                        <td className="py-2 text-stone-850 font-bold">
                                            Noble
                                        </td>
                                        <td className="py-2 text-right font-mono">
                                            32
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 font-mono">L6</td>
                                        <td className="py-2">
                                            The Magistrate Residence
                                        </td>
                                        <td className="py-2 text-stone-850 font-bold">
                                            Noble
                                        </td>
                                        <td className="py-2 text-right font-mono">
                                            32
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 font-mono">L7</td>
                                        <td className="py-2">The Civil Hall</td>
                                        <td className="py-2 text-stone-850 font-bold">
                                            Noble
                                        </td>
                                        <td className="py-2 text-right font-mono">
                                            32
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 font-mono">L8</td>
                                        <td className="py-2">The Pious Gate</td>
                                        <td className="py-2 text-stone-850 font-bold">
                                            Noble
                                        </td>
                                        <td className="py-2 text-right font-mono">
                                            33
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 font-mono">L9</td>
                                        <td className="py-2">
                                            Gate of Condescension
                                        </td>
                                        <td className="py-2 text-stone-850 font-bold">
                                            Noble
                                        </td>
                                        <td className="py-2 text-right font-mono">
                                            33
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 font-mono">L10</td>
                                        <td className="py-2">
                                            The Dragon's Gate
                                        </td>
                                        <td className="py-2 text-stone-850 font-bold">
                                            Noble
                                        </td>
                                        <td className="py-2 text-right font-mono">
                                            33
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 font-mono">L11</td>
                                        <td className="py-2">
                                            The Bridge of the Dragon
                                        </td>
                                        <td className="py-2 text-stone-850 font-bold">
                                            Noble
                                        </td>
                                        <td className="py-2 text-right font-mono">
                                            34
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* PAGE FOOTER */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>2 * Ryoko Owari - City of Stories</span>
                    <span>TABLE OF CONTENTS</span>
                </div>
            </div>

            {/* PAGE 10 (Table of Contents Part 2) */}
            <div
                id="col-toc-page-2"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    PLAYER'S GUIDE
                </div>

                <div className="space-y-8">
                    {/* Scroll Header Table of Contents */}
                    <div className="border-2 border-stone-700 p-3 bg-[#ECE8DC] shadow-inner relative rounded-sm text-center">
                        <h3 className="font-serif font-black text-xl uppercase tracking-widest text-stone-900">
                            Table of Contents (Continued)
                        </h3>
                    </div>

                    {/* Section: The City Locations (Part 2) */}
                    <div className="space-y-4">
                        <div className="flex justify-between items-end border-b border-stone-400 pb-1">
                            <h4 className="font-serif text-lg font-bold text-stone-950 uppercase tracking-tight">
                                THE CITY (Continued)
                            </h4>
                            <span className="font-mono text-xs font-bold text-stone-600">
                                PAGE 28
                            </span>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left font-serif text-xs border-collapse">
                                <thead>
                                    <tr className="border-b-2 border-stone-800 font-mono text-[10px] text-stone-600 uppercase">
                                        <th className="py-2 w-16">I.D. No.</th>
                                        <th className="py-2">NAME</th>
                                        <th className="py-2 w-28">QUARTER</th>
                                        <th className="py-2 text-right w-16">
                                            PAGE
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-stone-300">
                                    <tr>
                                        <td className="py-2 font-mono">L12</td>
                                        <td className="py-2">
                                            The Temple of Daikoku
                                        </td>
                                        <td className="py-2 text-stone-850 font-bold">
                                            Temple
                                        </td>
                                        <td className="py-2 text-right font-mono">
                                            34
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 font-mono">L13</td>
                                        <td className="py-2">
                                            Temple of the Sun Goddess
                                        </td>
                                        <td className="py-2 text-stone-850 font-bold">
                                            Temple
                                        </td>
                                        <td className="py-2 text-right font-mono">
                                            35
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 font-mono">L14</td>
                                        <td className="py-2">
                                            The Gate of Oni's Teeth
                                        </td>
                                        <td className="py-2 text-stone-850 font-bold">
                                            Temple
                                        </td>
                                        <td className="py-2 text-right font-mono">
                                            35
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 font-mono">L15</td>
                                        <td className="py-2">
                                            The Little Gate
                                        </td>
                                        <td className="py-2 text-stone-850 font-bold">
                                            Merchant
                                        </td>
                                        <td className="py-2 text-right font-mono">
                                            36
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 font-mono">L16</td>
                                        <td className="py-2">
                                            Bridge of Drunken Lovers
                                        </td>
                                        <td className="py-2 text-stone-850 font-bold">
                                            Merchant
                                        </td>
                                        <td className="py-2 text-right font-mono">
                                            37
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 font-mono">L17</td>
                                        <td className="py-2">
                                            The Garden of Daikoku
                                        </td>
                                        <td className="py-2 text-stone-850 font-bold">
                                            Merchant
                                        </td>
                                        <td className="py-2 text-right font-mono">
                                            39
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 font-mono">L18</td>
                                        <td className="py-2">
                                            Gate of Increasing Fortune
                                        </td>
                                        <td className="py-2 text-stone-850 font-bold">
                                            Merchant
                                        </td>
                                        <td className="py-2 text-right font-mono">
                                            39
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 font-mono">L19</td>
                                        <td className="py-2">
                                            The Unicorn Gate
                                        </td>
                                        <td className="py-2 text-stone-850 font-bold">
                                            Merchant
                                        </td>
                                        <td className="py-2 text-right font-mono">
                                            39
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 font-mono">L20</td>
                                        <td className="py-2">
                                            Swords Polished
                                        </td>
                                        <td className="py-2 text-stone-850 font-bold">
                                            Licensed
                                        </td>
                                        <td className="py-2 text-right font-mono">
                                            40
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 font-mono">L21</td>
                                        <td className="py-2">
                                            The Island Garden
                                        </td>
                                        <td className="py-2 text-stone-850 font-bold">
                                            Licensed
                                        </td>
                                        <td className="py-2 text-right font-mono">
                                            40
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 font-mono">L22</td>
                                        <td className="py-2">
                                            House of Foreign Stories
                                        </td>
                                        <td className="py-2 text-stone-850 font-bold">
                                            Licensed
                                        </td>
                                        <td className="py-2 text-right font-mono">
                                            40
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 font-mono">L23</td>
                                        <td className="py-2">
                                            House of the Morning Star
                                        </td>
                                        <td className="py-2 text-stone-850 font-bold">
                                            Licensed
                                        </td>
                                        <td className="py-2 text-right font-mono">
                                            41
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 font-mono">L24</td>
                                        <td className="py-2">
                                            Moment's Edge Bridge
                                        </td>
                                        <td className="py-2 text-stone-850 font-bold">
                                            Fisherman
                                        </td>
                                        <td className="py-2 text-right font-mono">
                                            42
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 font-mono">L25</td>
                                        <td className="py-2">
                                            The Fisherman's Gate
                                        </td>
                                        <td className="py-2 text-stone-850 font-bold">
                                            Fisherman
                                        </td>
                                        <td className="py-2 text-right font-mono">
                                            42
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 font-mono">L26</td>
                                        <td className="py-2">
                                            The Peasant's Gate
                                        </td>
                                        <td className="py-2 text-stone-850 font-bold">
                                            Fisherman
                                        </td>
                                        <td className="py-2 text-right font-mono">
                                            42
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 font-mono">L27</td>
                                        <td className="py-2">
                                            The Wretched Gate
                                        </td>
                                        <td className="py-2 text-stone-850 font-bold">
                                            Leatherworker
                                        </td>
                                        <td className="py-2 text-right font-mono">
                                            42
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 font-mono">L28</td>
                                        <td className="py-2">
                                            The Towers of the Eyes
                                        </td>
                                        <td className="py-2 text-stone-850 font-bold">
                                            Countryside
                                        </td>
                                        <td className="py-2 text-right font-mono">
                                            43
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 font-mono">L29</td>
                                        <td className="py-2">The Forest</td>
                                        <td className="py-2 text-stone-850 font-bold">
                                            Countryside
                                        </td>
                                        <td className="py-2 text-right font-mono">
                                            43
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 font-mono">L30</td>
                                        <td className="py-2">
                                            The Great Lunar Cave
                                        </td>
                                        <td className="py-2 text-stone-850 font-bold">
                                            Countryside
                                        </td>
                                        <td className="py-2 text-right font-mono">
                                            43
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Major Sections: The People & Threats */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-stone-400">
                        <div className="space-y-2">
                            <div className="flex justify-between items-end font-bold text-stone-950 border-b border-stone-400 pb-1">
                                <span>The People of Ryoko Owari</span>
                                <span className="font-mono">44</span>
                            </div>
                            <p className="text-xs text-stone-600">
                                Table of Contents for 'The People of Ryoko
                                Owari' . . . . . . . . . 46
                            </p>
                        </div>

                        <div className="space-y-4">
                            <div className="flex justify-between items-end font-bold text-stone-950 border-b border-stone-400 pb-1">
                                <span>Threats to Public Order</span>
                                <span className="font-mono">82</span>
                            </div>

                            <table className="w-full text-left font-serif text-xs border-collapse">
                                <thead>
                                    <tr className="border-b border-stone-400 font-mono text-[9px] text-stone-600 uppercase">
                                        <th className="py-1 w-16">I.D. No.</th>
                                        <th className="py-1">NAME</th>
                                        <th className="py-1 text-right w-12">
                                            PAGE
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-stone-300">
                                    <tr>
                                        <td className="py-1.5 font-mono">T1</td>
                                        <td className="py-1.5 font-bold text-stone-950">
                                            Naritoki's Assassin
                                        </td>
                                        <td className="py-1.5 text-right font-mono">
                                            84
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-1.5 font-mono">T2</td>
                                        <td className="py-1.5 font-bold text-stone-950">
                                            "Fade"
                                        </td>
                                        <td className="py-1.5 text-right font-mono">
                                            84
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-1.5 font-mono">T3</td>
                                        <td className="py-1.5">
                                            The Ryoko Owari "Ninja"
                                        </td>
                                        <td className="py-1.5 text-right font-mono">
                                            86
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-1.5 font-mono">T4</td>
                                        <td className="py-1.5">"The Wind"</td>
                                        <td className="py-1.5 text-right font-mono">
                                            87
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* PAGE FOOTER */}
                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>3 * Player's Guide</span>
                    <span>RYOKO OWARI BOX SET</span>
                </div>
            </div>
        </div>
    )
}
