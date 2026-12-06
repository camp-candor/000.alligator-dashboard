import React from 'react'
import { ADEPTS_CONTINUED_DATA } from './adeptsContinuedData'

const SigilTripleTriangle = () => (
    <svg
        className="w-12 h-12 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <path d="M12,28 L20,12 L28,28 Z" />
        <path d="M16,24 L20,16 L24,24 Z" strokeDasharray="1,1" />
        <line x1="20" y1="12" x2="20" y2="28" />
    </svg>
)

const SigilKeyhole = () => (
    <svg
        className="w-12 h-12 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <circle cx="20" cy="15" r="5" />
        <path d="M17,20 L23,20 L25,31 L15,31 Z" />
        <circle cx="20" cy="15" r="1.5" fill="currentColor" />
    </svg>
)

const SigilHandOfFate = () => (
    <svg
        className="w-12 h-12 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <path d="M14,30 C14,30 14,24 16,18 C17,15 19,10 20,8 C21,10 23,15 24,18 C26,24 26,30 26,30" />
        <line x1="14" y1="26" x2="26" y2="26" />
        <line x1="16" y1="20" x2="24" y2="20" strokeDasharray="2,2" />
        <circle cx="20" cy="14" r="2" fill="currentColor" />
    </svg>
)

const SigilForkingPath = () => (
    <svg
        className="w-12 h-12 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <line x1="20" y1="34" x2="20" y2="22" />
        <path d="M20,22 C17,18 10,14 10,8" />
        <path d="M20,22 C23,18 30,14 30,8" />
        <circle cx="10" cy="8" r="2" />
        <circle cx="30" cy="8" r="2" />
        <circle cx="20" cy="22" r="1.5" fill="currentColor" />
    </svg>
)

const MarginSigilsTen = () => (
    <div className="hidden lg:flex flex-col items-center justify-between h-full py-12 w-10 border-l border-stone-300 pl-4 select-text">
        <SigilTripleTriangle />
        <SigilKeyhole />
        <SigilHandOfFate />
        <SigilForkingPath />
        <SigilTripleTriangle />
        <SigilKeyhole />
        <SigilHandOfFate />
        <SigilForkingPath />
    </div>
)

