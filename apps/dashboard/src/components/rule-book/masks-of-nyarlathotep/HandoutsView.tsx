import React from 'react'
import HandoutsPart1 from './HandoutsPart1'
import HandoutsPart2 from './HandoutsPart2'
import HandoutsPart3 from './HandoutsPart3'

export default function HandoutsView() {
    return (
        <div id="masks-handouts-container" className="space-y-12 select-text">
            {/* SECTION BANNER PLATE */}
            <div
                id="masks-handouts-banner"
                className="bg-[#FAF9F5] border-y-4 border-black py-8 px-6 text-center shadow-sm">
                <h2 className="font-serif font-black text-3xl uppercase tracking-widest text-black">
                    [Campaign Handouts: The Nyarlathotep Papers]
                </h2>
                <p className="font-mono text-xs uppercase tracking-tight text-stone-700 mt-1">
                    Complete Transcript Collections * Handouts #1 to #45 in
                    Chronological Order
                </p>
            </div>

            {/* Part 1 (Handouts Index, NP #23, NP #1, NP #2, NP #3, NP #4, NP #12, NP #13, NP #29, NP #5, NP #6, NP #7, NP #8, NP #9, NP #10, NP #11, NP #17, NP #14, NP #15) */}
            <HandoutsPart1 />

            {/* Part 2 (NP #16, NP #19, NP #20, NP #22, NP #24, NP #28, NP #30, NP #25, NP #26, NP #35, NP #27, NP #32, NP #33, NP #36, NP #34, NP #31) */}
            <HandoutsPart2 />

            {/* Part 3 (NP #39, NP #40, NP #41, NP #45, NP #43, NP #44, NP #42, NP #37, NP #21) */}
            <HandoutsPart3 />
        </div>
    )
}
