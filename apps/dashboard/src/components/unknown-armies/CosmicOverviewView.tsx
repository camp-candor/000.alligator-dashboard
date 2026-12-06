import React from 'react'
import { COSMIC_OVERVIEW_DATA } from './cosmicOverviewData'

// Custom high-quality SVG Sigils derived directly from the images
const SigilTriangleNodes = () => (
    <svg
        className="w-12 h-12 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <circle cx="20" cy="12" r="3" />
        <circle cx="10" cy="28" r="3" />
        <circle cx="30" cy="28" r="3" />
        <line x1="20" y1="15" x2="10" y2="25" />
        <line x1="30" y1="25" x2="20" y2="15" />
        <line x1="13" y1="28" x2="27" y2="28" />
    </svg>
)

const SigilCentralCrescent = () => (
    <svg
        className="w-12 h-12 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <circle cx="20" cy="20" r="6" />
        <path d="M12,20 C12,12 28,12 28,20" />
        <path d="M12,20 C12,28 28,28 28,20" />
        <circle cx="20" cy="8" r="1.5" fill="currentColor" />
        <circle cx="20" cy="32" r="1.5" fill="currentColor" />
    </svg>
)

const SigilCrescentsStack = () => (
    <svg
        className="w-12 h-12 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <path d="M20,6 C26,6 26,14 20,14 C14,14 14,6 20,6" />
        <path d="M20,16 C26,16 26,24 20,24 C14,24 14,16 20,16" />
        <path
            d="M20,26 C26,26 26,34 20,34 C14,34 14,26 20,26"
            strokeDasharray="2,2"
        />
    </svg>
)

const SigilWingedHeartNodes = () => (
    <svg
        className="w-12 h-12 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <path d="M20,15 C20,15 15,10 12,14 C9,18 17,28 20,31 C23,28 31,18 28,14 C25,10 20,15 20,15 Z" />
        <circle cx="20" cy="11" r="1.5" fill="currentColor" />
        <circle cx="8" cy="22" r="1.5" fill="currentColor" />
        <circle cx="32" cy="22" r="1.5" fill="currentColor" />
        <line x1="12" y1="14" x2="8" y2="22" strokeDasharray="1,1" />
        <line x1="28" y1="14" x2="32" y2="22" strokeDasharray="1,1" />
    </svg>
)

const SigilVenusDots = () => (
    <svg
        className="w-12 h-12 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <circle cx="20" cy="16" r="6" />
        <line x1="20" y1="22" x2="20" y2="30" />
        <line x1="16" y1="26" x2="24" y2="26" />
        <circle cx="16" cy="32" r="1" fill="currentColor" />
        <circle cx="20" cy="34" r="1" fill="currentColor" />
        <circle cx="24" cy="32" r="1" fill="currentColor" />
    </svg>
)

const SigilStickFigure = () => (
    <svg
        className="w-12 h-12 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <line x1="20" y1="10" x2="20" y2="28" />
        <line x1="12" y1="16" x2="28" y2="22" />
        <path d="M14,28 L20,20 L26,28" />
        <circle cx="20" cy="8" r="1.5" fill="currentColor" />
    </svg>
)

const SigilHexagonCircles = () => (
    <svg
        className="w-12 h-12 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <circle cx="20" cy="10" r="2.5" />
        <circle cx="30" cy="16" r="2.5" />
        <circle cx="28" cy="28" r="2.5" />
        <circle cx="12" cy="28" r="2.5" />
        <circle cx="10" cy="16" r="2.5" />
        <line x1="20" y1="13" x2="28" y2="16" strokeDasharray="1,2" />
        <line x1="30" y1="19" x2="28" y2="25" strokeDasharray="1,2" />
        <line x1="25" y1="28" x2="15" y2="28" strokeDasharray="1,2" />
        <line x1="12" y1="25" x2="10" y2="19" strokeDasharray="1,2" />
        <line x1="12" y1="15" x2="18" y2="11" strokeDasharray="1,2" />
    </svg>
)

