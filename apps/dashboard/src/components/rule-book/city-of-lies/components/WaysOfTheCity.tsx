import React from 'react'

// Import modular historical texts & diary entries
import {
    ANJO_WARNING,
    ANJO_CHRONOLOGY,
    ANJO_CHRONOLOGY_NOTE,
    KOMACHI_GUIDE_INTRO,
    REFERENCE_CODES_TEXT,
    KOMACHI_TRAVEL_GUIDE_G1,
    SHIGEKO_DOSSIER_G1,
    GLOSSARY_TERMS,
    G2_CUP_MEMOIR_PART1,
    G2_CUP_MEMOIR_PART2,
    G3_BOAR_KOMACHI,
    G3_BOAR_SHIGEKO,
    G4_LIBERATION_MOROSUKE,
    G4_LIBERATION_KOMACHI,
    G5_PORRIDGE_KOMACHI_PART1,
    G5_PORRIDGE_KOMACHI_PART2,
} from '../waysLanguageCustomsData'

import {
    G6_GENEROSITY_KOMACHI,
    G6_GENEROSITY_SHIGEKO,
    G6_MEMOIRS_19,
    G6_MEMOIRS_20,
    G7_BRIBES_SHIGEKO,
    G7_BRIBES_PROCESS,
    G7_BRIBES_TABLE,
    G8_PATRONAGE_SHIGEKO_PART1,
    G8_PATRONAGE_SHIGEKO_PART2,
    POLITICAL_OVERVIEW_SHIGEKO,
} from '../waysPoliticsData'

import {
    G9_GOVERNOR_SHIGEKO,
    G10_THUNDER_KOMACHI,
    G10_THUNDER_SHIGEKO_PART1,
    G10_THUNDER_SHIGEKO_PART2,
    G11_NOBLES_SHIGEKO,
    G11_MEMOIRS_19,
    G11_MEMOIRS_20_SNAKE,
    G11_MEMOIRS_20_SHEEP,
    G12_FIRE_MOROSUKE,
    G12_FIRE_SHIGEKO_PART1,
    G12_FIRE_SHIGEKO_PART2,
    G13_LEATHER_MOROSUKE,
    G13_LEATHER_SHIGEKO,
    G14_OPIUM_MEMOIRS,
    G14_OPIUM_SHIGEKO_PART1,
    G14_OPIUM_SHIGEKO_PART2,
} from '../waysMilitaryUnderworldData'

// Import authentic RPG box-set artwork
import artworkPaulCarrick from '../assets/images/artwork_paul_carrick_1782773663757.jpg'
import artworkSamuelAraya from '../assets/images/artwork_samuel_araya_1782773674126.jpg'
import artworkThomasManning from '../assets/images/artwork_thomas_manning_1782773653299.jpg'
import robNemethStreet from '../assets/images/rob_nemeth_street_campaign_1782772893740.jpg'

