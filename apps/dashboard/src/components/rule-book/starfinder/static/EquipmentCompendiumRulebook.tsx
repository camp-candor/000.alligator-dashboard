import React from 'react'
import {
    EQUIPMENT_INTRO,
    WEAPONS_RULES,
    WEAPON_SPECIAL_PROPERTIES,
    CRITICAL_HIT_EFFECTS,
    TABLE_7_11_WOUNDING,
    BASIC_MELEE_WEAPONS,
    ADVANCED_MELEE_WEAPONS,
    SMALL_ARMS,
    LONGARMS_SAMPLE,
    HEAVY_WEAPONS_SAMPLE,
    SNIPER_WEAPONS,
    GRENADES_SAMPLE,
    SOLARIAN_CRYSTALS_SAMPLE,
    WEAPON_DESCRIPTIONS,
} from '../equipmentDetailsData'
import {
    ShieldAlert,
    Coins,
    Package,
    Boxes,
    Zap,
    Sword,
    Shield,
    FileText,
    AlertOctagon,
    Flame,
    Snowflake,
    Crosshair,
    Sparkles,
    Info,
} from 'lucide-react'
import AugmentationsRegistry from './AugmentationsRegistry'
import ComputersRegistry from './ComputersRegistry'
import TechnologicalItemsRegistry from './TechnologicalItemsRegistry'
import MagicItemsRegistry from './MagicItemsRegistry'
import HybridItemsRegistry from './HybridItemsRegistry'
import VehiclesRegistry from './VehiclesRegistry'
import OtherPurchasesRegistry from './OtherPurchasesRegistry'
import TacticalMovementRegistry from './TacticalMovementRegistry'
import TacticalSensesRegistry from './TacticalSensesRegistry'
import SpecialAbilitiesRegistry from './SpecialAbilitiesRegistry'
import BonusesAndPenaltiesRegistry from './BonusesAndPenaltiesRegistry'
import CombatModifiersExpanded from './CombatModifiersExpanded'
import SpecialCombatSituations from './SpecialCombatSituations'
import MagicAndSpellsCompendium from './MagicAndSpellsCompendium'
import MagicSpellsExtendedRegistry from './MagicSpellsExtendedRegistry'
import GameMasteringRegistry from './GameMasteringRegistry'

