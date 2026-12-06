import React from 'react'
import { PLAYING_THE_GAME } from './playingTheGameData'

// Chapter Six Cover Banner SVGs (Sigils from Page 72)
const SigilTriangleNodes = () => (
    <svg
        className="w-12 h-12 text-white opacity-90"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <circle cx="10" cy="15" r="2.5" fill="currentColor" />
        <circle cx="30" cy="15" r="2.5" fill="currentColor" />
        <circle cx="20" cy="30" r="2.5" fill="currentColor" />
        <line x1="10" y1="15" x2="30" y2="15" />
        <line x1="10" y1="15" x2="20" y2="30" />
        <line x1="30" y1="15" x2="20" y2="30" />
        <path d="M12,20 C18,10 22,25 30,22" strokeDasharray="1,2" />
    </svg>
)

const SigilHourglassIntersect = () => (
    <svg
        className="w-12 h-12 text-white opacity-90"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <path d="M12,10 L28,10 L12,30 L28,30 Z" />
        <circle cx="20" cy="20" r="5" />
        <circle cx="20" cy="7" r="1.5" fill="currentColor" />
        <circle cx="20" cy="33" r="1.5" fill="currentColor" />
    </svg>
)

const SigilCrescentsStack = () => (
    <svg
        className="w-12 h-12 text-white opacity-90"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <path
            d="M14,10 C22,10 26,14 26,20 C26,26 22,30 14,30 C18,30 21,26 21,20 C21,14 18,10 14,10 Z"
            fill="currentColor"
        />
        <path d="M22,10 C28,10 32,14 32,20 C32,26 28,30 22,30 C25,30 28,26 28,20 C28,14 25,10 22,10 Z" />
        <path d="M18,5 L18,10 M26,30 L26,35" strokeWidth="1" />
    </svg>
)

const SigilHeartRune = () => (
    <svg
        className="w-12 h-12 text-white opacity-90"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <path d="M20,32 C20,32 30,22 30,16 C30,11 26,8 20,13 C14,8 10,11 10,16 C10,22 20,32 20,32 Z" />
        <text
            x="20"
            y="22"
            textAnchor="middle"
            className="text-[7px] font-mono fill-current font-black"
            stroke="none">
            101
        </text>
        <circle cx="10" cy="24" r="1.5" fill="currentColor" />
        <circle cx="30" cy="24" r="1.5" fill="currentColor" />
    </svg>
)

const SigilAlchemicalVenus = () => (
    <svg
        className="w-12 h-12 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <circle cx="20" cy="15" r="7" />
        <line x1="20" y1="22" x2="20" y2="32" />
        <line x1="16" y1="27" x2="24" y2="27" />
        <circle cx="15" cy="30" r="1" fill="currentColor" />
        <circle cx="25" cy="30" r="1" fill="currentColor" />
    </svg>
)

const SigilPloughKey = () => (
    <svg
        className="w-12 h-12 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <line x1="15" y1="28" x2="25" y2="12" />
        <path d="M12,20 L15,28 L28,25" />
        <circle cx="20" cy="20" r="2" fill="currentColor" />
    </svg>
)

const SigilClusterNodes = () => (
    <svg
        className="w-12 h-12 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <circle cx="20" cy="20" r="8" strokeDasharray="2,2" />
        <circle cx="12" cy="15" r="2" fill="currentColor" />
        <circle cx="28" cy="15" r="2" fill="currentColor" />
        <circle cx="20" cy="28" r="2" fill="currentColor" />
        <circle cx="20" cy="12" r="1" fill="currentColor" />
        <circle cx="14" cy="24" r="1" fill="currentColor" />
        <circle cx="26" cy="24" r="1" fill="currentColor" />
    </svg>
)

const SigilAbstractKey = () => (
    <svg
        className="w-12 h-12 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <path d="M15,10 L25,10 L20,15 Z" fill="currentColor" />
        <line x1="20" y1="15" x2="20" y2="30" />
        <path d="M15,22 H25 M15,27 H25" />
        <circle cx="20" cy="32" r="2" />
    </svg>
)

// High-fidelity margin sigils for Chapter Six columns
const MarginSigilsSix = () => (
    <div className="hidden lg:flex flex-col items-center justify-between h-full py-12 w-10 border-l border-stone-300 pl-4 select-text">
        <SigilAlchemicalVenus />
        <SigilPloughKey />
        <SigilClusterNodes />
        <SigilAbstractKey />
        <SigilAlchemicalVenus />
        <SigilPloughKey />
        <SigilClusterNodes />
        <SigilAbstractKey />
    </div>
)

