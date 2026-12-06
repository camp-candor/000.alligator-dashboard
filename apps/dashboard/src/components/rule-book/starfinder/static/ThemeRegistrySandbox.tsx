import React from 'react'
import { DETAILED_THEMES } from '../characterThemesDetailsData'

export default function ThemeRegistrySandbox() {
    return (
        <div className="border-4 border-double border-black p-4 sm:p-6 bg-[#FAF8F5] shadow-[4px_4px_0px_rgba(0,0,0,1)] flex flex-col gap-6 font-sans">
            {/* Visual Ingress Top Label */}
            <div className="flex flex-col gap-1 border-b-2 border-black pb-3 text-black">
                <span className="text-[#a16207] text-[10px] font-mono font-black tracking-widest uppercase block">
                    DATABASE REGISTER // CHAPTER I PART III
                </span>
                <h3 className="text-xl md:text-2xl font-black text-black uppercase tracking-tight mt-0.5 flex flex-wrap justify-between items-baseline font-sans">
                    <span>STATUTORY THEME REGISTRY INDICES</span>
                    <span className="text-xs font-mono text-neutral-500 font-bold">
                        PAGES 29 - 37
                    </span>
                </h3>
            </div>

            <p className="font-serif text-xs sm:text-sm text-neutral-700 leading-relaxed bg-white border border-black/10 p-4 rounded-sm shadow-sm">
                Explore each of the nine statutory Character Themes as
                transcribed from the Starfinder core rules. Here you can inspect
                their complete mechanical backgrounds, ability adjustments, page
                alignments, and chronological level feature unlocks. Every
                directory is fully unpacked below, requiring no scrolling or
                click selection to view.
            </p>

            {/* Grid containing all 9 themes compiled as flat, fully expanded scrollbar-less components */}
            <div className="flex flex-col gap-10">
                {DETAILED_THEMES.map((theme, tIdx) => (
                    <div
                        key={theme.id}
                        className="border-2 border-black p-5 sm:p-6 bg-white shadow-[4px_4px_0px_rgba(0,0,0,1)] rounded-sm flex flex-col gap-5 relative overflow-hidden">
                        {/* Visual Header Ribbon mimicking Starfinder theme headers */}
                        <div className="border-2 border-[#1e293b] bg-[#0f172a] p-4 text-white rounded-xs relative flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 shadow-md">
                            <div className="absolute top-0 right-0 h-24 w-24 bg-[#1e293b]/30 rounded-full blur-xl pointer-events-none" />

                            <div className="flex flex-col gap-1">
                                <span className="text-[10px] font-mono font-bold tracking-widest text-cyan-400 uppercase">
                                    THEME {tIdx + 1} OF 9 // SYSTEM INDEX REF
                                </span>
                                <h4 className="text-xl sm:text-2xl font-black uppercase tracking-tight flex items-center gap-2">
                                    <span>{theme.name}</span>
                                    <span className="text-xs bg-cyan-500 text-black px-2 py-0.5 rounded-xs font-mono font-bold tracking-wide shrink-0 font-sans">
                                        {theme.abilityAdjustment}
                                    </span>
                                </h4>
                            </div>

                            <div className="flex flex-row sm:flex-col items-start sm:items-end gap-1 shrink-0">
                                <span className="text-[9.5px] font-mono text-cyan-300 uppercase leading-none font-bold mr-1 sm:mr-0 font-sans">
                                    CORE RULEBOOK
                                </span>
                                <span className="text-xs font-mono font-bold bg-[#1e293b] border border-white/15 px-2.5 py-0.5 rounded-sm">
                                    PAGE_REF {theme.pageRef}
                                </span>
                            </div>
                        </div>

                        {/* Intro Text */}
                        <div className="border-l-4 border-cyan-700 bg-cyan-500/5 p-4 rounded-sm">
                            <span className="text-[9px] font-mono font-bold uppercase text-cyan-850 block mb-1">
                                Background Introduction Summary:
                            </span>
                            <p className="font-serif italic text-xs sm:text-sm text-neutral-800 leading-relaxed">
                                {theme.intro}
                            </p>
                        </div>

                        {/* Comprehensive Theme Features Progression */}
                        <div className="flex flex-col gap-4">
                            <span className="text-[10px] font-mono font-semibold text-neutral-500 uppercase tracking-widest block border-b border-black/10 pb-1">
                                PROGRESSIVE STATUTORY CLASS UNLOCKS:
                            </span>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {theme.features.map((feat, idx) => (
                                    <div
                                        key={idx}
                                        className="border-2 border-black p-4 bg-[#FAF8F5] rounded-sm flex flex-col gap-2.5 relative shadow-[1px_1px_0px_rgba(0,0,0,1)]">
                                        {/* Level Badge Column */}
                                        <div className="flex items-center gap-2 border-b border-black/10 pb-2">
                                            <span className="bg-black text-[#F5F2E9] px-2 py-0.5 font-mono text-[9px] font-black rounded-xs tracking-wider uppercase font-sans">
                                                {feat.level} LEVEL
                                            </span>
                                            <span className="text-[9px] font-mono text-neutral-400 font-bold">
                                                UNLOCK CODE
                                            </span>
                                        </div>

                                        {/* Explanatory Content */}
                                        <div className="flex flex-col gap-1.5 flex-1">
                                            <h5 className="font-sans font-black text-xs uppercase tracking-wider text-[#0f172a] flex justify-between items-center">
                                                <span>{feat.name}</span>
                                                <span className="font-mono text-[9px] text-indigo-800 font-black">
                                                    LOG_NODE_0{idx + 1}
                                                </span>
                                            </h5>
                                            <p className="font-serif text-[11px] text-neutral-700 leading-relaxed">
                                                {feat.description}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Graphical Artist Rendering Concept Notes */}
                        {theme.illustrationIdea && (
                            <div className="border-2 border-dashed border-cyan-800/20 bg-cyan-950/5 p-4 rounded-sm mt-1 text-xs">
                                <span className="font-sans font-black text-cyan-950 uppercase tracking-wider block mb-1.5 flex items-center gap-1.5">
                                    <span className="w-2 h-2 rounded-full bg-cyan-600" />
                                    Visual Character Manifest Reference
                                </span>
                                <p className="font-serif italic text-neutral-700 leading-relaxed bg-white/70 p-2.5 border border-black/5 rounded-xs">
                                    <strong>Concept Art Wording Match:</strong>{' '}
                                    "{theme.illustrationIdea}"
                                </p>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    )
}
