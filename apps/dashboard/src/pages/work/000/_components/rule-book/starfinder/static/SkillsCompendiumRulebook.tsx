import React from 'react'
import {
    SKILL_SUMMARY_TABLE_5_1,
    SKILL_RANKS_BY_CLASS,
    SKILL_RECALL_KNOWLEDGE_TOPICS,
    SKILL_IDENTIFY_CREATURES_TABLES,
    RECALL_KNOWLEDGE_DC_TABLE,
    GENERAL_SKILLS_RULES,
    ALIEN_SKILLS_DETAIL,
} from '../skillsDetailsData'

export default function SkillsCompendiumRulebook() {
    return (
        <div className="border-4 border-double border-black p-4 sm:p-6 bg-[#FAF8F5] shadow-[4px_4px_0px_rgba(0,0,0,1)] flex flex-col gap-6 font-sans mt-8 text-black">
            {/* ================= HEADER SECTION ================= */}
            <div className="flex flex-col gap-1 border-b-2 border-black pb-3 text-black">
                <span className="text-cyan-800 text-[10px] font-mono font-black tracking-widest uppercase block">
                    DATABASE REGISTER // CHAPTER V: SKILLS REFERENCE MANUAL
                </span>
                <h3 className="text-xl md:text-2xl font-black text-black uppercase tracking-tight mt-0.5 flex flex-wrap justify-between items-baseline">
                    <span>
                        STATUTORY SKILLS COMPENDIUM & DETAILED DICTIONARIES
                    </span>
                    <span className="text-xs font-mono text-neutral-500 font-bold">
                        PAGES 132 - 149
                    </span>
                </h3>
            </div>

            {/* ================= GENERAL RULES SECTION ================= */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Acquiring Skills & Checks Column */}
                <div className="border border-black p-4 bg-white rounded-sm shadow-[2px_2px_0px_rgba(0,0,0,1)] flex flex-col gap-3">
                    <span className="font-mono text-[9px] text-cyan-800 font-black block uppercase tracking-wider border-b border-black/10 pb-1">
                        // SKILL ACQUISITION & RULINGS //
                    </span>
                    <div className="flex flex-col gap-2 font-serif text-xs leading-relaxed text-neutral-700">
                        <h5 className="font-sans font-bold text-xs text-black uppercase">
                            Acquiring Skill Ranks
                        </h5>
                        <p>{GENERAL_SKILLS_RULES.acquiringRanks}</p>
                        <h5 className="font-sans font-bold text-xs text-black uppercase mt-2">
                            The Skill Check Formula
                        </h5>
                        <p>{GENERAL_SKILLS_RULES.checksFormula}</p>
                    </div>
                </div>

                {/* Take 10, Take 20 & Aid Another Column */}
                <div className="border border-black p-4 bg-white rounded-sm shadow-[2px_2px_0px_rgba(0,0,0,1)] flex flex-col gap-3">
                    <span className="font-mono text-[9px] text-cyan-800 font-black block uppercase tracking-wider border-b border-black/10 pb-1">
                        // SPECIAL CHECKS & AID //
                    </span>
                    <div className="flex flex-col gap-3 font-serif text-xs leading-relaxed text-neutral-700">
                        <div>
                            <h5 className="font-sans font-bold text-xs text-black uppercase mb-0.5">
                                Take 10 Protocols
                            </h5>
                            <p>{GENERAL_SKILLS_RULES.take10}</p>
                        </div>
                        <div>
                            <h5 className="font-sans font-bold text-xs text-black uppercase mb-0.5">
                                Take 20 Protocols
                            </h5>
                            <p>{GENERAL_SKILLS_RULES.take20}</p>
                        </div>
                        <div>
                            <h5 className="font-sans font-bold text-xs text-black uppercase mb-0.5">
                                Aid Another Action
                            </h5>
                            <p>{GENERAL_SKILLS_RULES.aidAnother}</p>
                        </div>
                    </div>
                </div>

                {/* Skill Ranks Per Level table */}
                <div className="border border-black p-4 bg-white rounded-sm shadow-[2px_2px_0px_rgba(0,0,0,1)] flex flex-col gap-3">
                    <span className="font-mono text-[9px] text-cyan-800 font-black block uppercase tracking-wider border-b border-black/10 pb-1">
                        // CLASS SYSTEM SKILL RANKS //
                    </span>
                    <div className="overflow-x-auto w-full">
                        <table className="w-full text-[10px] font-mono border-collapse text-left border border-black/10">
                            <thead>
                                <tr className="bg-neutral-900 text-white font-bold uppercase">
                                    <th className="p-1 px-2 border border-neutral-800">
                                        Class Type
                                    </th>
                                    <th className="p-1 px-2 border border-neutral-800">
                                        Code
                                    </th>
                                    <th className="p-1 px-2 border border-neutral-800 text-center">
                                        Ranks per Level
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-black/5">
                                {SKILL_RANKS_BY_CLASS.map((c, idx) => (
                                    <tr
                                        key={idx}
                                        className="hover:bg-neutral-50">
                                        <td className="p-1 px-2 border border-black/5 font-bold text-neutral-900">
                                            {c.className}
                                        </td>
                                        <td className="p-1 px-2 border border-black/5 font-bold text-neutral-500">
                                            {c.symbol}
                                        </td>
                                        <td className="p-1 px-2 border border-black/5 text-center text-neutral-800">
                                            {c.ranks}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* ================= IDENTIFY CREATURES & RECALL KNOWLEDGE MODULES ================= */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-2">
                {/* Identify Creatures Tables */}
                <div className="border border-black p-4 bg-white rounded-sm shadow-[2px_2px_0px_rgba(0,0,0,1)] flex flex-col gap-3">
                    <h5 className="font-sans font-black text-xs uppercase text-slate-900 border-b border-black/10 pb-1">
                        IDENTIFY CREATURES RULES
                    </h5>
                    <span className="font-serif text-[11px] text-neutral-600 leading-relaxed block">
                        You can use certain trained skills to identify alien
                        creatures you encounter. See the DCs and
                        biological/mystical associations below:
                    </span>
                    <div className="flex flex-col gap-3">
                        <table className="w-full text-[10px] font-mono text-left border border-black/10">
                            <thead>
                                <tr className="bg-neutral-800 text-[#F5F2E9] font-bold uppercase">
                                    <th className="p-1 px-2">
                                        Creature Rarity
                                    </th>
                                    <th className="p-1 px-2 text-center">
                                        DC Formula
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-black/5">
                                {SKILL_IDENTIFY_CREATURES_TABLES.rarity.map(
                                    (r, idx) => (
                                        <tr key={idx}>
                                            <td className="p-1 px-2 border-r border-black/5 text-neutral-900">
                                                {r.rarity}
                                            </td>
                                            <td className="p-1 px-2 text-center font-bold text-cyan-900">
                                                {r.dc}
                                            </td>
                                        </tr>
                                    ),
                                )}
                            </tbody>
                        </table>

                        <table className="w-full text-[10px] font-mono text-left border border-black/10">
                            <thead>
                                <tr className="bg-neutral-800 text-[#F5F2E9] font-bold uppercase">
                                    <th className="p-1 px-2">Creature Type</th>
                                    <th className="p-1 px-2 border-l border-neutral-700">
                                        Identifying Skill
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="grid grid-cols-2 divide-y divide-black/5 border-t border-black/10">
                                {SKILL_IDENTIFY_CREATURES_TABLES.matching.map(
                                    (m, idx) => (
                                        <tr
                                            key={idx}
                                            className="flex justify-between p-1 px-2 text-[9px] hover:bg-neutral-50 col-span-2">
                                            <td className="font-bold text-neutral-800">
                                                {m.type}
                                            </td>
                                            <td className="text-indigo-900 font-semibold">
                                                {m.skill}
                                            </td>
                                        </tr>
                                    ),
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Recall Knowledge Base DCs */}
                <div className="border border-black p-4 bg-white rounded-sm shadow-[2px_2px_0px_rgba(0,0,0,1)] flex flex-col gap-3">
                    <h5 className="font-sans font-black text-xs uppercase text-slate-900 border-b border-black/10 pb-1">
                        RECALL KNOWLEDGE BASE DCS
                    </h5>
                    <span className="font-serif text-[11px] text-neutral-600 leading-relaxed block">
                        You can recall historical facts, laws, alchemical
                        concepts, or cosmic theories. Really easy questions
                        require no training, but obscure knowledge requires high
                        checks:
                    </span>
                    <div className="overflow-x-auto">
                        <table className="w-full text-[10px] font-mono border-collapse text-left border border-black/10">
                            <thead>
                                <tr className="bg-neutral-800 text-white font-bold uppercase">
                                    <th className="p-1 px-2 border border-neutral-700">
                                        Question Difficulty
                                    </th>
                                    <th className="p-1 px-2 border border-neutral-700 text-center">
                                        Base DC
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-black/5Client">
                                {RECALL_KNOWLEDGE_DC_TABLE.map((dcRow, idx) => (
                                    <tr
                                        key={idx}
                                        className="hover:bg-neutral-50">
                                        <td className="p-1.5 px-2 border border-black/5 text-neutral-900">
                                            {dcRow.difficulty}
                                        </td>
                                        <td className="p-1.5 px-2 border border-black/5 text-center font-bold text-red-950">
                                            {dcRow.baseDc}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Recall Knowledge Skill Topics List */}
                <div className="border border-black p-4 bg-white rounded-sm shadow-[2px_2px_0px_rgba(0,0,0,1)] flex flex-col gap-3">
                    <h5 className="font-sans font-black text-xs uppercase text-slate-900 border-b border-black/10 pb-1">
                        RECALL KNOWLEDGE COGNITIVE TOPICS
                    </h5>
                    <div className="flex flex-col gap-2">
                        {SKILL_RECALL_KNOWLEDGE_TOPICS.map((topic, idx) => (
                            <div
                                key={idx}
                                className="p-1.5 bg-neutral-50 rounded-xs border border-black/5 text-[10px]">
                                <strong className="block text-cyan-900 uppercase font-mono tracking-wider">
                                    {topic.skill} Knowledge
                                </strong>
                                <span className="font-serif text-neutral-700 leading-snug block mt-0.5">
                                    {topic.topics}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ================= TABLE 5-1: COMPLETE SKILLS SUMMARY GRID ================= */}
            <h4 className="text-sm font-sans font-black text-black uppercase tracking-tight pb-1 mt-4 border-b border-black flex gap-2 items-baseline">
                <span>TABLE 5-1: MATRICES OF SKILLS & CLASS CORRELATIONS</span>
                <span className="text-[10px] font-mono font-normal text-neutral-400">
                    COMPLETE MANUAL REPLICA
                </span>
            </h4>
            <div className="overflow-x-auto border-2 border-black">
                <table className="w-full text-[10px] font-mono border-collapse text-left bg-white">
                    <thead>
                        <tr className="bg-neutral-900 text-white border-b-2 border-black font-bold uppercase">
                            <th className="p-2 border-r border-neutral-800">
                                Skill Name
                            </th>
                            <th className="p-2 text-center border-r border-neutral-800">
                                Attr
                            </th>
                            <th className="p-2 text-center border-r border-neutral-800">
                                UnTr?
                            </th>
                            <th className="p-2 text-center border-r border-neutral-800">
                                ACP?
                            </th>
                            <th className="p-2 text-center border-r border-neutral-800">
                                TrOn?
                            </th>
                            <th className="p-1 text-center font-bold text-[8.5px] bg-cyan-950 text-cyan-100 border-r border-neutral-800">
                                ENV
                            </th>
                            <th className="p-1 text-center font-bold text-[8.5px] bg-cyan-950 text-cyan-100 border-r border-neutral-800">
                                MEC
                            </th>
                            <th className="p-1 text-center font-bold text-[8.5px] bg-cyan-950 text-cyan-100 border-r border-neutral-800">
                                MYS
                            </th>
                            <th className="p-1 text-center font-bold text-[8.5px] bg-cyan-950 text-cyan-100 border-r border-neutral-800">
                                OPR
                            </th>
                            <th className="p-1 text-center font-bold text-[8.5px] bg-cyan-950 text-cyan-100 border-r border-neutral-800">
                                SLN
                            </th>
                            <th className="p-1 text-center font-bold text-[8.5px] bg-cyan-950 text-cyan-100 border-r border-neutral-800">
                                SLD
                            </th>
                            <th className="p-1 text-center font-bold text-[8.5px] bg-cyan-950 text-cyan-100">
                                TEC
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-black/10">
                        {SKILL_SUMMARY_TABLE_5_1.map((skill, idx) => (
                            <tr key={idx} className="hover:bg-neutral-50">
                                <td className="p-2 border-r border-black/10 font-bold text-neutral-900">
                                    {skill.name}
                                </td>
                                <td className="p-2 text-center border-r border-black/10 font-bold text-neutral-700">
                                    {skill.ability}
                                </td>
                                <td className="p-2 text-center border-r border-black/10 font-medium">
                                    {skill.untrained ? 'Yes' : 'No'}
                                </td>
                                <td className="p-2 text-center border-r border-black/10 font-medium text-red-900">
                                    {skill.armorCheck ? 'Yes*' : 'No'}
                                </td>
                                <td className="p-2 text-center border-r border-black/10 font-medium">
                                    {skill.trainedOnly ? 'Yes' : 'No'}
                                </td>
                                <td className="p-2 text-center border-r border-black/10 font-black font-sans text-xs">
                                    {skill.classEnvoy ? '*' : '--'}
                                </td>
                                <td className="p-2 text-center border-r border-black/10 font-black font-sans text-xs">
                                    {skill.classMechanic ? '*' : '--'}
                                </td>
                                <td className="p-2 text-center border-r border-black/10 font-black font-sans text-xs">
                                    {skill.classMystic ? '*' : '--'}
                                </td>
                                <td className="p-2 text-center border-r border-black/10 font-black font-sans text-xs">
                                    {skill.classOperative ? '*' : '--'}
                                </td>
                                <td className="p-2 text-center border-r border-black/10 font-black font-sans text-xs">
                                    {skill.classSolarian ? '*' : '--'}
                                </td>
                                <td className="p-2 text-center border-r border-black/10 font-black font-sans text-xs">
                                    {skill.classSoldier ? '*' : '--'}
                                </td>
                                <td className="p-2 text-center font-black font-sans text-xs">
                                    {skill.classTechnomancer ? '*' : '--'}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className="bg-neutral-100 p-2 font-mono text-[8.5px] text-neutral-500 uppercase border-t border-black">
                    * ACP indicates that an Armor Check Penalty applies to most
                    Strength- and Dexterity-based skill checks.
                </div>
            </div>

            {/* ================= DETAILED INDIVIDUAL SKILL ENTRIES (UNROLLED LAYOUT WITH NO SCROLLBARS) ================= */}
            <h4 className="text-sm font-sans font-black text-black uppercase tracking-tight pb-1 mt-6 border-b border-black">
                CHRONOS REGISTER // INDIVIDUAL SKILL DICTIONARY (ALPHABETICAL
                REPLICA)
            </h4>

            <div className="flex flex-col gap-8">
                {ALIEN_SKILLS_DETAIL.map((skill, skIdx) => (
                    <div
                        key={skIdx}
                        className="border-2 border-black bg-white rounded-sm p-4 shadow-[3px_3px_0px_rgba(0,0,0,1)] flex flex-col gap-4">
                        {/* Title & Badge */}
                        <div className="flex justify-between items-baseline border-b border-black/20 pb-2">
                            <h5 className="font-sans font-black text-base text-cyan-950 uppercase flex items-center gap-2">
                                <span className="bg-black text-[#F5F2E9] px-2 py-0.5 font-mono text-[10px] font-bold">
                                    SK_ID_{String(skIdx + 1).padStart(2, '0')}
                                </span>
                                <span>{skill.name}</span>
                            </h5>
                            <span className="font-mono text-[10px] font-bold text-neutral-500 bg-[#eae6db] px-2 rounded-xs border border-neutral-300">
                                {skill.pageRef}
                            </span>
                        </div>

                        {/* Core Description */}
                        <p className="font-serif text-xs md:text-sm text-neutral-850 leading-relaxed italic bg-neutral-50 border-l-2 border-black/30 p-2.5">
                            "{skill.description}"
                        </p>

                        {/* Tasks with Nested Rules and Tables */}
                        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-1">
                            {skill.tasks.map((task, tkIdx) => (
                                <div
                                    key={tkIdx}
                                    className="border border-neutral-300 rounded-sm p-3.5 bg-[#FAF8F5] flex flex-col gap-3 shadow-xs">
                                    <h6 className="font-sans font-black text-xs text-indigo-900 border-b border-neutral-300 pb-1 flex items-center justify-between">
                                        <span>{task.name.toUpperCase()}</span>
                                        <span className="text-[8.5px] font-mono text-neutral-400 font-bold">
                                            TASK_SPEC_0{tkIdx + 1}
                                        </span>
                                    </h6>
                                    <p className="font-serif text-[11.5px] leading-relaxed text-neutral-700">
                                        {task.text}
                                    </p>

                                    {/* Render nested tables if they exist */}
                                    {task.tables &&
                                        task.tables.map((tbl, tbIdx) => (
                                            <div
                                                key={tbIdx}
                                                className="flex flex-col gap-1.5 mt-2">
                                                <span className="font-sans font-black text-[9px] uppercase tracking-wide text-neutral-800">
                                                    {tbl.title}
                                                </span>
                                                <table className="w-full text-[9px] font-mono border-collapse text-left border border-black/10 bg-white">
                                                    <thead>
                                                        <tr className="bg-neutral-800 text-white font-bold">
                                                            {tbl.headers.map(
                                                                (h, i) => (
                                                                    <th
                                                                        key={i}
                                                                        className="p-1 px-2 border border-neutral-700 first:w-2/3 last:text-center last:w-1/3">
                                                                        {h}
                                                                    </th>
                                                                ),
                                                            )}
                                                        </tr>
                                                    </thead>
                                                    <tbody className="divide-y divide-black/5">
                                                        {tbl.rows.map(
                                                            (row, rIdx) => (
                                                                <tr
                                                                    key={rIdx}
                                                                    className="hover:bg-neutral-50">
                                                                    <td className="p-1 px-2 border-r border-black/5 text-neutral-900 leading-snug">
                                                                        {
                                                                            row.col1
                                                                        }
                                                                    </td>
                                                                    <td className="p-1 px-2 text-center font-bold text-slate-800">
                                                                        {
                                                                            row.col2
                                                                        }
                                                                    </td>
                                                                    {row.col3 && (
                                                                        <td className="p-1 px-2 text-center text-neutral-700 font-medium">
                                                                            {
                                                                                row.col3
                                                                            }
                                                                        </td>
                                                                    )}
                                                                    {row.col4 && (
                                                                        <td className="p-1 px-2 text-center text-neutral-700 font-medium">
                                                                            {
                                                                                row.col4
                                                                            }
                                                                        </td>
                                                                    )}
                                                                </tr>
                                                            ),
                                                        )}
                                                    </tbody>
                                                </table>
                                                {tbl.note && (
                                                    <div className="font-mono text-[7.5px] text-neutral-400 lowercase leading-tight">
                                                        {tbl.note}
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
