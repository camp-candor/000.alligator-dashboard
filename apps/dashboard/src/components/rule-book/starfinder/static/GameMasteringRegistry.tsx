import React from 'react'
import GMEnvHazards from './GMEnvHazards'
import GMSettlements from './GMSettlements'
import GMEngineering from './GMEngineering'
import GMTraps from './GMTraps'
import GMAfflictions from './GMAfflictions'
import GMCreatureCoding from './GMCreatureCoding'
import { Award, Compass } from 'lucide-react'

export default function GameMasteringRegistry() {
    return (
        <div
            id="gm-registry-master"
            className="w-full space-y-8 bg-[#fdfaf2] text-slate-900 leading-normal select-none">
            {/* Intro Banner: Core Book Masthead */}
            <div
                id="gm-masthead-banner"
                className="bg-[#1e1b4b] text-yellow-100 p-8 rounded-lg border-4 border-slate-900 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] space-y-3 relative overflow-hidden">
                {/* Caution decorative lines */}
                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-yellow-500 via-amber-400 to-yellow-600" />
                <div className="absolute bottom-0 left-0 w-full h-1.5 bg-gradient-to-r from-yellow-500 via-amber-400 to-yellow-600" />

                <div className="flex items-center gap-3">
                    <Compass className="w-8 h-8 text-yellow-400 animate-spin-slow" />
                    <span className="font-mono text-xs font-bold tracking-widest bg-yellow-400/20 text-yellow-300 px-3 py-1 rounded border border-yellow-500/30">
                        CHAPTER 11 / SYSTEM ENGINE DATABASE
                    </span>
                </div>

                <h1 className="font-sans text-4xl font-black tracking-tight text-white uppercase sm:text-5xl">
                    GAME MASTERING DATABASE
                </h1>
                <p className="font-sans text-sm text-yellow-200/80 max-w-4xl leading-relaxed">
                    The complete codification of Starfinder environmental
                    hazards, planetary outposts, engineering materials,
                    mechanical traps, pathological toxicology tracks, and
                    high-tier monster sheets. Fully optimized for instant
                    table-reference.
                </p>

                <div className="flex flex-wrap gap-2 pt-2 font-mono text-[10px] text-yellow-300/90 uppercase">
                    <span className="bg-slate-900/60 px-2.5 py-1 rounded border border-yellow-500/20">
                        Ref: Pages 394-421
                    </span>
                    <span className="bg-slate-900/60 px-2.5 py-1 rounded border border-yellow-500/20">
                        Non-Interactive Readout
                    </span>
                    <span className="bg-slate-900/60 px-2.5 py-1 rounded border border-yellow-500/20">
                        No Scrollbars System
                    </span>
                </div>
            </div>

            {/* 1. Hazards & Cosmic Void */}
            <div id="gm-section-hazards" className="scroll-mt-6">
                <GMEnvHazards />
            </div>

            {/* 2. Settlements */}
            <div id="gm-section-settlements" className="scroll-mt-6">
                <GMSettlements />
            </div>

            {/* 3. Engineering Metrics */}
            <div id="gm-section-engineering" className="scroll-mt-6">
                <GMEngineering />
            </div>

            {/* 4. Traps */}
            <div id="gm-section-traps" className="scroll-mt-6">
                <GMTraps />
            </div>

            {/* 5. Progressive Afflictions & Tracks */}
            <div id="gm-section-afflictions" className="scroll-mt-6">
                <GMAfflictions />
            </div>

            {/* 6. Spec Stat Block Decoding & Representative Threat */}
            <div id="gm-section-creatures" className="scroll-mt-6 pb-12">
                <GMCreatureCoding />
            </div>
        </div>
    )
}
