import React from 'react'
import {
    SOLDIER_INTRO,
    SOLDIER_PROGRESSION_ROWS,
    SOLDIER_FEATURES,
    SOLDIER_GEAR_BOOSTS,
    SOLDIER_FIGHTING_STYLES,
    SOLDIER_BUILDS,
} from '../soldierDetailsData'

export default function SoldierRegistryRulebook() {
    return (
        <div className="border-4 border-double border-black p-4 sm:p-6 bg-[#FAF8F5] shadow-[4px_4px_0px_rgba(0,0,0,1)] flex flex-col gap-6 font-sans mt-8">
            {/* Visual Header Label */}
            <div className="flex flex-col gap-1 border-b-2 border-black pb-3 text-black">
                <span className="text-[#b45309] text-[10px] font-mono font-black tracking-widest uppercase block">
                    DATABASE REGISTER // CHAPTER IV: CLASSES: SOLDIER
                </span>
                <h3 className="text-xl md:text-2xl font-black text-black uppercase tracking-tight mt-0.5 flex flex-wrap justify-between items-baseline font-sans">
                    <span>STATUTORY SOLDIER CLASS & GEAR INDEX</span>
                    <span className="text-xs font-mono text-neutral-500 font-bold">
                        {SOLDIER_INTRO.pageRef}
                    </span>
                </h3>
            </div>

            {/* Main Intro Text */}
            <div className="font-serif text-xs sm:text-sm text-neutral-700 leading-relaxed bg-white border border-black/10 p-4 rounded-sm shadow-sm flex flex-col gap-3">
                <p className="font-black font-sans uppercase tracking-wider text-black text-xs border-b border-black/5 pb-1 flex items-center justify-between">
                    <span>{SOLDIER_INTRO.title} INTRODUCTION</span>
                    <span className="font-mono text-[9px] text-[#b45309]">
                        SYS_INDEX_06
                    </span>
                </p>
                <p className="italic text-neutral-800 leading-relaxed font-serif">
                    {SOLDIER_INTRO.introText}
                </p>
            </div>

            {/* Class Statistics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Vital stats card */}
                <div className="border border-black p-4 bg-white rounded-sm flex flex-col gap-3 shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                    <span className="font-sans font-black text-xs uppercase tracking-wider text-[#0f172a] border-b border-black/10 pb-1">
                        VITALITY & RESOURCE METRICS
                    </span>
                    <div className="grid grid-cols-2 gap-3 text-xs leading-relaxed">
                        <div className="bg-neutral-50 p-2 rounded-xs border border-black/5">
                            <span className="font-mono text-[9px] text-neutral-400 block font-bold">
                                STAMINA POINTS
                            </span>
                            <span className="font-sans font-black text-slate-900 text-[11px]">
                                {SOLDIER_INTRO.staminaPoints}
                            </span>
                        </div>
                        <div className="bg-neutral-50 p-2 rounded-xs border border-black/5">
                            <span className="font-mono text-[9px] text-neutral-400 block font-bold">
                                HIT POINTS
                            </span>
                            <span className="font-sans font-black text-slate-900 text-[11px]">
                                {SOLDIER_INTRO.hitPoints}
                            </span>
                        </div>
                    </div>

                    <div className="bg-[#FAF8F5] p-2.5 rounded-xs border border-black/5 text-xs">
                        <span className="font-mono text-[9px] text-[#b45309] block font-black uppercase mb-0.5">
                            {SOLDIER_INTRO.keyAbilityScore.title}
                        </span>
                        <p className="font-serif text-[11px] text-neutral-700 leading-relaxed">
                            {SOLDIER_INTRO.keyAbilityScore.text}
                        </p>
                    </div>

                    <div className="bg-neutral-50 p-2.5 rounded-xs border border-black/5 text-xs">
                        <span className="font-mono text-[9px] text-neutral-400 block font-black uppercase mb-1">
                            {SOLDIER_INTRO.classSkills.ranksText}
                        </span>
                        <div className="flex flex-wrap gap-1">
                            {SOLDIER_INTRO.classSkills.skillsList.map(
                                (skill, sIdx) => (
                                    <span
                                        key={sIdx}
                                        className="bg-white border border-black/10 px-2 py-0.5 rounded-xs font-mono text-[9px] font-bold text-neutral-800">
                                        {skill.name} ({skill.attribute})
                                    </span>
                                ),
                            )}
                        </div>
                    </div>
                </div>

                {/* Proficiencies card */}
                <div className="border border-black p-4 bg-white rounded-sm flex flex-col gap-3 shadow-[2px_2px_0px_rgba(0,0,0,1)] text-xs">
                    <span className="font-sans font-black text-xs uppercase tracking-wider text-[#0f172a] border-b border-black/10 pb-1">
                        COMBAT PROFICIENCIES & ARMAMENTS
                    </span>

                    <div className="flex flex-col gap-1 bg-amber-50/20 p-2.5 border border-amber-100 rounded-xs">
                        <span className="font-mono text-[9px] text-[#b45309] block font-black uppercase">
                            {SOLDIER_INTRO.proficiencies.armor.label}
                        </span>
                        <p className="font-serif text-[11px] text-neutral-700">
                            {SOLDIER_INTRO.proficiencies.armor.text}
                        </p>
                    </div>

                    <div className="flex flex-col gap-1 bg-amber-50/20 p-2.5 border border-amber-100 rounded-xs">
                        <span className="font-mono text-[9px] text-[#b45309] block font-black uppercase">
                            {SOLDIER_INTRO.proficiencies.weapon.label}
                        </span>
                        <p className="font-serif text-[11px] text-neutral-700">
                            {SOLDIER_INTRO.proficiencies.weapon.text}
                        </p>
                    </div>

                    <div className="border border-black/5 p-2.5 rounded-xs bg-[#FAF8F5] leading-relaxed text-[11px] text-neutral-600 font-serif">
                        <span className="font-mono text-[9px] text-neutral-400 block font-black uppercase mb-0.5">
                            TACTICAL BRIEFING
                        </span>
                        A soldier excels at utilizing every range of force.
                        Whether initiating bullet storms from sniper nests or
                        utilizing shockwaves in close-proximity melee, their
                        martial flexibility is unmatched.
                    </div>
                </div>
            </div>

            {/* Soldier Progression Table 4-9 */}
            <div className="flex flex-col gap-3">
                <span className="font-sans font-black text-xs uppercase tracking-wider text-[#0f172a] block border-b border-black/15 pb-1">
                    TABLE 4-9: SOLDIER PROGRESSION SHEET
                </span>
                <div className="border border-black rounded-sm shadow-xs overflow-x-auto bg-white">
                    <table className="w-full text-[11px] font-mono border-collapse minimum-w-[600px]">
                        <thead>
                            <tr className="bg-slate-900 text-white border-b border-black">
                                <th className="p-2 text-left font-black uppercase tracking-wider border-r border-[#1e293b]/30">
                                    Level
                                </th>
                                <th className="p-2 text-left font-black uppercase tracking-wider border-r border-[#1e293b]/30">
                                    Base Attack Bonus
                                </th>
                                <th className="p-2 text-left font-black uppercase tracking-wider border-r border-[#1e293b]/30">
                                    Fort Save
                                </th>
                                <th className="p-2 text-left font-black uppercase tracking-wider border-r border-[#1e293b]/30">
                                    Ref Save
                                </th>
                                <th className="p-2 text-left font-black uppercase tracking-wider border-r border-[#1e293b]/30">
                                    Will Save
                                </th>
                                <th className="p-2 text-left font-black uppercase tracking-wider">
                                    Class Features
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {SOLDIER_PROGRESSION_ROWS.map((row, idx) => (
                                <tr
                                    key={idx}
                                    className={`${idx % 2 === 0 ? 'bg-white' : 'bg-[#FAF8F5]'} border-b border-black/10 hover:bg-amber-50/20`}>
                                    <td className="p-2 border-r border-black/10 font-black text-[#b45309]">
                                        {row.level}
                                    </td>
                                    <td className="p-2 border-r border-black/10 font-bold">
                                        {row.bab}
                                    </td>
                                    <td className="p-2 border-r border-black/10 text-emerald-800 font-black">
                                        {row.fort}
                                    </td>
                                    <td className="p-2 border-r border-black/10 text-indigo-800 font-black">
                                        {row.ref}
                                    </td>
                                    <td className="p-2 border-r border-black/10 text-purple-800 font-black">
                                        {row.will}
                                    </td>
                                    <td className="p-2 font-sans text-neutral-800 text-[11px]">
                                        {row.features}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Core Features */}
            <div className="flex flex-col gap-3">
                <span className="font-sans font-black text-xs uppercase tracking-wider text-[#0f172a] block border-b border-black/15 pb-1">
                    STATUTORY CLASS FEATURES DEFINITIONS
                </span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.entries(SOLDIER_FEATURES).map(([key, value]) => (
                        <div
                            key={key}
                            className="border border-black p-4 bg-white rounded-sm flex flex-col gap-2 shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                            <div className="flex justify-between items-baseline border-b border-black/10 pb-1">
                                <h5 className="font-sans font-black text-xs uppercase tracking-wider text-amber-950 flex gap-1 items-center">
                                    <span>*</span>
                                    <span>{value.title}</span>
                                    {'type' in value && (
                                        <span className="font-mono text-[9px] text-neutral-400 font-normal">
                                            ({(value as { type?: string }).type}
                                            )
                                        </span>
                                    )}
                                </h5>
                                <span className="font-mono text-[9px] text-[#b45309] font-black">
                                    {value.level}
                                </span>
                            </div>
                            <p className="font-serif text-[11px] text-neutral-700 leading-relaxed whitespace-pre-wrap">
                                {value.text}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Gear Boosts Comprehensive Directory */}
            <div className="flex flex-col gap-4 mt-4">
                <div className="border-[#b45309] border-l-4 bg-[#b45309]/5 p-3 flex flex-wrap justify-between items-baseline">
                    <span className="font-sans font-black text-base uppercase tracking-wider text-amber-950">
                        COMPREHENSIVE GEAR BOOST MEMBERSHIP
                    </span>
                    <span className="font-mono text-[9px] text-[#b45309] font-bold">
                        ALL MINING DATA // PAGES 111-112
                    </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {SOLDIER_GEAR_BOOSTS.map((boost, idx) => (
                        <div
                            key={idx}
                            className="border border-black p-3.5 bg-white rounded-sm flex flex-col gap-2 shadow-[2px_2px_0px_rgba(0,0,0,1)] text-xs">
                            <div className="flex justify-between items-start gap-2 border-b border-black/15 pb-1">
                                <h6 className="font-sans font-black text-neutral-900 uppercase flex items-center gap-1">
                                    <span></span>
                                    <span>{boost.name}</span>
                                    <span className="text-[9px] text-neutral-500 font-mono italic">
                                        ({boost.type})
                                    </span>
                                </h6>
                                <span className="font-mono text-[8.5px] bg-[#b45309]/15 text-[#b45309] font-black px-1.5 py-0.2 rounded-xs shrink-0">
                                    {boost.level}
                                </span>
                            </div>
                            <p className="font-serif text-[11px] text-neutral-600 leading-relaxed whitespace-pre-wrap">
                                {boost.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Comprehensive Fighting Styles Directory (with completely extracted techniques) */}
            <div className="flex flex-col gap-4 mt-4">
                <div className="border-[#b45309] border-l-4 bg-slate-900 text-white p-3 flex flex-wrap justify-between items-baseline rounded-sm">
                    <span className="font-sans font-black text-base uppercase tracking-wider">
                        COMPREHENSIVE FIGHTING STYLES REGISTRY
                    </span>
                    <span className="font-mono text-[9px] text-amber-400 font-bold">
                        ALL SKILL PATHWAYS // PAGES 112-115
                    </span>
                </div>

                <div className="flex flex-col gap-6">
                    {SOLDIER_FIGHTING_STYLES.map((style, sIdx) => (
                        <div
                            key={sIdx}
                            className="border border-black/15 p-4 bg-white rounded-sm flex flex-col gap-4">
                            <div className="border-b-2 border-black pb-2">
                                <h4 className="font-sans font-black text-base text-amber-950 uppercase flex items-center gap-2">
                                    <span>[X]</span>
                                    <span>{style.name} Fighting Style</span>
                                </h4>
                                <p className="font-serif text-[11.5px] text-neutral-600 italic mt-1 leading-relaxed">
                                    {style.description}
                                </p>
                            </div>

                            {/* Grid of techniques */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {style.techniques.map((tech, tIdx) => (
                                    <div
                                        key={tIdx}
                                        className="bg-[#FAF8F5] border border-black/10 p-3 rounded-xs flex flex-col gap-2">
                                        <div className="flex justify-between items-baseline border-b border-black/5 pb-1">
                                            <span className="font-sans font-black text-xs text-[#0f172a] uppercase flex gap-1 items-center">
                                                <span></span>
                                                <span>{tech.name}</span>
                                                <span className="font-mono text-[9px] text-neutral-400 uppercase font-normal">
                                                    ({tech.type})
                                                </span>
                                            </span>
                                            <span className="font-mono text-[9px] font-black text-[#b45309] uppercase">
                                                {tech.level}
                                            </span>
                                        </div>
                                        <p className="font-serif text-[11px] text-neutral-600 leading-relaxed">
                                            {tech.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Tactical Builds */}
            <div className="flex flex-col gap-3 mt-4">
                <div className="border-[#b45309] border-l-4 bg-slate-800 text-white p-3.5 flex flex-wrap justify-between items-baseline rounded-tr-sm rounded-br-sm">
                    <span className="font-sans font-black text-sm uppercase tracking-wider">
                        SOLDIER SUGGESTED ARCHETYPE BUILDS
                    </span>
                    <span className="font-mono text-[9px] text-amber-300 font-bold uppercase">
                        TACTICAL ROSTER CREATIONS
                    </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {SOLDIER_BUILDS.map((build, idx) => (
                        <div
                            key={idx}
                            className="border-2 border-black p-4 bg-white rounded-sm flex flex-col gap-3 shadow-[3px_3px_0px_rgba(0,0,0,1)] text-xs">
                            <div className="flex justify-between items-baseline border-b border-black/10 pb-1">
                                <h6 className="font-sans font-black text-lg text-slate-900 uppercase">
                                    {build.name}
                                </h6>
                                <span className="font-mono text-[9.5px] text-[#b45309] font-bold uppercase px-2 py-0.2 bg-amber-50 rounded-sm">
                                    Theme: {build.theme}
                                </span>
                            </div>

                            <div className="flex flex-col gap-2 font-serif text-neutral-700 text-[11px] leading-relaxed">
                                <p className="italic text-neutral-600 border-l-2 border-amber-300 pl-2">
                                    &ldquo;{build.bio}&rdquo;
                                </p>

                                <p className="border-t border-black/5 pt-1">
                                    <strong>Ability Configuration:</strong>{' '}
                                    {build.abilityScores}
                                </p>

                                <p>
                                    <strong>Fighting Style Option:</strong>{' '}
                                    <code className="font-mono bg-amber-50/50 text-[#b45309] px-1 font-bold">
                                        {build.style}
                                    </code>
                                </p>

                                <div className="border-t border-black/5 pt-2 flex flex-col gap-1 inline-flex">
                                    <span className="font-sans font-black text-[9px] text-slate-800 block uppercase">
                                        GEAR BOOSTS RECOMMENDATION:
                                    </span>
                                    <div className="flex flex-wrap gap-1 mt-0.5">
                                        {build.boosts.map((boost, bIdx) => (
                                            <span
                                                key={bIdx}
                                                className="bg-amber-50 text-[#b45309] border border-[#b45309]/15 px-2 py-0.5 rounded-sm font-mono text-[8.5px] font-bold">
                                                {boost}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="border-t border-black/5 pt-2 flex flex-col gap-1.5">
                                    <span className="font-sans font-black text-[9px] text-slate-800 block uppercase">
                                        RECOMMENDED COMBAT FEATS:
                                    </span>
                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-1">
                                        {build.feats.map((feat, fIdx) => (
                                            <div
                                                key={fIdx}
                                                className="bg-[#FAF8F5] border border-black/10 p-1.5 rounded-xs text-center flex items-center justify-center font-sans font-medium text-[9px] leading-tight">
                                                {feat}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="border-t border-black/5 pt-2 flex flex-col gap-1">
                                    <span className="font-sans font-black text-[9px] text-slate-800 block uppercase">
                                        CORE FOCUS SKILLS:
                                    </span>
                                    <div className="flex flex-wrap gap-1 mt-0.5">
                                        {build.skills.map((skill, sIdx) => (
                                            <span
                                                key={sIdx}
                                                className="bg-slate-100 text-slate-800 border border-slate-350 px-1.5 py-0.5 rounded-sm font-mono text-[8.5px]">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
