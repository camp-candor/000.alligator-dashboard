/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react'
import type { CharacterRecord } from '../types'
import { Terminal, Cpu, Play, CheckCircle, AlertOctagon } from 'lucide-react'

interface AIPresentationTerminalProps {
    onAddCustomSubject: (newSubject: CharacterRecord) => void
    onNavigateToScanner: (id: string) => void
}

const ARCHETYPE_PRESETS = [
    {
        name: 'GOTHIC BIOPUNK MARSH',
        prompt: 'A grimdark, waterlogged swamp-world setting filled with bioluminescent spore-fungi and high leyline entropic decay. Cities are built on the backs of giant mechanical iron-clad marsh crawlers.',
    },
    {
        name: 'AETHER METROPOLIS',
        prompt: 'A high-flying steampunk sky-world composed of brass platforms and kinetic cloud-harvesters. Factions fight over control of pneumatic jetstreams using wooden airships with copper deflector shields.',
    },
    {
        name: 'CYBER-RUNIC WASTELAND',
        prompt: 'A post-apocalyptic neon wasteland where ancient rune-magic is fused with high-tech scrap-alloy grids. Cyber-ninjas and tech-priests tap into old sub-harmonic reactor cores to activate sleeping sentinels.',
    },
    {
        name: 'COSMIC SINKHOLE RIFT',
        prompt: 'An eerie, high-gravity deep-space nebula setting where planets are pulled into a central dark singularity. Factions utilize sub-zero helium engines to navigate tidal gravity waves and space-time anomalies.',
    },
]