export default function EquipmentCompendiumRulebook() {
    return (
        <div
            className="border-4 border-double border-black p-4 sm:p-6 bg-[#FAF8F5] shadow-[4px_4px_0px_rgba(0,0,0,1)] flex flex-col gap-6 font-sans mt-8 text-black"
            id="equipment-compendium-container">
            {/* ================= HEADER SECTION MIMICKING THE CORE RULEBOOK ================= */}
            <div className="flex flex-col gap-2 border-b-4 border-black pb-4 text-black relative">
                <div className="flex justify-between items-start">
                    <div className="flex flex-col gap-1">
                        <span className="text-red-700 text-[10px] font-mono font-black tracking-widest uppercase block">
                            RULES ENGINE REGISTER // CHAPTER VII: EQUIPMENT
                        </span>
                        <h3 className="text-2xl md:text-3xl font-black text-black uppercase tracking-tight mt-0.5">
                            EQUIPMENT & WEAPON PROTOCOLS
                        </h3>
                    </div>
                    {/* Chapter counter badge mimicking Image 1 */}
                    <div className="flex items-center justify-center h-12 w-12 rounded-full border-4 border-red-600 bg-red-100 shadow-[2px_2px_0px_rgba(0,0,0,1)] text-red-600 font-mono font-black text-xl shrink-0">
                        {EQUIPMENT_INTRO.chapter}
                    </div>
                </div>

                <div className="bg-[#eae6db]/40 border-l-4 border-red-600 p-4 font-serif text-sm text-neutral-800 leading-relaxed shadow-xs italic">
                    "{EQUIPMENT_INTRO.introText}"
                </div>
            </div>

            {/* ================= CURRENCY, CREDSTICKS & STARTRADE PROTOCOLS ================= */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Left column - Currency (8 cols) */}
                <div className="lg:col-span-8 flex flex-col gap-4 border-2 border-black p-4 bg-white rounded-xs shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                    <h4 className="text-sm font-mono font-black text-red-600 uppercase tracking-widest pb-1 border-b border-black flex justify-between items-center">
                        <span className="flex items-center gap-2">
                            <Coins className="w-4 h-4 text-red-600" />
                            {EQUIPMENT_INTRO.currency.title} &{' '}
                            {EQUIPMENT_INTRO.credsticks.title}
                        </span>
                        <span className="text-neutral-400 font-mono text-[10px]">
                            PAG. 166
                        </span>
                    </h4>

                    <div className="font-serif text-xs text-neutral-700 leading-relaxed flex flex-col gap-3">
                        <p className="font-bold underline text-black">
                            Pact Credit Standard Conversion:
                        </p>
                        {EQUIPMENT_INTRO.currency.paragraphs.map((p, idx) => (
                            <p key={idx}>{p}</p>
                        ))}

                        <p className="font-black text-black mt-1 uppercase text-[10px] tracking-wide border-t border-dotted border-black/20 pt-2">
                            Credstick Specifications & Bank Kiosk Security:
                        </p>
                        {EQUIPMENT_INTRO.credsticks.paragraphs.map((p, idx) => (
                            <p key={idx}>{p}</p>
                        ))}
                    </div>
                </div>

                {/* Right column - Selling & Wealth (4 cols) */}
                <div className="lg:col-span-4 flex flex-col gap-4">
                    <div className="border-2 border-black p-4 bg-white rounded-xs shadow-[2px_2px_0px_rgba(0,0,0,1)] flex flex-col gap-2">
                        <h4 className="text-[11px] font-mono font-black text-indigo-850 uppercase tracking-widest pb-1 border-b border-black">
                            {EQUIPMENT_INTRO.sellingEquipment.title}
                        </h4>
                        <p className="font-serif text-xs text-neutral-700 leading-relaxed">
                            {EQUIPMENT_INTRO.sellingEquipment.text}
                        </p>
                        <div className="bg-[#FAF8F5] border border-black/10 p-2 font-mono text-[9px] text-[#b45309] font-bold uppercase rounded-sm mt-1">
                            * STANDARD RESALE FACTOR: 10%
                            <br />* EXCEPTION: TRADE GOODS (100% VAL.)
                        </div>
                    </div>

                    <div className="border-2 border-black p-4 bg-[#f8fafc] rounded-xs shadow-[2px_2px_0px_rgba(0,0,0,1)] flex flex-col gap-2">
                        <h4 className="text-[11px] font-mono font-black text-indigo-850 uppercase tracking-widest pb-1 border-b border-black">
                            {EQUIPMENT_INTRO.characterWealth.title}
                        </h4>
                        <p className="font-serif text-xs text-neutral-700 leading-relaxed">
                            {EQUIPMENT_INTRO.characterWealth.text}
                        </p>
                        <span className="font-mono text-[8px] text-neutral-400 block text-right mt-1">
                            REF: OPTIMIZED TABLE 11-5 // PAG. 391
                        </span>
                    </div>
                </div>
            </div>

            {/* ================= CARRYING CAPACITY, BULK & LEVEL PROTOCOLS ================= */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Bulk limits */}
                <div className="border-2 border-black p-4 bg-white rounded-xs shadow-[2px_2px_0px_rgba(0,0,0,1)] flex flex-col gap-2">
                    <h4 className="text-xs font-mono font-black text-red-650 uppercase tracking-widest pb-1 border-b border-black flex justify-between">
                        <span className="flex items-center gap-1.5">
                            <Package className="w-4 h-4 text-red-600" />
                            CARRYING CAPACITY & BULK
                        </span>
                        <span className="text-neutral-400">PAG. 167</span>
                    </h4>
                    <p className="font-serif text-xs text-neutral-700 leading-relaxed">
                        {EQUIPMENT_INTRO.carryingCapacity.text}
                    </p>
                    <div className="font-serif text-xs text-neutral-700 leading-relaxed mt-1 border-t border-neutral-100 pt-2 flex flex-col gap-2">
                        <p>
                            <strong className="font-sans text-[10px] uppercase text-black font-black block">
                                {
                                    EQUIPMENT_INTRO.carryingCapacity.itemBulk
                                        .title
                                }
                            </strong>
                            {EQUIPMENT_INTRO.carryingCapacity.itemBulk.text}
                        </p>
                        <p>
                            <strong className="font-sans text-[10px] uppercase text-black font-black block">
                                {
                                    EQUIPMENT_INTRO.carryingCapacity.bulkLimits
                                        .title
                                }
                            </strong>
                            {EQUIPMENT_INTRO.carryingCapacity.bulkLimits.text}
                        </p>
                    </div>
                </div>

                {/* Encumbered vs Overburdened rule panel */}
                <div className="border-2 border-black p-4 bg-white rounded-xs shadow-[2px_2px_0px_rgba(0,0,0,1)] flex flex-col gap-4">
                    <h4 className="text-xs font-mono font-black text-red-650 uppercase tracking-widest pb-1 border-b border-black flex justify-between">
                        <span>BULK STATUS EFFECTS & ESTIMATING</span>
                        <span className="text-neutral-400">PAG. 167</span>
                    </h4>

                    <div className="border border-amber-600 bg-amber-50 p-3 flex flex-col gap-2 text-xs">
                        <strong className="font-sans font-black uppercase text-amber-900 text-[10px]">
                            {EQUIPMENT_INTRO.carryingCapacity.encumbered.title}{' '}
                            CONDITION (Bulk &gt; STR/2)
                        </strong>
                        <p className="font-serif text-amber-950 text-[11px] leading-relaxed">
                            {EQUIPMENT_INTRO.carryingCapacity.encumbered.text}
                        </p>
                    </div>

                    <div className="border border-red-600 bg-red-50 p-3 flex flex-col gap-2 text-xs">
                        <strong className="font-sans font-black uppercase text-red-900 text-[10px]">
                            {
                                EQUIPMENT_INTRO.carryingCapacity.overburdened
                                    .title
                            }{' '}
                            CONDITION (Bulk &gt; STR)
                        </strong>
                        <p className="font-serif text-red-950 text-[11px] leading-relaxed">
                            {EQUIPMENT_INTRO.carryingCapacity.overburdened.text}
                        </p>
                    </div>

                    <div className="flex flex-col gap-1 mt-1 text-xs">
                        <strong className="font-sans font-black uppercase text-black text-[10px]">
                            {
                                EQUIPMENT_INTRO.carryingCapacity.estimatingBulk
                                    .title
                            }{' '}
                            Guidelines
                        </strong>
                        <p className="font-serif text-neutral-700 leading-relaxed text-[11px]">
                            {
                                EQUIPMENT_INTRO.carryingCapacity.estimatingBulk
                                    .text
                            }
                        </p>
                    </div>
                </div>

                {/* Item levels & technological integration */}
                <div className="border-2 border-black p-4 bg-white rounded-xs shadow-[2px_2px_0px_rgba(0,0,0,1)] flex flex-col gap-2">
                    <h4 className="text-xs font-mono font-black text-indigo-800 uppercase tracking-widest pb-1 border-b border-black flex justify-between">
                        <span className="flex items-center gap-1.5">
                            <Boxes className="w-4 h-4 text-indigo-800" />
                            ITEM SCARCITY & TECH-MAGIC
                        </span>
                        <span className="text-neutral-400">PAG. 167</span>
                    </h4>
                    <div className="font-serif text-xs text-neutral-700 leading-relaxed flex flex-col gap-2">
                        <p className="font-bold underline text-black">
                            Settlement Licensing Capacity Rules:
                        </p>
                        {EQUIPMENT_INTRO.itemLevel.paragraphs.map((p, idx) => (
                            <p key={idx}>{p}</p>
                        ))}

                        <div className="border-t border-dashed border-black/20 pt-2 mt-1">
                            <strong className="font-sans font-black uppercase text-[10px] text-indigo-950 block mb-1">
                                {EQUIPMENT_INTRO.magicAndTechnology.title}
                            </strong>
                            <p className="font-serif text-[11px] leading-relaxed">
                                {EQUIPMENT_INTRO.magicAndTechnology.text}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* ================= WEAPONS PROTOCOLS CORE MATRIX ================= */}
            <div className="border-2 border-black p-4 bg-neutral-900 text-white rounded-xs shadow-[3px_3px_0px_rgba(0,0,0,1)] flex flex-col gap-4">
                <h4 className="text-xs font-mono font-black text-cyan-400 uppercase tracking-widest pb-1.5 border-b border-white/20 flex justify-between items-center">
                    <span className="flex items-center gap-2">
                        <Sword className="w-4 h-4 text-cyan-400" />
                        WEAPON OPERATION PROTOCOLS & STABILITY MATRIX
                    </span>
                    <span className="text-white/40">PAGE 168 - 169</span>
                </h4>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-xs text-neutral-300">
                    {/* Col 1: Holding & Wielding */}
                    <div className="flex flex-col gap-2 font-serif">
                        <strong className="font-sans font-black uppercase text-[10px] text-cyan-400 block border-b border-white/10 pb-1">
                            {WEAPONS_RULES.holdingAndWielding.title}
                        </strong>
                        <p className="italic text-neutral-200">
                            "{WEAPONS_RULES.intro}"
                        </p>
                        {WEAPONS_RULES.holdingAndWielding.paragraphs.map(
                            (p, idx) => (
                                <p
                                    key={idx}
                                    className="leading-relaxed text-[11px]">
                                    {p}
                                </p>
                            ),
                        )}
                    </div>

                    {/* Col 2: Ammunition Capacity & Fuel Swaps */}
                    <div className="flex flex-col gap-3 font-serif">
                        <div>
                            <strong className="font-sans font-black uppercase text-[10px] text-cyan-400 block border-b border-white/10 pb-1 mb-1">
                                {WEAPONS_RULES.ammunition.title} & reload
                                schedules
                            </strong>
                            <p className="leading-relaxed text-[11px] text-neutral-300">
                                {WEAPONS_RULES.ammunition.text}
                            </p>
                        </div>

                        <div>
                            <strong className="font-sans font-bold text-[#b45309] uppercase text-[9px] block mb-1">
                                {WEAPONS_RULES.cartridges.title} and physical
                                cartridges:
                            </strong>
                            <p className="leading-relaxed text-[11px] text-neutral-300">
                                {WEAPONS_RULES.cartridges.text}
                            </p>
                        </div>

                        <div>
                            <strong className="font-sans font-black uppercase text-[10px] text-cyan-400 block border-b border-white/10 pb-1 mb-1">
                                {WEAPONS_RULES.weaponSizes.title} & penalty
                                conditions
                            </strong>
                            <p className="leading-relaxed text-[11px] text-neutral-300">
                                {WEAPONS_RULES.weaponSizes.text}
                            </p>
                        </div>
                    </div>

                    {/* Col 3: Electric batteries swaps, missiles, improvised weapons */}
                    <div className="flex flex-col gap-3 font-serif">
                        <div>
                            <strong className="font-sans font-black uppercase text-[10px] text-cyan-400 block border-b border-white/10 pb-1 mb-1">
                                {WEAPONS_RULES.charges.title} and battery swaps
                            </strong>
                            <p className="leading-relaxed text-[11px] text-[#e2e8f0]">
                                {WEAPONS_RULES.charges.text}
                            </p>
                        </div>

                        <div>
                            <strong className="font-sans font-bold text-[#b45309] uppercase text-[9px] block mb-1">
                                {WEAPONS_RULES.missiles.title} payload
                                guidelines:
                            </strong>
                            <p className="leading-relaxed text-[11px] text-neutral-300">
                                {WEAPONS_RULES.missiles.text}
                            </p>
                        </div>

                        <div>
                            <strong className="font-sans font-black uppercase text-[10px] text-cyan-400 block border-b border-white/10 pb-1 mb-1">
                                {WEAPONS_RULES.improvisedWeapons.title} Penalty
                                Specs
                            </strong>
                            <p className="leading-relaxed text-[11px] text-neutral-300">
                                {WEAPONS_RULES.improvisedWeapons.text}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* ================= TARGETING ARMOR CLASS & DAMAGE SPECIFICATION ================= */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Left: Targeting EAC vs KAC (7 cols) */}
                <div className="lg:col-span-7 border-2 border-black p-4 bg-white rounded-xs shadow-[2px_2px_0px_rgba(0,0,0,1)] flex flex-col gap-3">
                    <h4 className="text-xs font-mono font-black text-indigo-900 uppercase tracking-widest pb-1 border-b border-black flex justify-between items-center">
                        <span className="flex items-center gap-1.5">
                            <Shield className="w-4 h-4 text-indigo-900" />
                            {WEAPONS_RULES.targetingArmorClass.title} (EAC VS
                            KAC)
                        </span>
                        <span className="text-neutral-400">PAG. 169</span>
                    </h4>
                    <p className="font-serif text-xs text-neutral-700 leading-relaxed">
                        {WEAPONS_RULES.targetingArmorClass.text}
                    </p>
                    <div className="border-t border-dashed border-black/20 pt-2 mt-1">
                        <strong className="font-sans font-black uppercase text-[10px] text-indigo-950 block mb-0.5">
                            {WEAPONS_RULES.weaponDamage.title}
                        </strong>
                        <p className="font-serif text-[11px] text-neutral-600 leading-relaxed">
                            {WEAPONS_RULES.weaponDamage.text}
                        </p>
                    </div>
                </div>

                {/* Right: Damage Types (5 cols) */}
                <div className="lg:col-span-5 border-2 border-black p-4 bg-[#f8fafc] rounded-xs shadow-[2px_2px_0px_rgba(0,0,0,1)] flex flex-col gap-3 text-xs">
                    <h4 className="text-xs font-mono font-black text-indigo-900 uppercase tracking-widest pb-1 border-b border-black flex justify-between items-center">
                        <span>DAMAGE MATRIX CODES</span>
                        <span className="text-[#3b82f6] font-bold">
                            ENERGY / KINETIC
                        </span>
                    </h4>

                    <div className="grid grid-cols-1 gap-2">
                        <div>
                            <strong className="font-sans font-black text-blue-600 block text-[9px] uppercase border-b border-blue-100 pb-0.5 mb-1 font-mono tracking-wider">
                                {WEAPONS_RULES.energyDamage.title} (Targets EAC)
                            </strong>
                            <div className="flex flex-col gap-1 text-[11px]">
                                {WEAPONS_RULES.energyDamage.terms.map(
                                    (t, i) => (
                                        <p key={i} className="font-serif">
                                            <strong className="font-sans font-semibold text-black uppercase">
                                                {t.name}:
                                            </strong>{' '}
                                            {t.text}
                                        </p>
                                    ),
                                )}
                            </div>
                        </div>

                        <div className="border-t border-neutral-200 pt-2 mt-1">
                            <strong className="font-sans font-black text-[#b45309] block text-[9px] uppercase border-b border-[#fed7aa] pb-0.5 mb-1 font-mono tracking-wider">
                                {WEAPONS_RULES.kineticDamage.title} (Targets
                                KAC)
                            </strong>
                            <div className="flex flex-col gap-1 text-[11px]">
                                {WEAPONS_RULES.kineticDamage.terms.map(
                                    (t, i) => (
                                        <p key={i} className="font-serif">
                                            <strong className="font-sans font-semibold text-black uppercase">
                                                {t.name}:
                                            </strong>{' '}
                                            {t.text}
                                        </p>
                                    ),
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* ================= MASTER WEAPONS REGISTER TABLES ================= */}
            <div className="flex flex-col gap-6">
                <div className="border-t-4 border-black pt-4">
                    <h3 className="text-lg font-black text-black uppercase tracking-tight mb-1 flex items-center gap-2">
                        <FileText className="w-5 h-5 text-red-650" />
                        OFFICIAL DATABASE REGISTER TABLES (PAGES 171 - 179)
                    </h3>
                    <p className="font-serif text-xs text-neutral-600 leading-relaxed max-w-4xl">
                        The following register tables display comprehensive
                        tactical metrics, market valuations, damage
                        coefficients, range indices, and specialized
                        modifications for Standard Armaments in Starfinder.
                    </p>
                </div>

                {/* WEAPON TYPES & READING WEAPON TABLES MODULES */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white border-2 border-black p-4 rounded-xs shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                    {/* Left Column: Weapon Types Intro (4 cols) */}
                    <div className="lg:col-span-4 flex flex-col gap-3">
                        <h4 className="text-xs font-mono font-black text-blue-600 uppercase tracking-widest pb-1 border-b border-black flex justify-between items-center">
                            <span>{WEAPONS_RULES.weaponTypesIntro.title}</span>
                            <span className="text-neutral-400">PAG. 170</span>
                        </h4>
                        <p className="font-serif text-[11px] text-neutral-700 leading-relaxed">
                            {WEAPONS_RULES.weaponTypesIntro.text}
                        </p>
                        <div className="bg-[#FAF8F5] border-l-4 border-blue-600 p-2.5 font-mono text-[9px] text-neutral-600 rounded-r-xs">
                            <span className="font-bold text-blue-600 uppercase block mb-1">
                                CLASSIFICATION SYSTEM:
                            </span>
                            Weapon groups consist of Small Arms, Longarms, Heavy
                            Weapons, Snipers, and Melee categorizations paired
                            with specialized damage vectors.
                        </div>
                    </div>

                    {/* Right Column: Reading Weapon Tables (8 cols) */}
                    <div className="lg:col-span-8 flex flex-col gap-3 border-t-2 border-dashed border-black/10 lg:border-t-0 lg:border-l-2 lg:border-dashed lg:border-black/10 lg:pl-6 pt-4 lg:pt-0">
                        <h4 className="text-xs font-mono font-black text-red-600 uppercase tracking-widest pb-1 border-b border-black flex justify-between items-center">
                            <span>
                                {WEAPONS_RULES.readingWeaponTables.title}{' '}
                                HANDBOOK
                            </span>
                            <span className="text-neutral-400 font-mono text-[10px]">
                                TUTORIAL PROTOCOL
                            </span>
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-2 text-xs">
                            {WEAPONS_RULES.readingWeaponTables.bullets.map(
                                (bullet, index) => {
                                    const parts = bullet.split(':')
                                    const term = parts[0]
                                    const desc = parts.slice(1).join(':')
                                    return (
                                        <div
                                            key={index}
                                            className="flex flex-col gap-0.5 leading-normal">
                                            <span className="font-mono text-[9px] font-black text-red-700 uppercase">
                                                * {term}
                                            </span>
                                            <p className="font-serif text-[11px] text-neutral-600">
                                                {desc}
                                            </p>
                                        </div>
                                    )
                                },
                            )}
                        </div>
                    </div>
                </div>

                {/* CSS Table custom style configuration to avoid inner scrollbars, showing all entries */}
                <div
                    className="flex flex-col gap-6"
                    id="weapons-register-tables">
                    {/* TABLE 7-1: BASIC MELEE WEAPONS */}
                    <div className="border-2 border-black rounded-xs bg-white shadow-[2px_2px_0px_rgba(0,0,0,1)] text-black font-sans text-xs">
                        <div className="bg-[#0284c7] text-[#FAF8F5] p-3 font-mono font-black uppercase tracking-tight flex justify-between items-baseline border-b-2 border-black">
                            <span>TABLE 7-1: BASIC MELEE WEAPONS</span>
                            <span className="text-[10px]">PAG. 171</span>
                        </div>

                        <div className="w-full">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-slate-150 border-b border-black font-mono text-[10px] font-black uppercase text-slate-700">
                                        <th className="p-2 border-r border-black/10">
                                            Armament Name
                                        </th>
                                        <th className="p-2 border-r border-black/10 text-center">
                                            Level
                                        </th>
                                        <th className="p-2 border-r border-black/10 text-center">
                                            Price (C)
                                        </th>
                                        <th className="p-2 border-r border-black/10">
                                            Damage
                                        </th>
                                        <th className="p-2 border-r border-black/10 text-center">
                                            Critical
                                        </th>
                                        <th className="p-2 border-r border-black/10 text-center">
                                            Bulk
                                        </th>
                                        <th className="p-2">
                                            Special Properties
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="font-mono text-[11px] leading-tight divide-y divide-black/10">
                                    {BASIC_MELEE_WEAPONS.map((w, idx) => (
                                        <tr
                                            key={idx}
                                            className="hover:bg-slate-50">
                                            <td className="p-2 border-r border-black/10 font-bold font-sans text-xs">
                                                {w.name}
                                            </td>
                                            <td className="p-2 border-r border-black/10 text-center">
                                                {w.level}
                                            </td>
                                            <td className="p-2 border-r border-black/10 text-center font-bold">
                                                {w.price === '--'
                                                    ? '--'
                                                    : Number(
                                                          w.price,
                                                      ).toLocaleString()}
                                            </td>
                                            <td className="p-2 border-r border-black/10 text-red-600 font-bold">
                                                {w.damage}
                                            </td>
                                            <td className="p-2 border-r border-black/10 text-center font-serif text-xs italic">
                                                {w.critical}
                                            </td>
                                            <td className="p-2 border-r border-black/10 text-center">
                                                {w.bulk}
                                            </td>
                                            <td className="p-2 font-serif text-xs text-neutral-600">
                                                {w.special}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* TABLE 7-2: ADVANCED MELEE WEAPONS */}
                    <div className="border-2 border-black rounded-xs bg-white shadow-[2px_2px_0px_rgba(0,0,0,1)] text-black font-sans text-xs">
                        <div className="bg-[#4338ca] text-[#FAF8F5] p-3 font-mono font-black uppercase tracking-tight flex justify-between items-baseline border-b-2 border-black">
                            <span>TABLE 7-2: ADVANCED MELEE WEAPONS</span>
                            <span className="text-[10px]">PAG. 171 - 173</span>
                        </div>

                        <div className="w-full">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-slate-150 border-b border-black font-mono text-[10px] font-black uppercase text-slate-700">
                                        <th className="p-2 border-r border-black/10">
                                            Armament Name
                                        </th>
                                        <th className="p-2 border-r border-black/10 text-center">
                                            Level
                                        </th>
                                        <th className="p-2 border-r border-black/10 text-center">
                                            Price (C)
                                        </th>
                                        <th className="p-2 border-r border-black/10">
                                            Damage
                                        </th>
                                        <th className="p-2 border-r border-black/10 text-center">
                                            Critical
                                        </th>
                                        <th className="p-2 border-r border-black/10 text-center">
                                            Bulk
                                        </th>
                                        <th className="p-2">
                                            Special Properties
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="font-mono text-[11px] leading-tight divide-y divide-black/10">
                                    {ADVANCED_MELEE_WEAPONS.map((w, idx) => (
                                        <tr
                                            key={idx}
                                            className="hover:bg-slate-50">
                                            <td className="p-2 border-r border-black/10 font-bold font-sans text-xs flex items-center gap-1.5">
                                                <span className="h-1.5 w-1.5 rounded-full bg-[#4338ca] shrink-0" />
                                                {w.name}
                                            </td>
                                            <td className="p-2 border-r border-black/10 text-center">
                                                {w.level}
                                            </td>
                                            <td className="p-2 border-r border-black/10 text-center font-bold">
                                                {Number(
                                                    w.price,
                                                ).toLocaleString()}
                                            </td>
                                            <td className="p-2 border-r border-black/10 text-red-650 font-black">
                                                {w.damage}
                                            </td>
                                            <td className="p-2 border-r border-black/10 text-center font-serif text-xs italic">
                                                {w.critical}
                                            </td>
                                            <td className="p-2 border-r border-black/10 text-center">
                                                {w.bulk}
                                            </td>
                                            <td className="p-2 font-serif text-xs text-neutral-600">
                                                {w.special}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* TABLE 7-3: SMALL ARMS */}
                    <div className="border-2 border-black rounded-xs bg-white shadow-[2px_2px_0px_rgba(0,0,0,1)] text-black font-sans text-xs">
                        <div className="bg-[#b45309] text-[#FAF8F5] p-3 font-mono font-black uppercase tracking-tight flex justify-between items-baseline border-b-2 border-black">
                            <span>TABLE 7-3: SMALL ARMS armaments</span>
                            <span className="text-[10px]">PAG. 173</span>
                        </div>

                        <div className="w-full">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-slate-150 border-b border-black font-mono text-[10px] font-black uppercase text-slate-700">
                                        <th className="p-2 border-r border-black/10">
                                            Ranged Armament
                                        </th>
                                        <th className="p-2 border-r border-black/10 text-center">
                                            Lvl
                                        </th>
                                        <th className="p-2 border-r border-black/10 text-center">
                                            Price (C)
                                        </th>
                                        <th className="p-2 border-r border-black/10">
                                            Damage
                                        </th>
                                        <th className="p-2 border-r border-black/10">
                                            Range
                                        </th>
                                        <th className="p-2 border-r border-black/10">
                                            Critical
                                        </th>
                                        <th className="p-2 border-r border-black/10">
                                            Capacity
                                        </th>
                                        <th className="p-2 border-r border-black/10 text-center">
                                            Usage
                                        </th>
                                        <th className="p-2 border-r border-black/10 text-center">
                                            Bulk
                                        </th>
                                        <th className="p-2">Special</th>
                                    </tr>
                                </thead>
                                <tbody className="font-mono text-[11px] leading-tight divide-y divide-black/10">
                                    {SMALL_ARMS.map((w, idx) => (
                                        <tr
                                            key={idx}
                                            className="hover:bg-slate-50">
                                            <td className="p-2 border-r border-black/10 font-bold font-sans text-xs">
                                                {w.name}
                                            </td>
                                            <td className="p-2 border-r border-black/10 text-center">
                                                {w.level}
                                            </td>
                                            <td className="p-2 border-r border-black/10 text-center font-bold">
                                                {(
                                                    w.price as number
                                                ).toLocaleString()}
                                            </td>
                                            <td className="p-2 border-r border-black/10 text-red-650 font-bold">
                                                {w.damage}
                                            </td>
                                            <td className="p-2 border-r border-black/10">
                                                {w.range}
                                            </td>
                                            <td className="p-2 border-r border-black/10 font-serif font-medium text-xs italic">
                                                {w.critical}
                                            </td>
                                            <td className="p-2 border-r border-black/10 text-neutral-600">
                                                {w.capacity}
                                            </td>
                                            <td className="p-2 border-r border-black/10 text-center">
                                                {w.usage}
                                            </td>
                                            <td className="p-2 border-r border-black/10 text-center">
                                                {w.bulk}
                                            </td>
                                            <td className="p-2 font-serif text-[11px] text-neutral-500">
                                                {w.special}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* TABLE 7-4 & 7-5 CONSOLIDATED ARMAMENTS */}
                        <div className="border-2 border-black rounded-xs bg-white shadow-[2px_2px_0px_rgba(0,0,0,1)] text-black font-sans text-xs">
                            <div className="bg-[#059669] text-[#FAF8F5] p-3 font-mono font-black uppercase tracking-tight flex justify-between items-baseline border-b-2 border-black">
                                <span>
                                    TABLE 7-4: LONGARMS ARMAMENTS
                                    (REPRESENTATIVE CLASS)
                                </span>
                                <span className="text-[10px]">
                                    PAG. 176 - 177
                                </span>
                            </div>
                            <div className="w-full">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="bg-slate-100 border-b border-black font-mono text-[9px] font-black uppercase text-slate-700">
                                            <th className="p-2 border-r border-black/10">
                                                Weapon
                                            </th>
                                            <th className="p-2 border-r border-black/10 text-center">
                                                Lvl
                                            </th>
                                            <th className="p-2 border-r border-black/10 text-center">
                                                Price
                                            </th>
                                            <th className="p-2 border-r border-black/10">
                                                Damage
                                            </th>
                                            <th className="p-2 border-r border-black/10">
                                                Range
                                            </th>
                                            <th className="p-2">
                                                Special Properties
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="font-mono text-[10px] leading-tight divide-y divide-black/10">
                                        {LONGARMS_SAMPLE.map((w, idx) => (
                                            <tr
                                                key={idx}
                                                className="hover:bg-slate-50">
                                                <td className="p-2 border-r border-black/10 font-bold font-sans text-[11px]">
                                                    {w.name}
                                                </td>
                                                <td className="p-2 border-r border-black/10 text-center">
                                                    {w.level}
                                                </td>
                                                <td className="p-2 border-r border-black/10 text-center font-bold">
                                                    {(
                                                        w.price as number
                                                    ).toLocaleString()}
                                                </td>
                                                <td className="p-2 border-r border-black/10 text-red-600">
                                                    {w.damage}
                                                </td>
                                                <td className="p-2 border-r border-black/10">
                                                    {w.range}
                                                </td>
                                                <td className="p-2 font-serif text-[10px] text-neutral-500">
                                                    {w.special}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* TABLE 7-5: HEAVY WEAPONS (REPRESENTATIVE CLASS) */}
                        <div className="border-2 border-black rounded-xs bg-white shadow-[2px_2px_0px_rgba(0,0,0,1)] text-black font-sans text-xs">
                            <div className="bg-[#475569] text-[#FAF8F5] p-3 font-mono font-black uppercase tracking-tight flex justify-between items-baseline border-b-2 border-black">
                                <span>
                                    TABLE 7-5: HEAVY WEAPONS (MIN STR SPECIALS)
                                </span>
                                <span className="text-[10px]">
                                    PAG. 177 - 178
                                </span>
                            </div>
                            <div className="w-full">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="bg-slate-100 border-b border-black font-mono text-[9px] font-black uppercase text-slate-700">
                                            <th className="p-2 border-r border-black/10">
                                                Heavy Weapon
                                            </th>
                                            <th className="p-2 border-r border-black/10 text-center">
                                                Lvl
                                            </th>
                                            <th className="p-2 border-r border-black/10 text-center">
                                                Price
                                            </th>
                                            <th className="p-2 border-r border-black/10">
                                                Damage
                                            </th>
                                            <th className="p-2 border-r border-black/10">
                                                Range
                                            </th>
                                            <th className="p-2">
                                                Special Properties
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="font-mono text-[10px] leading-tight divide-y divide-black/10">
                                        {HEAVY_WEAPONS_SAMPLE.map((w, idx) => (
                                            <tr
                                                key={idx}
                                                className="hover:bg-slate-50">
                                                <td className="p-2 border-r border-black/10 font-bold font-sans text-[11px]">
                                                    {w.name}
                                                </td>
                                                <td className="p-2 border-r border-black/10 text-center">
                                                    {w.level}
                                                </td>
                                                <td className="p-2 border-r border-black/10 text-center font-bold">
                                                    {(
                                                        w.price as number
                                                    ).toLocaleString()}
                                                </td>
                                                <td className="p-2 border-r border-black/10 text-red-600">
                                                    {w.damage}
                                                </td>
                                                <td className="p-2 border-r border-black/10">
                                                    {w.range}
                                                </td>
                                                <td className="p-2 font-serif text-[10px] text-neutral-500">
                                                    {w.special}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    {/* HEAVY WEAPONS STR REQUIREMENT BLOCK */}
                    <div className="border-2 border-black bg-[#f8fafc] p-4 rounded-xs shadow-[1px_1px_0px_rgba(0,0,0,1)] text-xs flex flex-col md:flex-row items-start gap-4">
                        <div className="bg-slate-200 border-2 border-slate-700 h-8 w-8 flex items-center justify-center rounded-full shrink-0 font-black text-slate-800 text-xs font-mono mt-0.5 shadow-xs">
                            STR
                        </div>
                        <div className="flex flex-col gap-1">
                            <h5 className="font-sans font-black uppercase text-[10px] text-slate-900 tracking-wider">
                                {WEAPONS_RULES.heavyWeaponsMinStrength.title}{' '}
                                PROTOCOL
                            </h5>
                            <p className="font-serif text-neutral-700 text-[11px] leading-relaxed">
                                {WEAPONS_RULES.heavyWeaponsMinStrength.text}
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* TABLE 7-6: SNIPER WEAPONS */}
                        <div className="border-2 border-black rounded-xs bg-white shadow-[2px_2px_0px_rgba(0,0,0,1)] text-black font-sans text-xs">
                            <div className="bg-[#65a30d] text-[#FAF8F5] p-2.5 font-mono font-black uppercase tracking-tight flex justify-between items-baseline border-b-2 border-black">
                                <span>TABLE 7-6: SNIPER WEAPONS</span>
                                <span className="text-[9px]">PAG. 178</span>
                            </div>
                            <div className="w-full">
                                <table className="w-full text-left border-collapse text-[11px]">
                                    <thead>
                                        <tr className="bg-slate-100 border-b border-black font-mono text-[9px] font-black uppercase">
                                            <th className="p-1 border-r border-black/10">
                                                Name
                                            </th>
                                            <th className="p-1 border-r border-black/10 text-center">
                                                Lvl
                                            </th>
                                            <th className="p-1 border-r border-black/10 text-center">
                                                Price
                                            </th>
                                            <th className="p-1">Damage</th>
                                        </tr>
                                    </thead>
                                    <tbody className="font-mono text-[10px] divide-y divide-black/10">
                                        {SNIPER_WEAPONS.map((w, idx) => (
                                            <tr key={idx}>
                                                <td className="p-1.5 border-r border-black/10 font-bold font-sans">
                                                    {w.name}
                                                </td>
                                                <td className="p-1.5 border-r border-black/10 text-center">
                                                    {w.level}
                                                </td>
                                                <td className="p-1.5 border-r border-black/10 text-center font-bold">
                                                    {Number(
                                                        w.price,
                                                    ).toLocaleString()}
                                                </td>
                                                <td className="p-1.5 text-red-650 font-bold">
                                                    {w.damage}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* TABLE 7-7: GRENADES CLASS */}
                        <div className="border-2 border-black rounded-xs bg-white shadow-[2px_2px_0px_rgba(0,0,0,1)] text-black font-sans text-xs">
                            <div className="bg-[#db2777] text-[#FAF8F5] p-2.5 font-mono font-black uppercase tracking-tight flex justify-between items-baseline border-b-2 border-black">
                                <span>TABLE 7-7: GRENADES CLASS REGISTRY</span>
                                <span className="text-[9px]">
                                    PAG. 178 - 179
                                </span>
                            </div>
                            <div className="w-full">
                                <table className="w-full text-left border-collapse text-[11px]">
                                    <thead>
                                        <tr className="bg-slate-100 border-b border-black font-mono text-[9px] font-black uppercase">
                                            <th className="p-1 border-r border-black/10">
                                                Grenade Type
                                            </th>
                                            <th className="p-1 border-r border-black/10 text-center">
                                                Lvl
                                            </th>
                                            <th className="p-1 border-r border-black/10 text-center">
                                                Price
                                            </th>
                                            <th className="p-1">
                                                Blast radius / damage
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="font-mono text-[10px] divide-y divide-black/10">
                                        {GRENADES_SAMPLE.map((w, idx) => (
                                            <tr key={idx}>
                                                <td className="p-1.5 border-r border-black/10 font-bold font-sans">
                                                    {w.name}
                                                </td>
                                                <td className="p-1.5 border-r border-black/10 text-center">
                                                    {w.level}
                                                </td>
                                                <td className="p-1.5 border-r border-black/10 text-center font-bold">
                                                    {(
                                                        w.price as number
                                                    ).toLocaleString()}
                                                </td>
                                                <td className="p-1.5 text-red-600 font-serif italic text-[10px]">
                                                    {w.special}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* TABLE 7-10: SOLARIAN CRYSTALS CLASS */}
                        <div className="border-2 border-black rounded-xs bg-white shadow-[2px_2px_0px_rgba(0,0,0,1)] text-black font-sans text-xs">
                            <div className="bg-[#7c3aed] text-[#FAF8F5] p-2.5 font-mono font-black uppercase tracking-tight flex justify-between items-baseline border-b-2 border-black">
                                <span>TABLE 7-10: SOLARIAN CRY.-LEVELS</span>
                                <span className="text-[9px]">
                                    PAG. 179 - 180
                                </span>
                            </div>
                            <div className="w-full">
                                <table className="w-full text-left border-collapse text-[11px]">
                                    <thead>
                                        <tr className="bg-slate-100 border-b border-black font-mono text-[9px] font-black uppercase">
                                            <th className="p-1 border-r border-black/10">
                                                Solar Crystal
                                            </th>
                                            <th className="p-1 border-r border-black/10 text-center">
                                                Lvl
                                            </th>
                                            <th className="p-1 border-r border-black/10 text-center">
                                                Price
                                            </th>
                                            <th className="p-1">
                                                Damage Modifier
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="font-mono text-[10px] divide-y divide-black/10">
                                        {SOLARIAN_CRYSTALS_SAMPLE.map(
                                            (w, idx) => (
                                                <tr key={idx}>
                                                    <td className="p-1.5 border-r border-black/10 font-bold font-sans text-purple-900">
                                                        {w.name}
                                                    </td>
                                                    <td className="p-1.5 border-r border-black/10 text-center">
                                                        {w.level}
                                                    </td>
                                                    <td className="p-1.5 border-r border-black/10 text-center">
                                                        {Number(
                                                            w.price,
                                                        ).toLocaleString()}
                                                    </td>
                                                    <td className="p-1.5 font-serif font-black underline text-black">
                                                        {w.damage} /{' '}
                                                        {w.critical}
                                                    </td>
                                                </tr>
                                            ),
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    {/* SOLARIAN WEAPON CRYSTALS OPERATIONAL HANDBOOK */}
                    <div className="border-2 border-purple-600 bg-purple-50/50 p-4 rounded-xs shadow-[2px_2px_0px_rgba(124,58,237,0.15)] text-xs flex flex-col gap-3">
                        <h5 className="font-sans font-black uppercase text-[10px] text-purple-950 tracking-wider pb-1 border-b border-purple-200 flex justify-between items-center">
                            <span className="flex items-center gap-1.5">
                                <Sparkles className="w-4 h-4 text-purple-700" />
                                {
                                    WEAPONS_RULES.solarianWeaponCrystals.title
                                }{' '}
                                OPERATIONAL HANDBOOK
                            </span>
                            <span className="text-purple-700/60 font-mono text-[9px]">
                                PAGE 170 / 179
                            </span>
                        </h5>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-neutral-800 text-[11px] leading-relaxed font-serif">
                            <div className="flex flex-col gap-2">
                                {WEAPONS_RULES.solarianWeaponCrystals.paragraphs
                                    .slice(0, 3)
                                    .map((p, idx) => (
                                        <p key={idx}>{p}</p>
                                    ))}
                            </div>
                            <div className="flex flex-col gap-2 border-t md:border-t-0 md:border-l border-purple-200 md:pl-4 pt-3 md:pt-0">
                                {WEAPONS_RULES.solarianWeaponCrystals.paragraphs
                                    .slice(3, 5)
                                    .map((p, idx) => (
                                        <p key={idx}>{p}</p>
                                    ))}

                                {/* Broken condition with special error/combat outline */}
                                <div className="bg-red-50 border border-red-200 p-2.5 rounded-sm mt-1 text-[11px] leading-relaxed">
                                    <strong className="font-sans font-black text-red-900 block text-[9px] uppercase tracking-wide mb-0.5">
                                        BROKEN SOLARIAN CRYSTAL ERROR STATE:
                                    </strong>
                                    {WEAPONS_RULES.solarianWeaponCrystals.paragraphs[5].replace(
                                        'Broken Solarian Crystals: ',
                                        '',
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* ================= WEAPON SPECIAL PROPERTIES GLOSSARY ================= */}
            <div className="border-2 border-black p-4 bg-white rounded-xs shadow-[2px_2px_0px_rgba(0,0,0,1)] flex flex-col gap-3 mt-1">
                <h4 className="text-xs font-mono font-black text-red-650 uppercase tracking-widest pb-1 border-b border-black flex justify-between items-center">
                    <span className="flex items-center gap-1.5">
                        <Info className="w-4 h-4 text-red-650" />
                        WEAPON SPECIAL PROPERTIES CODES REGISTER INDEX
                    </span>
                    <span className="text-neutral-400">PAG. 180 - 182</span>
                </h4>

                <p className="font-serif text-[11px] text-neutral-600 leading-relaxed italic bg-neutral-50 px-3 py-2 border-l border-neutral-300">
                    Some weapons possess inherent special properties. A weapon's
                    special properties are listed in the Special column entry in
                    its corresponding weapons table. Details of these special
                    weapon properties appear below.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4 font-serif text-neutral-700 text-xs leading-relaxed mt-2">
                    {WEAPON_SPECIAL_PROPERTIES.map((prop, idx) => (
                        <div
                            key={idx}
                            className="flex flex-col gap-0.5 border-l-2 border-neutral-350 pl-2.5">
                            <strong className="font-sans font-black uppercase text-[10px] text-[#0369a1] tracking-wide inline-flex items-center gap-1">
                                <span>[ {prop.name} ]</span>
                            </strong>
                            <p className="text-[11px] text-neutral-600 leading-snug">
                                {prop.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* ================= CRITICAL HIT EFFECTS & TABLE 7-11 CRITICAL INJURIES MATRIX ================= */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-2">
                {/* Left: Critical effects list (7 cols) */}
                <div className="lg:col-span-7 border-2 border-black p-4 bg-white rounded-xs shadow-[2px_2px_0px_rgba(0,0,0,1)] flex flex-col gap-3">
                    <h4 className="text-xs font-mono font-black text-indigo-900 uppercase tracking-widest pb-1 border-b border-black flex justify-between items-center">
                        <span className="flex items-center gap-1.5">
                            <AlertOctagon className="w-4 h-4 text-indigo-900" />
                            CRITICAL HIT EFFECTS SPECS INDEX
                        </span>
                        <span className="text-neutral-400">PAG. 182</span>
                    </h4>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-serif text-xs leading-relaxed">
                        {CRITICAL_HIT_EFFECTS.map((eff, idx) => (
                            <div key={idx} className="flex flex-col gap-0.5">
                                <strong className="font-sans font-black text-indigo-950 uppercase text-[9.5px]">
                                    * {eff.name}
                                </strong>
                                <p className="text-[11px] text-neutral-600 leading-snug">
                                    {eff.description}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="bg-amber-50 border border-amber-600/30 p-2.5 rounded-sm mt-2">
                        <h5 className="font-mono text-[9px] font-black uppercase text-amber-900 tracking-wider mb-1">
                            {WEAPONS_RULES.criticalHitDcs.title} (SAVING THROWS)
                        </h5>
                        <p className="font-serif text-[11px] text-amber-950 leading-relaxed">
                            {WEAPONS_RULES.criticalHitDcs.text}
                        </p>
                    </div>
                </div>

                {/* Right: Table 7-11 Wounding (5 cols) */}
                <div className="lg:col-span-5 border-2 border-black p-4 bg-[#fef2f2] rounded-xs shadow-[2px_2px_0px_rgba(0,0,0,1)] flex flex-col gap-3">
                    <h4 className="text-xs font-mono font-black text-red-700 uppercase tracking-widest pb-1 border-b border-red-700 flex justify-between items-center">
                        <span className="flex items-center gap-1.5">
                            <ShieldAlert className="w-4 h-4 text-red-600" />
                            TABLE 7-11: WOUNDING WEAPONS
                        </span>
                        <span className="text-neutral-400">PAG. 183</span>
                    </h4>

                    <div className="w-full">
                        <table className="w-full text-left border-collapse text-xs">
                            <thead>
                                <tr className="border-b border-black font-mono text-[9px] font-black uppercase text-red-900">
                                    <th className="p-1 border-r border-red-200 text-center">
                                        D20
                                    </th>
                                    <th className="p-1 border-r border-red-200">
                                        Location
                                    </th>
                                    <th className="p-1 border-r border-red-200 text-center">
                                        Save
                                    </th>
                                    <th className="p-1">
                                        Injury Effect Details
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="font-mono text-[10px] divide-y divide-red-200/50">
                                {TABLE_7_11_WOUNDING.map((r, i) => (
                                    <tr
                                        key={i}
                                        className="hover:bg-red-100/50 text-red-950">
                                        <td className="p-1.5 border-r border-red-200 text-center font-bold">
                                            {r.roll}
                                        </td>
                                        <td className="p-1.5 border-r border-red-200 text-xs font-sans font-bold">
                                            {r.location}
                                        </td>
                                        <td className="p-1.5 border-r border-red-200 text-center">
                                            {r.save}
                                        </td>
                                        <td className="p-1.5 font-serif text-[11px] leading-tight text-neutral-800">
                                            {r.effect}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <span className="font-mono text-[8px] text-red-500 block text-right">
                        CRITICAL SEVERE WOUND SYSTEM ALIGNMENT
                    </span>
                </div>
            </div>

            {/* ================= WEAPONS CATEGORIZATION & COGNITIVE GLOSSARY ================= */}
            <div className="border-2 border-black p-4 bg-[#f8fafc] rounded-xs shadow-[2px_2px_0px_rgba(0,0,0,1)] flex flex-col gap-3 mt-1">
                <h4 className="text-xs font-mono font-black text-indigo-905 uppercase tracking-widest pb-1 border-b border-black">
                    WEAPON ARMAMENT SYSTEM DESCRIPTIONS (PAGES 183 - 190)
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 font-serif text-neutral-700 text-xs leading-relaxed">
                    {WEAPON_DESCRIPTIONS.map((desc, idx) => (
                        <div
                            key={idx}
                            className="flex flex-col gap-1 border-b border-neutral-150 pb-2 mb-1">
                            <strong className="font-sans font-black uppercase text-[10px] text-slate-850 inline-flex items-center gap-1">
                                {desc.name === 'Cryo Weapons' && (
                                    <Snowflake className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                                )}
                                {desc.name === 'Flame Weapons' && (
                                    <Flame className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                                )}
                                {desc.name === 'Laser Weapons' && (
                                    <Crosshair className="w-3.5 h-3.5 text-[#db2777] shrink-0" />
                                )}
                                {desc.name === 'Solarian Weapon Crystals' && (
                                    <Sparkles className="w-3.5 h-3.5 text-purple-500 shrink-0" />
                                )}
                                <span>
                                    {desc.name} Armaments Specifications:
                                </span>
                            </strong>
                            <p className="text-[11px] text-neutral-600 leading-relaxed antialiased">
                                {desc.text}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* ================= EXTENDED DIRECTIVES FROM ARCHIVES ================= */}
            <div
                id="equipment-compendium-extensions"
                className="flex flex-col gap-8 w-full mt-2">
                <AugmentationsRegistry />
                <ComputersRegistry />
                <TechnologicalItemsRegistry />
                <MagicItemsRegistry />
                <HybridItemsRegistry />
                <VehiclesRegistry />
                <OtherPurchasesRegistry />
                <CombatModifiersExpanded />
                <TacticalMovementRegistry />
                <TacticalSensesRegistry />
                <SpecialAbilitiesRegistry />
                <BonusesAndPenaltiesRegistry />
                <SpecialCombatSituations />
                <MagicAndSpellsCompendium />
                <MagicSpellsExtendedRegistry />
                <GameMasteringRegistry />
            </div>
        </div>
    )
}
