import React from 'react'
import {
    CITY_INTRO_HISTORY,
    CITY_LOCATIONS,
    type LocationSpec,
} from '../theCityData'

// Import authentic RPG box-set artwork
import artworkPaulCarrick from '../assets/images/artwork_paul_carrick_1782773663757.jpg'
import artworkSamuelAraya from '../assets/images/artwork_samuel_araya_1782773674126.jpg'
import robNemethStreet from '../assets/images/rob_nemeth_street_campaign_1782772893740.jpg'

export default function TheCity() {
    // Helper to find location by ID
    const getLoc = (id: string): LocationSpec => {
        const loc = CITY_LOCATIONS.find((l) => l.id === id)
        if (!loc) {
            throw new Error(`Location ${id} not found`)
        }
        return loc
    }

    return (
        <div className="space-y-24">
            {/* SECTION BANNER */}
            <div className="border-y-4 border-black py-6 text-center my-8 bg-stone-100 shadow-sm">
                <h2 className="font-serif text-3xl md:text-4xl font-black tracking-widest uppercase text-stone-900">
                    SECTION TWO * THE CITY
                </h2>
                <p className="font-mono text-xs text-stone-500 uppercase tracking-widest mt-2">
                    Verbatim Reference Archive * City of Lies Player's Guide (L1
                    - L30)
                </p>
            </div>

            {/* PAGE 30: Intro, L1: The City Wall, L2: The Bay of Drowned Honor */}
            <div
                id="col-city-page-30"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF LIES * PLAYER'S GUIDE
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-4">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            Journey's End: Ryoko Owari
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase mt-1">
                            Geographic Index & City Scape Chronicles
                        </p>
                    </div>

                    {/* Intro Section */}
                    <div className="bg-stone-100/80 border-l-4 border-stone-600 p-5 rounded-r-md text-xs leading-relaxed text-justify shadow-inner space-y-2">
                        <span className="font-bold text-stone-900 uppercase font-mono tracking-wider block border-b border-stone-300 pb-1">
                            Morosuke's History (Founding of the City):
                        </span>
                        <p>{CITY_INTRO_HISTORY}</p>
                    </div>

                    {/* L1: The City Wall */}
                    <div className="pt-6 border-t border-stone-300 space-y-4">
                        <h4 className="font-serif font-black text-lg uppercase tracking-widest text-stone-950 flex items-center gap-2">
                            <span className="bg-stone-900 text-[#F5F2E9] px-2 py-0.5 rounded text-sm font-mono font-bold">
                                L1
                            </span>
                            The City Wall
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs leading-relaxed text-justify">
                            <div className="bg-stone-100/60 border border-stone-300 p-4 rounded-sm space-y-2">
                                <span className="font-mono text-[10px] font-bold text-amber-800 uppercase tracking-wider block">
                                    * Komachi's Travel Guide
                                </span>
                                <p className="italic text-stone-800">
                                    {getLoc('L1').komachi}
                                </p>
                            </div>
                            <div className="bg-stone-100/80 border-l-4 border-stone-600 p-4 rounded-r-md shadow-inner space-y-2">
                                <span className="font-mono text-[10px] font-bold text-stone-900 uppercase tracking-wider block">
                                    * Yogo Morosuke's History
                                </span>
                                <p className="text-stone-700">
                                    {getLoc('L1').morosuke}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* L2: The Bay of Drowned Honor */}
                    <div className="pt-6 border-t border-stone-300 space-y-4">
                        <h4 className="font-serif font-black text-lg uppercase tracking-widest text-stone-950 flex items-center gap-2">
                            <span className="bg-stone-900 text-[#F5F2E9] px-2 py-0.5 rounded text-sm font-mono font-bold">
                                L2
                            </span>
                            The Bay of Drowned Honor
                        </h4>
                        <div className="bg-stone-100/60 border border-stone-300 p-4 rounded-sm text-xs leading-relaxed text-justify space-y-2">
                            <span className="font-mono text-[10px] font-bold text-amber-800 uppercase tracking-wider block">
                                * Komachi's Travel Guide
                            </span>
                            <p className="italic text-stone-800">
                                {getLoc('L2').komachi}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>30 * Ryoko Owari - City of Stories</span>
                    <span>THE CITY * L1, L2</span>
                </div>
            </div>

            {/* PAGE 31: The Noble Quarter, L3: Shosuro Governor's Palace, L4: Ide Residence */}
            <div
                id="col-city-page-31"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF LIES * PLAYER'S GUIDE
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-4">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            The Noble Quarter
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase mt-1">
                            Noble Hill & High Caste Strongholds
                        </p>
                    </div>

                    <div className="bg-stone-100/60 border border-stone-300 p-4 rounded-sm text-xs leading-relaxed text-justify space-y-2">
                        <span className="font-mono text-[10px] font-bold text-amber-800 uppercase tracking-wider block">
                            * Komachi's Travel Guide (The Noble Quarter):
                        </span>
                        <p className="italic text-stone-800">
                            "The Noble Quarter of Ryoko Owari is a poem in
                            stone. Its beauty has many levels; in addition to
                            the surface loveliness, which can be seen by any
                            passing merchant or mendicant, the Noble Quarter
                            also serves as a metaphor for the relationship
                            between its dwellers and the rest of the city. Just
                            as the children of the Kami are closer to heaven, so
                            is the Noble Quarter, raised up on Noble Hill. Just
                            as there are important barriers to keep the social
                            ranks pure, so is there a thick and beautiful wall
                            around the Noble Quarter. As the nobles look after
                            the heimin, as a parent looks after a child, so does
                            the Noble Quarter watch over Ryoko Owari."
                        </p>
                    </div>

                    {/* L3: Shosuro Palace */}
                    <div className="pt-6 border-t border-stone-300 space-y-4">
                        <h4 className="font-serif font-black text-lg uppercase tracking-widest text-stone-950 flex items-center gap-2">
                            <span className="bg-stone-900 text-[#F5F2E9] px-2 py-0.5 rounded text-sm font-mono font-bold">
                                L3
                            </span>
                            The Shosuro Governor's Palace
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs leading-relaxed text-justify">
                            <div className="space-y-4">
                                <div className="bg-stone-100/60 border border-stone-300 p-4 rounded-sm space-y-1">
                                    <span className="font-mono text-[10px] font-bold text-amber-800 uppercase tracking-wider block">
                                        * Komachi's Travel Guide
                                    </span>
                                    <p className="italic text-stone-800">
                                        {getLoc('L3').komachi}
                                    </p>
                                </div>
                                <div className="bg-red-50/60 border-l-4 border-red-800 p-4 rounded-r-md shadow-inner space-y-1">
                                    <span className="font-mono text-[10px] font-bold text-red-900 uppercase tracking-wider block">
                                        * Shigeko's Dossier
                                    </span>
                                    <p className="text-stone-800">
                                        {getLoc('L3').shigeko}
                                    </p>
                                </div>
                            </div>
                            <div className="bg-stone-100/80 border-l-4 border-stone-600 p-4 rounded-r-md shadow-inner space-y-2">
                                <span className="font-mono text-[10px] font-bold text-stone-900 uppercase tracking-wider block">
                                    * Yogo Morosuke's History
                                </span>
                                <p className="text-stone-700">
                                    {getLoc('L3').morosuke}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* L4: The Ide Residence */}
                    <div className="pt-6 border-t border-stone-300 space-y-4">
                        <h4 className="font-serif font-black text-lg uppercase tracking-widest text-stone-950 flex items-center gap-2">
                            <span className="bg-stone-900 text-[#F5F2E9] px-2 py-0.5 rounded text-sm font-mono font-bold">
                                L4
                            </span>
                            The Ide Residence
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs leading-relaxed text-justify">
                            <div className="bg-stone-100/60 border border-stone-300 p-4 rounded-sm space-y-2">
                                <span className="font-mono text-[10px] font-bold text-amber-800 uppercase tracking-wider block">
                                    * Komachi's Travel Guide
                                </span>
                                <p className="italic text-stone-800">
                                    {getLoc('L4').komachi}
                                </p>
                            </div>
                            <div className="bg-red-50/60 border-l-4 border-red-800 p-4 rounded-r-md shadow-inner space-y-2">
                                <span className="font-mono text-[10px] font-bold text-red-900 uppercase tracking-wider block">
                                    * Shigeko's Dossier
                                </span>
                                <p className="text-stone-800">
                                    {getLoc('L4').shigeko}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>31 * Ryoko Owari - City of Stories</span>
                    <span>THE CITY * L3, L4</span>
                </div>
            </div>

            {/* PAGE 32: L5: The Scorpion Garden, L6: The Magistrate Residence, L7: The Civil Hall */}
            <div
                id="col-city-page-32"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF LIES * PLAYER'S GUIDE
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-4">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            Gardens & Administrative Seats
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase mt-1">
                            Dossiers on local magistrate and civil jurisdictions
                        </p>
                    </div>

                    {/* L5: The Scorpion Garden */}
                    <div className="space-y-4">
                        <h4 className="font-serif font-black text-lg uppercase tracking-widest text-stone-950 flex items-center gap-2">
                            <span className="bg-stone-900 text-[#F5F2E9] px-2 py-0.5 rounded text-sm font-mono font-bold">
                                L5
                            </span>
                            The Scorpion Garden & Veil Bath House
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs leading-relaxed text-justify">
                            <div className="space-y-4">
                                <div className="bg-stone-100/60 border border-stone-300 p-4 rounded-sm space-y-1">
                                    <span className="font-mono text-[10px] font-bold text-amber-800 uppercase tracking-wider block">
                                        * Komachi's Travel Guide
                                    </span>
                                    <p className="italic text-stone-800">
                                        {getLoc('L5').komachi}
                                    </p>
                                </div>
                                <div className="bg-red-50/60 border-l-4 border-red-800 p-4 rounded-r-md shadow-inner space-y-1">
                                    <span className="font-mono text-[10px] font-bold text-red-900 uppercase tracking-wider block">
                                        * Shigeko's Dossier
                                    </span>
                                    <p className="text-stone-800">
                                        {getLoc('L5').shigeko}
                                    </p>
                                </div>
                            </div>
                            <div className="bg-stone-100/80 border-l-4 border-stone-600 p-4 rounded-r-md shadow-inner space-y-2">
                                <span className="font-mono text-[10px] font-bold text-stone-900 uppercase tracking-wider block">
                                    * Yogo Morosuke's History
                                </span>
                                <p className="text-stone-700">
                                    {getLoc('L5').morosuke}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* L6: The Magistrate Residence */}
                    <div className="pt-6 border-t border-stone-300 space-y-4">
                        <h4 className="font-serif font-black text-lg uppercase tracking-widest text-stone-950 flex items-center gap-2">
                            <span className="bg-stone-900 text-[#F5F2E9] px-2 py-0.5 rounded text-sm font-mono font-bold">
                                L6
                            </span>
                            The Magistrate Residence
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs leading-relaxed text-justify">
                            <div className="bg-stone-100/60 border border-stone-300 p-4 rounded-sm space-y-2">
                                <span className="font-mono text-[10px] font-bold text-amber-800 uppercase tracking-wider block">
                                    * Komachi's Travel Guide
                                </span>
                                <p className="italic text-stone-800">
                                    {getLoc('L6').komachi}
                                </p>
                            </div>
                            <div className="bg-red-50/60 border-l-4 border-red-800 p-4 rounded-r-md shadow-inner space-y-2">
                                <span className="font-mono text-[10px] font-bold text-red-900 uppercase tracking-wider block">
                                    * Shigeko's Dossier
                                </span>
                                <p className="text-stone-800">
                                    {getLoc('L6').shigeko}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* L7: The Civil Hall */}
                    <div className="pt-6 border-t border-stone-300 space-y-4">
                        <h4 className="font-serif font-black text-lg uppercase tracking-widest text-stone-950 flex items-center gap-2">
                            <span className="bg-stone-900 text-[#F5F2E9] px-2 py-0.5 rounded text-sm font-mono font-bold">
                                L7
                            </span>
                            The Civil Hall
                        </h4>
                        <div className="bg-red-50/60 border-l-4 border-red-800 p-4 rounded-r-md text-xs leading-relaxed text-justify space-y-2 shadow-inner">
                            <span className="font-mono text-[10px] font-bold text-red-900 uppercase tracking-wider block">
                                * Shigeko's Dossier
                            </span>
                            <p className="text-stone-800">
                                {getLoc('L7').shigeko}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>32 * Ryoko Owari - City of Stories</span>
                    <span>THE CITY * L5, L6, L7</span>
                </div>
            </div>

            {/* PAGE 33: L8: The Pious Gate, L9: The Gate of Condescension, L10: The Dragon's Gate */}
            <div
                id="col-city-page-33"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF LIES * PLAYER'S GUIDE
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-4">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            The Gates of Noble Quarter
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase mt-1">
                            Defensive structures, trade points & high-stakes
                            murders
                        </p>
                    </div>

                    {/* L8: The Pious Gate */}
                    <div className="space-y-4">
                        <h4 className="font-serif font-black text-lg uppercase tracking-widest text-stone-950 flex items-center gap-2">
                            <span className="bg-stone-900 text-[#F5F2E9] px-2 py-0.5 rounded text-sm font-mono font-bold">
                                L8
                            </span>
                            The Pious Gate (The Sevenfold Gate)
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs leading-relaxed text-justify">
                            <div className="bg-stone-100/60 border border-stone-300 p-4 rounded-sm space-y-2">
                                <span className="font-mono text-[10px] font-bold text-amber-800 uppercase tracking-wider block">
                                    * Komachi's Travel Guide
                                </span>
                                <p className="italic text-stone-800">
                                    {getLoc('L8').komachi}
                                </p>
                            </div>
                            <div className="bg-red-50/60 border-l-4 border-red-800 p-4 rounded-r-md shadow-inner space-y-2">
                                <span className="font-mono text-[10px] font-bold text-red-900 uppercase tracking-wider block">
                                    * Shigeko's Dossier
                                </span>
                                <p className="text-stone-800">
                                    {getLoc('L8').shigeko}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* L9: The Gate of Condescension */}
                    <div className="pt-6 border-t border-stone-300 space-y-4">
                        <h4 className="font-serif font-black text-lg uppercase tracking-widest text-stone-950 flex items-center gap-2">
                            <span className="bg-stone-900 text-[#F5F2E9] px-2 py-0.5 rounded text-sm font-mono font-bold">
                                L9
                            </span>
                            The Gate of Condescension
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs leading-relaxed text-justify">
                            <div className="space-y-4">
                                <div className="bg-stone-100/60 border border-stone-300 p-4 rounded-sm space-y-1">
                                    <span className="font-mono text-[10px] font-bold text-amber-800 uppercase tracking-wider block">
                                        * Komachi's Travel Guide
                                    </span>
                                    <p className="italic text-stone-800">
                                        {getLoc('L9').komachi}
                                    </p>
                                </div>
                                <div className="bg-red-50/60 border-l-4 border-red-800 p-4 rounded-r-md shadow-inner space-y-1">
                                    <span className="font-mono text-[10px] font-bold text-red-900 uppercase tracking-wider block">
                                        * Shigeko's Dossier
                                    </span>
                                    <p className="text-stone-800">
                                        {getLoc('L9').shigeko}
                                    </p>
                                </div>
                            </div>
                            <div className="bg-stone-100/80 border-l-4 border-stone-600 p-4 rounded-r-md shadow-inner space-y-2">
                                <span className="font-mono text-[10px] font-bold text-stone-900 uppercase tracking-wider block">
                                    * Yogo Morosuke's History (The Genshi Murder
                                    Case)
                                </span>
                                <p className="text-stone-700">
                                    {getLoc('L9').morosuke}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* L10: The Dragon's Gate */}
                    <div className="pt-6 border-t border-stone-300 space-y-4">
                        <h4 className="font-serif font-black text-lg uppercase tracking-widest text-stone-950 flex items-center gap-2">
                            <span className="bg-stone-900 text-[#F5F2E9] px-2 py-0.5 rounded text-sm font-mono font-bold">
                                L10
                            </span>
                            The Dragon's Gate
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs leading-relaxed text-justify">
                            <div className="bg-stone-100/60 border border-stone-300 p-4 rounded-sm space-y-2">
                                <span className="font-mono text-[10px] font-bold text-amber-800 uppercase tracking-wider block">
                                    * Komachi's Travel Guide
                                </span>
                                <p className="italic text-stone-800">
                                    {getLoc('L10').komachi}
                                </p>
                            </div>
                            <div className="bg-red-50/60 border-l-4 border-red-800 p-4 rounded-r-md shadow-inner space-y-2">
                                <span className="font-mono text-[10px] font-bold text-red-900 uppercase tracking-wider block">
                                    * Shigeko's Dossier
                                </span>
                                <p className="text-stone-800">
                                    {getLoc('L10').shigeko}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>33 * Ryoko Owari - City of Stories</span>
                    <span>THE CITY * L8, L9, L10</span>
                </div>
            </div>

            {/* PAGE 34: L11: The Bridge of the Dragon, L12: The Temple of Daikoku */}
            <div
                id="col-city-page-34"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF LIES * PLAYER'S GUIDE
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-4">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            The Dragon Bridge & Temple of Wealth
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase mt-1">
                            Eta cleanings, monk paradoxes, and the pink granite
                            statue
                        </p>
                    </div>

                    {/* L11: The Bridge of the Dragon */}
                    <div className="space-y-4">
                        <h4 className="font-serif font-black text-lg uppercase tracking-widest text-stone-950 flex items-center gap-2">
                            <span className="bg-stone-900 text-[#F5F2E9] px-2 py-0.5 rounded text-sm font-mono font-bold">
                                L11
                            </span>
                            The Bridge of the Dragon
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs leading-relaxed text-justify">
                            <div className="space-y-4">
                                <div className="bg-stone-100/60 border border-stone-300 p-4 rounded-sm space-y-1">
                                    <span className="font-mono text-[10px] font-bold text-amber-800 uppercase tracking-wider block">
                                        * Komachi's Travel Guide
                                    </span>
                                    <p className="italic text-stone-800">
                                        {getLoc('L11').komachi}
                                    </p>
                                </div>
                                <div className="bg-red-50/60 border-l-4 border-red-800 p-4 rounded-r-md shadow-inner space-y-1">
                                    <span className="font-mono text-[10px] font-bold text-red-900 uppercase tracking-wider block">
                                        * Shigeko's Dossier
                                    </span>
                                    <p className="text-stone-800">
                                        {getLoc('L11').shigeko}
                                    </p>
                                </div>
                            </div>
                            <div className="bg-stone-100/80 border-l-4 border-stone-600 p-4 rounded-r-md shadow-inner space-y-2">
                                <span className="font-mono text-[10px] font-bold text-stone-900 uppercase tracking-wider block">
                                    * Yogo Morosuke's History (Eta transit &
                                    vice rules)
                                </span>
                                <p className="text-stone-700">
                                    {getLoc('L11').morosuke}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* L12: The Temple of Daikoku */}
                    <div className="pt-6 border-t border-stone-300 space-y-4">
                        <h4 className="font-serif font-black text-lg uppercase tracking-widest text-stone-950 flex items-center gap-2">
                            <span className="bg-stone-900 text-[#F5F2E9] px-2 py-0.5 rounded text-sm font-mono font-bold">
                                L12
                            </span>
                            The Temple of Daikoku
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs leading-relaxed text-justify">
                            <div className="space-y-4">
                                <div className="bg-stone-100/60 border border-stone-300 p-4 rounded-sm space-y-1">
                                    <span className="font-mono text-[10px] font-bold text-amber-800 uppercase tracking-wider block">
                                        * Komachi's Travel Guide
                                    </span>
                                    <p className="italic text-stone-800">
                                        {getLoc('L12').komachi}
                                    </p>
                                </div>
                                <div className="bg-red-50/60 border-l-4 border-red-800 p-4 rounded-r-md shadow-inner space-y-1">
                                    <span className="font-mono text-[10px] font-bold text-red-900 uppercase tracking-wider block">
                                        * Shigeko's Dossier
                                    </span>
                                    <p className="text-stone-800">
                                        {getLoc('L12').shigeko}
                                    </p>
                                </div>
                            </div>
                            <div className="bg-stone-100/80 border-l-4 border-stone-600 p-4 rounded-r-md shadow-inner space-y-2">
                                <span className="font-mono text-[10px] font-bold text-stone-900 uppercase tracking-wider block">
                                    * Yogo Morosuke's History (Kurodo and the
                                    Monk)
                                </span>
                                <p className="text-stone-700">
                                    {getLoc('L12').morosuke}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>34 * Ryoko Owari - City of Stories</span>
                    <span>THE CITY * L11, L12</span>
                </div>
            </div>

            {/* PAGE 35: L13: Temple of the Sun Goddess, L14: The Gate of Oni's Teeth */}
            <div
                id="col-city-page-35"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-[#1c1917] p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF LIES * PLAYER'S GUIDE
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-4">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            The Temple Quarter & Mythic Gates
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase mt-1">
                            White limestone, owl demons, and the cleverness of
                            Riko
                        </p>
                    </div>

                    {/* L13: Temple of the Sun Goddess */}
                    <div className="space-y-4">
                        <h4 className="font-serif font-black text-lg uppercase tracking-widest text-stone-950 flex items-center gap-2">
                            <span className="bg-stone-900 text-[#F5F2E9] px-2 py-0.5 rounded text-sm font-mono font-bold">
                                L13
                            </span>
                            Temple of the Sun Goddess (Amaterasu)
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs leading-relaxed text-justify">
                            <div className="bg-stone-100/60 border border-stone-300 p-4 rounded-sm space-y-2">
                                <span className="font-mono text-[10px] font-bold text-amber-800 uppercase tracking-wider block">
                                    * Komachi's Travel Guide
                                </span>
                                <p className="italic text-stone-800">
                                    {getLoc('L13').komachi}
                                </p>
                            </div>
                            <div className="bg-red-50/60 border-l-4 border-red-800 p-4 rounded-r-md shadow-inner space-y-2">
                                <span className="font-mono text-[10px] font-bold text-red-900 uppercase tracking-wider block">
                                    * Shigeko's Dossier
                                </span>
                                <p className="text-stone-800">
                                    {getLoc('L13').shigeko}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* L14: The Gate of Oni's Teeth */}
                    <div className="pt-6 border-t border-stone-300 space-y-4">
                        <h4 className="font-serif font-black text-lg uppercase tracking-widest text-stone-950 flex items-center gap-2">
                            <span className="bg-stone-900 text-[#F5F2E9] px-2 py-0.5 rounded text-sm font-mono font-bold">
                                L14
                            </span>
                            The Gate of Oni's Teeth
                        </h4>
                        <div className="space-y-4 text-xs leading-relaxed text-justify">
                            <div className="bg-stone-100/60 border border-stone-300 p-5 rounded-sm space-y-3">
                                <span className="font-mono text-[10px] font-bold text-amber-800 uppercase tracking-wider block border-b border-stone-200 pb-1">
                                    * Komachi's Travel Guide (Okami, Riko, and
                                    Oni no Hukuro):
                                </span>
                                <p className="italic text-stone-800 whitespace-pre-wrap">
                                    {getLoc('L14').komachi}
                                </p>
                            </div>
                            <div className="bg-red-50/60 border-l-4 border-red-800 p-4 rounded-r-md shadow-inner space-y-1">
                                <span className="font-mono text-[10px] font-bold text-red-900 uppercase tracking-wider block">
                                    * Shigeko's Dossier
                                </span>
                                <p className="text-stone-800">
                                    {getLoc('L14').shigeko}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>35 * Ryoko Owari - City of Stories</span>
                    <span>THE CITY * L13, L14</span>
                </div>
            </div>

            {/* PAGE 36: The Merchants' Quarter, L15: The Little Gate */}
            <div
                id="col-city-page-36"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF LIES * PLAYER'S GUIDE
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-4">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            The Merchants' Quarter
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase mt-1">
                            Commerce channels, river barges, and private samurai
                            docks
                        </p>
                    </div>

                    <div className="bg-stone-100/60 border border-stone-300 p-4 rounded-sm text-xs leading-relaxed text-justify space-y-2">
                        <span className="font-mono text-[10px] font-bold text-amber-800 uppercase tracking-wider block">
                            * Komachi's Travel Guide (The Merchants' Quarter):
                        </span>
                        <p className="italic text-stone-800">
                            "The Merchant Quarter of Ryoko Owari is a bustling
                            engine of industry, where silk, pottery, and
                            precious spices are cataloged and traded. The
                            streets here hum with a different energy than the
                            quiet heights of Noble Hill - a landscape of deals,
                            coin exchanges, and heavy cargo barges drifting down
                            the River of Gold."
                        </p>
                    </div>

                    {/* L15: The Little Gate */}
                    <div className="pt-6 border-t border-stone-300 space-y-4">
                        <h4 className="font-serif font-black text-lg uppercase tracking-widest text-stone-950 flex items-center gap-2">
                            <span className="bg-stone-900 text-[#F5F2E9] px-2 py-0.5 rounded text-sm font-mono font-bold">
                                L15
                            </span>
                            The Little Gate (The Randy Nobles' Transit)
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs leading-relaxed text-justify">
                            <div className="bg-stone-100/80 border-l-4 border-stone-600 p-4 rounded-r-md shadow-inner space-y-2">
                                <span className="font-mono text-[10px] font-bold text-stone-900 uppercase tracking-wider block">
                                    * Yogo Morosuke's History (Accessing the
                                    private dock)
                                </span>
                                <p className="text-stone-700">
                                    {getLoc('L15').morosuke}
                                </p>
                            </div>
                            <div className="bg-red-50/60 border-l-4 border-red-800 p-4 rounded-r-md shadow-inner space-y-2">
                                <span className="font-mono text-[10px] font-bold text-red-900 uppercase tracking-wider block">
                                    * Shigeko's Dossier
                                </span>
                                <p className="text-stone-800">
                                    {getLoc('L15').shigeko}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>36 * Ryoko Owari - City of Stories</span>
                    <span>THE CITY * L15</span>
                </div>
            </div>

            {/* PAGE 37: L16: The Bridge of Drunken Lovers - Part 1 */}
            <div
                id="col-city-page-37"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF LIES * PLAYER'S GUIDE
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-4">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            The Magnificent Bridge
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase mt-1">
                            The courtship of Riko and Okami * Part One
                        </p>
                    </div>

                    <div className="border border-stone-500 p-3 bg-stone-100 flex flex-col items-center shadow-inner my-4">
                        <img
                            src={artworkPaulCarrick}
                            alt="Bridge and Lovers"
                            className="w-full max-h-[280px] object-cover border-2 border-stone-600 rounded-sm"
                            referrerPolicy="no-referrer"
                        />
                        <span className="font-mono text-[10px] text-stone-600 mt-2 uppercase tracking-widest">
                            Artwork * Couples gather at dusk along the broad,
                            starry granite arches
                        </span>
                    </div>

                    <div className="space-y-4">
                        <h4 className="font-serif font-black text-lg uppercase tracking-widest text-stone-950 flex items-center gap-2">
                            <span className="bg-stone-900 text-[#F5F2E9] px-2 py-0.5 rounded text-sm font-mono font-bold">
                                L16
                            </span>
                            The Bridge of Drunken Lovers (Part 1)
                        </h4>
                        <div className="bg-stone-100/60 border border-stone-300 p-5 rounded-sm text-xs leading-relaxed text-justify space-y-3 shadow-inner">
                            <span className="font-mono text-[10px] font-bold text-amber-800 uppercase tracking-wider block border-b border-stone-200 pb-1">
                                * Komachi's Travel Guide (The Correspondence and
                                the Fathers' Deception):
                            </span>
                            <p className="italic text-stone-800">
                                {
                                    getLoc('L16').komachi?.split(
                                        'The Crane briefly considered',
                                    )[0]
                                }
                            </p>
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>37 * Ryoko Owari - City of Stories</span>
                    <span>THE CITY * L16 PART 1</span>
                </div>
            </div>

            {/* PAGE 38: L16: The Bridge of Drunken Lovers - Part 2 */}
            <div
                id="col-city-page-38"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF LIES * PLAYER'S GUIDE
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-4">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            The Courtship of Riko & Okami
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase mt-1">
                            The crane trick, the lost flowers, and the drunken
                            embrace
                        </p>
                    </div>

                    <div className="space-y-4 text-xs leading-relaxed text-justify">
                        <div className="bg-stone-100/60 border border-stone-300 p-5 rounded-sm space-y-3 shadow-inner">
                            <span className="font-mono text-[10px] font-bold text-amber-800 uppercase tracking-wider block border-b border-stone-200 pb-1">
                                * Komachi's Travel Guide (Okami's Foolishness &
                                The Nuptials Concluded):
                            </span>
                            <p className="italic text-stone-800">
                                "The Crane briefly considered"{' '}
                                {
                                    getLoc('L16').komachi?.split(
                                        'The Crane briefly considered',
                                    )[1]
                                }
                            </p>
                        </div>
                        <div className="bg-red-50/60 border-l-4 border-red-800 p-4 rounded-r-md shadow-inner space-y-2">
                            <span className="font-mono text-[10px] font-bold text-red-900 uppercase tracking-wider block">
                                * Shigeko's Dossier (Traffic and Transit Times
                                across the Bridge):
                            </span>
                            <p className="text-stone-800">
                                {getLoc('L16').shigeko}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>38 * Ryoko Owari - City of Stories</span>
                    <span>THE CITY * L16 PART 2</span>
                </div>
            </div>

            {/* PAGE 39: L17: The Garden of Daikoku, L18: The Gate of Increasing Fortune, L19: The Unicorn Gate */}
            <div
                id="col-city-page-39"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF LIES * PLAYER'S GUIDE
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-4">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            The East & Unicorn Roadways
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase mt-1">
                            Poppy gardens, firemen grafts, and the polearm of
                            distant monsters
                        </p>
                    </div>

                    {/* L17: The Garden of Daikoku */}
                    <div className="space-y-4">
                        <h4 className="font-serif font-black text-lg uppercase tracking-widest text-stone-950 flex items-center gap-2">
                            <span className="bg-stone-900 text-[#F5F2E9] px-2 py-0.5 rounded text-sm font-mono font-bold">
                                L17
                            </span>
                            The Garden of Daikoku
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs leading-relaxed text-justify">
                            <div className="bg-stone-100/60 border border-stone-300 p-4 rounded-sm space-y-2">
                                <span className="font-mono text-[10px] font-bold text-amber-800 uppercase tracking-wider block">
                                    * Komachi's Travel Guide
                                </span>
                                <p className="italic text-stone-800">
                                    {getLoc('L17').komachi}
                                </p>
                            </div>
                            <div className="bg-red-50/60 border-l-4 border-red-800 p-4 rounded-r-md shadow-inner space-y-2">
                                <span className="font-mono text-[10px] font-bold text-red-900 uppercase tracking-wider block">
                                    * Shigeko's Dossier
                                </span>
                                <p className="text-stone-800">
                                    {getLoc('L17').shigeko}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* L18: The Gate of Increasing Fortune */}
                    <div className="pt-6 border-t border-stone-300 space-y-4">
                        <h4 className="font-serif font-black text-lg uppercase tracking-widest text-stone-950 flex items-center gap-2">
                            <span className="bg-stone-900 text-[#F5F2E9] px-2 py-0.5 rounded text-sm font-mono font-bold">
                                L18
                            </span>
                            The Gate of Increasing Fortune
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs leading-relaxed text-justify">
                            <div className="bg-stone-100/60 border border-stone-300 p-4 rounded-sm space-y-2">
                                <span className="font-mono text-[10px] font-bold text-amber-800 uppercase tracking-wider block">
                                    * Komachi's Travel Guide
                                </span>
                                <p className="italic text-stone-800">
                                    {getLoc('L18').komachi}
                                </p>
                            </div>
                            <div className="bg-red-50/60 border-l-4 border-red-800 p-4 rounded-r-md shadow-inner space-y-2">
                                <span className="font-mono text-[10px] font-bold text-red-900 uppercase tracking-wider block">
                                    * Shigeko's Dossier
                                </span>
                                <p className="text-stone-800">
                                    {getLoc('L18').shigeko}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* L19: The Unicorn Gate */}
                    <div className="pt-6 border-t border-stone-300 space-y-4">
                        <h4 className="font-serif font-black text-lg uppercase tracking-widest text-stone-950 flex items-center gap-2">
                            <span className="bg-stone-900 text-[#F5F2E9] px-2 py-0.5 rounded text-sm font-mono font-bold">
                                L19
                            </span>
                            The Unicorn Gate
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs leading-relaxed text-justify">
                            <div className="bg-stone-100/60 border border-stone-300 p-4 rounded-sm space-y-2">
                                <span className="font-mono text-[10px] font-bold text-amber-800 uppercase tracking-wider block">
                                    * Komachi's Travel Guide
                                </span>
                                <p className="italic text-stone-800">
                                    {getLoc('L19').komachi}
                                </p>
                            </div>
                            <div className="bg-red-50/60 border-l-4 border-red-800 p-4 rounded-r-md shadow-inner space-y-2">
                                <span className="font-mono text-[10px] font-bold text-red-900 uppercase tracking-wider block">
                                    * Shigeko's Dossier
                                </span>
                                <p className="text-stone-800">
                                    {getLoc('L19').shigeko}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>39 * Ryoko Owari - City of Stories</span>
                    <span>THE CITY * L17, L18, L19</span>
                </div>
            </div>

            {/* PAGE 40: The Licensed Quarter, L20: Swords Polished, L21: The Island Garden, L22: House of Foreign Stories */}
            <div
                id="col-city-page-40"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF LIES * PLAYER'S GUIDE
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-4">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            The Licensed Quarter (Teardrop Island)
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase mt-1">
                            Weapon checks, labyrinthine gardens, and Magda's
                            gold curls
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs leading-relaxed text-justify">
                        {/* L20: Swords Polished */}
                        <div className="space-y-4">
                            <h4 className="font-serif font-black text-lg uppercase tracking-widest text-stone-950 flex items-center gap-2">
                                <span className="bg-stone-900 text-[#F5F2E9] px-2 py-0.5 rounded text-sm font-mono font-bold">
                                    L20
                                </span>
                                Swords Polished
                            </h4>
                            <div className="bg-red-50/60 border-l-4 border-red-800 p-4 rounded-r-md shadow-inner space-y-2">
                                <span className="font-mono text-[10px] font-bold text-red-900 uppercase tracking-wider block">
                                    * Shigeko's Dossier
                                </span>
                                <p className="text-stone-800">
                                    {getLoc('L20').shigeko}
                                </p>
                            </div>
                        </div>

                        {/* L21: The Island Garden */}
                        <div className="space-y-4">
                            <h4 className="font-serif font-black text-lg uppercase tracking-widest text-stone-950 flex items-center gap-2">
                                <span className="bg-stone-900 text-[#F5F2E9] px-2 py-0.5 rounded text-sm font-mono font-bold">
                                    L21
                                </span>
                                The Island Garden
                            </h4>
                            <div className="bg-red-50/60 border-l-4 border-red-800 p-4 rounded-r-md shadow-inner space-y-2">
                                <span className="font-mono text-[10px] font-bold text-red-900 uppercase tracking-wider block">
                                    * Shigeko's Dossier
                                </span>
                                <p className="text-stone-800">
                                    {getLoc('L21').shigeko}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* L22: House of Foreign Stories */}
                    <div className="pt-6 border-t border-stone-300 space-y-4">
                        <h4 className="font-serif font-black text-lg uppercase tracking-widest text-stone-950 flex items-center gap-2">
                            <span className="bg-stone-900 text-[#F5F2E9] px-2 py-0.5 rounded text-sm font-mono font-bold">
                                L22
                            </span>
                            The House of Foreign Stories (Magda's)
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs leading-relaxed text-justify">
                            <div className="bg-amber-50/70 border-l-4 border-amber-800 p-4 rounded-r-md shadow-inner space-y-2">
                                <span className="font-mono text-[10px] font-bold text-amber-900 uppercase tracking-wider block">
                                    * Memoirs of an Opium Eater (Magda's
                                    Appearance)
                                </span>
                                <p className="text-stone-800 leading-relaxed text-justify italic">
                                    {getLoc('L22').memoirs}
                                </p>
                            </div>
                            <div className="bg-red-50/60 border-l-4 border-red-800 p-4 rounded-r-md shadow-inner space-y-2">
                                <span className="font-mono text-[10px] font-bold text-red-900 uppercase tracking-wider block">
                                    * Shigeko's Dossier (Magda's renewal papers)
                                </span>
                                <p className="text-stone-800">
                                    {getLoc('L22').shigeko}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>40 * Ryoko Owari - City of Stories</span>
                    <span>THE CITY * L20, L21, L22</span>
                </div>
            </div>

            {/* PAGE 41: L23: House of the Morning Star */}
            <div
                id="col-city-page-41"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF LIES * PLAYER'S GUIDE
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-4">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            Traditional Tea Houses
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase mt-1">
                            Precious & Jewel, the opium pipe, and noble
                            protection
                        </p>
                    </div>

                    <div className="border border-stone-500 p-3 bg-stone-100 flex flex-col items-center shadow-inner my-4">
                        <img
                            src={artworkSamuelAraya}
                            alt="Geisha and Samurai"
                            className="w-full max-h-[280px] object-cover border-2 border-stone-600 rounded-sm"
                            referrerPolicy="no-referrer"
                        />
                        <span className="font-mono text-[10px] text-stone-600 mt-2 uppercase tracking-widest">
                            Artwork * A traditional tea service inside the House
                            of the Morning Star
                        </span>
                    </div>

                    {/* L23: House of the Morning Star */}
                    <div className="space-y-4">
                        <h4 className="font-serif font-black text-lg uppercase tracking-widest text-stone-950 flex items-center gap-2">
                            <span className="bg-stone-900 text-[#F5F2E9] px-2 py-0.5 rounded text-sm font-mono font-bold">
                                L23
                            </span>
                            The House of the Morning Star
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs leading-relaxed text-justify">
                            <div className="bg-stone-100/60 border border-stone-300 p-4 rounded-sm space-y-2">
                                <span className="font-mono text-[10px] font-bold text-amber-800 uppercase tracking-wider block">
                                    * Komachi's Travel Guide
                                </span>
                                <p className="italic text-stone-800">
                                    {getLoc('L23').komachi}
                                </p>
                            </div>
                            <div className="bg-red-50/60 border-l-4 border-red-800 p-4 rounded-r-md shadow-inner space-y-2">
                                <span className="font-mono text-[10px] font-bold text-red-900 uppercase tracking-wider block">
                                    * Shigeko's Dossier (Jewel, Precious, and
                                    the Patrons)
                                </span>
                                <p className="text-stone-800">
                                    {getLoc('L23').shigeko}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>41 * Ryoko Owari - City of Stories</span>
                    <span>THE CITY * L23</span>
                </div>
            </div>

            {/* PAGE 42: The Fisherman Quarter, L24: Moment's Edge Bridge, L25: The Fisherman's Gate, L26: The Peasant's Gate, The Leatherworker Quarter, L27: The Wretched Gate */}
            <div
                id="col-city-page-42"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF LIES * PLAYER'S GUIDE
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-4">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            The Fisherman & Leatherworker Quarters
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase mt-1">
                            Street firemen wars, poachers' gates, and the eta
                            wall limits
                        </p>
                    </div>

                    {/* L24: Moment's Edge Bridge */}
                    <div className="space-y-4">
                        <h4 className="font-serif font-black text-lg uppercase tracking-widest text-stone-950 flex items-center gap-2">
                            <span className="bg-stone-900 text-[#F5F2E9] px-2 py-0.5 rounded text-sm font-mono font-bold">
                                L24
                            </span>
                            Moment's Edge Bridge
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs leading-relaxed text-justify">
                            <div className="bg-stone-100/80 border-l-4 border-stone-600 p-4 rounded-r-md shadow-inner space-y-2">
                                <span className="font-mono text-[10px] font-bold text-stone-900 uppercase tracking-wider block">
                                    * Yogo Morosuke's History (Nyoko's fast draw
                                    duel)
                                </span>
                                <p className="text-stone-700">
                                    {getLoc('L24').morosuke}
                                </p>
                            </div>
                            <div className="bg-red-50/60 border-l-4 border-red-800 p-4 rounded-r-md shadow-inner space-y-2">
                                <span className="font-mono text-[10px] font-bold text-red-900 uppercase tracking-wider block">
                                    * Shigeko's Dossier (Firemen gangs brawling
                                    site)
                                </span>
                                <p className="text-stone-800">
                                    {getLoc('L24').shigeko}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Gates Section */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-stone-300 text-xs leading-relaxed text-justify">
                        {/* L25: Fisherman's Gate */}
                        <div className="space-y-2">
                            <h5 className="font-serif font-bold text-[#1c1917] flex items-center gap-1.5">
                                <span className="bg-stone-800 text-[#F5F2E9] px-1 py-0.5 rounded text-[10px] font-mono">
                                    L25
                                </span>
                                The Fisherman's Gate
                            </h5>
                            <p className="text-stone-700">
                                {getLoc('L25').shigeko}
                            </p>
                        </div>

                        {/* L26: Peasant's Gate */}
                        <div className="space-y-2">
                            <h5 className="font-serif font-bold text-[#1c1917] flex items-center gap-1.5">
                                <span className="bg-stone-800 text-[#F5F2E9] px-1 py-0.5 rounded text-[10px] font-mono">
                                    L26
                                </span>
                                The Peasant's Gate
                            </h5>
                            <p className="text-stone-700">
                                {getLoc('L26').shigeko}
                            </p>
                        </div>

                        {/* L27: Wretched Gate */}
                        <div className="space-y-2">
                            <h5 className="font-serif font-bold text-[#1c1917] flex items-center gap-1.5">
                                <span className="bg-stone-800 text-[#F5F2E9] px-1 py-0.5 rounded text-[10px] font-mono">
                                    L27
                                </span>
                                The Wretched Gate
                            </h5>
                            <p className="text-stone-700">
                                {getLoc('L27').shigeko}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>42 * Ryoko Owari - City of Stories</span>
                    <span>THE CITY * L24, L25, L26, L27</span>
                </div>
            </div>

            {/* PAGE 43: The Surrounding Countryside, L28: The Towers of the East and West Eyes, L29: The Forest, L30: The Great Lunar Cave */}
            <div
                id="col-city-page-43"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF LIES * PLAYER'S GUIDE
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-4">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            The Surrounding Countryside
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase mt-1">
                            Crab tower gaps, poachers' forests, and the cavern
                            of legend
                        </p>
                    </div>

                    <div className="border border-stone-500 p-3 bg-stone-100 flex flex-col items-center shadow-inner my-4">
                        <img
                            src={robNemethStreet}
                            alt="Ryoko Owari Surrounding Countryside"
                            className="w-full max-h-[280px] object-cover border-2 border-stone-600 rounded-sm"
                            referrerPolicy="no-referrer"
                        />
                        <span className="font-mono text-[10px] text-stone-600 mt-2 uppercase tracking-widest">
                            Artwork * Sentries look out from the high stone
                            towers into the surrounding mountains
                        </span>
                    </div>

                    {/* L28: Towers */}
                    <div className="space-y-4">
                        <h4 className="font-serif font-black text-lg uppercase tracking-widest text-stone-950 flex items-center gap-2">
                            <span className="bg-stone-900 text-[#F5F2E9] px-2 py-0.5 rounded text-sm font-mono font-bold">
                                L28
                            </span>
                            The Towers of the East and West Eyes
                        </h4>
                        <div className="bg-red-50/60 border-l-4 border-red-800 p-4 rounded-r-md text-xs leading-relaxed text-justify shadow-inner">
                            <span className="font-mono text-[10px] font-bold text-red-900 uppercase tracking-wider block">
                                * Shigeko's Dossier
                            </span>
                            <p className="text-stone-800">
                                {getLoc('L28').shigeko}
                            </p>
                        </div>
                    </div>

                    {/* L29 & L30 side by side */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-stone-300 text-xs leading-relaxed text-justify">
                        {/* L29: The Forest */}
                        <div className="space-y-2">
                            <h4 className="font-serif font-black text-base uppercase tracking-widest text-stone-950 flex items-center gap-2">
                                <span className="bg-stone-900 text-[#F5F2E9] px-1.5 py-0.5 rounded text-xs font-mono font-bold">
                                    L29
                                </span>
                                The Forest
                            </h4>
                            <div className="bg-red-50/60 border-l-4 border-red-800 p-4 rounded-r-md shadow-inner space-y-1">
                                <span className="font-mono text-[9px] font-bold text-red-900 uppercase tracking-wider block">
                                    * Shigeko's Dossier
                                </span>
                                <p className="text-stone-800">
                                    {getLoc('L29').shigeko}
                                </p>
                            </div>
                        </div>

                        {/* L30: Great Lunar Cave */}
                        <div className="space-y-2">
                            <h4 className="font-serif font-black text-base uppercase tracking-widest text-stone-950 flex items-center gap-2">
                                <span className="bg-stone-900 text-[#F5F2E9] px-1.5 py-0.5 rounded text-xs font-mono font-bold">
                                    L30
                                </span>
                                The Great Lunar Cave
                            </h4>
                            <div className="bg-red-50/60 border-l-4 border-red-800 p-4 rounded-r-md shadow-inner space-y-1">
                                <span className="font-mono text-[9px] font-bold text-red-900 uppercase tracking-wider block">
                                    * Shigeko's Dossier
                                </span>
                                <p className="text-stone-800">
                                    {getLoc('L30').shigeko}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>43 * Ryoko Owari - City of Stories</span>
                    <span>THE CITY * L28, L29, L30</span>
                </div>
            </div>
        </div>
    )
}
