import React from 'react'
import {
    SOLARIAN_INTRO,
    SOLARIAN_PROGRESSION_HEADERS,
    SOLARIAN_PROGRESSION_ROWS,
    SOLARIAN_FEATURES,
    SOLARIAN_REVELATIONS_DATABASE,
    SOLARIAN_BUILDS,
} from '../solarianDetailsData'

export default function SolarianRegistryRulebook() {
    // Let's group revelations by level or type for beautiful, scannable display blocks.
    const levelsOrder = [
        '1st Level',
        '2nd Level',
        '6th Level',
        '10th Level',
        '14th Level',
        '16th Level',
        'Zenith Revelation',
    ]

    return (
        <div className="border-4 border-double border-black p-4 sm:p-6 bg-[#FAF8F5] shadow-[4px_4px_0px_rgba(0,0,0,1)] flex flex-col gap-6 font-sans mt-8">
            {/* Dynamic Solar-Attuned Visual Header Label */}
            <div className="flex flex-col gap-1 border-b-2 border-black pb-3 text-black">
                <span className="text-[#a16207] text-[10px] font-mono font-black tracking-widest uppercase block">
                    DATABASE REGISTER // CHAPTER IV: CLASSES: SOLARIAN
                </span>
                <h3 className="text-xl md:text-2xl font-black text-black uppercase tracking-tight mt-0.5 flex flex-wrap justify-between items-baseline font-sans">
                    <span>STATUTORY SOLARIAN CLASS & REVELATION INDEX</span>
                    <span className="text-xs font-mono text-neutral-500 font-bold">
                        {SOLARIAN_INTRO.pageRef}
                    </span>
                </h3>
            </div>

            {/* Main Intro Text */}
            <div className="font-serif text-xs sm:text-sm text-neutral-700 leading-relaxed bg-white border border-black/10 p-4 rounded-sm shadow-sm flex flex-col gap-3">
                <p className="font-black font-sans uppercase tracking-wider text-black text-xs border-b border-black/5 pb-1 flex items-center justify-between">
                    <span>{SOLARIAN_INTRO.title} INTRODUCTION</span>
                    <span className="font-mono text-[9px] text-[#a16207]">
                        SYS_INDEX_05
                    </span>
                </p>
                <p className="italic text-neutral-800 leading-relaxed font-serif">
                    {SOLARIAN_INTRO.introText}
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
                                {SOLARIAN_INTRO.staminaPoints}
                            </span>
                        </div>
                        <div className="bg-neutral-50 p-2 rounded-xs border border-black/5">
                            <span className="font-mono text-[9px] text-neutral-400 block font-bold">
                                HIT POINTS
                            </span>
                            <span className="font-sans font-black text-slate-900 text-[11px]">
                                {SOLARIAN_INTRO.hitPoints}
                            </span>
                        </div>
                    </div>

                    <div className="bg-neutral-50 p-2.5 rounded-xs border border-black/5 text-xs">
                        <span className="font-mono text-[9px] text-[#a16207] block font-black uppercase mb-0.5">
                            {SOLARIAN_INTRO.keyAbilityScore.title}
                        </span>
                        <p className="font-serif text-[11px] text-neutral-700 leading-relaxed">
                            {SOLARIAN_INTRO.keyAbilityScore.text}
                        </p>
                    </div>

                    <div className="bg-neutral-50 p-2.5 rounded-xs border border-black/5 text-xs">
                        <span className="font-mono text-[9px] text-neutral-400 block font-black uppercase mb-1">
                            {SOLARIAN_INTRO.classSkills.ranksText}
                        </span>
                        <div className="flex flex-wrap gap-1">
                            {SOLARIAN_INTRO.classSkills.skillsList.map(
                                (skill, sIdx) => (
                                    <span
                                        key={sIdx}
                                        className="bg-white border border-black/10 px-2 py-0.5 rounded-xs font-mono text-[9px] font-bold text-neutral-850">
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

                    <div className="flex flex-col gap-1">
                        <span className="font-mono text-[9px] text-[#a16207] block font-black uppercase">
                            {SOLARIAN_INTRO.proficiencies.armor.label}
                        </span>
                        <p className="font-serif text-[11px] text-neutral-700">
                            {SOLARIAN_INTRO.proficiencies.armor.text}
                        </p>
                    </div>

                    <div className="flex flex-col gap-1 border-t border-black/5 pt-2">
                        <span className="font-mono text-[9px] text-[#a16207] block font-black uppercase">
                            {SOLARIAN_INTRO.proficiencies.weapon.label}
                        </span>
                        <p className="font-serif text-[11px] text-neutral-700">
                            {SOLARIAN_INTRO.proficiencies.weapon.text}
                        </p>
                    </div>

                    <div className="border-t border-black/5 pt-2 flex flex-col gap-1.5">
                        <span className="font-mono text-[9px] text-neutral-400 block font-black uppercase">
                            ATTUNEMENT TYPES DEFINED:
                        </span>
                        <div className="grid grid-cols-2 gap-2 text-[10.5px]">
                            <div className="bg-orange-50/50 border border-orange-200 p-2 rounded-xs">
                                <span className="font-sans font-black text-orange-950 block uppercase">
                                    {' '}
                                    PHOTON POWER
                                </span>
                                <span className="text-neutral-600 font-serif text-[9.5px]">
                                    Unlocks Supernova and stellar heat/plasma
                                    modes. Boosts damage accuracy.
                                </span>
                            </div>
                            <div className="bg-indigo-50/50 border border-indigo-200 p-2 rounded-xs">
                                <span className="font-sans font-black text-indigo-950 block uppercase">
                                    {' '}
                                    GRAVITON POWER
                                </span>
                                <span className="text-neutral-600 font-serif text-[9.5px]">
                                    Unlocks Black Hole and gravity manipulation.
                                    Boosts saving throws.
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Solarian Progression Table 4-8 */}
            <div className="flex flex-col gap-3">
                <span className="font-sans font-black text-xs uppercase tracking-wider text-[#0f172a] block border-b border-black/15 pb-1">
                    TABLE 4-8: SOLARIAN PROGRESSION SHEET
                </span>
                <div className="border border-black rounded-sm shadow-xs select-none bg-white">
                    <table className="w-full text-[11px] font-mono border-collapse">
                        <thead>
                            <tr className="bg-slate-900 text-white border-b border-black">
                                {SOLARIAN_PROGRESSION_HEADERS.map(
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
                            {SOLARIAN_PROGRESSION_ROWS.map((row, idx) => (
                                <tr
                                    key={idx}
                                    className={`${idx % 2 === 0 ? 'bg-white' : 'bg-[#FAF8F5]'} border-b border-black/10 hover:bg-orange-50/20`}>
                                    <td className="p-2 border-r border-black/10 font-black text-[#a16207]">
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
                                    <td className="p-2 border-r border-black/10 font-sans text-neutral-800 font-medium text-[11px]">
                                        {row.features}
                                    </td>
                                    <td className="p-2 border-r border-black/10 font-sans text-emerald-950 text-[11px]">
                                        {row.solarArmor}
                                    </td>
                                    <td className="p-2 font-sans text-amber-950 text-[11px]">
                                        {row.solarWeapon}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* CORE CLASS MECHANICS & ARCHITECTURAL FEATURES */}
            <div className="flex flex-col gap-3">
                <span className="font-sans font-black text-xs uppercase tracking-wider text-[#0f172a] block border-b border-black/15 pb-1">
                    STATUTORY CLASS FEATURES DEFINITIONS
                </span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Skill Adept */}
                    <div className="border border-black p-4 bg-white rounded-sm flex flex-col gap-2 shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                        <div className="flex justify-between items-baseline border-b border-black/10 pb-1">
                            <h5 className="font-sans font-black text-xs uppercase tracking-wider text-cyan-950">
                                {SOLARIAN_FEATURES.skillAdept.title}
                            </h5>
                            <span className="font-mono text-[9px] text-[#a16207] font-black">
                                {SOLARIAN_FEATURES.skillAdept.level}
                            </span>
                        </div>
                        <p className="font-serif text-[11px] text-neutral-700 leading-relaxed italic">
                            {SOLARIAN_FEATURES.skillAdept.text}
                        </p>
                    </div>

                    {/* Weapon Specialization */}
                    <div className="border border-black p-4 bg-white rounded-sm flex flex-col gap-2 shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                        <div className="flex justify-between items-baseline border-b border-black/10 pb-1">
                            <h5 className="font-sans font-black text-xs uppercase tracking-wider text-cyan-950">
                                {SOLARIAN_FEATURES.weaponSpecialization.title} (
                                {SOLARIAN_FEATURES.weaponSpecialization.type})
                            </h5>
                            <span className="font-mono text-[9px] text-[#a16207] font-black">
                                {SOLARIAN_FEATURES.weaponSpecialization.level}
                            </span>
                        </div>
                        <p className="font-serif text-[11px] text-neutral-700 leading-relaxed italic">
                            {SOLARIAN_FEATURES.weaponSpecialization.text}
                        </p>
                    </div>

                    {/* Solar Manifestation Main */}
                    <div className="border border-black p-4 bg-white rounded-sm flex flex-col gap-2 shadow-[2px_2px_0px_rgba(0,0,0,1)] md:col-span-2">
                        <div className="flex justify-between items-baseline border-b border-black/10 pb-1">
                            <h5 className="font-sans font-black text-xs uppercase tracking-wider text-cyan-950">
                                {SOLARIAN_FEATURES.solarManifestation.title} (
                                {SOLARIAN_FEATURES.solarManifestation.type})
                            </h5>
                            <span className="font-mono text-[9px] text-[#a16207] font-black">
                                {SOLARIAN_FEATURES.solarManifestation.level}
                            </span>
                        </div>
                        <p className="font-serif text-[11px] text-neutral-700 leading-relaxed whitespace-pre-wrap">
                            {SOLARIAN_FEATURES.solarManifestation.text}
                        </p>
                    </div>

                    {/* Solar Armor */}
                    <div className="border border-black p-4 bg-white rounded-sm flex flex-col gap-2 shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                        <h5 className="font-sans font-black text-xs uppercase tracking-wider text-[#a16207] border-b border-black/10 pb-1">
                            {SOLARIAN_FEATURES.solarArmor.title}{' '}
                            Sub-Manifestation
                        </h5>
                        <p className="font-serif text-[11px] text-neutral-700 leading-relaxed whitespace-pre-wrap">
                            {SOLARIAN_FEATURES.solarArmor.text}
                        </p>
                    </div>

                    {/* Solar Weapon */}
                    <div className="border border-black p-4 bg-white rounded-sm flex flex-col gap-2 shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                        <h5 className="font-sans font-black text-xs uppercase tracking-wider text-cyan-950 border-b border-black/10 pb-1">
                            {SOLARIAN_FEATURES.solarWeapon.title}{' '}
                            Sub-Manifestation
                        </h5>
                        <p className="font-serif text-[11px] text-neutral-700 leading-relaxed whitespace-pre-wrap">
                            {SOLARIAN_FEATURES.solarWeapon.text}
                        </p>
                    </div>

                    {/* Stellar Mode General */}
                    <div className="border border-black p-4 bg-white rounded-sm flex flex-col gap-2 shadow-[2px_2px_0px_rgba(0,0,0,1)] md:col-span-2">
                        <div className="flex justify-between items-baseline border-b border-black/10 pb-1">
                            <h5 className="font-sans font-black text-xs uppercase tracking-wider text-cyan-950">
                                {SOLARIAN_FEATURES.stellarMode.title} (
                                {SOLARIAN_FEATURES.stellarMode.type})
                            </h5>
                            <span className="font-mono text-[9px] text-[#a16207] font-black">
                                {SOLARIAN_FEATURES.stellarMode.level}
                            </span>
                        </div>
                        <p className="font-serif text-[11px] text-neutral-700 leading-relaxed whitespace-pre-wrap">
                            {SOLARIAN_FEATURES.stellarMode.text}
                        </p>
                    </div>

                    {/* Attunement modes */}
                    <div className="border border-black p-4 bg-white rounded-sm flex flex-col gap-2 shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                        <h5 className="font-sans font-black text-xs uppercase tracking-wider text-orange-900 border-b border-black/10 pb-1">
                            {SOLARIAN_FEATURES.photonMode.title}
                        </h5>
                        <p className="font-serif text-[11px] text-neutral-700 leading-relaxed">
                            {SOLARIAN_FEATURES.photonMode.text}
                        </p>
                    </div>

                    <div className="border border-black p-4 bg-white rounded-sm flex flex-col gap-2 shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                        <h5 className="font-sans font-black text-xs uppercase tracking-wider text-indigo-900 border-b border-black/10 pb-1">
                            {SOLARIAN_FEATURES.gravitonMode.title}
                        </h5>
                        <p className="font-serif text-[11px] text-neutral-700 leading-relaxed">
                            {SOLARIAN_FEATURES.gravitonMode.text}
                        </p>
                    </div>

                    <div className="border border-black p-4 bg-white rounded-sm flex flex-col gap-2 shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                        <h5 className="font-sans font-black text-xs uppercase tracking-wider text-slate-800 border-b border-black/10 pb-1">
                            o {SOLARIAN_FEATURES.unattuned.title}
                        </h5>
                        <p className="font-serif text-[11px] text-neutral-700 leading-relaxed">
                            {SOLARIAN_FEATURES.unattuned.text}
                        </p>
                    </div>

                    {/* Disproportionate Revelations */}
                    <div className="border border-black p-4 bg-white rounded-sm flex flex-col gap-2 shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                        <h5 className="font-sans font-black text-xs uppercase tracking-wider text-[#a16207] border-b border-black/10 pb-1">
                            [!]{' '}
                            {
                                SOLARIAN_FEATURES.disproportionateRevelations
                                    .title
                            }
                        </h5>
                        <p className="font-serif text-[11px] text-neutral-700 leading-relaxed">
                            {SOLARIAN_FEATURES.disproportionateRevelations.text}
                        </p>
                    </div>

                    {/* Stellar Revelation Generic Info */}
                    <div className="border border-black p-4 bg-white rounded-sm flex flex-col gap-2 shadow-[2px_2px_0px_rgba(0,0,0,1)] md:col-span-2">
                        <div className="flex justify-between items-baseline border-b border-black/10 pb-1">
                            <h5 className="font-sans font-black text-xs uppercase tracking-wider text-cyan-950">
                                {SOLARIAN_FEATURES.stellarRevelationIntro.title}{' '}
                                SYSTEMIC LAWS
                            </h5>
                            <span className="font-mono text-[9px] text-[#a16207] font-black">
                                {SOLARIAN_FEATURES.stellarRevelationIntro.level}
                            </span>
                        </div>
                        <p className="font-serif text-[11px] text-neutral-700 leading-relaxed whitespace-pre-wrap">
                            {SOLARIAN_FEATURES.stellarRevelationIntro.text}
                        </p>
                    </div>

                    {/* Sidereal Influence */}
                    <div className="border border-black p-4 bg-white rounded-sm flex flex-col gap-2 shadow-[2px_2px_0px_rgba(0,0,0,1)] md:col-span-2">
                        <div className="flex justify-between items-baseline border-b border-black/10 pb-1">
                            <h5 className="font-sans font-black text-xs uppercase tracking-wider text-cyan-950">
                                {SOLARIAN_FEATURES.siderealInfluence.title} (
                                {SOLARIAN_FEATURES.siderealInfluence.type})
                            </h5>
                            <span className="font-mono text-[9px] text-[#a16207] font-black">
                                {SOLARIAN_FEATURES.siderealInfluence.level}
                            </span>
                        </div>
                        <p className="font-serif text-[11px] text-neutral-700 leading-relaxed whitespace-pre-wrap">
                            {SOLARIAN_FEATURES.siderealInfluence.text}
                        </p>
                    </div>

                    {/* Flashing Strikes */}
                    <div className="border border-black p-4 bg-white rounded-sm flex flex-col gap-2 shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                        <div className="flex justify-between items-baseline border-b border-black/10 pb-1">
                            <h5 className="font-sans font-black text-xs uppercase tracking-wider text-cyan-950">
                                {SOLARIAN_FEATURES.flashingStrikes.title} (
                                {SOLARIAN_FEATURES.flashingStrikes.type})
                            </h5>
                            <span className="font-mono text-[9px] text-[#a16207] font-black">
                                {SOLARIAN_FEATURES.flashingStrikes.level}
                            </span>
                        </div>
                        <p className="font-serif text-[11px] text-neutral-700 leading-relaxed">
                            {SOLARIAN_FEATURES.flashingStrikes.text}
                        </p>
                    </div>

                    {/* Zenith Revelations Intro */}
                    <div className="border border-black p-4 bg-white rounded-sm flex flex-col gap-2 shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                        <div className="flex justify-between items-baseline border-b border-black/10 pb-1">
                            <h5 className="font-sans font-black text-xs uppercase tracking-wider text-cyan-950">
                                {SOLARIAN_FEATURES.zenithRevelationsIntro.title}{' '}
                                INTRO
                            </h5>
                            <span className="font-mono text-[9px] text-[#a16207] font-black">
                                {SOLARIAN_FEATURES.zenithRevelationsIntro.level}
                            </span>
                        </div>
                        <p className="font-serif text-[11px] text-neutral-700 leading-relaxed">
                            {SOLARIAN_FEATURES.zenithRevelationsIntro.text}
                        </p>
                    </div>

                    {/* Solarian's Onslaught */}
                    <div className="border border-black p-4 bg-white rounded-sm flex flex-col gap-2 shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                        <div className="flex justify-between items-baseline border-b border-black/10 pb-1">
                            <h5 className="font-sans font-black text-xs uppercase tracking-wider text-cyan-950">
                                {SOLARIAN_FEATURES.solariansOnslaught.title} (
                                {SOLARIAN_FEATURES.solariansOnslaught.type})
                            </h5>
                            <span className="font-mono text-[9px] text-[#a16207] font-black">
                                {SOLARIAN_FEATURES.solariansOnslaught.level}
                            </span>
                        </div>
                        <p className="font-serif text-[11px] text-neutral-700 leading-relaxed">
                            {SOLARIAN_FEATURES.solariansOnslaught.text}
                        </p>
                    </div>

                    {/* Stellar Paragon */}
                    <div className="border border-black p-4 bg-white rounded-sm flex flex-col gap-2 shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                        <div className="flex justify-between items-baseline border-b border-black/10 pb-1">
                            <h5 className="font-sans font-black text-xs uppercase tracking-wider text-cyan-950">
                                {SOLARIAN_FEATURES.stellarParagon.title} (
                                {SOLARIAN_FEATURES.stellarParagon.type})
                            </h5>
                            <span className="font-mono text-[9px] text-[#a16207] font-black">
                                {SOLARIAN_FEATURES.stellarParagon.level}
                            </span>
                        </div>
                        <p className="font-serif text-[11px] text-neutral-700 leading-relaxed">
                            {SOLARIAN_FEATURES.stellarParagon.text}
                        </p>
                    </div>
                </div>
            </div>

            {/* STELLAR REVELATIONS COMPREHENSIVE DIRECTORY */}
            <div className="flex flex-col gap-4 mt-4">
                <div className="border-[#a16207] border-l-4 bg-[#a16207]/5 p-3 flex flex-wrap justify-between items-baseline">
                    <span className="font-sans font-black text-base uppercase tracking-wider text-cyan-950">
                        COMPREHENSIVE STELLAR REVELATIONS REGISTRY
                    </span>
                    <span className="font-mono text-[9px] text-[#a16207] font-bold">
                        ALL MINING DATA: ACCROSS STAGE UNLOCKS
                    </span>
                </div>

                {/* Outer loop levels to form logical blocks without scrolling */}
                <div className="flex flex-col gap-6">
                    {levelsOrder.map((lvl) => {
                        const filtered = SOLARIAN_REVELATIONS_DATABASE.filter(
                            (r) => r.level === lvl,
                        )
                        if (filtered.length === 0) return null

                        return (
                            <div
                                key={lvl}
                                className="flex flex-col gap-3 border border-black/10 p-4 bg-white rounded-sm">
                                <span className="font-sans font-black text-xs text-orange-950 tracking-wider uppercase border-b-2 border-[#a16207] pb-1 block">
                                    {lvl.toUpperCase()} REVELATION MATRIX
                                </span>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                    {filtered.map((rev, rIdx) => (
                                        <div
                                            key={rIdx}
                                            className="border border-black/12 p-3.5 bg-[#FAF8F5] rounded-xs flex flex-col gap-2 font-serif text-xs">
                                            <div className="flex justify-between items-start gap-2 border-b border-black/15 pb-1">
                                                <h6 className="font-sans font-black text-cyan-950 uppercase flex items-center gap-1">
                                                    <span>
                                                        {rev.type === 'Photon'
                                                            ? ''
                                                            : ''}
                                                    </span>
                                                    <span>{rev.name}</span>
                                                    <span className="text-[9px] text-neutral-500 font-mono italic">
                                                        ({rev.type})
                                                    </span>
                                                </h6>
                                                <span className="font-mono text-[8.5px] bg-[#a16207]/15 text-[#a16207] font-black px-1.5 py-0.2 rounded-xs shrink-0">
                                                    Su
                                                </span>
                                            </div>

                                            <p className="font-serif text-[11px] text-neutral-700 leading-relaxed whitespace-pre-wrap">
                                                {rev.description}
                                            </p>

                                            {rev.attunedDescription && (
                                                <div className="border-t border-black/10 pt-2 mt-1 bg-white/40 p-2 rounded-xs">
                                                    <span className="font-sans font-black uppercase text-[8.5px] tracking-wide text-amber-950 block mb-0.5">
                                                        * Attuned Or Fully
                                                        Attuned Status:
                                                    </span>
                                                    <p className="font-serif text-[10.5px] text-neutral-600 leading-relaxed whitespace-pre-wrap">
                                                        {rev.attunedDescription}
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>

            {/* SOLARIAN SYSTEM BUILDS EXAMPLES OF PLAY */}
            <div className="flex flex-col gap-3 mt-4">
                <div className="border-[#a16207] border-l-4 bg-slate-900 text-white p-3.5 flex flex-wrap justify-between items-baseline rounded-tr-sm rounded-br-sm">
                    <span className="font-sans font-black text-sm uppercase tracking-wider">
                        SOLARIAN SUGGESTED ARCHETYPE BUILDS
                    </span>
                    <span className="font-mono text-[9px] text-orange-400 font-bold uppercase">
                        TACTICAL COMBAT READY CONSTRUCTS
                    </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {SOLARIAN_BUILDS.map((build, idx) => (
                        <div
                            key={idx}
                            className="border-2 border-black p-4 bg-white rounded-sm flex flex-col gap-3 shadow-[3px_3px_0px_rgba(0,0,0,1)] text-xs">
                            <div className="flex justify-between items-baseline border-b border-black/10 pb-1">
                                <h6 className="font-sans font-black text-lg text-cyan-950 uppercase">
                                    {build.name}
                                </h6>
                                <span className="font-mono text-[9.5px] text-[#a16207] font-bold uppercase px-2 py-0.2 bg-orange-50 rounded-sm">
                                    Theme: {build.theme}
                                </span>
                            </div>

                            <div className="flex flex-col gap-2 font-serif text-neutral-700 text-[11px] leading-relaxed">
                                <p className="italic text-neutral-600 border-l-2 border-orange-300 pl-2">
                                    &ldquo;{build.bio}&rdquo;
                                </p>

                                <p className="border-t border-black/5 pt-1">
                                    <strong>Ability Configuration:</strong>{' '}
                                    {build.abilityScores}
                                </p>

                                <p>
                                    <strong>Manifestation Option:</strong>{' '}
                                    <code className="font-mono bg-orange-50/50 text-[#a16207] px-1 font-bold">
                                        {build.manifestation}
                                    </code>
                                </p>

                                <div className="border-t border-black/5 pt-2 flex flex-col gap-1.5">
                                    <span className="font-sans font-black text-[9px] text-slate-800 block uppercase">
                                        RECOMMENDED REVELATIONS:
                                    </span>
                                    <div className="grid grid-cols-3 gap-1">
                                        {build.revelations.map((rev, rIdx) => (
                                            <div
                                                key={rIdx}
                                                className="bg-[#FAF8F5] border border-black/10 p-1 rounded-xs text-center">
                                                <span className="font-mono text-[8px] font-black text-neutral-400 block">
                                                    {rev.level}
                                                </span>
                                                <span className="font-sans text-[9px] font-bold text-neutral-800">
                                                    {rev.name}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="border-t border-black/5 pt-2 flex flex-col gap-1">
                                    <span className="font-sans font-black text-[9px] text-slate-800 block uppercase">
                                        SUGGESTED COMBAT FEATS:
                                    </span>
                                    <div className="flex flex-wrap gap-1 mt-0.5">
                                        {build.feats.map((feat, fIdx) => (
                                            <span
                                                key={fIdx}
                                                className="bg-orange-50 text-[#a16207] border border-[#a16207]/15 px-2 py-0.5 rounded-sm font-mono text-[8.5px] font-bold">
                                                {feat}
                                            </span>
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
