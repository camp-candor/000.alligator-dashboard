import React from 'react'
import { WITNESSES } from './witnessesData'

export default function WitnessesView() {
    return (
        <div
            id="ua-witnesses-section"
            className="space-y-12 mt-16 border-t-4 border-black pt-12">
            {/* Section Header */}
            <div
                id="ua-witnesses-header"
                className="border-l-8 border-black pl-6 py-4">
                <h2
                    id="ua-witnesses-num"
                    className="font-mono text-sm tracking-widest text-stone-600 font-bold uppercase">
                    CHAPTER TWO // WITNESS ACCOUNTS (PAGES 26-28)
                </h2>
                <h3
                    id="ua-witnesses-title"
                    className="font-serif text-4xl md:text-5xl font-black text-black tracking-tight uppercase">
                    Witness Statements
                </h3>
                <p className="font-mono text-xs text-stone-500 mt-2 uppercase">
                    Declassified recordings transcribed verbatim by the Chicago
                    Division of Investigation. No editorial filtering.
                </p>
            </div>

            {/* Dossiers list */}
            <div id="ua-dossiers-grid" className="space-y-16">
                {WITNESSES.map((witness, idx) => {
                    // Map to correct page number based on TOC
                    const pageNum = 26 + idx

                    return (
                        <div
                            id={`witness-dossier-${idx}`}
                            key={idx}
                            className="border-2 border-black bg-white p-6 md:p-10 relative shadow-md flex flex-col md:flex-row gap-8 items-start">
                            {/* Folder Tab / Tag Badge */}
                            <div className="absolute top-0 right-6 -translate-y-1/2 bg-black text-[#F5F2E9] px-3 py-1 font-mono text-[10px] uppercase font-bold tracking-widest">
                                WITNESS FILE // 00{idx + 1}
                            </div>

                            {/* Left Side: Typewriter Identification Block */}
                            <div className="w-full md:w-1/3 space-y-4 border-b md:border-b-0 md:border-r border-stone-300 pb-6 md:pb-0 md:pr-6">
                                <div className="bg-[#F5F2E9] p-4 border border-stone-300 text-center font-mono">
                                    <span className="text-[10px] text-stone-500 block uppercase font-bold">
                                        WITNESS KEY
                                    </span>
                                    <span className="font-serif text-xl font-black text-black tracking-tight uppercase block mt-1">
                                        {witness.name}
                                    </span>
                                    <span className="text-xs text-stone-700 block mt-1 border-t border-dotted border-stone-400 pt-1 font-mono uppercase">
                                        {witness.role}
                                    </span>
                                </div>

                                <div className="font-mono text-[11px] space-y-2 text-stone-700">
                                    <div className="flex justify-between border-b border-dotted border-stone-200 pb-1">
                                        <span className="font-bold uppercase text-stone-500">
                                            DOSSIER REF:
                                        </span>
                                        <span>UA-SEC-X{idx}</span>
                                    </div>
                                    <div className="flex justify-between border-b border-dotted border-stone-200 pb-1">
                                        <span className="font-bold uppercase text-stone-500">
                                            CLEARANCE:
                                        </span>
                                        <span className="text-red-700 font-bold">
                                            LEVEL-4 (EYES ONLY)
                                        </span>
                                    </div>
                                    <div className="flex justify-between border-b border-dotted border-stone-200 pb-1">
                                        <span className="font-bold uppercase text-stone-500">
                                            TRANSCRIPT:
                                        </span>
                                        <span>VERBATIM COMPLIANT</span>
                                    </div>
                                    <div className="flex justify-between border-b border-dotted border-stone-200 pb-1">
                                        <span className="font-bold uppercase text-stone-500">
                                            ORIGINAL PAGE:
                                        </span>
                                        <span className="font-bold text-black">
                                            p. {pageNum}
                                        </span>
                                    </div>
                                </div>

                                {/* Aesthetic Investigator Stamp */}
                                <div className="border border-red-700 p-3 bg-red-50/50 rounded text-center rotate-2">
                                    <span className="font-mono text-[9px] font-bold text-red-700 uppercase tracking-wider block">
                                        CLINICAL SEER CERTIFIED
                                    </span>
                                    <span className="font-mono text-[8px] text-red-600 block uppercase mt-0.5">
                                        ID-949-CHICAGO-WEST
                                    </span>
                                </div>
                            </div>

                            {/* Right Side: Statement Prose */}
                            <div className="w-full md:w-2/3 space-y-6">
                                <div className="border-b border-black pb-2 flex justify-between items-center">
                                    <span className="font-mono text-xs font-bold text-black uppercase tracking-widest">
                                        RECORDED TESTIMONY // VERBATIM
                                    </span>
                                    <span className="font-mono text-[10px] text-stone-400">
                                        UA_VOL1_PAGE_{pageNum}
                                    </span>
                                </div>

                                <div className="font-serif text-stone-900 space-y-4 pr-2 antialiased select-text leading-relaxed text-sm md:text-base text-justify">
                                    {witness.text.map((paragraph, pIdx) => {
                                        // Let's render normal text paragraph
                                        return (
                                            <p
                                                id={`witness-${idx}-p-${pIdx}`}
                                                key={pIdx}
                                                className="indent-6">
                                                {paragraph}
                                            </p>
                                        )
                                    })}
                                </div>

                                {/* Distressed investigator notes */}
                                <div className="border-t border-stone-300 pt-4 mt-6 bg-[#FCFAF5] p-4 border border-stone-200">
                                    <span className="font-mono text-[10px] font-bold text-stone-600 uppercase block mb-1">
                                        INVESTIGATIVE FILE DIAGNOSIS COROLLARY:
                                    </span>
                                    <p className="font-mono text-[11px] italic text-stone-700 leading-snug">
                                        "Subject shows advanced exposure to
                                        sub-reality frequencies. Checked against
                                        local municipal archives and the details
                                        of locations are structurally accurate,
                                        but the reported temporal anomalies
                                        cannot be measured with standard
                                        electromagnetic equipment. High priority
                                        surveillance recommended."
                                    </p>
                                </div>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
