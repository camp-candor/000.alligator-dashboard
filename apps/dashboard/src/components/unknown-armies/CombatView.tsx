import React from 'react'
import {
    COMBAT_INTRO,
    SIX_WAYS_TO_STOP_A_FIGHT,
    INITIATIVE_RULES,
    ATTACKING_RULES,
    DODGING_RULES,
    DAMAGE_RULES,
    FIREARMS_TABLE,
    MELEE_TABLE,
    CALIBER_DAMAGE,
    FULL_AUTO_RULES,
    SPECIAL_AMMO_AND_VESTS,
    MELEE_DAMAGE_RULES,
    COMBAT_OPTIONS,
    CRIT_KILLS_RULES,
    EXOTIC_DAMAGE_RULES,
    NON_COMBAT_ACTIONS,
    WOUNDS_AND_HEALING,
    CAR_CHASES,
    SOMETHING_TO_THINK_ABOUT,
} from './combatData'

// Inline High-fidelity SVG Combat Sigils for margin decoration
const SigilCrosshair = () => (
    <svg
        className="w-8 h-8 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <circle cx="20" cy="20" r="14" />
        <circle cx="20" cy="20" r="6" />
        <circle cx="20" cy="20" r="1.5" fill="currentColor" />
        <line x1="20" y1="2" x2="20" y2="38" />
        <line x1="2" y1="20" x2="38" y2="20" />
        <path d="M12,12 L14,14" />
        <path d="M28,12 L26,14" />
        <path d="M12,28 L14,26" />
        <path d="M28,28 L26,26" />
    </svg>
)

const SigilKnife = () => (
    <svg
        className="w-8 h-8 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <path d="M8,32 L15,25" strokeWidth="2.5" />
        <path
            d="M15,25 L34,10 C34,10 32,8 29,8 L13,21 L12,23 Z"
            fill="currentColor"
        />
        <circle cx="10" cy="30" r="1.5" fill="currentColor" />
        <line x1="14" y1="22" x2="18" y2="26" />
    </svg>
)

const SigilShield = () => (
    <svg
        className="w-8 h-8 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <path d="M20,6 C20,6 32,9 32,20 C32,28 20,34 20,34 C20,34 8,28 8,20 C8,9 20,6 20,6 Z" />
        <path d="M20,10 L20,30" strokeDasharray="2,2" />
        <path d="M12,20 L28,20" strokeDasharray="2,2" />
    </svg>
)

const SigilTargetRing = () => (
    <svg
        className="w-8 h-8 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <circle cx="20" cy="20" r="12" strokeDasharray="3,3" />
        <circle cx="20" cy="20" r="8" />
        <circle cx="20" cy="20" r="4" fill="currentColor" />
    </svg>
)

const SigilSkull = () => (
    <svg
        className="w-8 h-8 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <path
            d="M14,18 C14,14 17,11 20,11 C23,11 26,14 26,18 C26,22 25,24 23,25 L23,28 L17,28 L17,25 C15,24 14,22 14,18 Z"
            fill="currentColor"
        />
        <rect x="18" y="28" width="4" height="4" fill="currentColor" />
        <circle cx="18" cy="17" r="1.5" fill="white" />
        <circle cx="22" cy="17" r="1.5" fill="white" />
    </svg>
)

const MarginSigilsColumn = () => (
    <div className="hidden lg:flex flex-col items-center justify-between h-full py-12 w-10 border-l border-stone-300 pl-4 select-text">
        <SigilCrosshair />
        <SigilKnife />
        <SigilShield />
        <SigilTargetRing />
        <SigilSkull />
        <SigilCrosshair />
        <SigilKnife />
        <SigilShield />
    </div>
)

