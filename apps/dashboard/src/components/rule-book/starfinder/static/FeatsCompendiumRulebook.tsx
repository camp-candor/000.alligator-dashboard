import React, { useState, useMemo, useRef, useEffect } from 'react'
import {
    FEATS_RULES_OVERVIEW,
    FEATS_TABLE_6_1,
    INDIVIDUAL_FEATS_DETAIL,
    type FeatTableRow,
    type FeatDetails,
} from '../featsDetailsData'
import {
    Search,
    Filter,
    HelpCircle,
    Swords,
    BookOpen,
    AlertCircle,
    Sparkles,
    ShieldAlert,
    ArrowUpRight,
} from 'lucide-react'

export default function FeatsCompendiumRulebook() {
    const [searchTerm, setSearchTerm] = useState('')
    const [activeTab, setActiveTab] = useState<'all' | 'combat' | 'general'>(
        'all',
    )
    const [prereqQuery, setPrereqQuery] = useState('')
    const [selectedFeatName, setSelectedFeatName] = useState<string | null>(
        'Adaptive Fighting',
    )
    const [highlightedRow, setHighlightedRow] = useState<number | null>(null)

    const spotlightRef = useRef<HTMLDivElement>(null)

    // Normalize name for lookups
    const normalizeName = (name: string) => {
        return name
            .replace(/\*/g, '')
            .replace(/\s*\(Combat\)/gi, '')
            .trim()
    }

    // Filter the Table rows
    const filteredTableRows = useMemo(() => {
        return FEATS_TABLE_6_1.filter((row) => {
            const normalizedRowName = normalizeName(row.name)

            // Keyword match
            const matchesSearch =
                normalizedRowName
                    .toLowerCase()
                    .includes(searchTerm.toLowerCase()) ||
                row.benefit.toLowerCase().includes(searchTerm.toLowerCase())

            // Type match
            const matchesType =
                activeTab === 'all' ||
                (activeTab === 'combat' && row.isCombat) ||
                (activeTab === 'general' && !row.isCombat)

            // Prerequisite filter match
            const matchesPrereq =
                !prereqQuery ||
                row.prerequisites
                    .toLowerCase()
                    .includes(prereqQuery.toLowerCase())

            return matchesSearch && matchesType && matchesPrereq
        })
    }, [searchTerm, activeTab, prereqQuery])

    // Filter the detailed cards
    const filteredDetailedCards = useMemo(() => {
        return INDIVIDUAL_FEATS_DETAIL.filter((feat) => {
            const normalizedFeatName = normalizeName(feat.name)

            const matchesSearch =
                normalizedFeatName
                    .toLowerCase()
                    .includes(searchTerm.toLowerCase()) ||
                feat.shortDesc
                    .toLowerCase()
                    .includes(searchTerm.toLowerCase()) ||
                feat.benefit.toLowerCase().includes(searchTerm.toLowerCase()) ||
                (feat.normal &&
                    feat.normal
                        .toLowerCase()
                        .includes(searchTerm.toLowerCase())) ||
                (feat.special &&
                    feat.special
                        .toLowerCase()
                        .includes(searchTerm.toLowerCase()))

            const matchesType =
                activeTab === 'all' ||
                (activeTab === 'combat' && feat.isCombat) ||
                (activeTab === 'general' && !feat.isCombat)

            const matchesPrereq =
                !prereqQuery ||
                (feat.prerequisites &&
                    feat.prerequisites
                        .toLowerCase()
                        .includes(prereqQuery.toLowerCase()))

            return matchesSearch && matchesType && matchesPrereq
        })
    }, [searchTerm, activeTab, prereqQuery])

    // Find currently selected feat for the Spotlight panel
    const selectedFeatDetail = useMemo(() => {
        if (!selectedFeatName) return null
        const cleanSelectedName = normalizeName(selectedFeatName)
        return INDIVIDUAL_FEATS_DETAIL.find(
            (feat) =>
                normalizeName(feat.name).toLowerCase() ===
                cleanSelectedName.toLowerCase(),
        )
    }, [selectedFeatName])

    const selectRowAndScroll = (featName: string, idx: number) => {
        const cleanName = normalizeName(featName)
        setSelectedFeatName(cleanName)
        setHighlightedRow(idx)

        // Scroll the spotlight into view
        spotlightRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest',
        })
    }

    return (
        <div
            className="border-4 border-double border-black p-4 sm:p-6 bg-[#FAF8F5] shadow-[4px_4px_0px_rgba(0,0,0,1)] flex flex-col gap-6 font-sans mt-8 text-black"
            id="feats-compendium-container">
            {/* ================= HEADER SECTION MIMICKING THE CORE RULEBOOK ================= */}
            <div className="flex flex-col gap-2 border-b-4 border-black pb-4 text-black relative">
                <div className="flex justify-between items-start">
                    <div className="flex flex-col gap-1">
                        <span className="text-indigo-800 text-[10px] font-mono font-black tracking-widest uppercase block">
                            DATABASE REGISTER // CHAPTER VI: FEATS
                        </span>
                        <h3 className="text-2xl md:text-3xl font-black text-black uppercase tracking-tight mt-0.5">
                            FEATS COMPENDIUM REGISTER
                        </h3>
                    </div>
                    {/* Chapter counter badge */}
                    <div className="flex items-center justify-center h-12 w-12 rounded-full border-4 border-red-600 bg-red-100 shadow-[2px_2px_0px_rgba(0,0,0,1)] text-red-600 font-mono font-black text-xl">
                        6
                    </div>
                </div>

                <p className="font-serif italic text-sm text-neutral-800 leading-relaxed bg-white border-l-4 border-red-600 p-3 shadow-xs">
                    "{FEATS_RULES_OVERVIEW.intro}"
                </p>
            </div>

            {/* ================= CORE RULES PROTOCOLS ================= */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-2">
                <div className="border-2 border-black p-4 bg-white rounded-xs shadow-[2px_2px_0px_rgba(0,0,0,1)] flex flex-col gap-3">
                    <h4 className="text-xs font-mono font-black text-red-600 uppercase tracking-widest pb-1 border-b border-black flex justify-between">
                        <span>I. PREREQUISITES PROTOCOLS</span>
                        <span className="text-neutral-400">PAG. 152</span>
                    </h4>
                    <p className="font-serif text-xs text-neutral-700 leading-relaxed">
                        {FEATS_RULES_OVERVIEW.prerequisites}
                    </p>
                </div>

                <div className="border-2 border-black p-4 bg-white rounded-xs shadow-[2px_2px_0px_rgba(0,0,0,1)] flex flex-col gap-3">
                    <h4 className="text-xs font-mono font-black text-indigo-800 uppercase tracking-widest pb-1 border-b border-black flex justify-between">
                        <span>II. COMBAT FEATS PROTOCOLS</span>
                        <span className="text-neutral-400">PAG. 152</span>
                    </h4>
                    <p className="font-serif text-xs text-neutral-700 leading-relaxed">
                        {FEATS_RULES_OVERVIEW.combatFeats}
                    </p>
                </div>
            </div>

            {/* ================= DESCRIPTIONS FORMAT SCHEMA ================= */}
            <div className="border-2 border-black p-4 bg-[#f8fafc] rounded-xs shadow-[2px_2px_0px_rgba(0,0,0,1)] flex flex-col gap-3">
                <h4 className="text-xs font-mono font-black text-slate-805 uppercase tracking-widest pb-1 border-b border-black">
                    FEAT DESCRIPTION STRUCTURAL SCHEMATICS
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 font-serif text-neutral-700 text-xs leading-relaxed">
                    <div className="flex flex-col gap-1">
                        <strong className="font-sans font-black uppercase text-[10px] text-indigo-900">
                            Feat Name Format
                        </strong>
                        <p>{FEATS_RULES_OVERVIEW.formatName}</p>
                    </div>
                    <div className="flex flex-col gap-1">
                        <strong className="font-sans font-black uppercase text-[10px] text-amber-800">
                            Prerequisites Requirement
                        </strong>
                        <p>{FEATS_RULES_OVERVIEW.formatPrereq}</p>
                    </div>
                    <div className="flex flex-col gap-1">
                        <strong className="font-sans font-black uppercase text-[10px] text-green-800">
                            Benefit Expression
                        </strong>
                        <p>{FEATS_RULES_OVERVIEW.formatBenefit}</p>
                    </div>
                    <div className="flex flex-col gap-1 mt-1">
                        <strong className="font-sans font-black uppercase text-[10px] text-red-800">
                            Normal Restrictions
                        </strong>
                        <p>{FEATS_RULES_OVERVIEW.formatNormal}</p>
                    </div>
                    <div className="flex flex-col gap-1 mt-1 col-span-1 md:col-span-2">
                        <strong className="font-sans font-black uppercase text-[10px] text-purple-800">
                            Special Exception Cases
                        </strong>
                        <p>{FEATS_RULES_OVERVIEW.formatSpecial}</p>
                    </div>
                </div>
            </div>

            {/* ================= INTERACTIVE SEARCH & FILTERS CONTROLS ================= */}
            <div className="border-4 border-black bg-yellow-50/50 p-4 rounded-xs shadow-[3px_3px_0px_rgba(0,0,0,1)] flex flex-col gap-3">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b-2 border-black pb-2">
                    <div className="flex items-center gap-2">
                        <Filter className="h-4 w-4 text-black shrink-0" />
                        <h4 className="font-mono font-black text-xs uppercase tracking-widest text-black">
                            INTELLIGENT COMPENDIUM REGISTRY FILTERING
                        </h4>
                    </div>
                    <span className="font-mono text-[10px] bg-black text-[#FAF8F5] px-2 py-0.5 rounded-sm">
                        STATUS: ACTIVE INDEXING
                    </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                    {/* Text keywords search */}
                    <div className="md:col-span-4 flex flex-col gap-1">
                        <label className="font-mono text-[9px] font-bold text-neutral-650 uppercase">
                            SEARCH FEAT NAME / BENEFIT
                        </label>
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Type keywords (e.g. Cleave, bonus, armor)..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full bg-white border-2 border-black p-2 pr-8 font-mono text-xs focus:ring-1 focus:ring-black outline-hidden"
                            />
                            <Search className="absolute right-2.5 top-3 h-3.5 w-3.5 text-neutral-400" />
                        </div>
                    </div>

                    {/* Spell / Prerequisites search criteria */}
                    <div className="md:col-span-4 flex flex-col gap-1">
                        <label className="font-mono text-[9px] font-bold text-neutral-650 uppercase">
                            FILTER BY SPECIFIC PREREQUISITE
                        </label>
                        <input
                            type="text"
                            placeholder="e.g. Str 13, Dex 15, Base attack..."
                            value={prereqQuery}
                            onChange={(e) => setPrereqQuery(e.target.value)}
                            className="w-full bg-white border-2 border-black p-2 font-mono text-xs focus:ring-1 focus:ring-black outline-hidden"
                        />
                    </div>

                    {/* Quick Categorical tabs */}
                    <div className="md:col-span-4 flex flex-col gap-1">
                        <label className="font-mono text-[9px] font-bold text-neutral-650 uppercase">
                            CATEGORY DESIGNATION
                        </label>
                        <div className="grid grid-cols-3 gap-1 h-9.5">
                            <button
                                onClick={() => setActiveTab('all')}
                                className={`border-2 border-black text-xs font-mono transition-colors font-bold ${
                                    activeTab === 'all'
                                        ? 'bg-black text-white'
                                        : 'bg-white hover:bg-neutral-100 text-black'
                                }`}>
                                ALL ({FEATS_TABLE_6_1.length})
                            </button>
                            <button
                                onClick={() => setActiveTab('combat')}
                                className={`border-2 border-black text-xs font-mono transition-colors font-bold ${
                                    activeTab === 'combat'
                                        ? 'bg-red-650 text-white'
                                        : 'bg-white hover:bg-red-50 text-red-650'
                                }`}>
                                COMBAT
                            </button>
                            <button
                                onClick={() => setActiveTab('general')}
                                className={`border-2 border-black text-xs font-mono transition-colors font-bold ${
                                    activeTab === 'general'
                                        ? 'bg-indigo-900 text-white'
                                        : 'bg-white hover:bg-indigo-50 text-indigo-900'
                                }`}>
                                GENERAL
                            </button>
                        </div>
                    </div>
                </div>

                {/* Counters & Reset badge */}
                <div className="flex flex-wrap items-center justify-between text-[11px] font-mono bg-neutral-100 p-2 border border-black/50">
                    <div className="flex gap-4">
                        <span>
                            MATCHING STATS-RANGE:{' '}
                            <strong className="text-black">
                                {filteredTableRows.length}
                            </strong>{' '}
                            FEATS FOUND
                        </span>
                        <span>|</span>
                        <span>
                            TOTAL ARCHIVE:{' '}
                            <strong className="text-neutral-700">
                                {FEATS_TABLE_6_1.length}
                            </strong>{' '}
                            STANDARD REGISTERED
                        </span>
                    </div>
                    {(searchTerm || prereqQuery || activeTab !== 'all') && (
                        <button
                            onClick={() => {
                                setSearchTerm('')
                                setPrereqQuery('')
                                setActiveTab('all')
                            }}
                            className="text-red-700 font-bold hover:underline">
                            CLEAR PRE-SETS [x]
                        </button>
                    )}
                </div>
            </div>

            {/* ================= SPOTLIGHT SPECIAL SELECTION VIEW ================= */}
            <div
                ref={spotlightRef}
                className="border-4 border-black bg-stone-900 text-[#FAF8F5] p-5 rounded-xs shadow-[4px_4px_0px_rgba(0,0,0,1)] scroll-mt-6">
                <div className="flex items-center gap-2 border-b border-stone-700 pb-3 mb-4">
                    <Sparkles className="h-5 w-5 text-amber-400 shrink-0" />
                    <div className="flex-1">
                        <span className="text-[9px] font-mono tracking-widest text-amber-400 font-bold uppercase block">
                            SENSORY TRANSMISSION DECODER // SELECTED FEAT
                            SPOTLIGHT
                        </span>
                        <h4 className="text-base font-black font-sans uppercase tracking-tight text-white leading-none mt-1">
                            {selectedFeatDetail
                                ? selectedFeatDetail.name
                                : 'CHOOSE A FEAT FROM THE SYSTEM MATRIX'}
                        </h4>
                    </div>
                    <span className="font-mono text-xs text-neutral-400 bg-stone-800 border border-stone-750 px-2 py-1 rounded-sm">
                        {selectedFeatDetail
                            ? selectedFeatDetail.pageRef
                            : 'PAGE ---'}
                    </span>
                </div>

                {selectedFeatDetail ? (
                    <div className="flex flex-col gap-4">
                        <div className="text-sm font-serif italic text-stone-300 leading-relaxed bg-stone-850 p-3 border-l-4 border-amber-400">
                            "{selectedFeatDetail.shortDesc}"
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Left Column: Requirements */}
                            <div className="bg-stone-950 p-3.5 border-2 border-stone-800 rounded-sm flex flex-col gap-2.5">
                                <span className="text-[10px] font-mono text-amber-500 font-bold uppercase tracking-wider block border-b border-stone-800 pb-1">
                                    TACTICAL SYSTEM CONSTRUCT
                                </span>

                                <div className="flex flex-col gap-1">
                                    <span className="font-mono text-[9px] text-neutral-400 uppercase font-black">
                                        CLASSIFICATION:
                                    </span>
                                    <span
                                        className={`text-xs font-bold ${selectedFeatDetail.isCombat ? 'text-red-400' : 'text-indigo-400'}`}>
                                        {selectedFeatDetail.isCombat
                                            ? 'SOLDIER COMBAT BONUS'
                                            : 'UNIVERSAL INHERENT'}
                                    </span>
                                </div>

                                <div className="flex flex-col gap-1">
                                    <span className="font-mono text-[9px] text-neutral-400 uppercase font-black">
                                        PREREQUISITES:
                                    </span>
                                    <span className="text-xs font-serif text-white">
                                        {selectedFeatDetail.prerequisites ||
                                            '-- None'}
                                    </span>
                                </div>
                            </div>

                            {/* Right Column: Benefit Details */}
                            <div className="bg-stone-950 p-3.5 border-2 border-stone-800 rounded-sm flex flex-col gap-2.5">
                                <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-wider block border-b border-stone-805 pb-1">
                                    OPERATIONAL BENEFITS (BENEFIT)
                                </span>
                                <p className="text-xs font-serif text-stone-200 leading-relaxed">
                                    {selectedFeatDetail.benefit}
                                </p>
                            </div>
                        </div>

                        {/* Optional Specific rules */}
                        {(selectedFeatDetail.normal ||
                            selectedFeatDetail.special) && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-stone-800 pt-3 mt-1">
                                {selectedFeatDetail.normal && (
                                    <div className="bg-red-950/20 p-3 border border-red-900/40 rounded-sm flex flex-col gap-1.5">
                                        <div className="flex items-center gap-1 text-red-400">
                                            <ShieldAlert className="h-4 w-4 shrink-0" />
                                            <span className="text-[9px] font-mono font-bold uppercase tracking-wider">
                                                NORMAL PROTOCOLS (NO FEAT)
                                            </span>
                                        </div>
                                        <p className="text-[11px] font-serif text-stone-300 leading-relaxed">
                                            {selectedFeatDetail.normal}
                                        </p>
                                    </div>
                                )}

                                {selectedFeatDetail.special && (
                                    <div className="bg-indigo-950/20 p-3 border border-indigo-900/40 rounded-sm flex flex-col gap-1.5">
                                        <div className="flex items-center gap-1 text-indigo-450">
                                            <HelpCircle className="h-4 w-4 shrink-0" />
                                            <span className="text-[9px] font-mono font-bold uppercase tracking-wider">
                                                UTILITY RULES SPECIAL EXCEPTION
                                            </span>
                                        </div>
                                        <p className="text-[11px] font-serif text-stone-300 leading-relaxed">
                                            {selectedFeatDetail.special}
                                        </p>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="text-center py-6 text-stone-400 font-mono text-xs flex flex-col items-center gap-2">
                        <BookOpen className="h-8 w-8 text-stone-605" />
                        <span>
                            SELECT ANY ROW IN THE MATRIX TO EXTRACT OFFICIAL
                            REGISTER MEMORIES
                        </span>
                    </div>
                )}
            </div>

            {/* ================= TABLE 6-1: FEATS INDEX REGISTER ================= */}
            <div className="mt-4 flex flex-col gap-2">
                <div className="flex justify-between items-baseline border-b-2 border-black pb-1">
                    <h4 className="text-sm font-sans font-black text-black uppercase tracking-tight flex items-center gap-2">
                        TABLE 6-1: STATUTORY FEATS REGISTRY MATRIX
                        {filteredTableRows.length !==
                            FEATS_TABLE_6_1.length && (
                            <span className="font-mono text-[9px] bg-indigo-100 text-indigo-900 px-1.5 py-0.5 border border-indigo-200">
                                FILTERED // SHOWING {filteredTableRows.length}{' '}
                                OF {FEATS_TABLE_6_1.length}
                            </span>
                        )}
                    </h4>
                    <span className="font-mono text-[10px] text-neutral-400">
                        PAGES 152 - 154
                    </span>
                </div>

                <p className="text-[11px] text-neutral-600 font-serif leading-none italic">
                    Click on any feat's row in this system matrix to output its
                    full rulebook page transcriptions above!
                </p>

                <div className="border-2 border-black overflow-x-auto rounded-xs bg-white">
                    <table className="w-full text-xs font-mono border-collapse text-left">
                        <thead>
                            <tr className="bg-neutral-950 text-white font-bold uppercase text-[10px] tracking-wide border-b-2 border-black select-none">
                                <th className="p-2 border-r border-neutral-800 w-1/4">
                                    Feat Name
                                </th>
                                <th className="p-2 border-r border-neutral-800 w-1/3">
                                    Prerequisites
                                </th>
                                <th className="p-2">Benefit Summary</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-200">
                            {filteredTableRows.length > 0 ? (
                                filteredTableRows.map((row, idx) => {
                                    const cleanRowName = normalizeName(row.name)
                                    const isSelected =
                                        selectedFeatName?.toLowerCase() ===
                                        cleanRowName.toLowerCase()

                                    return (
                                        <tr
                                            key={idx}
                                            onClick={() =>
                                                selectRowAndScroll(
                                                    row.name,
                                                    idx,
                                                )
                                            }
                                            className={`cursor-pointer transition-all ${
                                                isSelected
                                                    ? 'bg-amber-100/80 font-bold border-l-4 border-l-amber-500'
                                                    : 'hover:bg-neutral-50'
                                            }`}>
                                            <td className="p-2 border-r border-neutral-200 font-bold font-sans text-[11px] text-neutral-900 flex items-center justify-between gap-1.5">
                                                <div className="flex items-center gap-1.5">
                                                    {row.isCombat ? (
                                                        <span
                                                            className="h-2.5 w-2.5 rounded-full bg-red-650 block shrink-0"
                                                            title="Combat Feat"></span>
                                                    ) : (
                                                        <span
                                                            className="h-2.5 w-2.5 rounded-full bg-indigo-650 block shrink-0"
                                                            title="General Feat"></span>
                                                    )}
                                                    <span className="uppercase">
                                                        {row.name}
                                                    </span>
                                                </div>
                                                <ArrowUpRight className="h-3 w-3 text-neutral-400 shrink-0" />
                                            </td>
                                            <td className="p-2 border-r border-neutral-200 font-sans text-xs text-neutral-600">
                                                {row.prerequisites}
                                            </td>
                                            <td className="p-2 font-serif text-xs text-neutral-850 leading-normal">
                                                {row.benefit}
                                            </td>
                                        </tr>
                                    )
                                })
                            ) : (
                                <tr>
                                    <td
                                        colSpan={3}
                                        className="p-6 text-center text-neutral-500">
                                        No matching feats found for your
                                        filtering criteria. Check keyword
                                        spelling or clear current presets.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
                <span className="text-[9px] font-mono text-neutral-500 block italic leading-none mt-1">
                    * This is a combat feat and can be selected as a soldier
                    bonus feat.
                </span>
            </div>

            {/* ================= COMPREHENSIVE INDIVIDUAL FEAT ENTRIES ================= */}
            <div className="mt-6 flex flex-col gap-4">
                <div className="flex justify-between items-baseline border-b-2 border-black pb-1 mb-2">
                    <h4 className="text-sm font-sans font-black text-black uppercase tracking-tight">
                        DETAILED STATUTORY REGISTRY ENTRIES (UNROLLED)
                    </h4>
                    <span className="font-mono text-[10px] text-neutral-400">
                        PAGES 154 - 163
                    </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredDetailedCards.length > 0 ? (
                        filteredDetailedCards.map((feat, idx) => {
                            const cleanFeatName = normalizeName(feat.name)
                            const isSelected =
                                selectedFeatName?.toLowerCase() ===
                                cleanFeatName.toLowerCase()

                            return (
                                <div
                                    key={idx}
                                    onClick={() =>
                                        setSelectedFeatName(cleanFeatName)
                                    }
                                    className={`border-2 border-black bg-white p-4 rounded-xs shadow-[3px_3px_0px_rgba(0,0,0,1)] flex flex-col gap-3 cursor-pointer transition-all ${
                                        isSelected
                                            ? 'ring-4 ring-amber-400 bg-amber-50/10 shadow-[4px_4px_0px_rgba(0,0,0,1)]'
                                            : 'hover:border-neutral-500'
                                    }`}>
                                    {/* Header block */}
                                    <div className="flex justify-between items-start border-b border-dashed border-neutral-300 pb-2">
                                        <div className="flex flex-col gap-0.5">
                                            {feat.isCombat ? (
                                                <span className="text-[8px] font-mono font-bold text-red-650 uppercase tracking-widest flex items-center gap-1">
                                                    <Swords className="h-2 w-2 shrink-0" />
                                                    SOLDIER COMBAT STANDARD //
                                                    FEAT
                                                </span>
                                            ) : (
                                                <span className="text-[8px] font-mono font-bold text-indigo-700 uppercase tracking-widest flex items-center gap-1">
                                                    <BookOpen className="h-2 w-2 shrink-0" />
                                                    UNIVERSAL INHERENT // FEAT
                                                </span>
                                            )}
                                            <h5 className="font-sans font-black text-sm uppercase text-slate-950 mt-0.5 leading-snug">
                                                {feat.name}
                                            </h5>
                                        </div>
                                        <span className="shrink-0 font-mono text-[9px] font-bold text-slate-500 bg-slate-100 border border-slate-300 px-1.5 py-0.5 rounded-sm">
                                            {feat.pageRef}
                                        </span>
                                    </div>

                                    {/* Text content details */}
                                    <div className="flex flex-col gap-2.5 text-xs text-neutral-800 font-serif leading-relaxed">
                                        <p className="italic text-neutral-500 bg-[#FAF8F5] p-2 border-l-2 border-slate-400 rounded-xs text-[11px]">
                                            "{feat.shortDesc}"
                                        </p>

                                        {feat.prerequisites && (
                                            <div className="flex flex-col gap-0.5">
                                                <strong className="font-sans font-black text-[9px] uppercase tracking-wider text-amber-800">
                                                    Prerequisites:
                                                </strong>
                                                <p className="text-neutral-700 text-[11.5px]">
                                                    {feat.prerequisites}
                                                </p>
                                            </div>
                                        )}

                                        <div className="flex flex-col gap-0.5">
                                            <strong className="font-sans font-black text-[9px] uppercase tracking-wider text-green-800">
                                                Benefit:
                                            </strong>
                                            <p className="text-neutral-800 text-[11.5px]">
                                                {feat.benefit}
                                            </p>
                                        </div>

                                        {feat.normal && (
                                            <div className="flex flex-col gap-0.5 bg-red-50/50 p-2 border border-red-100 rounded-sm">
                                                <strong className="font-sans font-black text-[9px] uppercase tracking-wider text-red-800">
                                                    Normal Rules:
                                                </strong>
                                                <p className="text-neutral-700 text-[11px] leading-relaxed">
                                                    {feat.normal}
                                                </p>
                                            </div>
                                        )}

                                        {feat.special && (
                                            <div className="flex flex-col gap-0.5 bg-indigo-50/30 p-2 border border-indigo-100 rounded-sm">
                                                <strong className="font-sans font-black text-[9px] uppercase tracking-wider text-indigo-800">
                                                    Special Note:
                                                </strong>
                                                <p className="text-neutral-700 text-[11px] leading-relaxed">
                                                    {feat.special}
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )
                        })
                    ) : (
                        <div className="col-span-2 py-8 text-center text-neutral-500 font-mono text-xs">
                            No detailed cards match the current search filters.
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
