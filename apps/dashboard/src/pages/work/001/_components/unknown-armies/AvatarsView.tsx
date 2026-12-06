import React from 'react'
import { AVATARS_INTRO, ARCHETYPES_DATA } from './avatarsData'

const SigilSunCrown = () => (
    <svg
        className="w-12 h-12 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <circle cx="20" cy="23" r="6" />
        <path d="M12,17 L20,8 L28,17 Z" />
        <line x1="20" y1="8" x2="20" y2="17" />
        <line x1="12" y1="17" x2="28" y2="17" />
        <circle cx="20" cy="8" r="1.5" fill="currentColor" />
    </svg>
)

const SigilYinYang = () => (
    <svg
        className="w-12 h-12 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <circle cx="20" cy="20" r="12" />
        <path
            d="M20,8 C14,8 14,14 20,20 C26,26 26,32 20,32"
            strokeDasharray="1,1"
        />
        <path d="M20,8 C26,8 26,14 20,20 C14,26 14,32 20,32" />
        <circle cx="20" cy="14" r="2" fill="currentColor" />
        <circle cx="20" cy="26" r="2" fill="currentColor" stroke="black" />
    </svg>
)

const SigilLotus = () => (
    <svg
        className="w-12 h-12 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <path d="M20,10 C16,16 12,22 12,28 C16,30 24,30 28,28 C28,22 24,16 20,10 Z" />
        <path
            d="M20,14 C18,18 16,22 16,26 C18,27 22,27 24,26 C24,22 22,18 20,14 Z"
            strokeDasharray="1,1"
        />
        <line x1="20" y1="10" x2="20" y2="29" />
    </svg>
)

const MarginSigilsEleven = () => (
    <div className="hidden lg:flex flex-col items-center justify-between h-full py-12 w-10 border-l border-stone-300 pl-4 select-text">
        <SigilSunCrown />
        <SigilYinYang />
        <SigilLotus />
        <SigilSunCrown />
        <SigilYinYang />
        <SigilLotus />
        <SigilSunCrown />
        <SigilYinYang />
    </div>
)

