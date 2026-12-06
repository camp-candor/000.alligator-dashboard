import React from 'react'
import {
    CORE_CLASSES_INTRO,
    ENVOY_DETAILS,
    ENVOY_IMPROVISATIONS,
    EXPERTISE_TALENTS,
    MECHANIC_DETAILS,
    MECHANIC_TRICKS,
    DRONE_CHASSIS_LIST,
    DRONE_STATS_TABLE,
    DRONE_SPECIAL_ABILITIES_DETAILS,
    DRONE_FEATS_LIST,
    DRONE_MODS,
    EXOCORTEX_ABILITIES,
} from '../characterClassesDetailsData'

export default function ClassesRegistryRulebook() {
    return (
        <div className="border-4 border-double border-black p-4 sm:p-6 bg-[#FAF8F5] shadow-[4px_4px_0px_rgba(0,0,0,1)] flex flex-col gap-6 font-sans">
            {/* Visual Ingress Top Label */}
            <div className="flex flex-col gap-1 border-b-2 border-black pb-3 text-black">
                <span className="text-[#a16207] text-[10px] font-mono font-black tracking-widest uppercase block">
                    DATABASE REGISTER // CHAPTER IV: CORE CLASSES
                </span>
                <h3 className="text-xl md:text-2xl font-black text-black uppercase tracking-tight mt-0.5 flex flex-wrap justify-between items-baseline font-sans">
                    <span>STATUTORY CLASS & COMPONENT LORE INDEX</span>
                    <span className="text-xs font-mono text-neutral-500 font-bold">
                        {CORE_CLASSES_INTRO.pageRef}
                    </span>
                </h3>
            </div>

            {/* Main Intro Text */}
            <div className="font-serif text-xs sm:text-sm text-neutral-700 leading-relaxed bg-white border border-black/10 p-4 rounded-sm shadow-sm flex flex-col gap-3">
                <p className="font-black font-sans uppercase tracking-wider text-black text-xs border-b border-black/5 pb-1 flex items-center justify-between">
                    <span>{CORE_CLASSES_INTRO.title} OVERVIEW</span>
                    <span className="font-mono text-[9px] text-cyan-800">
                        SYS_INDEX_04
                    </span>
                </p>
                <p className="italic text-neutral-800 font-serif leading-relaxed">
                    {CORE_CLASSES_INTRO.introText}
                </p>
            </div>

            {/* Core Class Brief List - Flat Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                {CORE_CLASSES_INTRO.coreClassBriefs.map((cls, idx) => (
                    <div
                        key={idx}
                        className="border border-black/15 p-3 bg-white hover:bg-neutral-50 rounded-sm flex flex-col gap-1.5 shadow-[1px_1px_0px_rgba(0,0,0,1)]">
                        <h5 className="font-sans font-black text-xs uppercase text-cyan-950 flex justify-between items-center border-b border-black/5 pb-0.5">
                            <span>{cls.name}</span>
                            <span className="text-[8px] font-mono text-neutral-400">
                                CLASS_0{idx + 1}
                            </span>
                        </h5>
                        <p className="font-serif text-[11px] text-neutral-600 leading-relaxed">
                            {cls.brief}
                        </p>
                    </div>
                ))}
            </div>

            {/* Overview Principles List */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {CORE_CLASSES_INTRO.sections.map((sec, idx) => (
                    <div
                        key={idx}
                        className="border border-black p-3.5 bg-white rounded-sm flex flex-col gap-2 shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                        <h6 className="font-sans font-black text-xs uppercase tracking-wider text-[#0f172a] border-b border-black/10 pb-1">
                            {sec.title}
                        </h6>
                        <p className="font-serif text-[11px] text-neutral-700 leading-relaxed">
                            {sec.text}
                        </p>
                    </div>
                ))}
            </div>

            {/* ========================================================== */}
            {/* ENVOY SECTION */}
            {/* ========================================================== */}
            <div className="border-2 border-black p-5 sm:p-6 bg-white shadow-[4px_4px_0px_rgba(0,0,0,1)] rounded-sm flex flex-col gap-6 relative overflow-hidden mt-6">
                {/* Envoy Banner */}
                <div className="border-2 border-[#1e293b] bg-slate-900 p-4 text-white rounded-xs relative flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 shadow-md">
                    <div className="flex flex-col gap-1">
                        <span className="text-[10px] font-mono font-bold tracking-widest text-[#a16207] uppercase">
                            CLASS INDEX // COMPENDIUM ALPHA
                        </span>
                        <h4 className="text-xl sm:text-2xl font-black uppercase tracking-tight flex items-center gap-2">
                            <span>{ENVOY_DETAILS.name}</span>
                            <span className="text-xs bg-[#a16207] text-white px-2 py-0.5 rounded-xs font-mono font-bold tracking-wide shrink-0">
                                STAMINA: {ENVOY_DETAILS.staminaPoints}
                            </span>
                        </h4>
                    </div>

                    <div className="flex flex-row sm:flex-col items-start sm:items-end gap-1 shrink-0">
                        <span className="text-xs font-mono font-bold bg-[#1e293b] border border-white/11 px-2.5 py-0.5 rounded-sm">
                            HIT POINTS: {ENVOY_DETAILS.hitPoints} HP
                        </span>
                    </div>
                </div>

                {/* Envoy Intro & Background */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="border-l-4 border-[#a16207] bg-[#a16207]/5 p-4 rounded-sm">
                        <span className="text-[9px] font-mono font-bold uppercase text-[#a16207] block mb-1">
                            MISSION AND OVERVIEW PRECEPT:
                        </span>
                        <p className="font-serif italic text-xs sm:text-sm text-neutral-800 leading-relaxed">
                            &ldquo;{ENVOY_DETAILS.intro}&rdquo;
                        </p>
                        <p className="font-serif text-xs text-neutral-700 leading-relaxed mt-2">
                            {ENVOY_DETAILS.descriptionText}
                        </p>
                    </div>

                    <div className="border border-black/15 p-4 bg-[#FAF8F5] rounded-sm flex flex-col gap-2.5 text-xs">
                        <span className="font-sans font-black uppercase text-[#0f172a] border-b border-black/10 pb-1 block">
                            CLASS STATISTICS DEFINITIONS:
                        </span>
                        <ul className="flex flex-col gap-1.5 font-serif text-neutral-700 text-[11px]">
                            <li>
                                <strong>Key Ability Score:</strong>{' '}
                                {ENVOY_DETAILS.keyAbilityScore} (helps succeed
                                in social situations and boosts improvisations;
                                Dexterity improves ranged options; Intelligence
                                adds skill power).
                            </li>
                            <li>
                                <strong>Skill Ranks Per Level:</strong>{' '}
                                {ENVOY_DETAILS.skillsRanksPerLevel}
                            </li>
                            <li>
                                <strong>Armor Proficiency:</strong>{' '}
                                {ENVOY_DETAILS.armorProficiencies}
                            </li>
                            <li>
                                <strong>Weapon Proficiency:</strong>{' '}
                                {ENVOY_DETAILS.weaponProficiencies}
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Envoy Class Skills */}
                <div className="flex flex-col gap-2.5 border border-black/10 p-4 bg-neutral-50 rounded-xs">
                    <span className="font-mono text-[9px] font-black tracking-widest text-neutral-400 block uppercase">
                        ENVOY CLASS SKILLS LISTING (TRAINED BONUS):
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-2">
                        {ENVOY_DETAILS.skillsList.map((skill, idx) => (
                            <div
                                key={idx}
                                className="bg-white border border-black/10 p-2 text-center rounded-xs flex flex-col justify-between shadow-xs">
                                <span className="font-sans font-black text-[10px] text-cyan-950 block truncate">
                                    {skill.name}
                                </span>
                                <span className="font-mono text-[8px] bg-cyan-950/5 text-cyan-900 font-bold px-1 py-0.2 rounded-xs mt-1 block">
                                    {skill.attribute}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Table 4-1: Envoy Progression */}
                <div className="flex flex-col gap-3">
                    <span className="font-sans font-black text-xs uppercase tracking-wider text-[#0f172a] block border-b border-black/15 pb-1">
                        TABLE 4-1: ENVOY PROGRESSION
                    </span>
                    <div className="border border-black overflow-x-auto rounded-sm shadow-xs select-none">
                        <table className="w-full text-[11px] font-mono border-collapse min-w-[600px]">
                            <thead>
                                <tr className="bg-slate-900 text-white border-b border-black">
                                    {ENVOY_DETAILS.progressionHeaders.map(
                                        (head, idx) => (
                                            <th
                                                key={idx}
                                                className="p-2 text-left font-black uppercase tracking-wider border-r border-[#1e293b]/30">
                                                {head}
                                            </th>
                                        ),
                                    )}
                                </tr>
                            </thead>
                            <tbody>
                                {ENVOY_DETAILS.progressionRows.map(
                                    (row, idx) => (
                                        <tr
                                            key={idx}
                                            className={`${idx % 2 === 0 ? 'bg-white' : 'bg-neutral-50'} border-b border-black/10 hover:bg-cyan-50/20`}>
                                            <td className="p-2 border-r border-black/10 font-black text-cyan-950">
                                                {row.level}
                                            </td>
                                            <td className="p-2 border-r border-black/10">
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
                                            <td className="p-2 font-sans text-neutral-800 font-medium text-[11px]">
                                                {row.features}
                                            </td>
                                        </tr>
                                    ),
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Major Envoy Class Features */}
                <div className="flex flex-col gap-3">
                    <span className="font-sans font-black text-xs uppercase tracking-wider text-[#0f172a] block border-b border-black/15 pb-1">
                        CORE ENVOY CLASS FEATURING ARCHITECTURES
                    </span>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {ENVOY_DETAILS.majorFeatures.map((feat, idx) => (
                            <div
                                key={idx}
                                className="border border-black p-4 bg-[#FAF8F5] rounded-sm flex flex-col gap-2 shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                                <div className="flex justify-between items-baseline border-b border-black/10 pb-1">
                                    <h5 className="font-sans font-black text-xs uppercase tracking-wider text-cyan-950">
                                        {feat.name}
                                    </h5>
                                    <span className="font-mono text-[9px] text-[#a16207] font-black">
                                        {feat.level}
                                    </span>
                                </div>
                                <p className="font-serif text-[11px] text-neutral-700 leading-relaxed">
                                    {feat.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Envoy Improvisations */}
                <div className="flex flex-col gap-3 mt-4">
                    <div className="border-[#a16207] border-l-4 bg-[#a16207]/5 p-3 flex flex-wrap justify-between items-baseline">
                        <span className="font-sans font-black text-xs uppercase tracking-wider text-cyan-950">
                            ENVOY IMPROVISATIONS REFERENCE LIST
                        </span>
                        <span className="font-mono text-[9px] text-[#a16207] font-bold">
                            1ST TO 8TH LEVEL DIRECTORIES
                        </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {ENVOY_IMPROVISATIONS.map((imp, idx) => (
                            <div
                                key={idx}
                                className="border border-black/12 p-3 bg-white hover:bg-neutral-50 rounded-sm flex flex-col gap-2 shadow-xs text-xs">
                                <div className="flex justify-between items-start gap-2 border-b border-black/5 pb-1">
                                    <h6 className="font-sans font-black text-cyan-950 uppercase">
                                        {imp.name}
                                    </h6>
                                    <span className="font-mono text-[8.5px] bg-[#a16207]/10 text-[#a16207] font-bold px-1.5 py-0.2 rounded-xs shrink-0">
                                        {imp.level}
                                    </span>
                                </div>
                                {imp.tags.length > 0 && (
                                    <div className="flex flex-wrap gap-1">
                                        {imp.tags.map((tag, tIdx) => (
                                            <span
                                                key={tIdx}
                                                className="bg-neutral-100 text-neutral-600 font-mono text-[8px] font-bold px-1.5 py-0.2 rounded-xs">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                )}
                                <p className="font-serif text-[11px] text-neutral-700 leading-relaxed flex-1">
                                    {imp.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Expertise Talents */}
                <div className="flex flex-col gap-3 mt-4">
                    <div className="border-[#1e293b] border-l-4 bg-neutral-100 p-3 flex flex-wrap justify-between items-baseline">
                        <span className="font-sans font-black text-xs uppercase tracking-wider text-[#0f172a]">
                            ENVOY EXPERTISE TALENTS INDICES
                        </span>
                        <span className="font-mono text-[9px] font-bold text-neutral-500">
                            LEVEL 3RD UNLOCK MATRIX
                        </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {EXPERTISE_TALENTS.map((tal, idx) => (
                            <div
                                key={idx}
                                className="border border-black/12 p-3 bg-white hover:bg-neutral-50 rounded-sm flex flex-col gap-1.5 shadow-xs text-xs">
                                <div className="flex justify-between items-baseline border-b border-black/5 pb-1">
                                    <h6 className="font-sans font-black text-cyan-950 uppercase">
                                        {tal.name}
                                    </h6>
                                    <span className="font-mono text-[8.5px] text-indigo-800 font-bold uppercase">
                                        {tal.skill} Expertise
                                    </span>
                                </div>
                                <p className="font-serif text-[11px] text-neutral-700 leading-relaxed flex-1">
                                    {tal.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Envoy Builds */}
                <div className="flex flex-col gap-3 mt-4">
                    <div className="border-b border-black pb-1.5">
                        <h5 className="font-sans font-black text-xs uppercase tracking-wider text-cyan-950">
                            ENVOY SYSTEM BUILDS EXAMPLES OF PLAY
                        </h5>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {ENVOY_DETAILS.builds.map((build, idx) => (
                            <div
                                key={idx}
                                className="border-2 border-black p-4 bg-[#FAF8F5] rounded-sm flex flex-col gap-3 shadow-[3px_3px_0px_rgba(0,0,0,1)] text-xs">
                                <div className="flex justify-between items-baseline border-b border-black/10 pb-1">
                                    <h6 className="font-sans font-black text-base text-cyan-950 uppercase">
                                        {build.name}
                                    </h6>
                                    <span className="font-mono text-[9.5px] text-[#a16207] font-bold uppercase">
                                        Theme: {build.theme}
                                    </span>
                                </div>
                                <div className="flex flex-col gap-2 font-serif text-neutral-700 text-[11px]">
                                    <p>
                                        <strong>Ability Priorities:</strong>{' '}
                                        {build.abilityScores}
                                    </p>
                                    <p>
                                        <strong>Strategic Purpose:</strong>{' '}
                                        {build.description}
                                    </p>

                                    <div className="border-t border-black/5 pt-2 mt-1 flex flex-col gap-2">
                                        {build.options.map((opt, oIdx) => (
                                            <div key={oIdx}>
                                                <span className="font-sans font-black text-[9px] text-[#0f172a] block uppercase mb-1">
                                                    {opt.category}:
                                                </span>
                                                <div className="flex flex-wrap gap-1">
                                                    {opt.choices.map(
                                                        (choice, cIdx) => (
                                                            <span
                                                                key={cIdx}
                                                                className="bg-white border border-black/10 px-2 py-0.5 rounded-xs font-mono text-[9px]">
                                                                {choice}
                                                            </span>
                                                        ),
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="border-t border-black/5 pt-2 flex flex-col gap-1">
                                        <span className="font-sans font-black text-[9px] text-[#0f172a] block uppercase">
                                            Recommended Feats:
                                        </span>
                                        <div className="flex flex-wrap gap-1 mt-0.5">
                                            {build.feats.map((feat, fIdx) => (
                                                <span
                                                    key={fIdx}
                                                    className="bg-cyan-50/55 border border-cyan-700/20 text-cyan-950 px-2 py-0.5 rounded-xs font-mono text-[9px]">
                                                    {feat}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="border-t border-black/5 pt-2 flex flex-col gap-1">
                                        <span className="font-sans font-black text-[9px] text-[#0f172a] block uppercase">
                                            Skills Focus:
                                        </span>
                                        <p className="font-mono text-[9px] text-slate-800 leading-normal">
                                            {build.skills.join(', ')}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ========================================================== */}
            {/* MECHANIC SECTION */}
            {/* ========================================================== */}
            <div className="border-2 border-black p-5 sm:p-6 bg-white shadow-[4px_4px_0px_rgba(0,0,0,1)] rounded-sm flex flex-col gap-6 relative overflow-hidden mt-6">
                {/* Mechanic Banner */}
                <div className="border-2 border-cyan-900 bg-cyan-950 p-4 text-white rounded-xs relative flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 shadow-md">
                    <div className="flex flex-col gap-1">
                        <span className="text-[10px] font-mono font-bold tracking-widest text-cyan-400 uppercase">
                            CLASS INDEX // COMPENDIUM BETA
                        </span>
                        <h4 className="text-xl sm:text-2xl font-black uppercase tracking-tight flex items-center gap-2">
                            <span>{MECHANIC_DETAILS.name}</span>
                            <span className="text-xs bg-cyan-650 text-white px-2 py-0.5 rounded-xs font-mono font-bold tracking-wide shrink-0">
                                STAMINA: {MECHANIC_DETAILS.staminaPoints}
                            </span>
                        </h4>
                    </div>

                    <div className="flex flex-row sm:flex-col items-start sm:items-end gap-1 shrink-0">
                        <span className="text-xs font-mono font-bold bg-[#1e293b] border border-white/11 px-2.5 py-0.5 rounded-sm">
                            HIT POINTS: {MECHANIC_DETAILS.hitPoints} HP
                        </span>
                    </div>
                </div>

                {/* Mechanic Intro & Background */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="border-l-4 border-cyan-800 bg-cyan-500/5 p-4 rounded-sm">
                        <span className="text-[9px] font-mono font-bold uppercase text-cyan-900 block mb-1">
                            MISSION AND OVERVIEW PRECEPT:
                        </span>
                        <p className="font-serif italic text-xs sm:text-sm text-neutral-800 leading-relaxed">
                            &ldquo;{MECHANIC_DETAILS.intro}&rdquo;
                        </p>
                        <p className="font-serif text-xs text-neutral-700 leading-relaxed mt-2">
                            {MECHANIC_DETAILS.descriptionText}
                        </p>
                    </div>

                    <div className="border border-black/15 p-4 bg-[#FAF8F5] rounded-sm flex flex-col gap-2.5 text-xs">
                        <span className="font-sans font-black uppercase text-[#0f172a] border-b border-black/10 pb-1 block">
                            CLASS STATISTICS DEFINITIONS:
                        </span>
                        <ul className="flex flex-col gap-1.5 font-serif text-neutral-700 text-[11px]">
                            <li>
                                <strong>Key Ability Score:</strong>{' '}
                                {MECHANIC_DETAILS.keyAbilityScore} (you rely on
                                Intelligence for knowledge, hacking skills, and
                                technical know-how; Dexterity improves accuracy
                                for ranged attacks in tactical situations).
                            </li>
                            <li>
                                <strong>Skill Ranks Per Level:</strong>{' '}
                                {MECHANIC_DETAILS.skillsRanksPerLevel}
                            </li>
                            <li>
                                <strong>Armor Proficiency:</strong>{' '}
                                {MECHANIC_DETAILS.armorProficiencies}
                            </li>
                            <li>
                                <strong>Weapon Proficiency:</strong>{' '}
                                {MECHANIC_DETAILS.weaponProficiencies}
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Mechanic Class Skills */}
                <div className="flex flex-col gap-2.5 border border-black/10 p-4 bg-neutral-50 rounded-xs">
                    <span className="font-mono text-[9px] font-black tracking-widest text-neutral-400 block uppercase">
                        MECHANIC CLASS SKILLS LISTING (TRAINED BONUS):
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-2">
                        {MECHANIC_DETAILS.skillsList.map((skill, idx) => (
                            <div
                                key={idx}
                                className="bg-white border border-black/10 p-2 text-center rounded-xs flex flex-col justify-between shadow-xs">
                                <span className="font-sans font-black text-[10px] text-cyan-950 block truncate">
                                    {skill.name}
                                </span>
                                <span className="font-mono text-[8px] bg-cyan-950/5 text-cyan-900 font-bold px-1 py-0.2 rounded-xs mt-1 block">
                                    {skill.attribute}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Table 4-2: Mechanic Progression */}
                <div className="flex flex-col gap-3">
                    <span className="font-sans font-black text-xs uppercase tracking-wider text-[#0f172a] block border-b border-black/15 pb-1">
                        TABLE 4-2: MECHANIC PROGRESSION
                    </span>
                    <div className="border border-black overflow-x-auto rounded-sm shadow-xs select-none">
                        <table className="w-full text-[11px] font-mono border-collapse min-w-[600px]">
                            <thead>
                                <tr className="bg-cyan-950 text-white border-b border-black">
                                    {MECHANIC_DETAILS.progressionHeaders.map(
                                        (head, idx) => (
                                            <th
                                                key={idx}
                                                className="p-2 text-left font-black uppercase tracking-wider border-r border-cyan-900">
                                                {head}
                                            </th>
                                        ),
                                    )}
                                </tr>
                            </thead>
                            <tbody>
                                {MECHANIC_DETAILS.progressionRows.map(
                                    (row, idx) => (
                                        <tr
                                            key={idx}
                                            className={`${idx % 2 === 0 ? 'bg-white' : 'bg-neutral-50'} border-b border-black/10 hover:bg-cyan-50/20`}>
                                            <td className="p-2 border-r border-black/10 font-black text-cyan-950">
                                                {row.level}
                                            </td>
                                            <td className="p-2 border-r border-black/10">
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
                                            <td className="p-2 font-sans text-neutral-800 font-medium text-[11px]">
                                                {row.features}
                                            </td>
                                        </tr>
                                    ),
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Major Mechanic Class Features */}
                <div className="flex flex-col gap-3">
                    <span className="font-sans font-black text-xs uppercase tracking-wider text-[#0f172a] block border-b border-black/15 pb-1">
                        CORE MECHANIC CLASS FEATURING ARCHITECTURES
                    </span>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {MECHANIC_DETAILS.majorFeatures.map((feat, idx) => (
                            <div
                                key={idx}
                                className="border border-black p-4 bg-[#FAF8F5] rounded-sm flex flex-col gap-2 shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                                <div className="flex justify-between items-baseline border-b border-black/10 pb-1">
                                    <h5 className="font-sans font-black text-xs uppercase tracking-wider text-cyan-950">
                                        {feat.name}
                                    </h5>
                                    <span className="font-mono text-[9px] text-cyan-700 font-black">
                                        {feat.level}
                                    </span>
                                </div>
                                <p className="font-serif text-[11px] text-neutral-700 leading-relaxed">
                                    {feat.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Mechanic Tricks */}
                <div className="flex flex-col gap-3 mt-4">
                    <div className="border-cyan-800 border-l-4 bg-cyan-950/5 p-3 flex flex-wrap justify-between items-baseline">
                        <span className="font-sans font-black text-xs uppercase tracking-wider text-cyan-950">
                            MECHANIC TRICKS REFERENCE CATALOG
                        </span>
                        <span className="font-mono text-[9px] text-cyan-800 font-bold">
                            2ND TO 14TH LEVEL DISCHARGE
                        </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {MECHANIC_TRICKS.map((trick, idx) => (
                            <div
                                key={idx}
                                className="border border-black/12 p-3 bg-white hover:bg-neutral-50 rounded-sm flex flex-col gap-1.5 shadow-xs text-xs">
                                <div className="flex justify-between items-start gap-2 border-b border-black/5 pb-1">
                                    <h6 className="font-sans font-black text-cyan-950 uppercase">
                                        {trick.name}
                                    </h6>
                                    <span className="font-mono text-[8.5px] bg-cyan-950/10 text-cyan-900 font-bold px-1.5 py-0.2 rounded-xs shrink-0">
                                        {trick.level}
                                    </span>
                                </div>
                                <p className="font-serif text-[11px] text-neutral-700 leading-relaxed flex-1">
                                    {trick.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* ==================== DRONOLOGY LORE SUBSECTION ==================== */}
                <div className="border-t-2 border-black pt-6 flex flex-col gap-5">
                    <div className="flex flex-wrap justify-between items-center bg-cyan-950 text-white p-3 rounded-xs">
                        <span className="font-sans font-black tracking-wider uppercase text-sm">
                            SUBORDINATE MODULE: MECHANIC DRONES & CHASSIS
                        </span>
                        <span className="font-mono text-[10px] text-cyan-400 font-bold">
                            ARTIFICIAL INTELLIGENCE FORM A
                        </span>
                    </div>

                    <p className="font-serif text-[11.5px] text-neutral-700 leading-relaxed italic bg-white border border-black/10 p-3 rounded-xs">
                        You can build a medium, small, or tiny mechanical
                        partner using specialized technological assembly. Your
                        drone shares your alignment, obeys your spoken commands,
                        and can be outfitted with advanced equipment, sensors,
                        flight systems, or weapons.
                    </p>

                    {/* Drone Chassis Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                        {DRONE_CHASSIS_LIST.map((drone, idx) => (
                            <div
                                key={idx}
                                className="border-2 border-black p-4 bg-[#FAF8F5] rounded-sm flex flex-col gap-3 shadow-[2.5px_2.5px_0px_rgba(0,0,0,1)] text-xs">
                                <h5 className="font-sans font-black text-sm uppercase text-cyan-950 border-b-2 border-black pb-1.5">
                                    {drone.name}
                                </h5>
                                <ul className="flex flex-col gap-2 font-serif text-[11px] text-neutral-700 flex-1">
                                    <li>
                                        <strong>Size & Speed:</strong>{' '}
                                        {drone.size} (Land Speed: {drone.speed})
                                    </li>
                                    <li>
                                        <strong>Armor Class base:</strong>{' '}
                                        {drone.ac}
                                    </li>
                                    <li>
                                        <strong>Saving Throws base:</strong>{' '}
                                        Good {drone.goodSave} / Poor{' '}
                                        {drone.poorSaves}
                                    </li>
                                    <li>
                                        <strong>Ability Scores:</strong>{' '}
                                        <code className="font-mono bg-white px-1.5 py-0.5 border border-black/5 rounded-xs text-[10px]">
                                            {drone.abilityScores}
                                        </code>
                                    </li>
                                    <li>
                                        <strong>Ability Increases:</strong>{' '}
                                        {drone.abilityIncreases}
                                    </li>
                                    {drone.bonusSkillUnit && (
                                        <li>
                                            <strong>Bonus Skill unit:</strong>{' '}
                                            {drone.bonusSkillUnit}
                                        </li>
                                    )}
                                    <li className="border-t border-black/5 pt-2 mt-1">
                                        <strong>
                                            Initial Mods Configuration:
                                        </strong>{' '}
                                        <span className="font-serif italic text-neutral-600 block mt-0.5">
                                            {drone.initialMods}
                                        </span>
                                    </li>
                                </ul>
                            </div>
                        ))}
                    </div>

                    {/* Table 4-3: Drone Base Statistics */}
                    <div className="flex flex-col gap-3 mt-2">
                        <span className="font-sans font-black text-xs uppercase tracking-wider text-cyan-950 block border-b border-black/15 pb-1">
                            TABLE 4-3: DRONE BASE STATISTICS progression
                        </span>
                        <div className="border border-black overflow-x-auto rounded-sm shadow-xs select-none">
                            <table className="w-full text-[10.5px] font-mono border-collapse min-w-[700px]">
                                <thead>
                                    <tr className="bg-[#1a2e3b] text-white border-b border-black">
                                        <th className="p-1.5 text-center font-bold">
                                            LEVEL
                                        </th>
                                        <th className="p-1.5 text-center font-bold">
                                            HIT POINTS
                                        </th>
                                        <th className="p-1.5 text-center font-bold">
                                            BAB
                                        </th>
                                        <th className="p-1.5 text-center font-bold">
                                            AC BONUS
                                        </th>
                                        <th className="p-1.5 text-center font-bold">
                                            GOOD SAVE
                                        </th>
                                        <th className="p-1.5 text-center font-bold">
                                            POOR SAVE
                                        </th>
                                        <th className="p-1.5 text-center font-bold">
                                            ABILITY INCR.
                                        </th>
                                        <th className="p-1.5 text-center font-bold">
                                            FEATS
                                        </th>
                                        <th className="p-1.5 text-center font-bold">
                                            MODS
                                        </th>
                                        <th className="p-1.5 text-left font-bold">
                                            SPECIAL ABILITIES
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {DRONE_STATS_TABLE.map((row, idx) => (
                                        <tr
                                            key={idx}
                                            className={`${idx % 2 === 0 ? 'bg-white' : 'bg-neutral-50'} border-b border-black/10 hover:bg-cyan-50/25`}>
                                            <td className="p-1.5 text-center font-black border-r border-black/10 text-cyan-950">
                                                {row.level}
                                            </td>
                                            <td className="p-1.5 text-center border-r border-black/10">
                                                {row.hp} HP
                                            </td>
                                            <td className="p-1.5 text-center border-r border-black/10">
                                                {row.bab}
                                            </td>
                                            <td className="p-1.5 text-center border-r border-black/10">
                                                {row.ac}
                                            </td>
                                            <td className="p-1.5 text-center border-r border-black/10 text-emerald-800 font-bold">
                                                {row.goodSave}
                                            </td>
                                            <td className="p-1.5 text-center border-r border-black/10 text-red-800 font-bold">
                                                {row.poorSave}
                                            </td>
                                            <td className="p-1.5 text-center border-r border-black/10">
                                                {row.ability}
                                            </td>
                                            <td className="p-1.5 text-center border-r border-black/10">
                                                {row.feats}
                                            </td>
                                            <td className="p-1.5 text-center border-r border-black/10">
                                                {row.mods}
                                            </td>
                                            <td className="p-1.5 text-left font-sans text-neutral-800 font-medium text-[10.5px]">
                                                {row.special}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Drone Special Abilities Progression Explanatory */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {DRONE_SPECIAL_ABILITIES_DETAILS.map((ab, idx) => (
                            <div
                                key={idx}
                                className="border border-black p-3 bg-white rounded-sm flex flex-col gap-1 md:shadow-xs">
                                <h6 className="font-sans font-black text-xs uppercase text-cyan-900 border-b border-black/5 pb-0.5">
                                    {ab.name}
                                </h6>
                                <p className="font-serif text-[11px] text-neutral-700 leading-normal">
                                    {ab.description}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Drone Feats Directory */}
                    <div className="border border-black/12 p-3 bg-neutral-100 rounded-sm">
                        <span className="font-sans font-black text-[9px] tracking-widest text-[#0f172a] block uppercase mb-1.5">
                            SUPPORTED FEATS DIRECTORY FOR DRONE SELECTIONS:
                        </span>
                        <div className="flex flex-wrap gap-1">
                            {DRONE_FEATS_LIST.map((feat, idx) => (
                                <span
                                    key={idx}
                                    className="bg-white border border-black/5 px-2 py-0.5 rounded-sm font-mono text-[9px] text-cyan-950 font-bold shadow-xs">
                                    {feat}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Drone Mods Catalog (Basic & Advanced) */}
                    <div className="flex flex-col gap-3">
                        <span className="font-sans font-black text-xs text-cyan-950 border-b border-black pb-1">
                            DRONE HARDWARE MODIFICATIONS DATABASE (BASIC &
                            ADVANCED LOCKS)
                        </span>

                        {/* Basic Mods */}
                        <div className="flex flex-col gap-2">
                            <span className="font-mono text-[9.5px] font-black text-[#a16207] uppercase tracking-wide">
                                BASIC MODS INDEXATION:
                            </span>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                {DRONE_MODS.basic.map((mod, idx) => (
                                    <div
                                        key={idx}
                                        className="border border-black/10 p-2.5 bg-white rounded-xs flex flex-col gap-1 text-xs">
                                        <h6 className="font-sans font-black text-cyan-950 uppercase text-[11px]">
                                            {mod.name}
                                        </h6>
                                        <p className="font-serif text-[10.5px] text-neutral-600 leading-normal flex-1">
                                            {mod.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Advanced Mods */}
                        <div className="flex flex-col gap-2 mt-2">
                            <span className="font-mono text-[9.5px] font-black text-cyan-700 uppercase tracking-wide">
                                ADVANCED MODS INDEXATION (11TH LEVEL
                                REQUIREMENTS & HIGHER):
                            </span>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                {DRONE_MODS.advanced.map((mod, idx) => (
                                    <div
                                        key={idx}
                                        className="border border-[#a16207]/30 border-t-2 border-black/10 p-2.5 bg-white rounded-xs flex flex-col gap-1 text-xs">
                                        <h6 className="font-sans font-black text-[#a16207] uppercase text-[11px]">
                                            {mod.name}
                                        </h6>
                                        <p className="font-serif text-[10.5px] text-neutral-600 leading-normal flex-1">
                                            {mod.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* ==================== EXOCORTEX LORE SUBSECTION ==================== */}
                <div className="border-t-2 border-black pt-6 flex flex-col gap-5">
                    <div className="flex flex-wrap justify-between items-center bg-slate-900 text-white p-3 rounded-xs">
                        <span className="font-sans font-black tracking-wider uppercase text-sm">
                            SUBORDINATE MODULE: EXOCORTEX COMPILATION
                        </span>
                        <span className="font-mono text-[10px] text-[#a16207] font-bold">
                            ARTIFICIAL INTELLIGENCE FORM B
                        </span>
                    </div>

                    <p className="font-serif text-[11.5px] text-neutral-700 leading-relaxed italic bg-white border border-black/10 p-3 rounded-xs">
                        Your exocortex is an artificial processor implanted
                        directly in your brain or integrated into your cerebral
                        cybernetics. It performs deep combat tracking, stores
                        extensive memory modules, and runs automated subroutines
                        to hack networks wirelessly.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {EXOCORTEX_ABILITIES.map((exo, idx) => (
                            <div
                                key={idx}
                                className="border border-black p-3 bg-[#FAF8F5] rounded-xs flex flex-col gap-1 shadow-xs text-xs">
                                <div className="flex justify-between items-baseline border-b border-black/10 pb-1 mb-1">
                                    <h6 className="font-sans font-black text-cyan-950 uppercase">
                                        {exo.name}
                                    </h6>
                                    <span className="font-mono text-[9px] text-[#a16207] font-black">
                                        {exo.level}
                                    </span>
                                </div>
                                <p className="font-serif text-[11px] text-neutral-700 leading-normal flex-1">
                                    {exo.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Mechanic Builds */}
                <div className="flex flex-col gap-3 mt-4">
                    <div className="border-b border-black pb-1.5">
                        <h5 className="font-sans font-black text-xs uppercase tracking-wider text-cyan-950">
                            MECHANIC SYSTEM BUILDS EXAMPLES OF PLAY
                        </h5>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {MECHANIC_DETAILS.builds.map((build, idx) => (
                            <div
                                key={idx}
                                className="border-2 border-black p-4 bg-[#FAF8F5] rounded-sm flex flex-col gap-3 shadow-[3px_3px_0px_rgba(0,0,0,1)] text-xs">
                                <div className="flex justify-between items-baseline border-b border-black/10 pb-1">
                                    <h6 className="font-sans font-black text-base text-cyan-950 uppercase">
                                        {build.name}
                                    </h6>
                                    <span className="font-mono text-[9.5px] text-cyan-800 font-bold uppercase">
                                        Theme: {build.theme}
                                    </span>
                                </div>
                                <div className="flex flex-col gap-2 font-serif text-neutral-700 text-[11px]">
                                    <p>
                                        <strong>Ability Priorities:</strong>{' '}
                                        {build.abilityScores}
                                    </p>
                                    <p>
                                        <strong>Strategic Purpose:</strong>{' '}
                                        {build.description}
                                    </p>

                                    <div className="border-t border-black/5 pt-2 mt-1 flex flex-col gap-2">
                                        {build.options.map((opt, oIdx) => (
                                            <div key={oIdx}>
                                                <span className="font-sans font-black text-[9px] text-[#0f172a] block uppercase mb-1">
                                                    {opt.category}:
                                                </span>
                                                <div className="flex flex-wrap gap-1">
                                                    {opt.choices.map(
                                                        (choice, cIdx) => (
                                                            <span
                                                                key={cIdx}
                                                                className="bg-white border border-black/10 px-2 py-0.5 rounded-xs font-mono text-[9px]">
                                                                {choice}
                                                            </span>
                                                        ),
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="border-t border-black/5 pt-2 flex flex-col gap-1">
                                        <span className="font-sans font-black text-[9px] text-[#0f172a] block uppercase">
                                            Recommended Feats:
                                        </span>
                                        <div className="flex flex-wrap gap-1 mt-0.5">
                                            {build.feats.map((feat, fIdx) => (
                                                <span
                                                    key={fIdx}
                                                    className="bg-cyan-50/55 border border-cyan-700/20 text-cyan-950 px-2 py-0.5 rounded-xs font-mono text-[9px]">
                                                    {feat}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="border-t border-black/5 pt-2 flex flex-col gap-1">
                                        <span className="font-sans font-black text-[9px] text-[#0f172a] block uppercase">
                                            Skills Focus:
                                        </span>
                                        <p className="font-mono text-[9px] text-slate-800 leading-normal">
                                            {build.skills.join(', ')}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
