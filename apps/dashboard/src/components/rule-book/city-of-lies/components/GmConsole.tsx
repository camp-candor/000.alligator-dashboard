import React, { useState } from 'react'
import { useGmMode } from '../lib/gmStore'
import {
    ShieldAlert,
    ToggleLeft,
    ToggleRight,
    Wand2,
    Sparkles,
    X,
    BookOpen,
    Scroll,
    Dices,
    Flame,
    MapPin,
    Users,
    Clock,
    Volume2,
    FileText,
    Loader2,
    AlertTriangle,
} from 'lucide-react'

export default function GmConsole() {
    const [gmMode, toggleGmMode] = useGmMode()
    const [isOpen, setIsOpen] = useState(false)
    const [prompt, setPrompt] = useState('')
    const [loading, setLoading] = useState(false)
    const [generatedSheet, setGeneratedSheet] = useState<any>(null)
    const [error, setError] = useState<string | null>(null)

    const handleGenerate = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!prompt.trim()) return

        setLoading(true)
        setError(null)
        try {
            const response = await fetch('/api/records/generate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ prompt }),
            })

            if (!response.ok) {
                const errData = await response.json()
                throw new Error(
                    errData.error ||
                        'Failed to compile custom adventure sheet.',
                )
            }

            const data = await response.json()
            setGeneratedSheet(data)
        } catch (err: any) {
            console.error(err)
            setError(
                err.message ||
                    'An unexpected error occurred during adventure synthesis.',
            )
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            {/* Floating Launcher Button */}
            <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 items-end">
                {/* Banner notifying GM Mode is globally ACTIVE */}
                {gmMode && (
                    <div className="bg-red-950 text-red-100 border-2 border-red-700 px-4 py-2 rounded-md shadow-2xl flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider animate-pulse max-w-xs md:max-w-md text-right">
                        <span>[!] GM UNFILTERED MODE ACTIVE</span>
                        <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                    </div>
                )}

                <button
                    onClick={() => setIsOpen(true)}
                    className={`flex items-center gap-2.5 px-5 py-3 rounded-full font-mono text-xs uppercase tracking-widest font-bold shadow-2xl border-2 transition-all duration-300 ${
                        gmMode
                            ? 'bg-red-900 hover:bg-red-800 text-white border-red-600 hover:scale-105'
                            : 'bg-stone-900 hover:bg-stone-800 text-stone-100 border-stone-700 hover:scale-105'
                    }`}>
                    <ShieldAlert
                        className={`w-4 h-4 ${gmMode ? 'animate-bounce' : ''}`}
                    />
                    {gmMode ? 'GM Panel (Active)' : 'Gamemaster Panel'}
                </button>
            </div>

            {/* Gamemaster Drawer Panel */}
            {isOpen && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex justify-end transition-opacity duration-300">
                    <div className="w-full max-w-2xl bg-[#EFECE0] text-stone-900 h-full shadow-2xl border-l-4 border-stone-800 flex flex-col relative animate-slide-in">
                        {/* Header */}
                        <div className="p-6 border-b border-stone-400 bg-stone-900 text-[#F5F2E9] flex justify-between items-center">
                            <div className="flex items-center gap-2">
                                <ShieldAlert className="w-5 h-5 text-red-500" />
                                <div>
                                    <h2 className="font-serif font-black text-lg tracking-wider uppercase">
                                        Chronos Gamemaster Console
                                    </h2>
                                    <p className="font-mono text-[9px] text-stone-400 uppercase tracking-widest mt-0.5">
                                        Ryoko Owari Campaign Control * V3.0
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="p-1.5 hover:bg-stone-800 rounded-full transition-colors text-stone-400 hover:text-white">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Panel Body */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-8 font-serif">
                            {/* SECTION 1: GLOBAL GM MODE SWITCH */}
                            <div className="border-2 border-stone-800 p-5 bg-[#ECE8DC] rounded-sm space-y-4 shadow-sm">
                                <div className="flex justify-between items-center border-b border-stone-400 pb-2">
                                    <div className="space-y-0.5">
                                        <h3 className="font-bold text-sm uppercase tracking-wide text-stone-950 flex items-center gap-1.5 font-sans">
                                            <Scroll className="w-4 h-4 text-stone-800" />{' '}
                                            Campaign Secrets Overlay
                                        </h3>
                                        <p className="font-sans text-[10px] text-stone-600">
                                            Toggle to instantly reveal all "The
                                            Truth Behind..." sections, GM
                                            secrets, and campaign dossiers.
                                        </p>
                                    </div>
                                    <button
                                        onClick={toggleGmMode}
                                        className="focus:outline-none transition-transform hover:scale-110">
                                        {gmMode ? (
                                            <ToggleRight className="w-12 h-12 text-red-700" />
                                        ) : (
                                            <ToggleLeft className="w-12 h-12 text-stone-400" />
                                        )}
                                    </button>
                                </div>

                                {gmMode ? (
                                    <div className="bg-red-50 border border-red-300 p-3 rounded-sm font-mono text-[11px] text-red-900 leading-relaxed space-y-2">
                                        <p className="font-bold uppercase tracking-wider flex items-center gap-1">
                                            <AlertTriangle className="w-3.5 h-3.5" />{' '}
                                            SECRETS REVEALED ACCROSS ARCHIVE:
                                        </p>
                                        <ul className="list-disc pl-4 space-y-1">
                                            <li>
                                                <strong>Monk Henjo:</strong>{' '}
                                                Exposed as a coded poetic
                                                messenger and leader of the
                                                commoner resistance.
                                            </li>
                                            <li>
                                                <strong>
                                                    The People Dossiers:
                                                </strong>{' '}
                                                Unveiled "Shigeko's Dossiers"
                                                detailing opium cartels, blood
                                                magic, and political cover-ups.
                                            </li>
                                            <li>
                                                <strong>
                                                    The City Quarters:
                                                </strong>{' '}
                                                Revealed hidden layouts,
                                                smuggler hideouts, and local
                                                guard corruption vectors.
                                            </li>
                                        </ul>
                                    </div>
                                ) : (
                                    <div className="bg-stone-50 border border-stone-300 p-3 rounded-sm font-mono text-[10px] text-stone-600 italic">
                                        All player-safe limitations are
                                        currently active. Secret dossiers and
                                        sensitive GM campaign details are
                                        hidden. Toggle the switch above to
                                        reveal.
                                    </div>
                                )}
                            </div>

                            {/* SECTION 2: INTERACTIVE RPG ADVENTURE SHEET SCRIBE */}
                            <div className="border-2 border-stone-800 p-5 bg-[#ECE8DC] rounded-sm space-y-4 shadow-sm">
                                <div className="border-b border-stone-400 pb-2">
                                    <h3 className="font-bold text-sm uppercase tracking-wide text-stone-950 flex items-center gap-1.5 font-sans">
                                        <Wand2 className="w-4 h-4 text-stone-800" />{' '}
                                        Chronos Adventure Scribe
                                    </h3>
                                    <p className="font-sans text-[10px] text-stone-600 mt-1">
                                        Describe a Legend of the Five Rings
                                        scenario or plotline. Gemini will
                                        synthesize a complete campaign sheet
                                        JSON adhering to our strict system
                                        schema.
                                    </p>
                                </div>

                                <form
                                    onSubmit={handleGenerate}
                                    className="space-y-3 font-sans">
                                    <div>
                                        <textarea
                                            value={prompt}
                                            onChange={(e) =>
                                                setPrompt(e.target.value)
                                            }
                                            placeholder="e.g., A tense negotiation at the Bridge of Drunken Lovers where Shosuro Jocho discovers Ide Baranato's rival opium cache..."
                                            className="w-full h-24 p-3 bg-white border border-stone-400 rounded-sm font-serif text-xs text-stone-900 focus:ring-1 focus:ring-stone-800 focus:outline-none"
                                        />
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-[10px] text-stone-500 italic font-serif">
                                            Powered by Gemini 3.5 Flash securely
                                        </span>
                                        <button
                                            type="submit"
                                            disabled={loading || !prompt.trim()}
                                            className="bg-stone-900 hover:bg-stone-800 text-[#F5F2E9] px-4 py-2 rounded-sm text-xs uppercase tracking-wider font-bold font-mono shadow flex items-center gap-1.5 transition-all disabled:opacity-50">
                                            {loading ? (
                                                <>
                                                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                                    Scribing...
                                                </>
                                            ) : (
                                                <>
                                                    <Sparkles className="w-3.5 h-3.5" />
                                                    Scribe Adventure
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </form>

                                {error && (
                                    <div className="border border-red-400 bg-red-100/60 p-3 rounded-sm text-xs font-sans text-red-900">
                                        <strong>Compilation Error:</strong>{' '}
                                        {error}
                                    </div>
                                )}
                            </div>

                            {/* SECTION 3: GENERATED ADVENTURE RENDER */}
                            {generatedSheet && (
                                <div className="border-4 border-double border-stone-800 bg-[#FBF9F3] p-6 rounded-sm space-y-6">
                                    <div className="flex justify-between items-center border-b border-stone-400 pb-2">
                                        <div className="space-y-0.5">
                                            <span className="font-mono text-[9px] text-amber-700 uppercase font-bold tracking-widest">
                                                [SYNTHESIZED GM ADVENTURE
                                                RECORD]
                                            </span>
                                            <h4 className="font-serif font-black text-xl text-stone-950 uppercase tracking-tight">
                                                {generatedSheet.meta?.title ||
                                                    'Scribed Adventure Sheet'}
                                            </h4>
                                        </div>
                                        <button
                                            onClick={() =>
                                                setGeneratedSheet(null)
                                            }
                                            className="font-mono text-[10px] text-stone-500 hover:text-stone-850 uppercase">
                                            Clear
                                        </button>
                                    </div>

                                    <div className="space-y-4 font-serif text-xs leading-relaxed text-justify text-stone-800">
                                        <p className="italic border-l-2 border-stone-500 pl-3 bg-stone-50 py-1 font-sans text-[11px]">
                                            "The following adventure has been
                                            recorded in our campaign engine. You
                                            can use these parameters in your
                                            local Ryoko Owari adventures."
                                        </p>

                                        {/* Metadata Header */}
                                        <div className="grid grid-cols-2 gap-4 font-mono text-[10px] border-b border-stone-300 pb-3">
                                            <div>
                                                <strong>Adventure ID:</strong>{' '}
                                                {generatedSheet.meta
                                                    ?.adventure_id || 'N/A'}
                                            </div>
                                            <div>
                                                <strong>System:</strong>{' '}
                                                {generatedSheet.meta?.system ||
                                                    'L5R 1st Edition'}
                                            </div>
                                            <div>
                                                <strong>Thematic Mood:</strong>{' '}
                                                {generatedSheet.theme?.mood ||
                                                    'Conspiratorial'}
                                            </div>
                                            <div>
                                                <strong>Party Levels:</strong>{' '}
                                                {generatedSheet.meta
                                                    ?.character_levels ||
                                                    'Rank 1-3'}
                                            </div>
                                        </div>

                                        {/* Synopsis & Narrative */}
                                        {generatedSheet.narrative?.synopsis && (
                                            <div className="space-y-1.5">
                                                <span className="font-bold text-stone-950 uppercase block font-sans tracking-wide text-[10px]">
                                                    * Adventure Synopsis
                                                </span>
                                                <p>
                                                    {
                                                        generatedSheet.narrative
                                                            .synopsis
                                                    }
                                                </p>
                                            </div>
                                        )}

                                        {/* Factions */}
                                        {generatedSheet.factions &&
                                            generatedSheet.factions.length >
                                                0 && (
                                                <div className="space-y-2 border-t border-stone-300 pt-3">
                                                    <span className="font-bold text-stone-950 uppercase block font-sans tracking-wide text-[10px] flex items-center gap-1">
                                                        <Users className="w-3.5 h-3.5" />{' '}
                                                        Involved Factions
                                                    </span>
                                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                                        {generatedSheet.factions.map(
                                                            (
                                                                f: any,
                                                                idx: number,
                                                            ) => (
                                                                <div
                                                                    key={idx}
                                                                    className="border border-stone-300 p-2.5 bg-stone-100/50 rounded-sm">
                                                                    <strong className="text-stone-900 block font-sans text-[11px]">
                                                                        {f.name}
                                                                    </strong>
                                                                    <p className="text-[11px] mt-1">
                                                                        {
                                                                            f.motive
                                                                        }
                                                                    </p>
                                                                </div>
                                                            ),
                                                        )}
                                                    </div>
                                                </div>
                                            )}

                                        {/* Lore Web Secrets */}
                                        {generatedSheet.lore_web?.secrets &&
                                            generatedSheet.lore_web.secrets
                                                .length > 0 && (
                                                <div className="space-y-2 border-t border-stone-300 pt-3 bg-amber-50/50 p-3 rounded-sm border">
                                                    <span className="font-bold text-red-950 uppercase block font-sans tracking-wide text-[10px] flex items-center gap-1">
                                                        <AlertTriangle className="w-3.5 h-3.5 text-red-700" />{' '}
                                                        Revealed Lore Secrets
                                                    </span>
                                                    <ul className="space-y-2 list-disc pl-4 text-[11px]">
                                                        {generatedSheet.lore_web.secrets.map(
                                                            (
                                                                sec: any,
                                                                idx: number,
                                                            ) => (
                                                                <li key={idx}>
                                                                    <strong>
                                                                        {sec.clue_id ||
                                                                            `Secret ${idx + 1}`}
                                                                        :
                                                                    </strong>{' '}
                                                                    {sec.lore_revelation ||
                                                                        sec.description ||
                                                                        sec}
                                                                </li>
                                                            ),
                                                        )}
                                                    </ul>
                                                </div>
                                            )}

                                        {/* Tension Engine */}
                                        {generatedSheet.tension_engine
                                            ?.pool_mechanic && (
                                            <div className="space-y-1.5 border-t border-stone-300 pt-3">
                                                <span className="font-bold text-stone-950 uppercase block font-sans tracking-wide text-[10px] flex items-center gap-1">
                                                    <Flame className="w-3.5 h-3.5 text-stone-800" />{' '}
                                                    Tension Pool Mechanic
                                                </span>
                                                <p className="text-[11px] bg-stone-100 p-2 rounded-sm font-mono">
                                                    {
                                                        generatedSheet
                                                            .tension_engine
                                                            .pool_mechanic
                                                    }
                                                </p>
                                            </div>
                                        )}

                                        {/* Chronology & Scenes */}
                                        {generatedSheet.chronology?.scenes &&
                                            Object.keys(
                                                generatedSheet.chronology
                                                    .scenes,
                                            ).length > 0 && (
                                                <div className="space-y-2 border-t border-stone-300 pt-3">
                                                    <span className="font-bold text-stone-950 uppercase block font-sans tracking-wide text-[10px] flex items-center gap-1">
                                                        <Clock className="w-3.5 h-3.5" />{' '}
                                                        Scenario Chronology
                                                        (Scenes)
                                                    </span>
                                                    <div className="space-y-3">
                                                        {Object.values(
                                                            generatedSheet
                                                                .chronology
                                                                .scenes,
                                                        ).map(
                                                            (
                                                                sc: any,
                                                                idx: number,
                                                            ) => (
                                                                <div
                                                                    key={idx}
                                                                    className="border-l-2 border-stone-500 pl-3">
                                                                    <strong className="text-stone-900 block font-sans text-[11px]">
                                                                        {sc.id?.toUpperCase() ||
                                                                            `Scene ${idx + 1}`}
                                                                    </strong>
                                                                    <p className="text-[11px] text-stone-700">
                                                                        {
                                                                            sc.description
                                                                        }
                                                                    </p>
                                                                </div>
                                                            ),
                                                        )}
                                                    </div>
                                                </div>
                                            )}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Footer */}
                        <div className="p-4 border-t border-stone-400 bg-stone-200 flex justify-between items-center font-mono text-[10px] text-stone-600">
                            <span>Ryoko Owari Box Set Companion</span>
                            <span>CHRONOS SYSTEM COMPILER ONLINE</span>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}