export default function AvatarsView() {
    const intro = AVATARS_INTRO
    const archetypes = ARCHETYPES_DATA

    return (
        <div
            id="ua-avatars-chapter-container"
            className="space-y-16 mt-16 border-t-4 border-black pt-16 select-text">
            {/* Chapter Marker Header */}
            <div className="text-center font-mono text-xs text-stone-500 uppercase tracking-widest max-w-xl mx-auto border-y border-stone-300 py-3">
                OFFICIAL RULEBOOK REPLICA * CHAPTER ELEVEN: AVATARS
                <br />
                <span className="text-[10px] text-stone-400 font-normal">
                    Walking the Paths of Mass Consciousness, Attuning
                    Archetypes, and Using the Four Channels.
                </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start select-text">
                {/* Left Hand Margin Sigil Column (Lg screens only) */}
                <div className="lg:col-span-1 h-full py-2 min-h-[500px]">
                    <MarginSigilsEleven />
                </div>

                {/* Central Core Text Content (Page Layout Grid) */}
                <div className="lg:col-span-11 space-y-16 pr-4">
                    {/* Section 1: Introduction to Avatars */}
                    <div id="ua-avatars-intro" className="space-y-8">
                        <div className="border-b-2 border-black pb-4">
                            <span className="font-mono text-sm tracking-widest text-stone-600 font-bold block uppercase">
                                {intro.chapterNum}
                            </span>
                            <h2 className="font-serif text-4xl lg:text-5xl font-black tracking-tight text-black uppercase">
                                {intro.title}
                            </h2>
                            <span className="font-mono text-xs text-stone-500 mt-2 block">
                                PAGES 168-170 // COGNITIVE RESONANCE AND THE
                                SACRED ARCHETYPES
                            </span>
                        </div>

                        {/* Intro blocks side-by-side */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-4">
                                {intro.introParagraphs.map((p, idx) => (
                                    <p
                                        key={idx}
                                        className="font-serif text-sm text-stone-900 leading-relaxed text-justify first-letter:float-left first-letter:text-3xl first-letter:font-black first-letter:mr-1 first-letter:font-serif">
                                        {p}
                                    </p>
                                ))}
                            </div>
                            <div className="bg-[#faf9f5] border border-stone-300 p-6 space-y-4">
                                <h3 className="font-mono text-xs font-black tracking-wider text-black uppercase border-b border-black pb-1">
                                    BECOMING AN AVATAR // THE TRANSITION
                                </h3>
                                {intro.becomingAnAvatar.map((p, idx) => (
                                    <p
                                        key={idx}
                                        className="font-serif text-[12px] text-stone-800 leading-relaxed text-justify">
                                        {p}
                                    </p>
                                ))}
                            </div>
                        </div>

                        {/* Mass Consciousness Description Block */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-stone-200">
                            <div className="space-y-4">
                                <h4 className="font-mono text-xs font-bold text-black uppercase tracking-widest">
                                    [i] BILLIONS OF VOICES (MASS CONSCIOUSNESS)
                                </h4>
                                {intro.archetypesDescription.map((p, idx) => (
                                    <p
                                        key={idx}
                                        className="font-serif text-xs text-stone-700 leading-relaxed text-justify">
                                        {p}
                                    </p>
                                ))}
                            </div>
                            <div className="space-y-4">
                                <h4 className="font-mono text-xs font-bold text-black uppercase tracking-widest">
                                    [ii] ALLEGORICAL SHIELDING (AVATAR PATHS)
                                </h4>
                                {intro.avatarsDescription.map((p, idx) => (
                                    <p
                                        key={idx}
                                        className="font-serif text-xs text-stone-700 leading-relaxed text-justify">
                                        {p}
                                    </p>
                                ))}
                            </div>
                        </div>

                        {/* Definition Box: System Layout Format */}
                        <div className="bg-stone-100 border border-stone-400 p-6 space-y-4">
                            <h4 className="font-mono text-xs font-bold text-stone-900 uppercase tracking-widest">
                                ARCHETYPE COMPILATION SCHEMATIC
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-[11px] font-mono text-stone-700">
                                <div className="space-y-1">
                                    <span className="font-bold text-black uppercase block">
                                        ATTRIBUTES & TABOOS
                                    </span>
                                    <p className="leading-normal">
                                        {intro.archetypeFormat.attributes}
                                    </p>
                                    <p className="leading-normal mt-1">
                                        {intro.archetypeFormat.taboos}
                                    </p>
                                </div>
                                <div className="space-y-1">
                                    <span className="font-bold text-black uppercase block">
                                        MASKS & SYMBOLS
                                    </span>
                                    <p className="leading-normal">
                                        {intro.archetypeFormat.masks}
                                    </p>
                                    <p className="leading-normal mt-1">
                                        {intro.archetypeFormat.symbols}
                                    </p>
                                </div>
                                <div className="space-y-1">
                                    <span className="font-bold text-black uppercase block">
                                        HISTORY & CHANNELS
                                    </span>
                                    <p className="leading-normal">
                                        {intro.archetypeFormat.history}
                                    </p>
                                    <p className="leading-normal mt-1">
                                        {intro.archetypeFormat.channels}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Section 2: The 14 Archetypes in Full Detail */}
                    <div
                        id="ua-fourteen-archetypes"
                        className="space-y-16 pt-10 border-t-2 border-black">
                        <h2 className="font-serif text-3xl font-black text-center text-black uppercase tracking-widest border-b border-black pb-2">
                            THE FOURTEEN ARCHETYPES OF THE INVISIBLE CLERGY
                        </h2>

                        {archetypes.map((arc, aIdx) => {
                            const pageNum = 171 + aIdx // Dynamic page tracker mirroring manual
                            return (
                                <div
                                    id={`archetype-card-${aIdx}`}
                                    key={arc.name}
                                    className="border-2 border-black bg-white p-8 space-y-6 relative shadow-md select-text">
                                    {/* Page Marker */}
                                    <div className="absolute top-4 right-4 font-mono text-xs text-stone-500 font-bold select-text">
                                        REF: p. {pageNum}
                                    </div>

                                    {/* Archetype Header */}
                                    <div className="border-b border-stone-400 pb-2 select-text">
                                        <span className="font-mono text-[10px] tracking-widest text-stone-500 font-bold block select-text">
                                            ARCHETYPE POSITION #
                                            {String(aIdx + 1).padStart(2, '0')}
                                        </span>
                                        <h3 className="font-serif text-3xl font-black tracking-tight text-black select-text">
                                            {arc.name}
                                        </h3>
                                    </div>

                                    {/* Two Column Layout: Core Information vs. Channels */}
                                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start select-text">
                                        {/* Left Column: Attributes, Taboos, Symbols, Masks, History */}
                                        <div className="lg:col-span-6 space-y-4 text-xs select-text">
                                            <div className="space-y-1 select-text">
                                                <span className="font-mono font-bold uppercase text-stone-900 tracking-wider block select-text">
                                                    [!] ATTRIBUTES:
                                                </span>
                                                <p className="font-serif text-stone-800 leading-relaxed text-justify select-text">
                                                    {arc.attributes}
                                                </p>
                                            </div>

                                            <div className="border-l-4 border-black pl-3 py-1 space-y-1 bg-stone-50 select-text">
                                                <span className="font-mono font-bold uppercase text-red-900 tracking-wider block select-text">
                                                    [!] TABOOS:
                                                </span>
                                                <p className="font-serif text-stone-800 leading-relaxed text-justify select-text">
                                                    {arc.taboos}
                                                </p>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 select-text">
                                                <div className="space-y-1 select-text">
                                                    <span className="font-mono font-bold uppercase text-stone-900 tracking-wider block select-text">
                                                        [!] MASKS:
                                                    </span>
                                                    <p className="font-serif text-stone-700 leading-normal text-justify select-text">
                                                        {arc.masks}
                                                    </p>
                                                </div>
                                                <div className="space-y-1 select-text">
                                                    <span className="font-mono font-bold uppercase text-stone-900 tracking-wider block select-text">
                                                        [!] SYMBOLS:
                                                    </span>
                                                    <p className="font-serif text-stone-700 leading-normal text-justify select-text">
                                                        {arc.symbols}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="space-y-1 select-text border-t border-stone-200 pt-3">
                                                <span className="font-mono font-bold uppercase text-stone-900 tracking-wider block select-text">
                                                    [!] SUSPECTED AVATARS IN
                                                    HISTORY:
                                                </span>
                                                <p className="font-serif text-stone-700 leading-relaxed text-justify select-text">
                                                    {arc.history}
                                                </p>
                                            </div>

                                            {/* True King specific components */}
                                            {arc.realmComponents && (
                                                <div className="space-y-3 border-t border-stone-300 pt-4 bg-amber-50/20 p-4 select-text">
                                                    <span className="font-mono font-bold uppercase text-amber-900 tracking-widest block select-text">
                                                        REALM CONSTITUENT
                                                        DIRECTIVES:
                                                    </span>
                                                    <div className="space-y-2 select-text">
                                                        <p className="font-serif text-[11px] text-stone-800 leading-relaxed text-justify select-text">
                                                            <strong>
                                                                Land Rule:
                                                            </strong>{' '}
                                                            {
                                                                arc
                                                                    .realmComponents
                                                                    .land
                                                            }
                                                        </p>
                                                        <p className="font-serif text-[11px] text-stone-800 leading-relaxed text-justify select-text">
                                                            <strong>
                                                                Followers Rule:
                                                            </strong>{' '}
                                                            {
                                                                arc
                                                                    .realmComponents
                                                                    .followers
                                                            }
                                                        </p>
                                                    </div>
                                                </div>
                                            )}
                                        </div>

                                        {/* Right Column: The 4 Channels */}
                                        <div className="lg:col-span-6 bg-[#faf9f5] border border-stone-300 p-6 space-y-4 select-text">
                                            <span className="font-mono text-xs font-black tracking-widest text-black border-b border-black pb-1 block select-text">
                                                THE FOUR CHANNELS OF ATTUNEMENT
                                            </span>

                                            <div className="space-y-6 select-text">
                                                {arc.channels.map(
                                                    (ch, cIdx) => (
                                                        <div
                                                            id={`arc-${aIdx}-channel-${cIdx}`}
                                                            key={ch.range}
                                                            className="space-y-2 border-b border-stone-200 pb-4 last:border-none last:pb-0 select-text">
                                                            <div className="flex items-center justify-between select-text">
                                                                <span className="font-mono text-xs font-bold text-black uppercase tracking-wider select-text">
                                                                    CHANNEL
                                                                    POSITION{' '}
                                                                    {cIdx + 1}
                                                                </span>
                                                                <span className="bg-black text-white font-mono text-[10px] font-bold px-2 py-0.5 select-text">
                                                                    {ch.range}{' '}
                                                                    ATTUNEMENT
                                                                </span>
                                                            </div>
                                                            <p className="font-serif text-xs text-stone-900 leading-relaxed text-justify select-text">
                                                                {ch.description}
                                                            </p>
                                                            {ch.example && (
                                                                <div className="bg-amber-50/50 p-3 border border-dashed border-amber-900/20 font-serif text-[11px] text-stone-700 italic leading-relaxed select-text">
                                                                    <strong>
                                                                        Case
                                                                        Instance:
                                                                    </strong>{' '}
                                                                    {ch.example}
                                                                </div>
                                                            )}
                                                        </div>
                                                    ),
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </div>
    )
}
