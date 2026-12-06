import React from 'react'
import { CORE_RULES, SHOCK_GAUGES_LAYOUT } from './rulesData'

export default function RulesView() {
    // Psychological status descriptor based on the static layout values
    const getMentalStatus = () => {
        let totalHardened = 0
        let totalFailed = 0
        SHOCK_GAUGES_LAYOUT.forEach((g) => {
            totalHardened += g.hardened.filter(Boolean).length
            totalFailed += g.failed.filter(Boolean).length
        })

        if (totalFailed >= 15)
            return {
                text: 'PSYCHOTIC COLLAPSE / MANDATORY SANATORIUM RECONSTRUCTION',
                color: 'text-red-700 font-black',
            }
        if (totalHardened >= 35)
            return {
                text: 'SOCIOPATHIC NUMBNESS / TOTAL EMOTIONAL DISCONNECT',
                color: 'text-stone-800 font-bold',
            }
        if (totalFailed > 6)
            return {
                text: 'STABLE PARANOIA / ADVANCED TRAUMA FRAGILITY',
                color: 'text-amber-700 font-bold',
            }
        return {
            text: 'MUNDANE FRAGILITY / FUNCTIONAL UNINITIATED',
            color: 'text-green-700 font-bold',
        }
    }

    const mentalStatus = getMentalStatus()

    return (
        <div
            id="ua-rules-section"
            className="space-y-12 mt-16 border-t-4 border-black pt-12 select-text">
            {/* Chapter Title */}
            <div
                id="ua-rules-header"
                className="border-l-8 border-black pl-6 py-4 select-text">
                <h2
                    id="ua-rules-num"
                    className="font-mono text-sm tracking-widest text-stone-600 font-bold uppercase select-text">
                    CHAPTER THREE & FOUR // GAME MECHANICS (PAGES 42-58)
                </h2>
                <h3
                    id="ua-rules-title"
                    className="font-serif text-4xl md:text-5xl font-black text-black tracking-tight uppercase select-text">
                    Magick & Reality Rules
                </h3>
                <p className="font-mono text-xs text-stone-500 mt-2 uppercase select-text">
                    Core directives for resolving physical challenges and
                    psychiatric stress exposure.
                </p>
            </div>

            <div
                id="ua-rules-container"
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start select-text">
                {/* Left Column: Rules & Static Outcomes Reference Sheet */}
                <div
                    id="ua-mechanics-panel"
                    className="lg:col-span-5 space-y-6 select-text">
                    <div className="border-2 border-black bg-stone-100 p-4 font-mono text-xs uppercase tracking-wider font-bold select-text">
                        RESOLVING ACTIONS // THE d100 MECHANICS
                    </div>

                    <div id="ua-rules-list" className="space-y-6 select-text">
                        {CORE_RULES.map((rule, idx) => {
                            // Map to original TOC page references
                            const pageRefs = [42, 44, 46, 50]
                            const pageNum = pageRefs[idx] || 42

                            return (
                                <div
                                    id={`rule-item-${idx}`}
                                    key={idx}
                                    className="border border-stone-300 p-6 bg-white space-y-2 relative shadow-sm select-text">
                                    <span className="absolute top-4 right-4 font-mono text-[10px] text-stone-400 font-bold select-text">
                                        REF: p. {pageNum}
                                    </span>

                                    <h4 className="font-mono text-xs font-bold text-black uppercase tracking-wider select-text">
                                        {rule.title}
                                    </h4>
                                    <p className="font-serif text-sm text-stone-800 leading-relaxed select-text">
                                        {rule.description}
                                    </p>
                                </div>
                            )
                        })}
                    </div>

                    {/* Typewriter text on flip-flops */}
                    <div className="border border-dashed border-stone-500 p-4 font-mono text-xs text-stone-700 bg-amber-50/50 space-y-2 select-text">
                        <span className="font-bold text-black block select-text">
                            [!] TECHNICAL COMPENDIUM MEMO:
                        </span>
                        <p className="leading-normal select-text">
                            A **Flip-Flop** is a critical player resource. When
                            utilizing your Obsession skill or spending a
                            Magickal Charge, you can swap the tens and ones
                            digit of your percentile roll to turn an outstanding
                            failure into a miraculous success.
                        </p>
                    </div>

                    {/* Static Outcomes Sheet */}
                    <div
                        id="ua-static-reference-panel"
                        className="border-2 border-black bg-[#faf9f5] p-5 space-y-4 shadow-md select-text">
                        <div className="border-b border-black pb-2 flex justify-between items-center font-mono text-xs font-bold select-text">
                            <span>
                                PROSELYTING SCHEMATIC // PERCENTILE OUTCOMES
                            </span>
                            <span className="text-stone-500 uppercase select-text">
                                STATIC MANUAL REF
                            </span>
                        </div>

                        <div className="font-mono text-[11px] space-y-3 divide-y divide-stone-200 select-text">
                            <div className="pb-2 select-text">
                                <span className="font-bold text-black select-text">
                                    01 // CRITICAL SUCCESS
                                </span>
                                <p className="text-stone-600 mt-1 select-text">
                                    Absolute breakthrough. The best possible
                                    scenario occurs. Reality bends in your
                                    favor.
                                </p>
                            </div>
                            <div className="py-2 select-text">
                                <span className="font-bold text-black select-text">
                                    DOUBLES UNDER RATING // MATCHED SUCCESS
                                </span>
                                <p className="text-stone-600 mt-1 select-text">
                                    Rolling matches (e.g., 22, 33) equal to or
                                    under your skill level. Triggers secondary
                                    beneficial cherries.
                                </p>
                            </div>
                            <div className="py-2 select-text">
                                <span className="font-bold text-black select-text">
                                    ROLL EQUAL/UNDER RATING // STANDARD SUCCESS
                                </span>
                                <p className="text-stone-600 mt-1 select-text">
                                    Basic success. You achieve your stated
                                    objective within normal limits.
                                </p>
                            </div>
                            <div className="py-2 select-text">
                                <span className="font-bold text-black select-text">
                                    ROLL OVER RATING // STANDARD FAILURE
                                </span>
                                <p className="text-stone-600 mt-1 select-text">
                                    Basic failure. Your attempt fails and
                                    results in complications or delays.
                                </p>
                            </div>
                            <div className="py-2 select-text">
                                <span className="font-bold text-red-700 select-text">
                                    DOUBLES OVER RATING // MATCHED FAILURE
                                </span>
                                <p className="text-stone-600 mt-1 select-text">
                                    Rolling matches over your skill level.
                                    Triggers a mandatory stress check or severe
                                    setback.
                                </p>
                            </div>
                            <div className="pt-2 select-text">
                                <span className="font-bold x:text-red-700 text-red-950 select-text">
                                    100 // CRITICAL FAILURE (FUMBLE)
                                </span>
                                <p className="text-stone-600 mt-1 select-text">
                                    Disaster. The worst possible outcome occurs,
                                    breaking equipment or harming allies.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: Static Stress Shock Gauges */}
                <div
                    id="ua-shock-gauges-report"
                    className="lg:col-span-7 border-2 border-black bg-white p-6 md:p-8 space-y-8 shadow-md select-text">
                    {/* Diagnostic Header */}
                    <div className="border-b-2 border-black pb-4 text-center relative select-text">
                        <span className="font-mono text-[9px] uppercase font-bold tracking-widest text-stone-500 block select-text">
                            DIAGNOSTIC ARCHIVE // SPECIAL DOSSIER #UA-PSY-500
                        </span>
                        <h4 className="font-serif text-xl font-bold text-black uppercase tracking-tight mt-1 select-text">
                            THE SHOCK GAUGE DIAGNOSTIC
                        </h4>
                        <span className="font-mono text-xs text-red-700 font-bold uppercase mt-1 block select-text">
                            STATUS: STRESS RECORD STATIC DEEP FILE (p. 50-58)
                        </span>
                    </div>

                    {/* Description of gauges */}
                    <p className="font-sans text-xs text-stone-600 leading-relaxed select-text">
                        These tracks measure pre-recorded psychological trauma.
                        Checked <strong>Hardened (H)</strong> slots represent
                        emotional numbing on that axis. Checked{' '}
                        <strong>Failed (F)</strong> slots indicate mental breaks
                        leading to permanent neurosis.
                    </p>

                    {/* State Indicator */}
                    <div className="border border-stone-300 p-3 bg-stone-50 font-mono text-xs flex flex-col md:flex-row md:justify-between gap-2 items-center select-text">
                        <span className="text-stone-500 font-bold uppercase text-[10px] select-text">
                            CURRENT EVALUATION:
                        </span>
                        <span className={`${mentalStatus.color} select-text`}>
                            {mentalStatus.text}
                        </span>
                    </div>

                    {/* Axis Tracks */}
                    <div
                        id="ua-shock-gauges-tracks"
                        className="space-y-6 select-text">
                        {SHOCK_GAUGES_LAYOUT.map((gauge, idx) => (
                            <div
                                id={`gauge-axis-${idx}`}
                                key={idx}
                                className="border border-stone-200 p-4 bg-stone-50/50 space-y-4 select-text">
                                {/* Axis Name and Header */}
                                <div className="flex justify-between items-center border-b border-stone-300 pb-2 select-text">
                                    <span className="font-mono text-sm font-black text-black uppercase tracking-wider select-text">
                                        AXIS: {gauge.axis}
                                    </span>
                                    <span className="font-mono text-[9px] text-stone-400 select-text">
                                        DIAGNOSTIC_TRACK_#00{idx + 1}
                                    </span>
                                </div>

                                {/* Grid of Hardened and Failed checkboxes */}
                                <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 select-text">
                                    {/* Hardened Track */}
                                    <div className="select-text">
                                        <span className="font-mono text-[10px] font-bold text-stone-500 block uppercase mb-2 select-text">
                                            HARDENED TRACK (10 NOTCHES)
                                        </span>
                                        <div className="flex flex-wrap gap-1.5 select-text">
                                            {gauge.hardened.map(
                                                (isSet, hIdx) => (
                                                    <div
                                                        id={`gauge-${idx}-hardened-${hIdx}`}
                                                        key={hIdx}
                                                        className={`w-7 h-7 border-2 border-black flex items-center justify-center font-mono text-[11px] font-bold rounded-sm select-text ${
                                                            isSet
                                                                ? 'bg-black text-[#F5F2E9]'
                                                                : 'bg-white text-stone-300'
                                                        }`}>
                                                        {isSet ? 'H' : hIdx + 1}
                                                    </div>
                                                ),
                                            )}
                                        </div>
                                    </div>

                                    {/* Failed Track */}
                                    <div className="select-text">
                                        <span className="font-mono text-[10px] font-bold text-stone-500 block uppercase mb-2 select-text">
                                            FAILED TRACK (5 NOTCHES)
                                        </span>
                                        <div className="flex flex-wrap gap-1.5 select-text">
                                            {gauge.failed.map((isSet, fIdx) => (
                                                <div
                                                    id={`gauge-${idx}-failed-${fIdx}`}
                                                    key={fIdx}
                                                    className={`w-7 h-7 border-2 border-red-700 flex items-center justify-center font-mono text-[11px] font-bold rounded-sm select-text ${
                                                        isSet
                                                            ? 'bg-red-700 text-white'
                                                            : 'bg-white text-stone-300'
                                                    }`}>
                                                    {isSet ? 'F' : fIdx + 1}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Diagnostic Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-6 text-center select-text">
                        <span className="font-mono text-[9px] text-stone-500 uppercase block leading-tight select-text">
                            DIAGNOSTIC METRIC ARCHIVE DEPT // SEER CLINICAL
                            INITIATIVES
                        </span>
                    </div>
                </div>
            </div>
        </div>
    )
}