export default function AIPresentationTerminal({
    onAddCustomSubject,
    onNavigateToScanner,
}: AIPresentationTerminalProps) {
    const [prompt, setPrompt] = useState('')
    const [isGenerating, setIsGenerating] = useState(false)
    const [logs, setLogs] = useState<string[]>([])
    const [errorMsg, setErrorMsg] = useState('')
    const [generatedSubject, setGeneratedSubject] =
        useState<CharacterRecord | null>(null)

    const bottomRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (bottomRef.current) {
            bottomRef.current.scrollIntoView({ behavior: 'smooth' })
        }
    }, [logs])

    const runLogSequence = async (newSubject: CharacterRecord) => {
        const scores = newSubject.definition.abilityScoreGeneration.scores
        const itemsCount = Object.keys(
            newSubject.current.inventory.items,
        ).length
        const logSteps = [
            'STATUS_PING: PLANAR FABRICATION PIPELINE ESTABLISHED...',
            'DIAGNOSTIC: LOADING WORLD-BUILDING GENRE SCHEMAS via GEMINI-2.5-FLASH...',
            'CHRONOS_LINK: COUPLING INTENSITY MODULATORS WITH PLANAR CHASSIS [PING 6ms]...',
            `DIAGNOSTIC: CALIBRATING PHYSICAL LAWS... TECTONIC_FORCE=${scores.Strength}, LEYLINE_ARCANE=${scores.Intelligence}...`,
            `MODULES_COMPILE: SEEDING REGIONS... ${itemsCount} STRATEGIC MONOLITHS MOUNTED SUCCESSFULLY...`,
            'DIAGNOSTIC: SYNCHRONIZING FACTION REGISTRIES & PLANETARY DEFENSES...',
            `COSMO_GRID_VEC: ${newSubject.identity.alignment.toUpperCase()} ALIGNMENT SIGNATURE LOCKED.`,
            'CHRONOS_LINK: CAMPAIGN WORLD COMPILATION COMPLETED. PLANAR INTEGRITY SECURE.',
        ]

        for (let i = 0; i < logSteps.length; i++) {
            await new Promise((resolve) => setTimeout(resolve, 500))
            setLogs((prev) => [...prev, `>>> ${logSteps[i]}`])
        }

        // Conclude Generation
        onAddCustomSubject(newSubject)
        setGeneratedSubject(newSubject)
        setIsGenerating(false)
    }

    const handleGenerate = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!prompt.trim() || isGenerating) return

        setIsGenerating(true)
        setGeneratedSubject(null)
        setErrorMsg('')
        setLogs([
            'STATUS_PING: INITIALIZING CHRONOS WORLD-BUILDER SYSTEM...',
            `>>> PLANAR_PROMPT_INPUT: "${prompt.trim()}"`,
            'STATUS_PING: COMMUNICATING WITH SECURE AI PROXY GATEWAY...',
        ])

        try {
            const resp = await fetch('/api/records/generate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ prompt: prompt.trim() }),
            })

            if (!resp.ok) {
                const errJson = await resp.json().catch(() => ({}))
                throw new Error(
                    errJson.error ||
                        `Proxy socket failure (Status ${resp.status})`,
                )
            }

            const charData = (await resp.json()) as CharacterRecord
            const customId = 'custom_' + Date.now()

            // Update metadata IDs securely
            charData.meta.character_id = customId
            charData.is_custom = true

            // Slowly print console logs to look like an authentic retro interface
            await runLogSequence(charData)
        } catch (err: any) {
            console.error(err)
            setErrorMsg(
                err.message || 'Failed to process campaign world generation.',
            )
            setLogs((prev) => [
                ...prev,
                '!!! EXCEPTION_TRAPPED: PLANAR SYNTHESIS INTERRUPTED.',
                `!!! CAUSE_DUMP: ${err.message || 'Unknown geological feedback loop'}`,
            ])
            setIsGenerating(false)
        }
    }

    const loadPreset = (presetText: string) => {
        if (isGenerating) return
        setPrompt(presetText)
    }

    return (
        <div className="w-full flex flex-col gap-10">
            {/* Banner / Guide */}
            <div className="flex flex-col gap-4 border-b border-black pb-6">
                <div className="flex justify-between items-end">
                    <h2 className="font-sans text-2xl font-black uppercase tracking-wider flex items-center gap-2">
                        <Terminal className="w-6 h-6 stroke-2" />{' '}
                        CAMPAIGN_WORLD_SYNTHESIZER
                    </h2>
                    <span className="font-mono text-xs text-[#5e5e5e] font-bold">
                        PLANAR_ENGINE: GEMINI // SECURE
                    </span>
                </div>
                <p className="font-serif text-base text-[#4c4546]">
                    Establish a neural link with the{' '}
                    <strong>Chronos Planar Synthesizer</strong> to compile
                    completely custom, lore-authentic RPG campaign settings,
                    worlds, and genre records. Describe planetary geography,
                    active factions, climate, magical ley-lines, or orbital
                    shields to build a setting dossier.
                </p>
            </div>

            {/* Preset Archetype Buttons */}
            <div className="flex flex-col gap-3">
                <span className="font-mono text-xs font-bold text-[#5e5e5e] uppercase tracking-wider block">
                    QUICK_START_COSMOLOGICAL_PRESETS:
                </span>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {ARCHETYPE_PRESETS.map((preset) => (
                        <button
                            key={preset.name}
                            type="button"
                            onClick={() => loadPreset(preset.prompt)}
                            disabled={isGenerating}
                            className="border border-black px-3 py-2 text-left bg-black/5 hover:bg-black hover:text-parchment transition-all text-[11px] font-mono leading-tight disabled:opacity-35 disabled:pointer-events-none uppercase font-bold">
                            {preset.name}
                        </button>
                    ))}
                </div>
            </div>

            {/* Compiler Console Input Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Prompt Input Form */}
                <form
                    onSubmit={handleGenerate}
                    className="lg:col-span-5 flex flex-col gap-4 border border-black p-5 bg-[#eae7e7]/10">
                    <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#5e5e5e] uppercase tracking-wider mb-1">
                        <Cpu className="w-4 h-4" /> PLANAR_PROMPT_INPUT
                    </div>

                    <textarea
                        placeholder="Describe your campaign world: planetary geography, dominant genre, ruling syndicates, ley-line magic systems, environmental constants, orbital defenses, and historical cataclysms..."
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        disabled={isGenerating}
                        rows={5}
                        className="w-full bg-parchment border-2 border-black p-3 text-sm font-mono focus:ring-1 focus:ring-black focus:outline-none resize-none disabled:opacity-50"
                    />

                    <button
                        type="submit"
                        disabled={isGenerating || !prompt.trim()}
                        className="w-full bg-black text-parchment hover:bg-black/90 font-bold py-3 text-xs uppercase tracking-wider flex items-center justify-center gap-2 disabled:opacity-40 cursor-pointer">
                        <Play className="w-4.5 h-4.5 fill-current" />{' '}
                        {isGenerating
                            ? 'COALESCING...'
                            : 'SYNTHESIZE_CAMPAIGN_WORLD'}
                    </button>

                    <span className="font-mono text-[10px] text-[#5e5e5e] uppercase text-center mt-1">
                        Server-side token verification activated.
                    </span>
                </form>

                {/* Live Terminal Output Console */}
                <div className="lg:col-span-7 flex flex-col border-2 border-black bg-black text-[#F5F2E9] font-mono text-[11px] h-80 relative overflow-hidden">
                    <div className="bg-[#303030] border-b border-black text-[#f3f0f0] px-4 py-2 font-bold flex justify-between items-center text-[10px] uppercase">
                        <span>CHRONOS_WORLD_SYNTHESIZER_V3.0</span>
                        <span className="flex items-center gap-1.5 animate-pulse">
                            <span className="w-2 h-2 rounded-full bg-green-500 block" />{' '}
                            PLANAR_CORE_ONLINE
                        </span>
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-1.5 leading-relaxed font-mono">
                        {logs.map((log, index) => (
                            <div
                                key={index}
                                className={
                                    log.startsWith('!!!')
                                        ? 'text-orange-500 font-bold'
                                        : log.startsWith('STATUS_PING')
                                          ? 'text-teal-400'
                                          : log.includes('SUCCESS') ||
                                              log.includes('SECURE')
                                            ? 'text-green-400 font-bold'
                                            : 'text-gray-300'
                                }>
                                {log}
                            </div>
                        ))}
                        {isGenerating && (
                            <div className="text-amber-500 font-bold animate-pulse">
                                &gt;&gt;&gt; COMPUTING TECTONIC FAULTS &amp;
                                COALESCING BIOSPHERE CONDUITS...{' '}
                                <span className="inline-block animate-bounce">
                                    _
                                </span>
                            </div>
                        )}
                        {logs.length === 0 && (
                            <div className="text-gray-500 italic text-center py-16 uppercase">
                                Planetary grid idle. Provide a cosmological
                                prompt...
                            </div>
                        )}
                        <div ref={bottomRef} />
                    </div>
                </div>
            </div>

            {/* Generated Record Receipt View */}
            {generatedSubject && (
                <div className="border-4 border-double border-black p-6 bg-[#eae7e7]/20 flex flex-col md:flex-row gap-6 items-center justify-between">
                    <div className="flex items-start gap-4">
                        <CheckCircle className="w-12 h-12 text-green-800 shrink-0 mt-1" />
                        <div>
                            <span className="font-mono text-xs font-bold text-green-800 uppercase tracking-widest mb-1">
                                PLANAR COALESCENCE SUCCESSFUL
                            </span>
                            <h2 className="font-sans text-2xl font-black uppercase">
                                {generatedSubject.identity.name}
                            </h2>
                            <p className="font-mono text-xs uppercase text-[#5e5e5e] mb-2">
                                {generatedSubject.identity.species} //{' '}
                                {generatedSubject.identity.background}
                            </p>
                            <p className="font-serif text-sm max-w-lg leading-relaxed text-slate-800">
                                {generatedSubject.notes.substring(0, 150)}...
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={() =>
                            onNavigateToScanner(
                                generatedSubject.meta.character_id,
                            )
                        }
                        className="w-full md:w-auto bg-black text-parchment hover:bg-black/95 font-bold px-6 py-3 text-xs uppercase tracking-wider text-center shrink-0 cursor-pointer">
                        [LOAD INTO CAMPAIGN MONITOR]
                    </button>
                </div>
            )}

            {/* API Key Instructions fallback */}
            {errorMsg.toLowerCase().includes('key') && (
                <div className="border border-orange-800 bg-orange-50/50 p-4 font-mono text-xs text-orange-800 flex gap-3">
                    <AlertOctagon className="w-5 h-5 text-orange-800 shrink-0" />
                    <div>
                        <span className="font-bold block uppercase mb-1">
                            API CREDENTIAL ALERT TRAPPED
                        </span>
                        Your application's Gemini API call needs an API Key.
                        We've set up your API key automatically. If you
                        encounter missing credentials, make sure your key is
                        populated in the <strong>Settings &gt; Secrets</strong>{' '}
                        workspace registry.
                    </div>
                </div>
            )}
        </div>
    )
}