export default function PlayingTheGameView() {
    const paybackGoal = PLAYING_THE_GAME.goals[0]
    const otherGoals = PLAYING_THE_GAME.goals.slice(1)

    return (
        <div
            id="ua-playing-chapter-container"
            className="space-y-16 mt-16 select-text border-t-4 border-black pt-16">
            {/* Chapter Marker Header */}
            <div className="text-center font-mono text-xs text-stone-500 uppercase tracking-widest max-w-xl mx-auto border-y border-stone-300 py-3">
                OFFICIAL RULEBOOK REPLICA * CHAPTER SIX: PLAYING THE GAME
                <br />
                <span className="text-[10px] text-stone-400 font-normal">
                    All pages are fully transcribed and highlighted standard
                    text. No interactivity, no scrollbars.
                </span>
            </div>

            {/* =========================================================================
          SPREAD 1: PAGES 72 & 73 (CHAPTER COVER, GETTING BUSY, YOUR GOAL & PASSIONS)
          ========================================================================= */}
            <div
                id="ua-playing-spread-72-73"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 72 */}
                <div
                    id="ua-page-72"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1400px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.05]"></div>

                    <div>
                        {/* Page Header */}
                        <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                            <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                72
                            </span>
                            <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                BOOK ONE: THE SECRET NAMES OF STREETS
                            </span>
                        </div>

                        {/* Immersive Chapter Graphic Cover Banner */}
                        <div className="bg-black text-white p-6 md:p-8 mb-6 text-center select-text relative overflow-hidden">
                            {/* Halftone / scanline overlay effect */}
                            <div
                                className="absolute inset-0 opacity-10"
                                style={{
                                    backgroundImage:
                                        'radial-gradient(circle, white 10%, transparent 11%)',
                                    backgroundSize: '6px 6px',
                                }}></div>

                            {/* Top Row Sigils */}
                            <div className="flex justify-center gap-8 mb-4">
                                <SigilTriangleNodes />
                                <SigilHourglassIntersect />
                                <SigilCrescentsStack />
                                <SigilHeartRune />
                            </div>

                            {/* Title texts */}
                            <div className="text-xs font-mono tracking-widest opacity-80 uppercase mb-1">
                                {PLAYING_THE_GAME.chapter}
                            </div>
                            <div className="text-3.5xl md:text-4xl font-serif font-black tracking-tight uppercase leading-tight">
                                {PLAYING_THE_GAME.title}
                            </div>

                            {/* Bottom Row Sigils */}
                            <div className="flex justify-center gap-8 mt-4">
                                <svg
                                    className="w-12 h-12 text-white opacity-80"
                                    viewBox="0 0 40 40"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5">
                                    <circle cx="20" cy="16" r="6" />
                                    <line x1="20" y1="22" x2="20" y2="32" />
                                    <line x1="16" y1="27" x2="24" y2="27" />
                                    <circle cx="20" cy="32" r="1.5" />
                                </svg>
                                <svg
                                    className="w-12 h-12 text-white opacity-80"
                                    viewBox="0 0 40 40"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5">
                                    <line x1="12" y1="28" x2="28" y2="12" />
                                    <path d="M10,22 L12,28 L28,25" />
                                </svg>
                                <svg
                                    className="w-12 h-12 text-white opacity-80"
                                    viewBox="0 0 40 40"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5">
                                    <circle
                                        cx="20"
                                        cy="20"
                                        r="8"
                                        strokeDasharray="2,2"
                                    />
                                    <circle
                                        cx="12"
                                        cy="15"
                                        r="1.5"
                                        fill="currentColor"
                                    />
                                    <circle
                                        cx="28"
                                        cy="15"
                                        r="1.5"
                                        fill="currentColor"
                                    />
                                    <circle
                                        cx="20"
                                        cy="28"
                                        r="1.5"
                                        fill="currentColor"
                                    />
                                </svg>
                                <svg
                                    className="w-12 h-12 text-white opacity-80"
                                    viewBox="0 0 40 40"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5">
                                    <path
                                        d="M15,12 L25,12 L20,16 Z"
                                        fill="currentColor"
                                    />
                                    <line x1="20" y1="16" x2="20" y2="28" />
                                    <path d="M16,22 H24 M16,26 H24" />
                                </svg>
                            </div>
                        </div>

                        {/* Content Two-Column Text layout like original layout */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-stone-900 text-xs md:text-sm leading-relaxed">
                            {/* Left Column of Page 72 */}
                            <div className="space-y-4">
                                {PLAYING_THE_GAME.introParagraphs.map(
                                    (p, idx) => (
                                        <p
                                            key={idx}
                                            className="font-serif font-medium">
                                            {p}
                                        </p>
                                    ),
                                )}

                                <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 pt-2 text-black">
                                    {PLAYING_THE_GAME.gettingBusyTitle}
                                </h2>

                                {PLAYING_THE_GAME.gettingBusyParagraphs.map(
                                    (p, idx) => (
                                        <p key={idx} className="font-serif">
                                            {p}
                                        </p>
                                    ),
                                )}
                            </div>

                            {/* Right Column of Page 72 */}
                            <div className="space-y-4 select-text">
                                <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 text-black">
                                    {PLAYING_THE_GAME.yourGoalTitle}
                                </h2>

                                {PLAYING_THE_GAME.yourGoalParagraphs.map(
                                    (p, idx) => (
                                        <p key={idx} className="font-serif">
                                            {p}
                                        </p>
                                    ),
                                )}

                                {/* Start of Sample Goals */}
                                <div className="space-y-3 pt-2">
                                    <div className="pl-3 border-l-2 border-black bg-stone-100/60 p-2 text-xs font-serif leading-relaxed">
                                        <strong className="font-serif font-bold text-black uppercase tracking-wide">
                                            * {paybackGoal.name}:{' '}
                                        </strong>
                                        <span>{paybackGoal.description}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 72</span>
                    </div>
                </div>

                {/* PAGE 73 */}
                <div
                    id="ua-page-73"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1400px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.05]"></div>

                    <div className="flex-grow flex gap-4 md:gap-6">
                        <div className="flex-grow space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed">
                            {/* Page Header */}
                            <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                                <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                    CHAPTER SIX: PLAYING THE GAME
                                </span>
                                <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                    73
                                </span>
                            </div>

                            {/* Remainder of the Goals list */}
                            <div className="space-y-3 select-text">
                                {otherGoals.map((goal, idx) => (
                                    <div
                                        key={idx}
                                        className="pl-3 border-l-2 border-stone-800 bg-stone-100/30 p-2 text-xs font-serif leading-relaxed">
                                        <strong className="font-serif font-bold text-black uppercase tracking-wide">
                                            * {goal.name}:{' '}
                                        </strong>
                                        <span>{goal.description}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Goal summary paragraph */}
                            <p className="font-serif italic text-stone-800 bg-stone-50 border border-stone-200 p-3">
                                {PLAYING_THE_GAME.yourGoalSummaryParagraph}
                            </p>

                            {/* Your Obsession */}
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 pt-2 text-black">
                                {PLAYING_THE_GAME.yourObsessionTitle}
                            </h2>
                            <div className="space-y-3 pt-1">
                                {PLAYING_THE_GAME.yourObsessionParagraphs
                                    .slice(0, 3)
                                    .map((p, idx) => (
                                        <p
                                            key={idx}
                                            className="text-xs font-serif leading-relaxed">
                                            {p}
                                        </p>
                                    ))}
                            </div>
                        </div>

                        <MarginSigilsSix />
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 73</span>
                    </div>
                </div>
            </div>

            {/* =========================================================================
          SPREAD 2: PAGES 73B & 74 (OBSESSION TOUGHNESS/WEALTH, PASSIONS, GOING MAD, MEETING)
          ========================================================================= */}
            <div
                id="ua-playing-spread-73b-74"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 73B (Extension of Page 73 text blocks to cleanly layout everything) */}
                <div
                    id="ua-page-73b"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1400px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.05]"></div>

                    <div>
                        {/* Page Header */}
                        <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                            <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                73A
                            </span>
                            <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                PSYCHOLOGICAL DRIVES
                            </span>
                        </div>

                        <div className="space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed">
                            {/* Obsession deep-dive (Toughness vs Wealth example) */}
                            <div className="bg-stone-100 p-4 border border-stone-300 space-y-3 font-serif italic text-stone-850">
                                <span className="font-mono text-[9px] font-bold text-stone-500 block uppercase">
                                    [CASE STUDY: TOUGHNESS VS. WEALTH]
                                </span>
                                {PLAYING_THE_GAME.yourObsessionParagraphs
                                    .slice(3)
                                    .map((p, idx) => (
                                        <p
                                            key={idx}
                                            className="text-xs leading-relaxed">
                                            {p}
                                        </p>
                                    ))}
                            </div>

                            {/* Your Passions */}
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 pt-4 text-black">
                                {PLAYING_THE_GAME.yourPassionsTitle}
                            </h2>
                            <div className="space-y-3 pt-1">
                                {PLAYING_THE_GAME.yourPassionsParagraphs.map(
                                    (p, idx) => (
                                        <p
                                            key={idx}
                                            className="text-xs font-serif leading-relaxed">
                                            {p}
                                        </p>
                                    ),
                                )}
                            </div>

                            {/* Opening Your Mind */}
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 pt-4 text-black">
                                {PLAYING_THE_GAME.openingYourMindTitle}
                            </h2>
                            <div className="space-y-3 pt-1">
                                {PLAYING_THE_GAME.openingYourMindParagraphs.map(
                                    (p, idx) => (
                                        <p
                                            key={idx}
                                            className="text-xs font-serif leading-relaxed italic border-l-2 border-red-700 pl-3 bg-red-50/20 py-1">
                                            {p}
                                        </p>
                                    ),
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 73 (CONT.)</span>
                    </div>
                </div>

                {/* PAGE 74 */}
                <div
                    id="ua-page-74"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1400px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.05]"></div>

                    <div className="flex-grow flex gap-4 md:gap-6">
                        <div className="flex-grow space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed">
                            {/* Page Header */}
                            <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                                <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                    CHAPTER SIX: PLAYING THE GAME
                                </span>
                                <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                    74
                                </span>
                            </div>

                            {/* Going mad leaves you naked... */}
                            <div className="space-y-3 pt-1 font-serif text-xs text-stone-950">
                                {PLAYING_THE_GAME.goingMadIntroParagraphs.map(
                                    (p, idx) => (
                                        <p
                                            key={idx}
                                            className="leading-relaxed">
                                            {p}
                                        </p>
                                    ),
                                )}
                            </div>

                            {/* Closing Your Mind */}
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 pt-4 text-black">
                                {PLAYING_THE_GAME.closingYourMindTitle}
                            </h2>
                            <div className="space-y-3 pt-1">
                                {PLAYING_THE_GAME.closingYourMindParagraphs.map(
                                    (p, idx) => (
                                        <p
                                            key={idx}
                                            className="text-xs font-serif leading-relaxed">
                                            {p}
                                        </p>
                                    ),
                                )}
                            </div>

                            {/* Meeting and Greeting */}
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 pt-4 text-black">
                                {PLAYING_THE_GAME.meetingAndGreetingTitle}
                            </h2>
                            <div className="space-y-3 pt-1">
                                {PLAYING_THE_GAME.meetingAndGreetingParagraphs
                                    .slice(0, 3)
                                    .map((p, idx) => (
                                        <p
                                            key={idx}
                                            className="text-xs font-serif leading-relaxed">
                                            {p}
                                        </p>
                                    ))}
                            </div>
                        </div>

                        <MarginSigilsSix />
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 74</span>
                    </div>
                </div>
            </div>

            {/* =========================================================================
          SPREAD 3: PAGES 74B & 75 (MEETING AND GREETING CONT, GO FIGURE, SOCIAL ENG, HACKING, ALLIES)
          ========================================================================= */}
            <div
                id="ua-playing-spread-74b-75"
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* PAGE 74B */}
                <div
                    id="ua-page-74b"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 right-0 w-8 pointer-events-none bg-gradient-to-r from-transparent to-black opacity-[0.05]"></div>

                    <div>
                        {/* Page Header */}
                        <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                            <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                74A
                            </span>
                            <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                INVESTIGATIVE METHODS
                            </span>
                        </div>

                        <div className="space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed">
                            {/* Meeting and Greeting remainder */}
                            <div className="space-y-3 pt-1 font-serif text-xs">
                                {PLAYING_THE_GAME.meetingAndGreetingParagraphs
                                    .slice(3)
                                    .map((p, idx) => (
                                        <p
                                            key={idx}
                                            className="leading-relaxed">
                                            {p}
                                        </p>
                                    ))}
                            </div>

                            {/* Go Figure */}
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 pt-4 text-black">
                                {PLAYING_THE_GAME.goFigureTitle}
                            </h2>
                            <div className="space-y-3 pt-1">
                                {PLAYING_THE_GAME.goFigureParagraphs.map(
                                    (p, idx) => (
                                        <p
                                            key={idx}
                                            className="text-xs font-serif leading-relaxed">
                                            {p}
                                        </p>
                                    ),
                                )}
                            </div>

                            {/* Social Engineering */}
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 pt-4 text-black">
                                {PLAYING_THE_GAME.socialEngineeringTitle}
                            </h2>
                            <div className="space-y-3 pt-1">
                                {PLAYING_THE_GAME.socialEngineeringParagraphs.map(
                                    (p, idx) => (
                                        <p
                                            key={idx}
                                            className="text-xs font-serif leading-relaxed bg-[#F5F2E9] p-3 border border-stone-300">
                                            {p}
                                        </p>
                                    ),
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 74 (CONT.)</span>
                    </div>
                </div>

                {/* PAGE 75 */}
                <div
                    id="ua-page-75"
                    className="border-4 border-black bg-[#FBF9F3] p-6 md:p-8 relative shadow-lg flex flex-col justify-between min-h-[1450px]">
                    {/* Xerox seam */}
                    <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none bg-gradient-to-r from-black to-transparent opacity-[0.05]"></div>

                    <div className="flex-grow flex gap-4 md:gap-6">
                        <div className="flex-grow space-y-4 text-stone-900 text-xs md:text-sm leading-relaxed">
                            {/* Page Header */}
                            <div className="border-b-2 border-black pb-2 mb-6 flex justify-between items-end">
                                <span className="font-serif font-extrabold text-[10px] uppercase tracking-widest text-black">
                                    CHAPTER SIX: PLAYING THE GAME
                                </span>
                                <span className="font-serif font-black text-2xl tracking-tighter text-black">
                                    75
                                </span>
                            </div>

                            {/* Structure Hacking */}
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 text-black">
                                {PLAYING_THE_GAME.structureHackingTitle}
                            </h2>
                            <div className="space-y-3 pt-1">
                                {PLAYING_THE_GAME.structureHackingParagraphs.map(
                                    (p, idx) => (
                                        <p
                                            key={idx}
                                            className="text-xs font-serif leading-relaxed">
                                            {p}
                                        </p>
                                    ),
                                )}
                            </div>

                            {/* Data Analysis */}
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 pt-4 text-black">
                                {PLAYING_THE_GAME.dataAnalysisTitle}
                            </h2>
                            <div className="space-y-3 pt-1">
                                {PLAYING_THE_GAME.dataAnalysisParagraphs.map(
                                    (p, idx) => (
                                        <p
                                            key={idx}
                                            className="text-xs font-serif leading-relaxed">
                                            {p}
                                        </p>
                                    ),
                                )}
                            </div>

                            {/* Making Allies */}
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 pt-4 text-black">
                                {PLAYING_THE_GAME.makingAlliesTitle}
                            </h2>
                            <div className="space-y-3 pt-1">
                                {PLAYING_THE_GAME.makingAlliesParagraphs.map(
                                    (p, idx) => (
                                        <p
                                            key={idx}
                                            className="text-xs font-serif leading-relaxed">
                                            {p}
                                        </p>
                                    ),
                                )}
                            </div>

                            {/* Losing Allies */}
                            <h2 className="font-serif font-black text-lg tracking-tight uppercase border-b border-black pb-1 pt-4 text-black">
                                {PLAYING_THE_GAME.losingAlliesTitle}
                            </h2>
                            <div className="space-y-3 pt-1">
                                {PLAYING_THE_GAME.losingAlliesParagraphs.map(
                                    (p, idx) => (
                                        <p
                                            key={idx}
                                            className="text-xs font-serif leading-relaxed">
                                            {p}
                                        </p>
                                    ),
                                )}
                            </div>
                        </div>

                        <MarginSigilsSix />
                    </div>

                    {/* Page Footer */}
                    <div className="border-t border-stone-300 pt-4 mt-8 flex justify-between items-center text-[10px] font-mono text-stone-500">
                        <span>UNKNOWN ARMIES REFERENCE</span>
                        <span>PAGE 75 * END OF CHAPTER SIX</span>
                    </div>
                </div>
            </div>
        </div>
    )
}