const SigilScaffoldKey = () => (
    <svg
        className="w-12 h-12 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <path d="M18,8 L22,8 L22,32 L18,32 Z" />
        <line x1="14" y1="12" x2="26" y2="12" />
        <line x1="14" y1="20" x2="26" y2="20" />
        <line x1="14" y1="28" x2="26" y2="28" />
        <circle cx="20" cy="6" r="1.5" fill="currentColor" />
    </svg>
)

export default function CosmicOverviewView() {
    const data = COSMIC_OVERVIEW_DATA

    return (
        <div
            id="ua-cosmic-overview-chapter"
            className="space-y-24 mt-24 border-t-8 border-black pt-20 select-text bg-[#FAF8F5] p-6 md:p-12 relative">
            {/* ========================================================== */}
            {/* 1. BOOK THREE COVER PAGE REPLICA */}
            {/* ========================================================== */}
            <div
                id="ua-book-three-cover"
                className="border-4 border-double border-black p-12 text-center bg-[#FCFBF8] space-y-8 select-text">
                <div className="flex justify-center space-x-4">
                    <SigilTriangleNodes />
                    <SigilCentralCrescent />
                    <SigilCrescentsStack />
                </div>

                <div className="space-y-4 py-8">
                    <span className="font-mono text-lg font-black tracking-[0.25em] text-stone-500 uppercase block">
                        BOOK THREE
                    </span>
                    <h1 className="font-serif text-5xl md:text-7xl font-black text-black uppercase tracking-tight leading-none">
                        The Living <br />
                        Mirror <br />
                        Of Heaven
                    </h1>
                </div>

                <div className="flex justify-center space-x-4">
                    <SigilVenusDots />
                    <SigilStickFigure />
                    <SigilHexagonCircles />
                </div>

                <div className="border-t border-stone-300 pt-6 max-w-md mx-auto">
                    <p className="font-mono text-xs uppercase text-stone-600 tracking-wider">
                        REPLICA RULES REPRODUCTION * VERBATIM EXTRACT
                    </p>
                    <p className="font-serif text-[11px] italic text-stone-500 mt-1">
                        "Peer into the world of our desires, walk the streets
                        with secret names."
                    </p>
                </div>
            </div>

            {/* ========================================================== */}
            {/* 2. CHAPTER TWELVE HEADER */}
            {/* ========================================================== */}
            <div
                id="ua-chapter-twelve-marker"
                className="text-center font-mono text-xs text-stone-600 uppercase tracking-widest border-y-2 border-stone-400 py-4">
                {data.bookTitle} * {data.chapterNum}: {data.chapterTitle}
                <div className="flex justify-center space-x-6 mt-4 opacity-70">
                    <SigilTriangleNodes />
                    <SigilCentralCrescent />
                    <SigilCrescentsStack />
                    <SigilWingedHeartNodes />
                    <SigilVenusDots />
                    <SigilStickFigure />
                    <SigilHexagonCircles />
                    <SigilScaffoldKey />
                </div>
            </div>

            {/* ========================================================== */}
            {/* 3. YOU ARE THE OCCULT UNDERGROUND (INTRODUCTION) */}
            {/* ========================================================== */}
            <div id="ua-cosmic-intro" className="space-y-8 max-w-4xl mx-auto">
                <div className="border-b-2 border-black pb-4 text-center md:text-left">
                    <span className="font-mono text-xs tracking-widest text-stone-500 font-bold block">
                        SECTION 12.1 // THE STATOSPHERE REACTION
                    </span>
                    <h2 className="font-serif text-4xl font-black text-black uppercase tracking-tight mt-1">
                        {data.introTitle}
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-serif text-sm text-stone-900 leading-relaxed text-justify antialiased">
                    <div className="space-y-4">
                        {data.introParagraphs.slice(0, 4).map((para, idx) => (
                            <p
                                key={idx}
                                className={
                                    idx === 0
                                        ? 'first-letter:float-left first-letter:text-4xl first-letter:font-black first-letter:mr-2 first-letter:font-serif first-letter:text-black'
                                        : ''
                                }>
                                {para}
                            </p>
                        ))}
                    </div>
                    <div className="space-y-4 md:border-l border-stone-300 md:pl-8">
                        {data.introParagraphs.slice(4).map((para, idx) => (
                            <p
                                key={idx}
                                className={
                                    idx ===
                                    data.introParagraphs.slice(4).length - 1
                                        ? 'font-serif text-base font-black text-black border-l-4 border-black pl-4 py-1 bg-stone-100'
                                        : ''
                                }>
                                {para}
                            </p>
                        ))}
                    </div>
                </div>
            </div>

            {/* ========================================================== */}
            {/* 4. THE THREE WITNESS STATEMENTS */}
            {/* ========================================================== */}
            <div id="ua-cosmic-witnesses" className="space-y-12">
                <h3 className="font-serif text-2xl font-black uppercase text-black border-b border-black pb-2 text-center tracking-widest">
                    COSMIC TESTIMONY // HISTORIC WITNESS ARCHIVE
                </h3>

                <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                    {data.witnesses.map((wit, wIdx) => (
                        <div
                            id={`cosmic-witness-${wIdx}`}
                            key={wit.title}
                            className="border border-stone-400 bg-white p-6 relative shadow-sm hover:shadow-md transition-shadow select-text flex flex-col justify-between">
                            {/* Retro Typewriter Header */}
                            <div className="border-b border-dashed border-stone-300 pb-3 mb-4">
                                <span className="font-mono text-[9px] text-red-700 tracking-widest font-black uppercase block">
                                    STATISTICAL OBSERVATION DEPOSIT #
                                    {wIdx + 1104}
                                </span>
                                <h4 className="font-mono text-xs font-bold text-black uppercase mt-1">
                                    {wit.title}
                                </h4>
                            </div>

                            {/* Witness Text Scroll-less Container */}
                            <div className="font-serif text-[12px] text-stone-800 leading-relaxed text-justify space-y-3 pr-1">
                                {wit.paragraphs.map((p, pIdx) => (
                                    <p key={pIdx} className="indent-4">
                                        {p}
                                    </p>
                                ))}
                            </div>

                            {/* Footer Typewritten Stamp */}
                            <div className="border-t border-stone-200 pt-3 mt-6 font-mono text-[10px] text-stone-500 flex justify-between">
                                <span>FILE: STAT-W{wIdx}</span>
                                <span className="font-bold text-black uppercase">
                                    VERIFIED SEC-X
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* ========================================================== */}
            {/* 5. WHAT YOU KNOW (COSMIC FRAMEWORK - MATTER, ENTROPY, ORDER) */}
            {/* ========================================================== */}
            <div
                id="what-you-know"
                className="space-y-12 border-t-2 border-black pt-16">
                <div className="text-center max-w-2xl mx-auto space-y-4">
                    <span className="font-mono text-xs font-bold text-stone-500 uppercase tracking-widest">
                        SECTION 12.2 * COSMOLOGICAL SCHEMATICS
                    </span>
                    <h3 className="font-serif text-3xl font-black text-black uppercase">
                        WHAT YOU KNOW
                    </h3>
                    <p className="font-serif text-sm text-stone-800 leading-relaxed italic">
                        "{data.whatYouKnowIntro}"
                    </p>
                </div>

                {/* Matter, Entropy, Order Columns */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {data.concepts.map((concept) => (
                        <div
                            id={concept.title
                                .toLowerCase()
                                .replace(/\s+/g, '-')}
                            key={concept.title}
                            className="bg-stone-100 border-2 border-black p-6 space-y-4 flex flex-col justify-between select-text">
                            <div>
                                <div className="border-b-2 border-black pb-2 mb-4 flex justify-between items-center">
                                    <h4 className="font-mono text-sm font-black text-black tracking-wider">
                                        {concept.title}
                                    </h4>
                                    <span className="font-mono text-[9px] text-stone-500 uppercase">
                                        [COSMIC PRIMAL]
                                    </span>
                                </div>
                                <div className="font-serif text-xs text-stone-900 leading-relaxed text-justify space-y-3">
                                    {concept.content.map((p, pIdx) => (
                                        <p key={pIdx}>{p}</p>
                                    ))}
                                </div>
                            </div>
                            <div className="border-t border-stone-300 pt-2 text-[10px] font-mono text-stone-500 uppercase mt-4 text-center">
                                PRINCIPLE SPECIFICATION ID // 0
                                {concept.title.length}
                            </div>
                        </div>
                    ))}
                </div>

                {/* The Conflict, The Cosmos */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-6">
                    <div
                        id="the-conflict"
                        className="border border-stone-400 bg-white p-6 space-y-4 select-text">
                        <h4 className="font-mono text-xs font-black text-black uppercase tracking-widest border-b border-black pb-1">
                            [X.I] {data.conflict.title}
                        </h4>
                        <div className="font-serif text-xs text-stone-800 leading-relaxed text-justify space-y-3">
                            {data.conflict.content.map((p, idx) => (
                                <p key={idx}>{p}</p>
                            ))}
                        </div>
                    </div>

                    <div
                        id="the-cosmos"
                        className="border border-stone-400 bg-white p-6 space-y-4 select-text">
                        <h4 className="font-mono text-xs font-black text-black uppercase tracking-widest border-b border-black pb-1">
                            [X.II] {data.cosmos.title}
                        </h4>
                        <div className="font-serif text-xs text-stone-800 leading-relaxed text-justify space-y-3">
                            {data.cosmos.content.map((p, idx) => (
                                <p key={idx}>{p}</p>
                            ))}
                        </div>
                    </div>
                </div>

                {/* First & Last Man, The Struggle, The Afterlife */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-6">
                    <div
                        id="the-first-and-last-man"
                        className="bg-[#FAF9F5] border border-stone-300 p-6 space-y-4 select-text">
                        <h4 className="font-mono text-xs font-black text-amber-900 uppercase tracking-widest border-b border-amber-900/40 pb-1">
                            [X.III] {data.firstAndLastMan.title}
                        </h4>
                        <div className="font-serif text-xs text-stone-800 leading-relaxed text-justify space-y-3">
                            {data.firstAndLastMan.content.map((p, idx) => (
                                <p key={idx}>{p}</p>
                            ))}
                        </div>
                    </div>

                    <div
                        id="the-struggle"
                        className="bg-[#FAF9F5] border border-stone-300 p-6 space-y-4 select-text">
                        <h4 className="font-mono text-xs font-black text-stone-800 uppercase tracking-widest border-b border-stone-300 pb-1">
                            [X.IV] {data.struggle.title}
                        </h4>
                        <div className="font-serif text-xs text-stone-800 leading-relaxed text-justify space-y-3">
                            {data.struggle.content.map((p, idx) => (
                                <p key={idx}>{p}</p>
                            ))}
                        </div>
                    </div>

                    <div
                        id="the-afterlife"
                        className="bg-[#FAF9F5] border border-stone-300 p-6 space-y-4 select-text">
                        <h4 className="font-mono text-xs font-black text-red-900 uppercase tracking-widest border-b border-red-900/20 pb-1">
                            [X.V] {data.afterlife.title}
                        </h4>
                        <div className="font-serif text-xs text-stone-800 leading-relaxed text-justify space-y-3">
                            {data.afterlife.content.map((p, idx) => (
                                <p key={idx}>{p}</p>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* ========================================================== */}
            {/* 6. THE CONTROVERSY */}
            {/* ========================================================== */}
            <div
                id="the-controversy"
                className="space-y-10 border-t-2 border-black pt-16">
                <div className="border-l-4 border-black pl-4">
                    <span className="font-mono text-xs font-bold text-stone-500 uppercase tracking-wider block">
                        SECTION 12.3 // DISPUTED CONCEPTS
                    </span>
                    <h3 className="font-serif text-3xl font-black text-black uppercase tracking-tight">
                        {data.controversy.title}
                    </h3>
                    <p className="font-mono text-xs text-stone-600 uppercase mt-1">
                        FIVE UNRESOLVED ARGUMENTS OF THE OCCULT UNDERGROUND
                        LORDS.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-serif select-text">
                    {data.controversy.questions.map((q, qIdx) => (
                        <div
                            key={qIdx}
                            className="border-l-2 border-stone-400 pl-4 py-2 space-y-2 bg-stone-50 p-4 rounded-sm">
                            <span className="font-mono text-[10px] text-stone-500 font-bold block uppercase">
                                ARGUMENT #{qIdx + 1}
                            </span>
                            <h4 className="font-serif text-sm font-black text-black uppercase tracking-tight">
                                {q.question}
                            </h4>
                            <p className="text-xs text-stone-700 leading-relaxed text-justify">
                                {q.answer}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* ========================================================== */}
            {/* 7. THE OCCULT UNDERGROUND (Detailed Factions / Cities) */}
            {/* ========================================================== */}
            <div
                id="the-occult-underground"
                className="space-y-12 border-t-2 border-black pt-16">
                <div className="text-center space-y-4 max-w-3xl mx-auto">
                    <span className="font-mono text-xs font-bold text-stone-500 uppercase tracking-widest">
                        SECTION 12.4 * FACTIONS & CITIES
                    </span>
                    <h3 className="font-serif text-3xl font-black text-black uppercase">
                        {data.occultUnderground.title}
                    </h3>
                    <p className="font-serif text-xs text-stone-700 leading-relaxed text-center max-w-xl mx-auto italic">
                        "{data.occultUnderground.intro}"
                    </p>
                </div>

                {/* Newspaper Column Bento Layout for factions */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 font-serif">
                    {data.occultUnderground.factions.map((faction, fIdx) => (
                        <div
                            id={`faction-${fIdx}`}
                            key={faction.name}
                            className="border border-stone-300 bg-white p-5 space-y-3 relative shadow-xs flex flex-col justify-between">
                            <div>
                                <div className="flex justify-between items-center border-b border-stone-200 pb-2 mb-2">
                                    <h4 className="font-mono text-[11px] font-black text-black tracking-wider uppercase">
                                        {faction.name}
                                    </h4>
                                    <span className="font-mono text-[9px] text-stone-400">
                                        POSITION #{fIdx + 1}
                                    </span>
                                </div>
                                <p className="text-[11px] text-stone-800 leading-relaxed text-justify">
                                    {faction.content}
                                </p>
                            </div>
                            <div className="border-t border-dotted border-stone-300 pt-2 mt-4 font-mono text-[9px] text-stone-400 text-right">
                                REPLICA MANIFEST INDEX //{' '}
                                {faction.name.substring(0, 3)}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* ========================================================== */}
            {/* 8. WHAT YOU HEAR (RUMORS NEWSPAPER REPLICA) */}
            {/* ========================================================== */}
            <div
                id="what-you-hear"
                className="space-y-12 border-t-4 border-black pt-16">
                <div className="border-y-4 border-black py-4 text-center select-text bg-[#FAF8F5]">
                    <span className="font-mono text-xs tracking-widest text-stone-500 font-bold block">
                        THE UNKNOWN ARMIES CHRONICLES // VOL. XII
                    </span>
                    <h3 className="font-serif text-5xl font-black text-black uppercase tracking-tight mt-1">
                        {data.whatYouHear.title}
                    </h3>
                    <span className="font-mono text-[10px] text-stone-500 block uppercase tracking-widest mt-1">
                        {data.whatYouHear.subtitle}
                    </span>
                </div>

                {/* Vintage newspaper columns layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 font-serif select-text">
                    {data.whatYouHear.rumors.map((rumor, rIdx) => {
                        const numLabel = String(rIdx + 1).padStart(2, '0')
                        return (
                            <div
                                id={`rumor-item-${rIdx}`}
                                key={rIdx}
                                className="border-b border-stone-300 pb-4 last:border-none flex flex-col justify-between">
                                <div>
                                    <div className="flex items-center space-x-2 font-mono text-[10px] text-red-900 font-bold mb-1">
                                        <span>[RUMOR {numLabel}]</span>
                                        <span className="text-stone-300">
                                            *
                                        </span>
                                        <span className="text-stone-400">
                                            CLASS: UNVERIFIED
                                        </span>
                                    </div>
                                    <p className="text-[11px] text-stone-900 leading-relaxed text-justify">
                                        {rumor}
                                    </p>
                                </div>
                            </div>
                        )
                    })}
                </div>

                {/* Page Footer Marker */}
                <div className="text-center font-mono text-[10px] text-stone-400 border-t border-stone-200 pt-6">
                    BOOK THREE * CHAPTER TWELVE * END OF RECORDED OVERVIEW * NO
                    ADDITIONAL TRANSCRIPTS PERMITTED
                </div>
            </div>
        </div>
    )
}
