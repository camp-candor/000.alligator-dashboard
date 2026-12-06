import React, { useState } from 'react'
import { RUMORS } from './rumorsData'

export default function RumorsView() {
    return (
        <div
            id="ua-rumors-section"
            className="space-y-12 mt-16 border-t-4 border-black pt-12">
            {/* Section Header */}
            <div
                id="ua-rumors-header"
                className="border-l-8 border-black pl-6 py-4">
                <h2
                    id="ua-rumors-num"
                    className="font-mono text-sm tracking-widest text-stone-600 font-bold uppercase">
                    APPENDIX ONE // STREET LEVEL CONVERSATIONS (PAGE 24)
                </h2>
                <h3
                    id="ua-rumors-title"
                    className="font-serif text-4xl md:text-5xl font-black text-black tracking-tight uppercase">
                    Street Rumors & Legends
                </h3>
                <p className="font-mono text-xs text-stone-500 mt-2 uppercase">
                    Paranoid whisper transcript logs compiled from the edges of
                    public transportation and municipal basements.
                </p>
            </div>

            {/* Main Board Container */}
            <div
                id="ua-bulletin-board"
                className="bg-[#faf9f5] border-4 border-black p-6 md:p-10 relative overflow-hidden shadow-lg"
                style={{
                    backgroundImage:
                        'radial-gradient(#c9c6be 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                }}>
                {/* Board Labels */}
                <div className="flex justify-between items-center mb-8 border-b-2 border-black pb-4">
                    <span className="font-mono text-xs font-black uppercase text-black tracking-widest bg-black text-white px-3 py-1">
                        EXHIBIT BOARD #UA-R-24 (STREET COMPILATION)
                    </span>
                    <span className="font-mono text-xs text-stone-500 hidden md:block uppercase">
                        XEROX REPLICAS APPROVED FOR DISCLOSURE
                    </span>
                </div>

                {/* Rumor Cards Grid - Fully expanded, no inner scrollbars */}
                <div
                    id="ua-rumor-grid-page-24"
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {RUMORS.map((rumor, idx) => {
                        // Create asymmetric and beautiful typewriter styles for each clip
                        const styles = [
                            {
                                // Newspaper clipping
                                bg: 'bg-white border-2 border-black border-b-4 hover:rotate-1 transition-transform',
                                font: 'font-serif text-sm',
                                label: 'NEWSPAPER CLIPPING',
                                labelColor: 'bg-black text-[#F5F2E9]',
                                textColor: 'text-black',
                            },
                            {
                                // Yellow legal pad memo
                                bg: 'bg-[#fef9c3] border border-stone-400 border-l-4 border-l-yellow-600 shadow-sm hover:-rotate-1 transition-transform',
                                font: 'font-sans italic text-sm',
                                label: 'LEGAL PAD SCRAP',
                                labelColor: 'text-yellow-800 font-bold',
                                textColor: 'text-stone-900',
                            },
                            {
                                // Monochrome Typewritten slip
                                bg: 'bg-[#f1f5f9] border border-black p-4 font-mono hover:scale-[1.01] transition-transform',
                                font: 'font-mono text-xs',
                                label: 'TRANSCRIPTION RECORD',
                                labelColor: 'text-blue-800 font-bold',
                                textColor: 'text-stone-800',
                            },
                            {
                                // Card index record
                                bg: 'bg-[#fcf8f2] border-2 border-dashed border-stone-800 shadow-inner hover:rotate-1 transition-transform',
                                font: 'font-mono text-xs',
                                label: `INDEX CARD #UA-R-24-${idx + 101}`,
                                labelColor: 'bg-stone-800 text-white',
                                textColor: 'text-stone-900',
                            },
                            {
                                // Urgent wire
                                bg: 'bg-[#fef2f2] border border-red-700 border-t-4 hover:-rotate-1 transition-transform',
                                font: 'font-sans text-xs',
                                label: 'TELETYPE DESPATCH',
                                labelColor: 'text-red-700 font-bold',
                                textColor: 'text-red-950',
                            },
                        ]

                        const currentStyle = styles[idx % styles.length]

                        return (
                            <div
                                id={`rumor-clip-24-${idx}`}
                                key={idx}
                                className={`p-6 flex flex-col justify-between space-y-4 ${currentStyle.bg}`}>
                                {/* Tape and Sticky Decor */}
                                <div className="flex justify-between items-center border-b border-dotted pb-2 border-stone-400">
                                    <span
                                        className={`font-mono text-[9px] uppercase tracking-wider px-1.5 py-0.5 ${currentStyle.labelColor}`}>
                                        {currentStyle.label}
                                    </span>
                                    <div className="w-8 h-3 bg-stone-300 opacity-60 rotate-2 border border-dotted border-stone-400"></div>{' '}
                                    {/* Mock sticky tape */}
                                </div>

                                {/* Rumor Prose */}
                                <p
                                    className={`${currentStyle.font} ${currentStyle.textColor} leading-relaxed select-text`}>
                                    "{rumor.text}"
                                </p>

                                {/* Footnotes */}
                                <div className="pt-2 border-t border-dotted border-stone-300 flex justify-between text-[9px] font-mono text-stone-400">
                                    <span>RECORDING: #24-{idx + 901}</span>
                                    <span>CONFIRMED: VERBAL</span>
                                </div>
                            </div>
                        )
                    })}
                </div>

                {/* Board Bottom Notice */}
                <div className="mt-8 border-t-2 border-black pt-4 flex flex-col md:flex-row justify-between items-center text-xs font-mono text-stone-600 gap-4">
                    <span>SOURCE FILE: STREET-COMPILATION-PAGE-24</span>
                    <span className="text-red-700 font-bold tracking-widest text-center md:text-right uppercase">
                        [ RESTRICTED USE ONLY -- DO NOT DETACH SCRAPS ]
                    </span>
                </div>
            </div>
        </div>
    )
}