export default function WaysOfTheCity() {
    return (
        <div className="space-y-24">
            {/* SECTION BANNER */}
            <div className="border-y-4 border-black py-6 text-center my-8 bg-stone-100 shadow-sm">
                <h2 className="font-serif text-3xl md:text-4xl font-black tracking-widest uppercase text-stone-900">
                    PART III * WAYS OF THE CITY
                </h2>
                <p className="font-mono text-xs text-stone-500 uppercase tracking-widest mt-2">
                    Verbatim Reference Archive * City of Lies Player's Guide (G1
                    - G14)
                </p>
            </div>

            {/* PAGE 11: Introduction & Language (G1 Begins) */}
            <div
                id="col-ways-page-11"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF LIES * PLAYER'S GUIDE
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-4">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            The Ways of the City
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase mt-1">
                            Dossiers, Histories & Memoirs compiled by Asako Anjo
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm leading-relaxed text-justify">
                        {/* Left Column: Caution & Codes */}
                        <div className="space-y-6">
                            <div className="bg-amber-100/50 border-l-4 border-amber-700 p-4 rounded-r-sm text-xs space-y-3">
                                <span className="font-bold text-amber-900 uppercase font-mono tracking-wider">
                                    Asako Anjo's Cautionary Note:
                                </span>
                                <p className="italic text-stone-800">
                                    {ANJO_WARNING}
                                </p>
                                <div className="text-[11px] text-stone-600 border-t border-amber-200 pt-2 font-mono">
                                    <strong>Reading Sequence order:</strong>{' '}
                                    {ANJO_CHRONOLOGY}
                                </div>
                                <p className="text-[10px] text-stone-500 whitespace-pre-wrap">
                                    {ANJO_CHRONOLOGY_NOTE}
                                </p>
                            </div>

                            <div className="bg-stone-100/60 border border-stone-300 p-4 rounded-sm text-xs space-y-2">
                                <span className="font-bold text-stone-900 uppercase font-mono tracking-wider">
                                    Historical Travelogue:
                                </span>
                                <p className="text-stone-700">
                                    {KOMACHI_GUIDE_INTRO}
                                </p>
                            </div>
                        </div>

                        {/* Right Column: Reference Codes & G1 Language intro */}
                        <div className="space-y-6">
                            <div className="bg-stone-200/50 p-4 border border-stone-400 rounded-sm space-y-2">
                                <h4 className="font-mono text-xs font-bold text-stone-900 uppercase tracking-widest">
                                    How To Use the Reference Codes
                                </h4>
                                <p className="text-xs text-stone-700">
                                    {REFERENCE_CODES_TEXT}
                                </p>
                            </div>

                            <div className="space-y-3">
                                <span className="font-mono text-xs font-bold text-amber-700 uppercase tracking-wider block">
                                    * Komachi's Travel Guide
                                </span>
                                <p className="text-stone-850 text-xs italic">
                                    {KOMACHI_TRAVEL_GUIDE_G1}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* G1: The Colorful Language of Ryoko Owari */}
                    <div className="pt-8 border-t-2 border-stone-800 space-y-4">
                        <h4 className="font-serif font-black text-xl uppercase tracking-widest text-stone-950">
                            G1 * The Colorful Language of Ryoko Owari
                        </h4>
                        <div className="bg-red-50/60 border-l-4 border-red-800 p-4 rounded-r-md text-xs space-y-2">
                            <span className="font-bold text-red-900 uppercase font-mono tracking-wider">
                                Shigeko's Dossier:
                            </span>
                            <p className="text-stone-800 leading-relaxed text-justify">
                                {SHIGEKO_DOSSIER_G1}
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                            {GLOSSARY_TERMS.slice(0, 3).map((item, idx) => (
                                <div
                                    key={idx}
                                    className="border border-stone-300 p-3 bg-stone-100/40 rounded-sm space-y-1">
                                    <span className="font-mono text-xs font-bold text-stone-900 block border-b border-stone-200 pb-1">
                                        {item.term}
                                    </span>
                                    <p className="text-xs text-stone-700 leading-relaxed text-justify">
                                        {item.definition}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>11 * Ryoko Owari - City of Stories</span>
                    <span>WAYS OF THE CITY * G1</span>
                </div>
            </div>

            {/* PAGE 12: Language (G1 Concludes) & G2 (Your Own Cup) */}
            <div
                id="col-ways-page-12"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF LIES * PLAYER'S GUIDE
                </div>

                <div className="space-y-8">
                    {/* G1 terms continuation */}
                    <div className="space-y-4">
                        <h4 className="font-mono text-xs font-bold text-stone-500 uppercase tracking-widest border-b border-stone-300 pb-1">
                            G1 Glossary of Slang Terms (Continued)
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {GLOSSARY_TERMS.slice(3).map((item, idx) => (
                                <div
                                    key={idx}
                                    className="border border-stone-300 p-3 bg-stone-100/40 rounded-sm space-y-1">
                                    <span className="font-mono text-xs font-bold text-stone-900 block border-b border-stone-200 pb-1">
                                        {item.term}
                                    </span>
                                    <p className="text-xs text-stone-700 leading-relaxed text-justify">
                                        {item.definition}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* G2: Your Own Cup */}
                    <div className="pt-8 border-t-2 border-stone-800 space-y-6">
                        <div className="border-b border-stone-300 pb-2 flex justify-between items-end">
                            <h4 className="font-serif font-black text-xl uppercase tracking-widest text-stone-950">
                                G2 * Your Own Cup
                            </h4>
                            <span className="font-mono text-xs text-stone-500">
                                LOCAL CUSTOMS & HOLIDAYS
                            </span>
                        </div>

                        <div className="bg-amber-50/70 border-l-4 border-amber-800 p-5 rounded-r-md text-xs space-y-3 shadow-inner">
                            <span className="font-bold text-amber-900 uppercase font-mono tracking-wider block border-b border-amber-200 pb-1">
                                Shiba Shonagon's Private Diary:
                            </span>
                            <p className="text-stone-800 leading-relaxed text-justify whitespace-pre-wrap">
                                {G2_CUP_MEMOIR_PART1}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>12 * Ryoko Owari - City of Stories</span>
                    <span>WAYS OF THE CITY * G1, G2</span>
                </div>
            </div>

            {/* PAGE 13: G2 Concludes & G3 (The First Boar) */}
            <div
                id="col-ways-page-13"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF LIES * PLAYER'S GUIDE
                </div>

                <div className="space-y-8">
                    {/* G2 Memoirs Conclusion */}
                    <div className="bg-amber-50/70 border-l-4 border-amber-800 p-5 rounded-r-md text-xs shadow-inner">
                        <p className="text-stone-800 leading-relaxed text-justify whitespace-pre-wrap">
                            {G2_CUP_MEMOIR_PART2}
                        </p>
                    </div>

                    {/* G3: The First Boar */}
                    <div className="pt-8 border-t-2 border-stone-800 space-y-6">
                        <div className="border-b border-stone-300 pb-2">
                            <h4 className="font-serif font-black text-xl uppercase tracking-widest text-stone-950">
                                G3 * The First Boar
                            </h4>
                            <p className="font-mono text-[10px] text-stone-500 uppercase tracking-wider mt-1">
                                Hunts, Quotas & Honor Conflicts in the
                                Governor's Forest
                            </p>
                        </div>

                        {/* Artwork inclusion */}
                        <div className="border border-stone-500 p-3 bg-stone-100 flex flex-col items-center shadow-inner my-4">
                            <img
                                src={artworkPaulCarrick}
                                alt="Boar and Stag Hunt"
                                className="w-full max-h-[280px] object-cover border-2 border-stone-600 rounded-sm"
                                referrerPolicy="no-referrer"
                            />
                            <span className="font-mono text-[10px] text-stone-600 mt-2 uppercase tracking-widest">
                                Artwork * A noble bushi hunts the primeval
                                forests for the seasonal boar
                            </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs leading-relaxed text-justify">
                            <div className="space-y-4">
                                <div className="bg-yellow-50/50 border-l-4 border-yellow-600 p-4 rounded-r-md">
                                    <span className="font-bold text-yellow-900 uppercase font-mono tracking-wider block border-b border-yellow-200 pb-1">
                                        * Komachi's Travel Guide:
                                    </span>
                                    <p className="text-stone-800 pt-2 whitespace-pre-wrap">
                                        {G3_BOAR_KOMACHI}
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className="bg-red-50/60 border-l-4 border-red-800 p-4 rounded-r-md">
                                    <span className="font-bold text-red-900 uppercase font-mono tracking-wider block border-b border-red-200 pb-1">
                                        Shigeko's Dossier:
                                    </span>
                                    <p className="text-stone-800 pt-2 whitespace-pre-wrap">
                                        {G3_BOAR_SHIGEKO}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>13 * Ryoko Owari - City of Stories</span>
                    <span>WAYS OF THE CITY * G2, G3</span>
                </div>
            </div>

            {/* PAGE 14: G4 (Liberation Day Begins) */}
            <div
                id="col-ways-page-14"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF LIES * PLAYER'S GUIDE
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-2">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            G4 * Liberation Day
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase mt-1">
                            The Year-Long Crab Occupation & S Shosuro Sanekata's
                            Strategic Triumph
                        </p>
                    </div>

                    <div className="bg-stone-100/80 border-l-4 border-stone-600 p-6 rounded-r-md text-xs whitespace-pre-wrap leading-relaxed text-justify shadow-inner">
                        <span className="font-bold text-stone-900 uppercase font-mono tracking-wider block border-b border-stone-300 pb-2 mb-2">
                            Yogo Morosuke's History ("A History of Ryoko
                            Owari"):
                        </span>
                        {G4_LIBERATION_MOROSUKE}
                    </div>
                </div>

                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>14 * Ryoko Owari - City of Stories</span>
                    <span>WAYS OF THE CITY * G4</span>
                </div>
            </div>

            {/* PAGE 15: G4 Concludes & G5 (Porridge Stick Day Begins) */}
            <div
                id="col-ways-page-15"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF LIES * PLAYER'S GUIDE
                </div>

                <div className="space-y-8">
                    {/* G4 Komachi Festival Details */}
                    <div className="bg-yellow-50/50 border-l-4 border-yellow-600 p-5 rounded-r-md text-xs">
                        <span className="font-bold text-yellow-900 uppercase font-mono tracking-wider block border-b border-yellow-200 pb-1">
                            * Komachi's Travel Guide * Liberation Day Festival:
                        </span>
                        <p className="text-stone-800 pt-2 whitespace-pre-wrap leading-relaxed text-justify">
                            {G4_LIBERATION_KOMACHI}
                        </p>
                    </div>

                    {/* G5: Porridge Stick Day */}
                    <div className="pt-8 border-t-2 border-stone-800 space-y-4">
                        <div className="border-b border-stone-300 pb-2">
                            <h4 className="font-serif font-black text-xl uppercase tracking-widest text-stone-950">
                                G5 * Porridge Stick Day
                            </h4>
                            <p className="font-mono text-[10px] text-stone-500 uppercase tracking-wider mt-1">
                                Okami's Foolish Errand & The Slender Stick of
                                Riko's Honor
                            </p>
                        </div>

                        <div className="bg-yellow-50/50 border-l-4 border-yellow-600 p-5 rounded-r-md text-xs">
                            <span className="font-bold text-yellow-900 uppercase font-mono tracking-wider block border-b border-yellow-200 pb-1">
                                * Komachi's Travel Guide:
                            </span>
                            <p className="text-stone-800 pt-2 whitespace-pre-wrap leading-relaxed text-justify">
                                {G5_PORRIDGE_KOMACHI_PART1}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>15 * Ryoko Owari - City of Stories</span>
                    <span>WAYS OF THE CITY * G4, G5</span>
                </div>
            </div>

            {/* PAGE 16: G5 Concludes & G6 (Days of Generosity Begins) */}
            <div
                id="col-ways-page-16"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF LIES * PLAYER'S GUIDE
                </div>

                <div className="space-y-8">
                    {/* G5 Porridge Stick Day Conclusion */}
                    <div className="bg-yellow-50/50 border-l-4 border-yellow-600 p-5 rounded-r-md text-xs">
                        <p className="text-stone-800 whitespace-pre-wrap leading-relaxed text-justify">
                            {G5_PORRIDGE_KOMACHI_PART2}
                        </p>
                    </div>

                    {/* G6: Days of Generosity */}
                    <div className="pt-8 border-t-2 border-stone-800 space-y-6">
                        <div className="border-b border-stone-300 pb-2">
                            <h4 className="font-serif font-black text-xl uppercase tracking-widest text-stone-950">
                                G6 * Days of Generosity
                            </h4>
                            <p className="font-mono text-[10px] text-stone-500 uppercase tracking-wider mt-1">
                                Month of the Monkey Charity, Baskets & Crowded
                                Garden Tensions
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs leading-relaxed text-justify">
                            <div className="space-y-4">
                                <div className="bg-yellow-50/50 border-l-4 border-yellow-600 p-4 rounded-r-md">
                                    <span className="font-bold text-yellow-900 uppercase font-mono tracking-wider block border-b border-yellow-200 pb-1">
                                        * Komachi's Travel Guide:
                                    </span>
                                    <p className="text-stone-800 pt-2 whitespace-pre-wrap">
                                        {G6_GENEROSITY_KOMACHI}
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className="bg-red-50/60 border-l-4 border-red-800 p-4 rounded-r-md">
                                    <span className="font-bold text-red-900 uppercase font-mono tracking-wider block border-b border-red-200 pb-1">
                                        Shigeko's Dossier:
                                    </span>
                                    <p className="text-stone-800 pt-2 whitespace-pre-wrap">
                                        {G6_GENEROSITY_SHIGEKO}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>16 * Ryoko Owari - City of Stories</span>
                    <span>WAYS OF THE CITY * G5, G6</span>
                </div>
            </div>

            {/* PAGE 17: Full Page Artwork Interstitial */}
            <div
                id="col-ways-page-17"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif min-h-[500px]">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF LIES * REFERENCE PAGE
                </div>

                <div className="space-y-8 flex-grow flex flex-col justify-center">
                    <div className="border-2 border-stone-700 p-4 bg-[#ECE8DC] shadow-inner rounded-sm text-center">
                        <h3 className="font-serif font-black text-xl uppercase tracking-widest text-stone-900">
                            RYOKO OWARI * VISUAL ARCHIVE
                        </h3>
                        <p className="font-mono text-xs text-stone-500 mt-1">
                            Page 17 * Woodblock Prints of the Flower Districts
                        </p>
                    </div>

                    <div className="border-2 border-stone-800 p-4 bg-stone-100 flex flex-col items-center shadow-lg">
                        <img
                            src={robNemethStreet}
                            alt="Ryoko Owari Canals and Streets"
                            className="w-full object-cover max-h-[350px] border border-stone-600 rounded-sm"
                            referrerPolicy="no-referrer"
                        />
                        <span className="font-mono text-xs text-stone-700 mt-3 uppercase tracking-widest font-bold">
                            "Every street has secret names, and every river
                            washes away dung and honor."
                        </span>
                        <span className="text-[10px] text-stone-500 italic mt-1">
                            Plate I * A woodblock print depicting heavy merchant
                            and barge traffic near Journey's End City (L1)
                        </span>
                    </div>
                </div>

                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>17 * Ryoko Owari - City of Stories</span>
                    <span>WAYS OF THE CITY * ILLUST.</span>
                </div>
            </div>

            {/* PAGE 18: G6 Memoirs & G7 (Bribes Begins) */}
            <div
                id="col-ways-page-18"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF LIES * PLAYER'S GUIDE
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-2 flex justify-between items-end">
                        <h3 className="font-serif font-black text-xl uppercase tracking-widest text-stone-950">
                            Days of Generosity Memoirs
                        </h3>
                        <span className="font-mono text-xs text-stone-500">
                            G6 MEMOIRS
                        </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs">
                        {/* Memoirs 19th Year */}
                        <div className="bg-amber-50/70 border-l-4 border-amber-800 p-4 rounded-r-md text-stone-800 shadow-inner whitespace-pre-wrap leading-relaxed text-justify">
                            <span className="font-bold text-amber-900 uppercase font-mono tracking-wider block border-b border-amber-200 pb-1 mb-2">
                                Memoirs (19th Year):
                            </span>
                            {G6_MEMOIRS_19}
                        </div>

                        {/* Memoirs 20th Year */}
                        <div className="bg-amber-50/70 border-l-4 border-amber-800 p-4 rounded-r-md text-stone-800 shadow-inner whitespace-pre-wrap leading-relaxed text-justify">
                            <span className="font-bold text-amber-900 uppercase font-mono tracking-wider block border-b border-amber-200 pb-1 mb-2">
                                Memoirs (20th Year):
                            </span>
                            {G6_MEMOIRS_20}
                        </div>
                    </div>

                    {/* G7: Bribes */}
                    <div className="pt-8 border-t-2 border-stone-800 space-y-4">
                        <div className="border-b border-stone-300 pb-2">
                            <h4 className="font-serif font-black text-xl uppercase tracking-widest text-stone-950">
                                G7 * Bribes
                            </h4>
                            <p className="font-mono text-[10px] text-stone-500 uppercase tracking-wider mt-1">
                                The Noble Etiquette of Bribing Official "Red
                                Plumes" and Firemen
                            </p>
                        </div>

                        <div className="bg-red-50/60 border-l-4 border-red-800 p-5 rounded-r-md text-xs">
                            <span className="font-bold text-red-900 uppercase font-mono tracking-wider block border-b border-red-200 pb-1">
                                Shigeko's Dossier:
                            </span>
                            <p className="text-stone-800 pt-2 whitespace-pre-wrap leading-relaxed text-justify">
                                {G7_BRIBES_SHIGEKO}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>18 * Ryoko Owari - City of Stories</span>
                    <span>WAYS OF THE CITY * G6, G7</span>
                </div>
            </div>

            {/* PAGE 19: G7 Concludes & G8 (The Patronage System Begins) */}
            <div
                id="col-ways-page-19"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF LIES * PLAYER'S GUIDE
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-2">
                        <h4 className="font-serif font-black text-xl uppercase tracking-widest text-stone-950">
                            G7 * Bribe Haggling & Negotiation Architecture
                        </h4>
                        <p className="font-mono text-xs text-stone-500 uppercase mt-1">
                            The Step-by-Step Dialectic of the Corrupt Official
                            and Merchant
                        </p>
                    </div>

                    {/* Interactive Bribe dialog list */}
                    <div className="space-y-4">
                        {G7_BRIBES_PROCESS.map((step, idx) => (
                            <div
                                key={idx}
                                className="border border-stone-300 rounded-md overflow-hidden bg-stone-100/50 text-xs">
                                <div className="bg-stone-800 text-[#F5F2E9] px-4 py-2 font-mono font-bold uppercase tracking-wider">
                                    {step.phase}
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-stone-300">
                                    <div className="p-4 space-y-1">
                                        <span className="font-bold text-red-800 font-mono uppercase block">
                                            Corrupt Official:
                                        </span>
                                        <p className="text-stone-700 text-justify leading-relaxed">
                                            {step.corruptOfficial}
                                        </p>
                                    </div>
                                    <div className="p-4 space-y-1">
                                        <span className="font-bold text-green-800 font-mono uppercase block">
                                            Corrupt Merchant:
                                        </span>
                                        <p className="text-stone-700 text-justify leading-relaxed">
                                            {step.corruptMerchant}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Table summary */}
                    <div className="border border-stone-400 rounded-sm overflow-hidden bg-[#ECE8DC]/40 p-4">
                        <span className="font-mono text-xs font-bold text-stone-900 uppercase tracking-widest block border-b border-stone-300 pb-1 mb-2 text-center">
                            Summary of Bribes Transaction Matrix
                        </span>
                        <div className="grid grid-cols-2 gap-4 text-center text-xs font-mono">
                            <div className="border-r border-stone-300 space-y-2 pr-2">
                                <span className="font-bold text-red-900 border-b border-stone-200 pb-1 block">
                                    Corrupt Official Role
                                </span>
                                <p>1. Expression of envy.</p>
                                <p>2. Suggestion of favors offered.</p>
                                <p>3. Response to counteroffer.</p>
                            </div>
                            <div className="space-y-2 pl-2">
                                <span className="font-bold text-green-900 border-b border-stone-200 pb-1 block">
                                    Corrupt Merchant Role
                                </span>
                                <p>1. Statement of value.</p>
                                <p>2. Counteroffer.</p>
                                <p>3. Give or refuse.</p>
                            </div>
                        </div>
                    </div>

                    {/* G8: Patronage System */}
                    <div className="pt-8 border-t-2 border-stone-800 space-y-4">
                        <div className="border-b border-stone-300 pb-2">
                            <h4 className="font-serif font-black text-xl uppercase tracking-widest text-stone-950">
                                G8 * The Patronage System
                            </h4>
                            <p className="font-mono text-[10px] text-stone-500 uppercase tracking-wider mt-1">
                                The Subversion of Celestial Order through
                                Samurai Commercial Interest
                            </p>
                        </div>

                        <div className="bg-red-50/60 border-l-4 border-red-800 p-5 rounded-r-md text-xs">
                            <span className="font-bold text-red-900 uppercase font-mono tracking-wider block border-b border-red-200 pb-1">
                                Shigeko's Dossier:
                            </span>
                            <p className="text-stone-800 pt-2 whitespace-pre-wrap leading-relaxed text-justify">
                                {G8_PATRONAGE_SHIGEKO_PART1}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>19 * Ryoko Owari - City of Stories</span>
                    <span>WAYS OF THE CITY * G7, G8</span>
                </div>
            </div>

            {/* PAGE 20: G8 Concludes & Political Overview */}
            <div
                id="col-ways-page-20"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF LIES * PLAYER'S GUIDE
                </div>

                <div className="space-y-8">
                    {/* G8 Conclusion */}
                    <div className="bg-red-50/60 border-l-4 border-red-800 p-5 rounded-r-md text-xs leading-relaxed text-justify whitespace-pre-wrap">
                        <span className="font-bold text-red-900 uppercase font-mono tracking-wider block border-b border-red-200 pb-1 mb-2">
                            Shigeko's Patronage Analysis (Continued):
                        </span>
                        {G8_PATRONAGE_SHIGEKO_PART2}
                    </div>

                    {/* Political Overview */}
                    <div className="pt-8 border-t-2 border-stone-800 space-y-4">
                        <div className="border-b border-stone-300 pb-2">
                            <h4 className="font-serif font-black text-xl uppercase tracking-widest text-stone-950">
                                A Political Overview
                            </h4>
                            <p className="font-mono text-[10px] text-stone-500 uppercase tracking-wider mt-1">
                                A Tangled Mass of Obligations, Shifting
                                Alliances & Muddled Jurisdictions
                            </p>
                        </div>

                        <div className="bg-red-50/60 border-l-4 border-red-800 p-5 rounded-r-md text-xs leading-relaxed text-justify shadow-inner">
                            <span className="font-bold text-red-900 uppercase font-mono tracking-wider block border-b border-red-200 pb-1 mb-2">
                                Shigeko's Summary Warning:
                            </span>
                            <p className="text-stone-800 whitespace-pre-wrap">
                                {POLITICAL_OVERVIEW_SHIGEKO}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>20 * Ryoko Owari - City of Stories</span>
                    <span>WAYS OF THE CITY * G8</span>
                </div>
            </div>

            {/* PAGE 21: G9 (The Governor) & G10 (The Thunder Guard Begins) */}
            <div
                id="col-ways-page-21"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF LIES * PLAYER'S GUIDE
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-2">
                        <h3 className="font-serif font-black text-2xl uppercase tracking-widest text-stone-950">
                            G9 * The Governor & G10 * The Thunder Guard
                        </h3>
                        <p className="font-mono text-xs text-stone-500 uppercase mt-1">
                            The Rulers & Physical Peacekeepers of Journey's End
                            City
                        </p>
                    </div>

                    {/* Artwork inclusion */}
                    <div className="border border-stone-500 p-3 bg-stone-100 flex flex-col items-center shadow-inner my-4">
                        <img
                            src={artworkSamuelAraya}
                            alt="The Governor Shosuro Hyobu"
                            className="w-full max-h-[280px] object-cover border-2 border-stone-600 rounded-sm"
                            referrerPolicy="no-referrer"
                        />
                        <span className="font-mono text-[10px] text-stone-600 mt-2 uppercase tracking-widest">
                            Artwork * The Governor Shosuro Hyobu holds audience
                            in the Palace
                        </span>
                    </div>

                    {/* G9: The Governor */}
                    <div className="space-y-4">
                        <h4 className="font-serif font-bold text-lg uppercase tracking-widest text-stone-950">
                            G9 * The Governor
                        </h4>
                        <div className="bg-red-50/60 border-l-4 border-red-800 p-4 rounded-r-md text-xs leading-relaxed text-justify whitespace-pre-wrap shadow-inner">
                            <span className="font-bold text-red-900 uppercase font-mono tracking-wider block border-b border-red-200 pb-1 mb-2">
                                Shigeko's Dossier on Governor Hyobu (P1):
                            </span>
                            {G9_GOVERNOR_SHIGEKO}
                        </div>
                    </div>

                    {/* G10: The Thunder Guard Intro */}
                    <div className="pt-8 border-t-2 border-stone-800 space-y-4">
                        <h4 className="font-serif font-black text-xl uppercase tracking-widest text-stone-950">
                            G10 * The Thunder Guard
                        </h4>
                        <div className="bg-yellow-50/50 border-l-4 border-yellow-600 p-4 rounded-r-md text-xs italic text-stone-800">
                            <span className="font-bold text-yellow-900 uppercase font-mono tracking-wider block border-b border-yellow-200 pb-1 mb-2 font-serif not-italic">
                                * Komachi's Travel Guide:
                            </span>
                            {G10_THUNDER_KOMACHI}
                        </div>
                        <div className="bg-red-50/60 border-l-4 border-red-800 p-4 rounded-r-md text-xs leading-relaxed text-justify whitespace-pre-wrap shadow-inner">
                            <span className="font-bold text-red-900 uppercase font-mono tracking-wider block border-b border-red-200 pb-1 mb-2 border-red-800">
                                Shigeko's Dossier on Shosuro Jocho (P2) &
                                Kaisatsukan Footmen:
                            </span>
                            {G10_THUNDER_SHIGEKO_PART1}
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>21 * Ryoko Owari - City of Stories</span>
                    <span>WAYS OF THE CITY * G9, G10</span>
                </div>
            </div>

            {/* PAGE 22: G10 Concludes & G11 (The Nobles Begins) */}
            <div
                id="col-ways-page-22"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF LIES * PLAYER'S GUIDE
                </div>

                <div className="space-y-8">
                    {/* G10 Thunder Guard Elite Squads & Duties */}
                    <div className="bg-red-50/60 border-l-4 border-red-800 p-5 rounded-r-md text-xs leading-relaxed text-justify whitespace-pre-wrap">
                        <span className="font-bold text-red-900 uppercase font-mono tracking-wider block border-b border-red-200 pb-1 mb-2">
                            Shigeko's Dossier on Thunder Guard Specialized
                            Squads (Lightning & Samurai Squads):
                        </span>
                        {G10_THUNDER_SHIGEKO_PART2}
                    </div>

                    {/* G11: The Nobles */}
                    <div className="pt-8 border-t-2 border-stone-800 space-y-6">
                        <div className="border-b border-stone-300 pb-2">
                            <h4 className="font-serif font-black text-xl uppercase tracking-widest text-stone-950">
                                G11 * The Nobles
                            </h4>
                            <p className="font-mono text-[10px] text-stone-500 uppercase tracking-wider mt-1">
                                Scorpion Hegemony, Unicorn Trade Tensions & The
                                Shifting Currents of Court
                            </p>
                        </div>

                        <div className="bg-red-50/60 border-l-4 border-red-800 p-4 rounded-r-md text-xs leading-relaxed text-justify shadow-inner">
                            <span className="font-bold text-red-900 uppercase font-mono tracking-wider block border-b border-red-200 pb-1 mb-2">
                                Shigeko's Nobles Dossier:
                            </span>
                            <p className="text-stone-800 whitespace-pre-wrap">
                                {G11_NOBLES_SHIGEKO}
                            </p>
                        </div>

                        <div className="bg-amber-50/70 border-l-4 border-amber-800 p-4 rounded-r-md text-xs shadow-inner whitespace-pre-wrap leading-relaxed text-justify">
                            <span className="font-bold text-amber-900 uppercase font-mono tracking-wider block border-b border-amber-200 pb-1 mb-2">
                                Memoirs (19th Year * The Union Announcement):
                            </span>
                            {G11_MEMOIRS_19}
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>22 * Ryoko Owari - City of Stories</span>
                    <span>WAYS OF THE CITY * G10, G11</span>
                </div>
            </div>

            {/* PAGE 23: G11 Concludes & G12 (The Firemen Begins) */}
            <div
                id="col-ways-page-23"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF LIES * PLAYER'S GUIDE
                </div>

                <div className="space-y-8">
                    {/* G11 Memoirs Death & Re-union */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
                        <div className="bg-amber-50/70 border-l-4 border-amber-800 p-4 rounded-r-md shadow-inner whitespace-pre-wrap text-justify leading-relaxed">
                            <span className="font-bold text-amber-900 uppercase font-mono tracking-wider block border-b border-amber-200 pb-1 mb-2">
                                Memoirs (20th Year * The Fall):
                            </span>
                            {G11_MEMOIRS_20_SNAKE}
                        </div>
                        <div className="bg-amber-50/70 border-l-4 border-amber-800 p-4 rounded-r-md shadow-inner whitespace-pre-wrap text-justify leading-relaxed">
                            <span className="font-bold text-amber-900 uppercase font-mono tracking-wider block border-b border-amber-200 pb-1 mb-2">
                                Memoirs (20th Year * The Recovery):
                            </span>
                            {G11_MEMOIRS_20_SHEEP}
                        </div>
                    </div>

                    {/* G12: The Firemen / Kajinin */}
                    <div className="pt-8 border-t-2 border-stone-800 space-y-6">
                        <div className="border-b border-stone-300 pb-2">
                            <h4 className="font-serif font-black text-xl uppercase tracking-widest text-stone-950">
                                G12 * The Firemen / Kajinin
                            </h4>
                            <p className="font-mono text-[10px] text-stone-500 uppercase tracking-wider mt-1">
                                Sake Tax Abeyances & The De-Facto Street Gang
                                Authorities of Ryoko Owari
                            </p>
                        </div>

                        <div className="bg-stone-100/80 border-l-4 border-stone-600 p-5 rounded-r-md text-xs leading-relaxed text-justify whitespace-pre-wrap shadow-inner">
                            <span className="font-bold text-stone-900 uppercase font-mono tracking-wider block border-b border-stone-300 pb-1 mb-2">
                                Yogo Morosuke's History (Kurodo's Policies):
                            </span>
                            {G12_FIRE_MOROSUKE}
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>23 * Ryoko Owari - City of Stories</span>
                    <span>WAYS OF THE CITY * G11, G12</span>
                </div>
            </div>

            {/* PAGE 24: G12 Continued (District Firemen Layout) */}
            <div
                id="col-ways-page-24"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF LIES * PLAYER'S GUIDE
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-2">
                        <h4 className="font-serif font-black text-xl uppercase tracking-widest text-stone-950">
                            G12 * Fire Fighting District Breakdown
                        </h4>
                        <p className="font-mono text-xs text-stone-500 uppercase mt-1">
                            The Neighborhood watch and Syndicate Syndromes by
                            Matsu Shigeko
                        </p>
                    </div>

                    <div className="bg-red-50/60 border-l-4 border-red-800 p-5 rounded-r-md text-xs leading-relaxed text-justify whitespace-pre-wrap shadow-inner">
                        <span className="font-bold text-red-900 uppercase font-mono tracking-wider block border-b border-red-200 pb-1 mb-2">
                            Shigeko's Firemen Dossier (Part 1):
                        </span>
                        {G12_FIRE_SHIGEKO_PART1}
                    </div>
                </div>

                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>24 * Ryoko Owari - City of Stories</span>
                    <span>WAYS OF THE CITY * G12</span>
                </div>
            </div>

            {/* PAGE 25: G12 Concludes & G13 (The Leatherworkers Begins) */}
            <div
                id="col-ways-page-25"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF LIES * PLAYER'S GUIDE
                </div>

                <div className="space-y-8">
                    {/* G12 Shigeko Part 2 */}
                    <div className="bg-red-50/60 border-l-4 border-red-800 p-5 rounded-r-md text-xs leading-relaxed text-justify whitespace-pre-wrap shadow-inner">
                        <span className="font-bold text-red-900 uppercase font-mono tracking-wider block border-b border-red-200 pb-1 mb-2">
                            Shigeko's Firemen Dossier (Part 2 * Fisherman Gangs
                            & Personal Duels):
                        </span>
                        {G12_FIRE_SHIGEKO_PART2}
                    </div>

                    {/* G13: The Leatherworkers */}
                    <div className="pt-8 border-t-2 border-stone-800 space-y-6">
                        <div className="border-b border-stone-300 pb-2">
                            <h4 className="font-serif font-black text-xl uppercase tracking-widest text-stone-950">
                                G13 * The Leatherworkers
                            </h4>
                            <p className="font-mono text-[10px] text-stone-500 uppercase tracking-wider mt-1">
                                The Dung Economy, Outcast Tanners, and the
                                Infamous Garbage Rebellion
                            </p>
                        </div>

                        <div className="bg-stone-100/80 border-l-4 border-stone-600 p-5 rounded-r-md text-xs leading-relaxed text-justify whitespace-pre-wrap shadow-inner">
                            <span className="font-bold text-stone-900 uppercase font-mono tracking-wider block border-b border-stone-300 pb-1 mb-2">
                                Yogo Morosuke's History of Kurodo's Dung Laws &
                                Atsusuke's Crisis:
                            </span>
                            {G13_LEATHER_MOROSUKE}
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>25 * Ryoko Owari - City of Stories</span>
                    <span>WAYS OF THE CITY * G12, G13</span>
                </div>
            </div>

            {/* PAGE 26: G13 Concludes & G14 (Opium Situation Begins) */}
            <div
                id="col-ways-page-26"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF LIES * PLAYER'S GUIDE
                </div>

                <div className="space-y-8">
                    {/* G13 Shigeko Dossier on Leatherworkers */}
                    <div className="bg-red-50/60 border-l-4 border-red-800 p-4 rounded-r-md text-xs leading-relaxed text-justify shadow-inner">
                        <span className="font-bold text-red-900 uppercase font-mono tracking-wider block border-b border-red-200 pb-1 mb-2">
                            Shigeko's Leatherworkers Dossier:
                        </span>
                        <p className="text-stone-800 whitespace-pre-wrap">
                            {G13_LEATHER_SHIGEKO}
                        </p>
                    </div>

                    {/* G14: A Word on the Opium Situation */}
                    <div className="pt-8 border-t-2 border-stone-800 space-y-6">
                        <div className="border-b border-stone-300 pb-2">
                            <h4 className="font-serif font-black text-xl uppercase tracking-widest text-stone-950">
                                G14 * A Word on the Opium Situation
                            </h4>
                            <p className="font-mono text-[10px] text-stone-500 uppercase tracking-wider mt-1">
                                Poetry of the Pipe, The Unicorn Introduction &
                                The Soul-Destroying Economics of the Flower
                            </p>
                        </div>

                        {/* Shonagon's Opium Poem & Memoirs */}
                        <div className="bg-amber-50/70 border-l-4 border-amber-800 p-5 rounded-r-md text-xs shadow-inner whitespace-pre-wrap text-justify leading-relaxed">
                            <span className="font-bold text-amber-900 uppercase font-mono tracking-wider block border-b border-amber-200 pb-1 mb-2">
                                Memoirs (20th Year * Opium Eating Poem &
                                Michikane's Death):
                            </span>
                            {G14_OPIUM_MEMOIRS}
                        </div>

                        <div className="bg-red-50/60 border-l-4 border-red-800 p-4 rounded-r-md text-xs leading-relaxed text-justify shadow-inner">
                            <span className="font-bold text-red-900 uppercase font-mono tracking-wider block border-b border-red-200 pb-1 mb-2">
                                Shigeko's Opium Dossier (Part 1 * Unicorn
                                Introduction & Medical Usage):
                            </span>
                            <p className="text-stone-800 whitespace-pre-wrap">
                                {G14_OPIUM_SHIGEKO_PART1}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>26 * Ryoko Owari - City of Stories</span>
                    <span>WAYS OF THE CITY * G13, G14</span>
                </div>
            </div>

            {/* PAGE 27: G14 Concludes (Opium Cartels & The Soul of the Nation) */}
            <div
                id="col-ways-page-27"
                className="border-4 border-stone-800 bg-[#F5F2E9] text-stone-900 p-8 md:p-12 relative shadow-lg max-w-4xl mx-auto flex flex-col justify-between font-serif">
                <div className="absolute top-4 right-6 font-mono text-xs text-stone-500 tracking-wider">
                    CITY OF LIES * PLAYER'S GUIDE
                </div>

                <div className="space-y-8">
                    <div className="border-b-2 border-stone-800 pb-2">
                        <h4 className="font-serif font-black text-xl uppercase tracking-widest text-stone-950">
                            G14 * Opium Cartels & The Soul of Ryoko Owari
                        </h4>
                        <p className="font-mono text-xs text-stone-500 uppercase mt-1">
                            Enforcement Paradoxes, Black Economies, and
                            Shigeko's Final Verdict on Honor
                        </p>
                    </div>

                    {/* Artwork inclusion */}
                    <div className="border border-stone-500 p-3 bg-stone-100 flex flex-col items-center shadow-inner my-4">
                        <img
                            src={artworkThomasManning}
                            alt="Opium Den and Merchants"
                            className="w-full max-h-[280px] object-cover border-2 border-stone-600 rounded-sm"
                            referrerPolicy="no-referrer"
                        />
                        <span className="font-mono text-[10px] text-stone-600 mt-2 uppercase tracking-widest">
                            Artwork * A merchant counts illicit opium cash under
                            a samurai's protection
                        </span>
                    </div>

                    <div className="bg-red-50/60 border-l-4 border-red-800 p-5 rounded-r-md text-xs leading-relaxed text-justify whitespace-pre-wrap shadow-inner">
                        <span className="font-bold text-red-900 uppercase font-mono tracking-wider block border-b border-red-200 pb-1 mb-2">
                            Shigeko's Opium Dossier (Part 2 * Growth Hubs & The
                            Honor Verdict):
                        </span>
                        {G14_OPIUM_SHIGEKO_PART2}
                    </div>
                </div>

                <div className="border-t border-stone-400 mt-12 pt-4 flex justify-between font-mono text-xs text-stone-600">
                    <span>27 * Ryoko Owari - City of Stories</span>
                    <span>WAYS OF THE CITY * G14</span>
                </div>
            </div>
        </div>
    )
}