export default function AdeptsContinuedView() {
    const data = ADEPTS_CONTINUED_DATA

    return (
        <div
            id="ua-adepts-continued-container"
            className="space-y-16 mt-16 border-t-4 border-black pt-16 select-text">
            {/* Chapter Marker Header */}
            <div className="text-center font-mono text-xs text-stone-500 uppercase tracking-widest max-w-xl mx-auto border-y border-stone-300 py-3">
                OFFICIAL RULEBOOK REPLICA * CHAPTER TEN: ADEPTS (CONTINUED)
                <br />
                <span className="text-[10px] text-stone-400 font-normal">
                    Formulas, Spontaneous Limits, and the Seven Rules of Custom
                    Schools.
                </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start select-text">
                {/* Left Hand Margin Sigil Column (Lg screens only) */}
                <div className="lg:col-span-1 h-full py-2 min-h-[500px]">
                    <MarginSigilsTen />
                </div>

                {/* Central Core Text Content (Page Layout Grid) */}
                <div className="lg:col-span-11 space-y-12 pr-4">
                    {/* Section 1: Creating New Formula Spells */}
                    <div id="ua-formula-spells-intro" className="space-y-6">
                        <div className="flex items-baseline justify-between border-b border-black pb-2">
                            <h2 className="font-serif text-3xl font-black tracking-tight text-black uppercase">
                                {data.sections[0].title}
                            </h2>
                            <span className="font-mono text-xs text-stone-500 font-bold">
                                P. {data.pageNumStart}
                            </span>
                        </div>

                        {/* Main Columns for Intro & Example Box */}
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                            <div className="md:col-span-7 space-y-4">
                                {data.sections[0].paragraphs.map((p, idx) => (
                                    <p
                                        key={idx}
                                        className="font-serif text-sm text-stone-900 leading-relaxed text-justify first-letter:float-left first-letter:text-4xl first-letter:font-black first-letter:mr-2 first-letter:font-serif">
                                        {p}
                                    </p>
                                ))}
                            </div>

                            {/* Sidebar Example Box (Cletus Crowe) */}
                            <div className="md:col-span-5 border-2 border-black p-6 bg-stone-50 space-y-4 shadow-sm relative overflow-hidden">
                                <div className="absolute top-0 right-0 bg-black text-white px-3 py-1 font-mono text-[10px] font-bold uppercase">
                                    CASE STUDY: CLINICAL DISPATCH
                                </div>
                                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-stone-800 border-b border-stone-300 pb-1 mt-2">
                                    {data.sections[0].sidebar?.title}
                                </h3>
                                {data.sections[0].sidebar?.content.map(
                                    (p, idx) => (
                                        <p
                                            key={idx}
                                            className="font-serif text-[13px] text-stone-800 leading-normal text-justify">
                                            {p}
                                        </p>
                                    ),
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Section 2: Mechanics of Formulation & Outline */}
                    <div
                        id="ua-formula-mechanics"
                        className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-6 border-t border-stone-200">
                        <div className="md:col-span-7 space-y-6">
                            <h3 className="font-mono text-sm font-black tracking-wider text-black uppercase border-b border-stone-400 pb-1">
                                {data.sections[1].title}
                            </h3>
                            {data.sections[1].paragraphs.map((p, idx) => (
                                <p
                                    key={idx}
                                    className="font-serif text-sm text-stone-900 leading-relaxed text-justify">
                                    {p}
                                </p>
                            ))}
                        </div>

                        {/* Mechanics Outline Panel */}
                        <div className="md:col-span-5 bg-[#faf9f5] border border-stone-300 p-6 space-y-4 shadow-inner">
                            <h4 className="font-mono text-xs font-bold tracking-widest text-black uppercase border-b border-black pb-1">
                                {data.sections[2].title}
                            </h4>
                            <p className="font-serif text-xs text-stone-600 leading-relaxed italic">
                                {data.sections[2].paragraphs[0]}
                            </p>

                            <div className="space-y-4 font-mono text-xs text-stone-900">
                                {data.sections[2].outline?.map((step) => (
                                    <div key={step.id} className="space-y-2">
                                        <div className="flex items-start">
                                            <span className="font-bold mr-2 text-black">
                                                {step.id}.
                                            </span>
                                            <p className="leading-relaxed">
                                                {step.text}
                                            </p>
                                        </div>
                                        {step.substeps && (
                                            <div className="pl-6 space-y-1 border-l border-stone-300 text-[11px] text-stone-700">
                                                {step.substeps.map(
                                                    (sub, sIdx) => (
                                                        <p
                                                            key={sIdx}
                                                            className="leading-tight">
                                                            {sub}
                                                        </p>
                                                    ),
                                                )}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Section 3: Learning New Formula Spells & Drawbacks */}
                    <div
                        id="ua-formula-drawbacks"
                        className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-stone-200">
                        <div className="space-y-4">
                            <h3 className="font-mono text-sm font-black tracking-wider text-black uppercase border-b border-stone-400 pb-1">
                                {data.sections[3].title}
                            </h3>
                            {data.sections[3].paragraphs.map((p, idx) => (
                                <p
                                    key={idx}
                                    className="font-serif text-sm text-stone-900 leading-relaxed text-justify">
                                    {p}
                                </p>
                            ))}
                        </div>

                        <div className="space-y-4">
                            <h3 className="font-mono text-sm font-black tracking-wider text-black uppercase border-b border-stone-400 pb-1">
                                {data.sections[4].title}
                            </h3>
                            {data.sections[4].paragraphs.map((p, idx) => (
                                <p
                                    key={idx}
                                    className="font-serif text-sm text-stone-900 leading-relaxed text-justify">
                                    {p}
                                </p>
                            ))}
                        </div>
                    </div>

                    {/* Section 4: Creating New Schools */}
                    <div
                        id="ua-creating-schools"
                        className="space-y-4 pt-6 border-t border-stone-200">
                        <div className="flex items-baseline justify-between">
                            <h2 className="font-serif text-2xl font-black tracking-tight text-black uppercase">
                                {data.sections[5].title}
                            </h2>
                            <span className="font-mono text-xs text-stone-500 font-bold">
                                P. 165
                            </span>
                        </div>
                        {data.sections[5].paragraphs.map((p, idx) => (
                            <p
                                key={idx}
                                className="font-serif text-sm text-stone-900 leading-relaxed text-justify">
                                {p}
                            </p>
                        ))}
                    </div>

                    {/* Section 5: The Seven Rules of School Creation */}
                    <div
                        id="ua-seven-rules"
                        className="space-y-6 pt-6 border-t border-stone-200 bg-stone-50/50 p-6 border border-dashed border-stone-400">
                        <h3 className="font-mono text-sm font-black tracking-widest text-center text-black uppercase border-b border-black pb-2">
                            {data.sections[6].title}
                        </h3>
                        <p className="font-serif text-sm text-stone-700 leading-relaxed italic text-center max-w-2xl mx-auto">
                            {data.sections[6].paragraphs[0]}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                            {data.sections[6].rules?.map((rule) => (
                                <div
                                    key={rule.num}
                                    className="border border-stone-300 bg-white p-5 space-y-2 relative shadow-sm">
                                    <span className="absolute top-4 right-4 font-mono text-[10px] text-stone-400 font-bold">
                                        {rule.num}
                                    </span>
                                    <h4 className="font-mono text-xs font-bold text-black uppercase tracking-wider">
                                        {rule.title}
                                    </h4>
                                    <p className="font-serif text-[13px] text-stone-800 leading-relaxed text-justify">
                                        {rule.content}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Section 6: Customizing Old Schools & Something to Think About */}
                    <div
                        id="ua-customizing-schools"
                        className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 border-t border-stone-200">
                        <div className="lg:col-span-7 space-y-4">
                            <div className="flex items-baseline justify-between border-b border-stone-400 pb-1 mb-2">
                                <h3 className="font-mono text-sm font-black tracking-wider text-black uppercase">
                                    {data.sections[7].title}
                                </h3>
                                <span className="font-mono text-xs text-stone-500 font-bold">
                                    P. 167
                                </span>
                            </div>
                            {data.sections[7].paragraphs.map((p, idx) => (
                                <p
                                    key={idx}
                                    className="font-serif text-sm text-stone-900 leading-relaxed text-justify">
                                    {p}
                                </p>
                            ))}
                        </div>

                        {/* Something to Think About Column */}
                        <div className="lg:col-span-5 bg-amber-50/30 border-2 border-dashed border-amber-800/30 p-6 space-y-6">
                            <h3 className="font-mono text-xs font-bold tracking-widest text-amber-900 uppercase border-b border-amber-800/30 pb-1">
                                {data.sections[8].title}
                            </h3>
                            {data.sections[8].paragraphs.map((p, idx) => {
                                const parts = p.split(': ')
                                const sectionTitle = parts[0]
                                const sectionText = parts[1] || ''

                                return (
                                    <div key={idx} className="space-y-1">
                                        <h4 className="font-mono text-xs font-bold text-amber-950 uppercase">
                                            {sectionTitle}
                                        </h4>
                                        <p className="font-serif text-[12px] text-stone-800 leading-relaxed text-justify">
                                            {sectionText}
                                        </p>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
