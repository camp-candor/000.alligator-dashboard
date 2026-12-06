import React from 'react'
import {
    ARCHETYPE_CORE_RULES,
    ALTERED_CLASS_FEATURES_ALL,
    PHRENIC_ADEPT_ARCHETYPE,
    STARFINDER_FORERUNNER_ARCHETYPE,
} from '../archetypesDetailsData'

export default function ArchetypesCompendiumRulebook() {
    return (
        <div className="border-4 border-double border-black p-4 sm:p-6 bg-[#FAF8F5] shadow-[4px_4px_0px_rgba(0,0,0,1)] flex flex-col gap-6 font-sans mt-8 text-black">
            {/* ================= HEADER SECTION ================= */}
            <div className="flex flex-col gap-1 border-b-2 border-black pb-3 text-black">
                <span className="text-indigo-800 text-[10px] font-mono font-black tracking-widest uppercase block">
                    DATABASE REGISTER // CHAPTER VI: ARCHETYPES & ALTERNATE
                    CLASS FEATURES
                </span>
                <h3 className="text-xl md:text-2xl font-black text-black uppercase tracking-tight mt-0.5 flex flex-wrap justify-between items-baseline">
                    <span>STATUTORY ARCHETYPES REGISTER & REPLACEMENTS</span>
                    <span className="text-xs font-mono text-neutral-500 font-bold">
                        PAGES 126 - 129
                    </span>
                </h3>
            </div>

            {/* ================= ARCHETYPE CORE RULES DISCUSSION ================= */}
            <div className="border border-black p-5 bg-white rounded-sm shadow-[2px_2px_0px_rgba(0,0,0,1)] flex flex-col gap-4">
                <h4 className="text-sm font-sans font-black text-black uppercase tracking-tight pb-1 border-b border-black">
                    {ARCHETYPE_CORE_RULES.title.toUpperCase()} PROTOCOLS
                </h4>
                <p className="font-serif italic text-sm text-neutral-850 leading-relaxed bg-[#eae6db]/30 p-3 rounded-xs border-l-2 border-black">
                    {ARCHETYPE_CORE_RULES.intro}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-1 font-serif text-xs md:text-sm text-neutral-700 leading-relaxed">
                    <div className="flex flex-col gap-1.5">
                        <strong className="font-sans font-black text-xs text-slate-900 block uppercase tracking-wide">
                            Gaining an Archetype
                        </strong>
                        <p>{ARCHETYPE_CORE_RULES.gainingArchetype}</p>
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <strong className="font-sans font-black text-xs text-slate-900 block uppercase tracking-wide">
                            Alternate Class Features replacement
                        </strong>
                        <p>{ARCHETYPE_CORE_RULES.alternateClassFeatures}</p>
                    </div>
                </div>
            </div>

            {/* ================= CLASS ALTERATION MATRIX ================= */}
            <h4 className="text-sm font-sans font-black text-black uppercase tracking-tight pb-1 mt-4 border-b border-black flex justify-between items-baseline">
                <span>ALTERED OR REPLACED CLASS FEATURES BY LEVEL TRIGGER</span>
                <span className="text-[10px] font-mono font-normal text-neutral-400">
                    PAGES 127
                </span>
            </h4>

            <div className="border-2 border-black overflow-x-auto">
                <table className="w-full text-xs font-mono border-collapse text-left bg-white">
                    <thead>
                        <tr className="bg-neutral-900 text-white font-bold uppercase">
                            <th className="p-2.5 border-r border-neutral-800 w-1/4">
                                Class Name
                            </th>
                            <th className="p-2.5 border-r border-neutral-800 w-1/4 text-center">
                                Level of Replacement
                            </th>
                            <th className="p-2.5 w-2/4">
                                Standard Features Replaced / Shuffled
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-black/10">
                        {ALTERED_CLASS_FEATURES_ALL.map((row, idx) => (
                            <tr
                                key={idx}
                                className="hover:bg-neutral-50 font-sans text-xs">
                                <td className="p-2.5 border-r border-black/10 font-bold font-mono text-neutral-950 flex items-center gap-1.5 uppercase text-[11px]">
                                    <span className="h-2 w-2 rounded-full bg-indigo-900"></span>
                                    <span>{row.className}</span>
                                </td>
                                <td className="p-2.5 border-r border-black/10 text-center font-mono text-[10.5px] font-bold text-[#b45309]">
                                    {row.levelTrigger}
                                </td>
                                <td className="p-2.5 text-neutral-700 leading-relaxed font-serif text-[11px]">
                                    {row.replacesText}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* ================= TARGET ARCHETYPE 1: PHRENIC ADEPT ================= */}
            <div className="border-2 border-black p-5 bg-white rounded-sm shadow-[3px_3px_0px_rgba(0,0,0,1)] flex flex-col gap-4 mt-4">
                <div className="flex justify-between items-baseline border-b-2 border-black pb-2">
                    <h4 className="text-base font-sans font-black text-black uppercase flex items-center gap-2">
                        <span className="bg-black text-white px-2 py-0.5 font-mono text-[10px]">
                            ARCH_REF_01
                        </span>
                        <span>
                            {PHRENIC_ADEPT_ARCHETYPE.name.toUpperCase()}{' '}
                            ARCHETYPE
                        </span>
                    </h4>
                    <span className="font-mono text-xs font-bold text-neutral-500 bg-[#eae6db] px-2 rounded-xs border border-neutral-300">
                        {PHRENIC_ADEPT_ARCHETYPE.pageRef}
                    </span>
                </div>

                <p className="font-serif italic text-xs md:text-sm text-neutral-800 leading-relaxed bg-[#f1f5f9]/40 border-l-2 border-indigo-700 p-3">
                    "{PHRENIC_ADEPT_ARCHETYPE.description}"
                </p>

                <h5 className="font-sans font-black text-xs text-slate-900 uppercase tracking-widest mt-2">
                    ALTERNATE CLASS FEATURE PROGRESSION SCHEMA
                </h5>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {PHRENIC_ADEPT_ARCHETYPE.alternateFeatures.map(
                        (feat, idx) => (
                            <div
                                key={idx}
                                className="border border-neutral-350 p-4 bg-[#FAF8F5] rounded-sm flex flex-col gap-2 shadow-xs text-xs">
                                <span className="font-mono text-[9px] text-[#b45309] font-black uppercase tracking-widest block border-b border-black/5 pb-1">
                                    Trigger Level: {feat.level}
                                </span>
                                <h6 className="font-sans font-black text-xs text-indigo-950 uppercase mt-0.5">
                                    {feat.name}
                                </h6>
                                <p className="font-serif text-neutral-700 leading-relaxed text-[11px]">
                                    {feat.text}
                                </p>
                            </div>
                        ),
                    )}
                </div>
            </div>

            {/* ================= TARGET ARCHETYPE 2: PRIMAL MAMA FORERUNNER ================= */}
            <div className="border-2 border-black p-5 bg-white rounded-sm shadow-[3px_3px_0px_rgba(0,0,0,1)] flex flex-col gap-4 mt-4">
                <div className="flex justify-between items-baseline border-b-2 border-black pb-2">
                    <h4 className="text-base font-sans font-black text-black uppercase flex items-center gap-2">
                        <span className="bg-black text-white px-2 py-0.5 font-mono text-[10px]">
                            ARCH_REF_02
                        </span>
                        <span>
                            {STARFINDER_FORERUNNER_ARCHETYPE.name.toUpperCase()}{' '}
                            ARCHETYPE
                        </span>
                    </h4>
                    <span className="font-mono text-xs font-bold text-neutral-500 bg-[#eae6db] px-2 rounded-xs border border-neutral-300">
                        {STARFINDER_FORERUNNER_ARCHETYPE.pageRef}
                    </span>
                </div>

                <p className="font-serif italic text-xs md:text-sm text-neutral-800 leading-relaxed bg-[#f1f5f9]/40 border-l-2 border-green-700 p-3">
                    "{STARFINDER_FORERUNNER_ARCHETYPE.description}"
                </p>

                <h5 className="font-sans font-black text-xs text-slate-900 uppercase tracking-widest mt-2">
                    ALTERNATE CLASS FEATURE PROGRESSION SCHEMA
                </h5>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {STARFINDER_FORERUNNER_ARCHETYPE.alternateFeatures.map(
                        (feat, idx) => (
                            <div
                                key={idx}
                                className="border border-neutral-350 p-4 bg-[#FAF8F5] rounded-sm flex flex-col gap-2 shadow-xs text-xs">
                                <span className="font-mono text-[9px] text-green-800 font-black uppercase tracking-widest block border-b border-black/5 pb-1 row-span-1">
                                    Trigger Level: {feat.level}
                                </span>
                                <h6 className="font-sans font-black text-xs text-slate-950 uppercase mt-0.5">
                                    {feat.name}
                                </h6>
                                <p className="font-serif text-neutral-700 leading-relaxed text-[11px]">
                                    {feat.text}
                                </p>
                            </div>
                        ),
                    )}
                </div>
            </div>
        </div>
    )
}