export default function CombatView() {
    return (
        <div
            id="ua-combat-chapter-container"
            className="space-y-16 select-text">
            {/* Visual Header Strip */}
            <div className="text-center font-mono text-xs text-stone-500 uppercase tracking-widest max-w-xl mx-auto border-y border-stone-300 py-3">
                OFFICIAL RULEBOOK REPLICA * CHAPTER FOUR: COMBAT
                <br />
                <span className="text-[10px] text-stone-400 font-normal">
                    All sections are fully transcribed and highlighted standard
                    text. No interactivity.
                </span>
            </div>

            {/* =========================================================================
          SPREAD 1: PAGES 47 & 48 (COMBAT INTRO & INITIATIVE)
          ========================================================================= */}
            <div
                id="ua-combat-spread-47-48"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 47 */}
                <div
                    id="ua-page-47"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1150px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.05]"></div>

                    <div>
                        {/* Page Header */}
                        <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                            <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                47
                            </span>
                            <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                BOOK ONE: THE SECRET NAMES OF STREETS
                            </span>
                        </div>

                        {/* Chapter Header Graphics */}
                        <div className="bg-black text-white p-6 mb-6 text-center select-text relative">
                            <div
                                className="absolute inset-0 opacity-10"
                                style={{
                                    backgroundImage:
                                        'radial-gradient(circle, white 10%, transparent 11%)',
                                    backgroundSize: '8px 8px',
                                }}></div>
                            <div className="text-xs font-mono tracking-widest opacity-80 uppercase mb-1">
                                {COMBAT_INTRO.chapter}
                            </div>
                            <div className="text-4xl font-serif font-black tracking-tight uppercase">
                                {COMBAT_INTRO.title}
                            </div>
                        </div>

                        {/* Content text */}
                        <div className="space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed">
                            <div className="border-l-4 border-black pl-4 py-2 italic font-serif text-stone-800 bg-stone-100 my-4 select-text">
                                <p className="font-bold mb-2">
                                    "{COMBAT_INTRO.quote}"
                                </p>
                                <p className="text-xs leading-normal">
                                    {COMBAT_INTRO.quoteContinued}
                                </p>
                            </div>

                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 pt-4 text-black">
                                SIX WAYS TO STOP A FIGHT
                            </h2>
                            <div className="space-y-4 pt-2">
                                {SIX_WAYS_TO_STOP_A_FIGHT.map((way, idx) => (
                                    <div
                                        key={idx}
                                        className="pl-3 border-l-2 border-stone-600">
                                        <strong className="font-serif font-bold text-black uppercase tracking-wide text-xs">
                                            {way.title}.{' '}
                                        </strong>
                                        <span className="text-xs">
                                            {way.description}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 47</span>
                    </div>
                </div>

                {/* PAGE 48 */}
                <div
                    id="ua-page-48"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1150px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.05]"></div>

                    <div className="flex-grow flex gap-4 md:gap-6">
                        <div className="flex-grow space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed">
                            {/* Page Header */}
                            <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                                <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                    CHAPTER FOUR: COMBAT
                                </span>
                                <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                    48
                                </span>
                            </div>

                            {/* Initiative Title */}
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 text-black">
                                {INITIATIVE_RULES.header}
                            </h2>
                            {INITIATIVE_RULES.paragraphs.map((p, idx) => {
                                const isSubsection =
                                    p.includes(':') &&
                                    !p.startsWith('In Unknown')
                                if (isSubsection) {
                                    const [title, rest] = p.split(':')
                                    return (
                                        <div
                                            key={idx}
                                            className="bg-stone-50 border border-stone-200 p-3 my-2">
                                            <strong className="font-mono text-xs uppercase text-black block mb-1">
                                                {title}
                                            </strong>
                                            <p className="text-xs">
                                                {rest.trim()}
                                            </p>
                                        </div>
                                    )
                                }
                                return (
                                    <p key={idx} className="text-xs">
                                        {p}
                                    </p>
                                )
                            })}

                            {/* Tactician Visual Diagram */}
                            <div className="border-2 border-black p-4 bg-stone-100/50 space-y-2 mt-6 select-text">
                                <span className="font-mono text-[10px] font-bold text-stone-600 block text-center">
                                    [TACTICAL INITIATIVE RESOLUTION GRAPH]
                                </span>
                                <div className="flex justify-center py-2">
                                    <svg
                                        className="w-48 h-24 text-stone-800"
                                        viewBox="0 0 200 100"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.5">
                                        {/* Time line */}
                                        <line
                                            x1="10"
                                            y1="80"
                                            x2="190"
                                            y2="80"
                                        />
                                        <polygon
                                            points="190,77 195,80 190,83"
                                            fill="currentColor"
                                        />
                                        <text
                                            x="100"
                                            y="95"
                                            className="font-mono text-[8px]"
                                            textAnchor="middle"
                                            stroke="none"
                                            fill="currentColor">
                                            CHRONOLOGICAL COMBAT ACTIONS
                                        </text>

                                        {/* Marks */}
                                        <line x1="40" y1="80" x2="40" y2="30" />
                                        <circle
                                            cx="40"
                                            cy="30"
                                            r="4"
                                            fill="currentColor"
                                        />
                                        <text
                                            x="40"
                                            y="20"
                                            className="font-mono text-[8px]"
                                            textAnchor="middle"
                                            stroke="none"
                                            fill="currentColor">
                                            Initiative 10 (Ambush)
                                        </text>

                                        <line
                                            x1="110"
                                            y1="80"
                                            x2="110"
                                            y2="45"
                                        />
                                        <circle
                                            cx="110"
                                            cy="45"
                                            r="4"
                                            fill="currentColor"
                                        />
                                        <text
                                            x="110"
                                            y="35"
                                            className="font-mono text-[8px]"
                                            textAnchor="middle"
                                            stroke="none"
                                            fill="currentColor">
                                            Initiative 1-9 (Rolled Tens)
                                        </text>

                                        <line
                                            x1="160"
                                            y1="80"
                                            x2="160"
                                            y2="60"
                                        />
                                        <circle
                                            cx="160"
                                            cy="60"
                                            r="4"
                                            fill="currentColor"
                                        />
                                        <text
                                            x="160"
                                            y="50"
                                            className="font-mono text-[8px]"
                                            textAnchor="middle"
                                            stroke="none"
                                            fill="currentColor">
                                            Initiative 0 (Failed Roll)
                                        </text>
                                    </svg>
                                </div>
                            </div>
                        </div>

                        {/* Margin decorations */}
                        <MarginSigilsColumn />
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 48</span>
                    </div>
                </div>
            </div>

            {/* =========================================================================
          SPREAD 2: PAGES 49 & 50 (ATTACKING & DODGING)
          ========================================================================= */}
            <div
                id="ua-combat-spread-49-50"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 49 */}
                <div
                    id="ua-page-49"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1100px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.05]"></div>

                    <div>
                        {/* Page Header */}
                        <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                            <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                49
                            </span>
                            <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                BOOK ONE: THE SECRET NAMES OF STREETS
                            </span>
                        </div>

                        {/* Content text */}
                        <div className="space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed">
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 text-black">
                                {ATTACKING_RULES.header}
                            </h2>
                            {ATTACKING_RULES.paragraphs.map((p, idx) => {
                                const isSubsection =
                                    p.includes(':') &&
                                    !p.startsWith('To attack')
                                if (isSubsection) {
                                    const [title, rest] = p.split(':')
                                    return (
                                        <div
                                            key={idx}
                                            className="pl-3 border-l-2 border-black py-0.5">
                                            <strong className="font-mono text-xs uppercase text-black">
                                                {title}:{' '}
                                            </strong>
                                            <span className="text-xs">
                                                {rest.trim()}
                                            </span>
                                        </div>
                                    )
                                }
                                return (
                                    <p key={idx} className="text-xs">
                                        {p}
                                    </p>
                                )
                            })}
                        </div>
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 49</span>
                    </div>
                </div>

                {/* PAGE 50 */}
                <div
                    id="ua-page-50"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1100px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.05]"></div>

                    <div className="flex-grow flex gap-4 md:gap-6">
                        <div className="flex-grow space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed">
                            {/* Page Header */}
                            <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                                <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                    CHAPTER FOUR: COMBAT
                                </span>
                                <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                    50
                                </span>
                            </div>

                            {/* Dodging */}
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 text-black">
                                {DODGING_RULES.header}
                            </h2>
                            {DODGING_RULES.paragraphs.map((p, idx) => {
                                const isSubsection = p.includes(':')
                                if (isSubsection) {
                                    const [title, rest] = p.split(':')
                                    return (
                                        <div
                                            key={idx}
                                            className="bg-stone-100 p-3 border border-stone-300">
                                            <strong className="font-mono text-xs uppercase text-red-950 block mb-1">
                                                {title}
                                            </strong>
                                            <p className="text-xs leading-relaxed">
                                                {rest.trim()}
                                            </p>
                                        </div>
                                    )
                                }
                                return (
                                    <p key={idx} className="text-xs">
                                        {p}
                                    </p>
                                )
                            })}

                            {/* Visual Defense shield diagram */}
                            <div className="border-2 border-dashed border-stone-400 p-4 bg-amber-50/20 text-center space-y-2 mt-6 select-text">
                                <span className="font-mono text-[9px] font-bold text-stone-500 uppercase block">
                                    RESOLUTION PROTOCOLS: ACTIVE DEFENSE
                                </span>
                                <div className="flex justify-center py-2">
                                    <svg
                                        className="w-24 h-24 text-stone-700"
                                        viewBox="0 0 40 40"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.5">
                                        <path
                                            d="M20,4 C20,4 34,7 34,18 C34,26 20,36 20,36 C20,36 6,26 6,18 C6,7 20,4 20,4 Z"
                                            fill="stone-200"
                                            fillOpacity="0.1"
                                        />
                                        <line x1="20" y1="4" x2="20" y2="36" />
                                        <line x1="6" y1="18" x2="34" y2="18" />
                                        <circle
                                            cx="20"
                                            cy="18"
                                            r="3"
                                            fill="currentColor"
                                        />
                                    </svg>
                                </div>
                                <p className="font-serif italic text-[11px] text-stone-600">
                                    "Declared at the start of the round; dodger
                                    sacrifices combat actions to evade."
                                </p>
                            </div>
                        </div>

                        <MarginSigilsColumn />
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 50</span>
                    </div>
                </div>
            </div>

            {/* =========================================================================
          SPREAD 3: PAGES 51 & 52 (DAMAGE & TABLES)
          ========================================================================= */}
            <div
                id="ua-combat-spread-51-52"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 51 */}
                <div
                    id="ua-page-51"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1150px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.05]"></div>

                    <div>
                        {/* Page Header */}
                        <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                            <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                51
                            </span>
                            <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                BOOK ONE: THE SECRET NAMES OF STREETS
                            </span>
                        </div>

                        {/* Content text */}
                        <div className="space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed">
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 text-black">
                                {DAMAGE_RULES.header}
                            </h2>
                            {DAMAGE_RULES.paragraphs.map((p, idx) => {
                                const isSubsection = p.includes(':')
                                if (isSubsection) {
                                    const [title, rest] = p.split(':')
                                    return (
                                        <div
                                            key={idx}
                                            className="pl-3 border-l-2 border-stone-700 py-1 bg-stone-100/50">
                                            <strong className="font-mono text-xs uppercase text-red-950">
                                                {title}:{' '}
                                            </strong>
                                            <span className="text-xs font-serif leading-relaxed block mt-1">
                                                {rest.trim()}
                                            </span>
                                        </div>
                                    )
                                }
                                return (
                                    <p key={idx} className="text-xs">
                                        {p}
                                    </p>
                                )
                            })}
                        </div>
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 51</span>
                    </div>
                </div>

                {/* PAGE 52 */}
                <div
                    id="ua-page-52"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1150px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.05]"></div>

                    <div className="flex-grow flex gap-4 md:gap-6">
                        <div className="flex-grow space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed">
                            {/* Page Header */}
                            <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                                <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                    CHAPTER FOUR: COMBAT
                                </span>
                                <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                    52
                                </span>
                            </div>

                            {/* Weapons Table */}
                            <h2 className="font-serif font-black text-sm tracking-tight uppercase bg-black text-white px-2 py-0.5 inline-block">
                                FIREARMS DATA TABLES
                            </h2>
                            <div className="border-2 border-black bg-stone-100 overflow-x-auto">
                                <table className="w-full text-[10px] font-mono border-collapse">
                                    <thead>
                                        <tr className="bg-stone-300 border-b-2 border-black text-left">
                                            <th className="p-1 border-r border-stone-400">
                                                WEAPON
                                            </th>
                                            <th className="p-1 border-r border-stone-400">
                                                MAX DMG
                                            </th>
                                            <th className="p-1 border-r border-stone-400">
                                                RANGE
                                            </th>
                                            <th className="p-1 border-r border-stone-400">
                                                AMMO
                                            </th>
                                            <th className="p-1">
                                                SPECIAL DETAILS
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {FIREARMS_TABLE.map((row, idx) => (
                                            <tr
                                                key={idx}
                                                className="border-b border-stone-300 hover:bg-stone-200">
                                                <td className="p-1 border-r border-stone-400 font-bold">
                                                    {row.weapon}
                                                </td>
                                                <td className="p-1 border-r border-stone-400 text-center font-bold text-red-900">
                                                    {row.maxDamage}
                                                </td>
                                                <td className="p-1 border-r border-stone-400">
                                                    {row.range}
                                                </td>
                                                <td className="p-1 border-r border-stone-400 text-center">
                                                    {row.ammo}
                                                </td>
                                                <td className="p-1 text-[9px] text-stone-600">
                                                    {row.special}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* Melee Table */}
                            <h2 className="font-serif font-black text-sm tracking-tight uppercase bg-black text-white px-2 py-0.5 inline-block mt-4">
                                HAND-TO-HAND WEAPONS
                            </h2>
                            <div className="border-2 border-black bg-stone-100 overflow-x-auto">
                                <table className="w-full text-[10px] font-mono border-collapse">
                                    <thead>
                                        <tr className="bg-stone-300 border-b-2 border-black text-left">
                                            <th className="p-1 border-r border-stone-400">
                                                WEAPON
                                            </th>
                                            <th className="p-1 border-r border-stone-400">
                                                MAX DMG
                                            </th>
                                            <th className="p-1 border-r border-stone-400">
                                                RANGE
                                            </th>
                                            <th className="p-1 border-r border-stone-400">
                                                AMMO
                                            </th>
                                            <th className="p-1">
                                                SPECIAL DETAILS
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {MELEE_TABLE.map((row, idx) => (
                                            <tr
                                                key={idx}
                                                className="border-b border-stone-300 hover:bg-stone-200">
                                                <td className="p-1 border-r border-stone-400 font-bold">
                                                    {row.weapon}
                                                </td>
                                                <td className="p-1 border-r border-stone-400 text-center font-bold text-stone-850">
                                                    {row.maxDamage}
                                                </td>
                                                <td className="p-1 border-r border-stone-400">
                                                    {row.range}
                                                </td>
                                                <td className="p-1 border-r border-stone-400 text-center">
                                                    {row.ammo}
                                                </td>
                                                <td className="p-1 text-[9px] text-stone-600">
                                                    {row.special}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <MarginSigilsColumn />
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 52</span>
                    </div>
                </div>
            </div>

            {/* =========================================================================
          SPREAD 4: PAGES 53 & 54 (CALIBER DAMAGE & SPECIAL AMMO)
          ========================================================================= */}
            <div
                id="ua-combat-spread-53-54"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 53 */}
                <div
                    id="ua-page-53"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1100px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.05]"></div>

                    <div>
                        {/* Page Header */}
                        <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                            <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                53
                            </span>
                            <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                BOOK ONE: THE SECRET NAMES OF STREETS
                            </span>
                        </div>

                        {/* Content text */}
                        <div className="space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed">
                            <h2 className="font-serif font-black text-sm tracking-tight uppercase bg-black text-white px-2 py-0.5 inline-block">
                                FIREARMS DAMAGE BY CALIBER
                            </h2>
                            <div className="max-w-xs border-2 border-black bg-stone-50 p-2 font-mono text-[11px] space-y-1">
                                {CALIBER_DAMAGE.map((row, idx) => (
                                    <div
                                        key={idx}
                                        className="flex justify-between border-b border-stone-200 py-0.5">
                                        <span className="font-bold">
                                            {row.caliber}
                                        </span>
                                        <span className="text-red-950 font-black">
                                            {row.damage}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 pt-4 text-black">
                                {FULL_AUTO_RULES.header}
                            </h2>
                            {FULL_AUTO_RULES.paragraphs.map((p, idx) => (
                                <p
                                    key={idx}
                                    className="text-xs leading-relaxed">
                                    {p}
                                </p>
                            ))}
                        </div>
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 53</span>
                    </div>
                </div>

                {/* PAGE 54 */}
                <div
                    id="ua-page-54"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1100px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.05]"></div>

                    <div className="flex-grow flex gap-4 md:gap-6">
                        <div className="flex-grow space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed">
                            {/* Page Header */}
                            <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                                <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                    CHAPTER FOUR: COMBAT
                                </span>
                                <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                    54
                                </span>
                            </div>

                            {/* Special Ammo and Vests */}
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 text-black">
                                {SPECIAL_AMMO_AND_VESTS.header}
                            </h2>
                            {SPECIAL_AMMO_AND_VESTS.paragraphs.map((p, idx) => (
                                <p
                                    key={idx}
                                    className="text-xs leading-relaxed">
                                    {p}
                                </p>
                            ))}

                            {/* Melee Damage Rules */}
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 pt-4 text-black">
                                {MELEE_DAMAGE_RULES.header}
                            </h2>
                            {MELEE_DAMAGE_RULES.paragraphs.map((p, idx) => (
                                <p
                                    key={idx}
                                    className="text-xs leading-relaxed">
                                    {p}
                                </p>
                            ))}
                        </div>

                        <MarginSigilsColumn />
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 54</span>
                    </div>
                </div>
            </div>

            {/* =========================================================================
          SPREAD 5: PAGES 55 & 56 (COMBAT OPTIONS & CRIT KILLS)
          ========================================================================= */}
            <div
                id="ua-combat-spread-55-56"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 55 */}
                <div
                    id="ua-page-55"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1150px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.05]"></div>

                    <div>
                        {/* Page Header */}
                        <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                            <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                55
                            </span>
                            <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                BOOK ONE: THE SECRET NAMES OF STREETS
                            </span>
                        </div>

                        {/* Content text */}
                        <div className="space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed">
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 text-black">
                                {COMBAT_OPTIONS.header}
                            </h2>
                            {COMBAT_OPTIONS.paragraphs.map((p, idx) => {
                                const isSubsection = p.includes(':')
                                if (isSubsection) {
                                    const [title, rest] = p.split(':')
                                    return (
                                        <div
                                            key={idx}
                                            className="pl-3 border-l border-stone-400">
                                            <strong className="font-serif font-bold text-black">
                                                {title}.
                                            </strong>{' '}
                                            <span className="text-xs">
                                                {rest.trim()}
                                            </span>
                                        </div>
                                    )
                                }
                                return (
                                    <p key={idx} className="text-xs">
                                        {p}
                                    </p>
                                )
                            })}

                            {/* Sample Cherries table */}
                            <h3 className="font-serif font-black text-xs uppercase bg-black text-white px-2 py-0.5 inline-block mt-4">
                                {COMBAT_OPTIONS.cherriesHeader}
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                                {COMBAT_OPTIONS.cherries.map((ch, idx) => (
                                    <div
                                        key={idx}
                                        className="text-xs pl-2 border-l-2 border-red-700">
                                        <strong className="font-serif font-bold text-black text-[11px] block">
                                            {ch.title}
                                        </strong>
                                        <span className="text-stone-700 text-[11px]">
                                            {ch.description}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 55</span>
                    </div>
                </div>

                {/* PAGE 56 */}
                <div
                    id="ua-page-56"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1150px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.05]"></div>

                    <div className="flex-grow flex gap-4 md:gap-6">
                        <div className="flex-grow space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed">
                            {/* Page Header */}
                            <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                                <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                    CHAPTER FOUR: COMBAT
                                </span>
                                <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                    56
                                </span>
                            </div>

                            {/* Crit Kills */}
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 text-black">
                                {CRIT_KILLS_RULES.header}
                            </h2>
                            {CRIT_KILLS_RULES.paragraphs.map((p, idx) => (
                                <p
                                    key={idx}
                                    className="text-xs leading-relaxed">
                                    {p}
                                </p>
                            ))}

                            {/* Bullet Hole Graphic */}
                            <div className="py-4 flex justify-center">
                                <svg
                                    className="w-16 h-16 text-black opacity-90"
                                    viewBox="0 0 40 40"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2">
                                    <circle
                                        cx="20"
                                        cy="20"
                                        r="1.5"
                                        fill="currentColor"
                                    />
                                    <path
                                        d="M19,19 L12,14 M21,19 L28,15 M19,21 L13,27 M21,21 L29,26"
                                        strokeDasharray="1,1"
                                    />
                                    <path
                                        d="M17,20 C17,18 23,18 23,20 C23,22 17,22 17,20"
                                        strokeWidth="1"
                                        strokeDasharray="2,1"
                                    />
                                    <circle
                                        cx="20"
                                        cy="20"
                                        r="4"
                                        strokeWidth="1.5"
                                    />
                                    <circle
                                        cx="20"
                                        cy="20"
                                        r="8"
                                        strokeWidth="0.5"
                                        strokeDasharray="3,3"
                                    />
                                </svg>
                            </div>

                            {/* Pointblanking section of Exotic Damage */}
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 pt-4 text-black">
                                EXOTIC DAMAGE (POINTBLANKING)
                            </h2>
                            <p className="text-xs leading-relaxed">
                                {EXOTIC_DAMAGE_RULES.paragraphs[0]}
                            </p>
                        </div>

                        <MarginSigilsColumn />
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 56</span>
                    </div>
                </div>
            </div>

            {/* =========================================================================
          SPREAD 6: PAGES 57 & 58 (EXOTIC DAMAGE & WOUNDS INTRO)
          ========================================================================= */}
            <div
                id="ua-combat-spread-57-58"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 57 */}
                <div
                    id="ua-page-57"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1100px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.05]"></div>

                    <div>
                        {/* Page Header */}
                        <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                            <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                57
                            </span>
                            <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                BOOK ONE: THE SECRET NAMES OF STREETS
                            </span>
                        </div>

                        {/* Content text */}
                        <div className="space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed">
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 text-black">
                                EXOTIC DAMAGE SOURCES
                            </h2>
                            {EXOTIC_DAMAGE_RULES.paragraphs
                                .slice(1)
                                .map((p, idx) => {
                                    const [title, rest] = p.split(':')
                                    return (
                                        <div
                                            key={idx}
                                            className="bg-stone-50 border border-stone-200 p-3 my-2 text-xs">
                                            <strong className="font-mono text-xs uppercase text-stone-800 block mb-1">
                                                {title}
                                            </strong>
                                            <p className="leading-relaxed">
                                                {rest.trim()}
                                            </p>
                                        </div>
                                    )
                                })}

                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 pt-4 text-black">
                                {NON_COMBAT_ACTIONS.header}
                            </h2>
                            {NON_COMBAT_ACTIONS.paragraphs.map((p, idx) => (
                                <p
                                    key={idx}
                                    className="text-xs leading-relaxed">
                                    {p}
                                </p>
                            ))}
                        </div>
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 57</span>
                    </div>
                </div>

                {/* PAGE 58 */}
                <div
                    id="ua-page-58"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1100px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.05]"></div>

                    <div className="flex-grow flex gap-4 md:gap-6">
                        <div className="flex-grow space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed">
                            {/* Page Header */}
                            <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                                <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                    CHAPTER FOUR: COMBAT
                                </span>
                                <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                    58
                                </span>
                            </div>

                            {/* Wounds and Healing */}
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 text-black">
                                {WOUNDS_AND_HEALING.header}
                            </h2>
                            {WOUNDS_AND_HEALING.paragraphs
                                .slice(0, 2)
                                .map((p, idx) => {
                                    const isSubsection = p.includes(':')
                                    if (isSubsection) {
                                        const [title, rest] = p.split(':')
                                        return (
                                            <div
                                                key={idx}
                                                className="pl-3 border-l-2 border-red-900 py-0.5">
                                                <strong className="font-mono text-xs uppercase text-red-950">
                                                    {title}:{' '}
                                                </strong>
                                                <span className="text-xs block mt-0.5">
                                                    {rest.trim()}
                                                </span>
                                            </div>
                                        )
                                    }
                                    return (
                                        <p
                                            key={idx}
                                            className="text-xs leading-relaxed">
                                            {p}
                                        </p>
                                    )
                                })}
                        </div>

                        <MarginSigilsColumn />
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 58</span>
                    </div>
                </div>
            </div>

            {/* =========================================================================
          SPREAD 7: PAGES 59 & 60 (HEALING & CAR CHASES / THINK ABOUT IT & FORENSICS)
          ========================================================================= */}
            <div
                id="ua-combat-spread-59-60"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 59 */}
                <div
                    id="ua-page-59"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1250px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.05]"></div>

                    <div>
                        {/* Page Header */}
                        <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                            <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                59
                            </span>
                            <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                BOOK ONE: THE SECRET NAMES OF STREETS
                            </span>
                        </div>

                        {/* Content text */}
                        <div className="space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed">
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 text-black">
                                MAJOR INJURIES & CONVALESCENCE
                            </h2>
                            {WOUNDS_AND_HEALING.paragraphs
                                .slice(2)
                                .map((p, idx) => {
                                    const isSubsection = p.includes(':')
                                    if (isSubsection) {
                                        const [title, rest] = p.split(':')
                                        return (
                                            <div
                                                key={idx}
                                                className="pl-3 border-l border-stone-400">
                                                <strong className="font-serif font-bold text-black">
                                                    {title}.
                                                </strong>{' '}
                                                <span className="text-xs">
                                                    {rest.trim()}
                                                </span>
                                            </div>
                                        )
                                    }
                                    return (
                                        <p key={idx} className="text-xs">
                                            {p}
                                        </p>
                                    )
                                })}

                            {/* Car Chases */}
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 pt-4 text-black">
                                {CAR_CHASES.header}
                            </h2>
                            {CAR_CHASES.paragraphs.map((p, idx) => (
                                <p
                                    key={idx}
                                    className="text-xs leading-relaxed">
                                    {p}
                                </p>
                            ))}
                        </div>
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 59</span>
                    </div>
                </div>

                {/* PAGE 60 */}
                <div
                    id="ua-page-60"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1250px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.05]"></div>

                    <div className="flex-grow flex gap-4 md:gap-6">
                        <div className="flex-grow space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed">
                            {/* Page Header */}
                            <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                                <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                    CHAPTER FOUR: COMBAT
                                </span>
                                <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                    60
                                </span>
                            </div>

                            {/* Something To Think About */}
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 text-black">
                                {SOMETHING_TO_THINK_ABOUT.header}
                            </h2>
                            {SOMETHING_TO_THINK_ABOUT.paragraphs.map(
                                (p, idx) => (
                                    <p
                                        key={idx}
                                        className="text-xs leading-relaxed italic">
                                        {p}
                                    </p>
                                ),
                            )}

                            {/* Hospital Law and Forensics block from Image 1 */}
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 pt-4 text-black">
                                {COMBAT_INTRO.forensicsHeader}
                            </h2>
                            <div className="border-l-2 border-black pl-3 py-1 space-y-3 bg-stone-100/40 select-text">
                                <p className="text-xs font-semibold text-stone-850">
                                    Claiming to have a firearm during a crime is
                                    legally considered the same as having one.
                                    If you register at any hospital or clinic
                                    with a gunshot wound, the medical
                                    professionals are legally obligated to
                                    notify local police immediately.
                                </p>
                                {COMBAT_INTRO.forensicsText.map((p, idx) => (
                                    <p key={idx} className="text-xs">
                                        {p}
                                    </p>
                                ))}
                            </div>
                        </div>

                        <MarginSigilsColumn />
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 60 * END OF CHAPTER FOUR</span>
                    </div>
                </div>
            </div>
        </div>
    )
}
