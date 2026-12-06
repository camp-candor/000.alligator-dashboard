import React from 'react'
import {
    TECHNOMANCER_INTRO,
    TECHNOMANCER_PROGRESSION_ROWS,
    BONUS_SPELLS_ROWS,
    SPELLS_KNOWN_ROWS,
    TECHNOMANCER_FEATURES,
    TECHNOMANCER_MAGIC_HACKS,
    TECHNOMANCER_BUILDS,
} from '../technomancerDetailsData'

export default function TechnomancerRegistryRulebook() {
    const hackLevels = [
        '2nd Level',
        '5th Level',
        '8th Level',
        '11th Level',
        '14th Level',
    ]

    return (
        <div className="border-4 border-double border-black p-4 sm:p-6 bg-[#FAF8F5] shadow-[4px_4px_0px_rgba(0,0,0,1)] flex flex-col gap-6 font-sans mt-8">
            {/* Visual Header Label */}
            <div className="flex flex-col gap-1 border-b-2 border-black pb-3 text-black">
                <span className="text-indigo-700 text-[10px] font-mono font-black tracking-widest uppercase block">
                    DATABASE REGISTER // CHAPTER IV: CLASSES: TECHNOMANCER
                </span>
                <h3 className="text-xl md:text-2xl font-black text-black uppercase tracking-tight mt-0.5 flex flex-wrap justify-between items-baseline font-sans">
                    <span>STATUTORY TECHNOMANCER COMPENDIUM & HACKS</span>
                    <span className="text-xs font-mono text-neutral-500 font-bold">
                        {TECHNOMANCER_INTRO.pageRef}
                    </span>
                </h3>
            </div>

            {/* Main Intro Text */}
            <div className="font-serif text-xs sm:text-sm text-neutral-700 leading-relaxed bg-white border border-black/10 p-4 rounded-sm shadow-sm flex flex-col gap-3">
                <p className="font-black font-sans uppercase tracking-wider text-black text-xs border-b border-black/5 pb-1 flex items-center justify-between">
                    <span>{TECHNOMANCER_INTRO.title} INTRODUCTION</span>
                    <span className="font-mono text-[9px] text-[#4f46e5]">
                        SYS_INDEX_07
                    </span>
                </p>
                <p className="italic text-neutral-800 leading-relaxed font-serif">
                    {TECHNOMANCER_INTRO.introText}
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
                                {TECHNOMANCER_INTRO.staminaPoints}
                            </span>
                        </div>
                        <div className="bg-neutral-50 p-2 rounded-xs border border-black/5">
                            <span className="font-mono text-[9px] text-neutral-400 block font-bold">
                                HIT POINTS
                            </span>
                            <span className="font-sans font-black text-slate-900 text-[11px]">
                                {TECHNOMANCER_INTRO.hitPoints}
                            </span>
                        </div>
                    </div>

                    <div className="bg-[#FAF8F5] p-2.5 rounded-xs border border-black/5 text-xs">
                        <span className="font-mono text-[9px] text-[#4f46e5] block font-black uppercase mb-0.5">
                            {TECHNOMANCER_INTRO.keyAbilityScore.title}
                        </span>
                        <p className="font-serif text-[11px] text-neutral-700 leading-relaxed">
                            {TECHNOMANCER_INTRO.keyAbilityScore.text}
                        </p>
                    </div>

                    <div className="bg-neutral-50 p-2.5 rounded-xs border border-black/5 text-xs">
                        <span className="font-mono text-[9px] text-neutral-400 block font-black uppercase mb-1">
                            {TECHNOMANCER_INTRO.classSkills.ranksText}
                        </span>
                        <div className="flex flex-wrap gap-1">
                            {TECHNOMANCER_INTRO.classSkills.skillsList.map(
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

                {/* Proficiencies and tactical usage card */}
                <div className="border border-black p-4 bg-white rounded-sm flex flex-col gap-3 shadow-[2px_2px_0px_rgba(0,0,0,1)] text-xs">
                    <span className="font-sans font-black text-xs uppercase tracking-wider text-[#0f172a] border-b border-black/10 pb-1">
                        COMBAT PROFICIENCIES & WEAPONIZED ATTUNEMENTS
                    </span>

                    <div className="flex flex-col gap-1 bg-indigo-50/25 p-2 rounded-xs border border-indigo-100">
                        <span className="font-mono text-[9px] text-[#4f46e5] block font-black uppercase">
                            {TECHNOMANCER_INTRO.proficiencies.armor.label}
                        </span>
                        <p className="font-serif text-[11px] text-neutral-700">
                            {TECHNOMANCER_INTRO.proficiencies.armor.text}
                        </p>
                    </div>

                    <div className="flex flex-col gap-1 bg-indigo-50/25 p-2 rounded-xs border border-indigo-100">
                        <span className="font-mono text-[9px] text-[#4f46e5] block font-black uppercase">
                            {TECHNOMANCER_INTRO.proficiencies.weapon.label}
                        </span>
                        <p className="font-serif text-[11px] text-neutral-700">
                            {TECHNOMANCER_INTRO.proficiencies.weapon.text}
                        </p>
                    </div>

                    <div className="border border-black/5 p-2.5 rounded-xs bg-[#FAF8F5] leading-relaxed text-[11px] text-neutral-600 font-serif">
                        <span className="font-mono text-[9px] text-neutral-400 block font-black uppercase mb-0.5">
                            TACTICAL SYNERGY
                        </span>
                        By wiring cybernetics directly to mystical channels,
                        technomancers manipulate both standard weapons and
                        magical spells to adapt on the fly, hacking the physical
                        universe with computer precision.
                    </div>
                </div>
            </div>

            {/* Technomancer Progression Table 4-10 */}
            <div className="flex flex-col gap-3">
                <span className="font-sans font-black text-xs uppercase tracking-wider text-[#0f172a] block border-b border-black/15 pb-1">
                    TABLE 4-10: TECHNOMANCER PROGRESSION SHEET & SPELLS PER DAY
                </span>
                <div className="border border-black rounded-sm shadow-xs overflow-x-auto bg-white select-none">
                    <table className="w-full text-[11px] font-mono border-collapse minimum-w-[800px]">
                        <thead>
                            <tr className="bg-slate-900 text-white border-b border-black">
                                <th className="p-2 text-left font-black uppercase tracking-wider border-r border-[#1e293b]/30">
                                    Level
                                </th>
                                <th className="p-2 text-left font-black uppercase tracking-wider border-r border-[#1e293b]/30">
                                    BAB
                                </th>
                                <th className="p-2 text-left font-black uppercase tracking-wider border-r border-[#1e293b]/30">
                                    Fort
                                </th>
                                <th className="p-2 text-left font-black uppercase tracking-wider border-r border-[#1e293b]/30">
                                    Ref
                                </th>
                                <th className="p-2 text-left font-black uppercase tracking-wider border-r border-[#1e293b]/30">
                                    Will
                                </th>
                                <th className="p-2 text-left font-black uppercase tracking-wider border-r border-[#1e293b]/30">
                                    Class Features
                                </th>
                                <th
                                    className="p-2 text-center font-black uppercase tracking-wider"
                                    colSpan={6}>
                                    Spells Per Day (By Spell Level)
                                    <div className="grid grid-cols-6 text-[9px] mt-1 border-t border-white/20 pt-1">
                                        <span>1st</span>
                                        <span>2nd</span>
                                        <span>3rd</span>
                                        <span>4th</span>
                                        <span>5th</span>
                                        <span>6th</span>
                                    </div>
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {TECHNOMANCER_PROGRESSION_ROWS.map((row, idx) => (
                                <tr
                                    key={idx}
                                    className={`${idx % 2 === 0 ? 'bg-white' : 'bg-[#FAF8F5]'} border-b border-black/10 hover:bg-slate-50`}>
                                    <td className="p-2 border-r border-black/10 font-black text-indigo-700">
                                        {row.level}
                                    </td>
                                    <td className="p-2 border-r border-black/10">
                                        {row.bab}
                                    </td>
                                    <td className="p-2 border-r border-black/10 text-emerald-800 font-bold">
                                        {row.fort}
                                    </td>
                                    <td className="p-2 border-r border-black/10 text-indigo-800 font-bold">
                                        {row.ref}
                                    </td>
                                    <td className="p-2 border-r border-black/10 text-purple-800 font-bold">
                                        {row.will}
                                    </td>
                                    <td className="p-2 border-r border-black/10 font-sans text-neutral-800 text-[10.5px] font-medium">
                                        {row.features}
                                    </td>
                                    <td
                                        className="p-2 py-1 font-mono text-center"
                                        colSpan={6}>
                                        <div className="grid grid-cols-6 font-bold text-[11px]">
                                            {row.spellsPerDay.map(
                                                (slot, sIdx) => (
                                                    <span
                                                        key={sIdx}
                                                        className={
                                                            slot === '--'
                                                                ? 'text-neutral-300'
                                                                : 'text-slate-800'
                                                        }>
                                                        {slot}
                                                    </span>
                                                ),
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Auxiliary tables: Spells Known & Bonus Spells */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Table 4-11: Bonus Spells */}
                <div className="flex flex-col gap-3">
                    <span className="font-sans font-black text-xs uppercase tracking-wider text-[#0f172a] block border-b border-black/15 pb-1">
                        TABLE 4-11: BONUS SPELLS PER DAY
                    </span>
                    <div className="border border-black rounded-sm shadow-xs overflow-x-auto bg-white">
                        <table className="w-full text-center text-[10.5px] font-mono border-collapse minimum-w-[360px]">
                            <thead>
                                <tr className="bg-slate-800 text-white border-b border-black">
                                    <th className="p-2 border-r border-slate-700">
                                        Int Score
                                    </th>
                                    <th className="p-2" colSpan={7}>
                                        Bonus Spells Per Day (By Spell Level)
                                        <div className="grid grid-cols-7 text-[9px] mt-1 border-t border-white/20 pt-1">
                                            <span>0</span>
                                            <span>1st</span>
                                            <span>2nd</span>
                                            <span>3rd</span>
                                            <span>4th</span>
                                            <span>5th</span>
                                            <span>6th</span>
                                        </div>
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {BONUS_SPELLS_ROWS.map((row, idx) => (
                                    <tr
                                        key={idx}
                                        className={`${idx % 2 === 0 ? 'bg-white' : 'bg-[#FAF8F5]'} border-b border-black/10`}>
                                        <td className="p-2 border-r border-black/10 font-bold text-neutral-700">
                                            {row.intScore}
                                        </td>
                                        <td className="p-2" colSpan={7}>
                                            <div className="grid grid-cols-7">
                                                {row.spells.map((s, sIdx) => (
                                                    <span
                                                        key={sIdx}
                                                        className={
                                                            s === '--'
                                                                ? 'text-neutral-300 font-normal'
                                                                : 'text-emerald-800 font-bold'
                                                        }>
                                                        {s}
                                                    </span>
                                                ))}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Table 4-12: Spells Known */}
                <div className="flex flex-col gap-3">
                    <span className="font-sans font-black text-xs uppercase tracking-wider text-[#0f172a] block border-b border-black/15 pb-1">
                        TABLE 4-12: TECHNOMANCER SPELLS KNOWN
                    </span>
                    <div className="border border-black rounded-sm shadow-xs overflow-x-auto bg-white">
                        <table className="w-full text-center text-[10.5px] font-mono border-collapse minimum-w-[360px]">
                            <thead>
                                <tr className="bg-slate-800 text-white border-b border-black">
                                    <th className="p-2 border-r border-slate-700">
                                        Class Level
                                    </th>
                                    <th className="p-2" colSpan={7}>
                                        Spells Known (By Spell Level)
                                        <div className="grid grid-cols-7 text-[9px] mt-1 border-t border-white/20 pt-1">
                                            <span>0</span>
                                            <span>1st</span>
                                            <span>2nd</span>
                                            <span>3rd</span>
                                            <span>4th</span>
                                            <span>5th</span>
                                            <span>6th</span>
                                        </div>
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {SPELLS_KNOWN_ROWS.map((row, idx) => (
                                    <tr
                                        key={idx}
                                        className={`${idx % 2 === 0 ? 'bg-white' : 'bg-[#FAF8F5]'} border-b border-black/10`}>
                                        <td className="p-2 border-r border-black/10 font-bold text-neutral-700">
                                            {row.level}
                                        </td>
                                        <td className="p-2" colSpan={7}>
                                            <div className="grid grid-cols-7">
                                                {row.spells.map((s, sIdx) => (
                                                    <span
                                                        key={sIdx}
                                                        className={
                                                            s === '--'
                                                                ? 'text-neutral-300 font-normal'
                                                                : 'text-indigo-800 font-bold'
                                                        }>
                                                        {s}
                                                    </span>
                                                ))}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Core Class Features */}
            <div className="flex flex-col gap-3">
                <span className="font-sans font-black text-xs uppercase tracking-wider text-[#0f172a] block border-b border-black/15 pb-1">
                    STATUTORY CLASS FEATURES DEFINITIONS
                </span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.entries(TECHNOMANCER_FEATURES).map(
                        ([key, value]) => (
                            <div
                                key={key}
                                className="border border-black p-4 bg-white rounded-sm flex flex-col gap-2 shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                                <div className="flex justify-between items-baseline border-b border-black/10 pb-1">
                                    <h5 className="font-sans font-black text-xs uppercase tracking-wider text-neutral-900 flex gap-1 items-center">
                                        <span>*</span>
                                        <span>{value.title}</span>
                                        {'type' in value && (
                                            <span className="font-mono text-[9px] text-neutral-400 font-normal">
                                                (
                                                {
                                                    (value as { type?: string })
                                                        .type
                                                }
                                                )
                                            </span>
                                        )}
                                    </h5>
                                    <span className="font-mono text-[9px] text-[#4f46e5] font-black">
                                        {value.level}
                                    </span>
                                </div>
                                <p className="font-serif text-[11px] text-neutral-700 leading-relaxed whitespace-pre-wrap">
                                    {value.text}
                                </p>
                            </div>
                        ),
                    )}
                </div>
            </div>

            {/* Magic Hacks Comprehensive Directory */}
            <div className="flex flex-col gap-4 mt-4">
                <div className="border-indigo-700 border-l-4 bg-indigo-50/10 p-3 flex flex-wrap justify-between items-baseline">
                    <span className="font-sans font-black text-base uppercase tracking-wider text-[#0f172a]">
                        COMPREHENSIVE MAGIC HACKS REGISTER (BY LEVEL LEVEL)
                    </span>
                    <span className="font-mono text-[9px] text-[#4f46e5] font-bold">
                        ALL MINING DATA // PAGES 121-123
                    </span>
                </div>

                <div className="flex flex-col gap-6">
                    {hackLevels.map((lvl) => {
                        const filtered = TECHNOMANCER_MAGIC_HACKS.filter(
                            (h) => h.level === lvl,
                        )
                        if (filtered.length === 0) return null

                        return (
                            <div
                                key={lvl}
                                className="flex flex-col gap-3 border border-black/10 p-4 bg-white rounded-sm">
                                <span className="font-sans font-black text-xs text-indigo-950 tracking-wider uppercase border-b-2 border-indigo-700 pb-1 block">
                                    {lvl.toUpperCase()} UNLOCK PATHWAYS
                                </span>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                    {filtered.map((hack, hIdx) => (
                                        <div
                                            key={hIdx}
                                            className="border border-black/12 p-3.5 bg-[#FAF8F5] rounded-xs flex flex-col gap-2 shadow-xs">
                                            <div className="flex justify-between items-start gap-2 border-b border-black/15 pb-1">
                                                <h6 className="font-sans font-black text-slate-900 uppercase flex items-center gap-1 text-[11.5px]">
                                                    <span>[!]</span>
                                                    <span>{hack.name}</span>
                                                    <span className="text-[9px] text-indigo-500 font-mono italic">
                                                        ({hack.type})
                                                    </span>
                                                </h6>
                                                <span className="font-mono text-[8.5px] bg-indigo-100/50 text-indigo-700 font-black px-1.5 py-0.2 rounded-xs shrink-0 uppercase">
                                                    {hack.level.split(' ')[0]}
                                                </span>
                                            </div>

                                            <p className="font-serif text-[11px] text-neutral-600 leading-relaxed whitespace-pre-wrap">
                                                {hack.description}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>

            {/* Suggested Builds */}
            <div className="flex flex-col gap-3 mt-4">
                <div className="border-indigo-700 border-l-4 bg-slate-900 text-white p-3.5 flex flex-wrap justify-between items-baseline rounded-tr-sm rounded-br-sm">
                    <span className="font-sans font-black text-sm uppercase tracking-wider">
                        TECHNOMANCER RECOMMENDED BUILDS
                    </span>
                    <span className="font-mono text-[9px] text-indigo-300 font-bold uppercase font-sans">
                        EXPERIENCE FORM CONSTRUCTS
                    </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {TECHNOMANCER_BUILDS.map((build, idx) => (
                        <div
                            key={idx}
                            className="border-2 border-black p-4 bg-white rounded-sm flex flex-col gap-3 shadow-[3px_3px_0px_rgba(0,0,0,1)] text-xs font-sans">
                            <div className="flex justify-between items-baseline border-b border-black/10 pb-1">
                                <h6 className="font-sans font-black text-lg text-indigo-950 uppercase">
                                    {build.name}
                                </h6>
                                <span className="font-mono text-[9.5px] text-indigo-700 font-bold uppercase px-2 py-0.2 bg-indigo-50 rounded-sm">
                                    Theme: {build.theme}
                                </span>
                            </div>

                            <div className="flex flex-col gap-2 font-serif text-neutral-700 text-[11px] leading-relaxed">
                                <p className="italic text-neutral-600 border-l-2 border-indigo-300 pl-2 font-serif">
                                    &ldquo;{build.bio}&rdquo;
                                </p>

                                <p className="border-t border-black/5 pt-1">
                                    <strong>Ability Configuration:</strong>{' '}
                                    {build.abilityScores}
                                </p>

                                <div className="border-t border-black/5 pt-2 flex flex-col gap-1">
                                    <span className="font-sans font-black text-[9px] text-slate-800 block uppercase">
                                        RECOMMENDED MAGIC HACKS:
                                    </span>
                                    <div className="flex flex-wrap gap-1 mt-0.5">
                                        {build.hacks.map((hack, hIdx) => (
                                            <span
                                                key={hIdx}
                                                className="bg-indigo-50 text-indigo-700 border border-indigo-100 px-2 py-0.5 rounded-sm font-mono text-[8.5px] font-bold">
                                                {hack}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="border-t border-black/5 pt-2 flex flex-col gap-1.5 font-sans">
                                    <span className="font-sans font-black text-[9px] text-slate-800 block uppercase">
                                        RECOMMENDED FEATS:
                                    </span>
                                    <div className="grid grid-cols-2 gap-1.5">
                                        {build.feats.map((feat, fIdx) => (
                                            <div
                                                key={fIdx}
                                                className="bg-[#FAF8F5] border border-black/10 p-1.5 rounded-xs text-center font-bold text-[8.5px] leading-tight text-neutral-800">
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
