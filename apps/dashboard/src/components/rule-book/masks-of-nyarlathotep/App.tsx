import React from 'react'
import BookCover from './BookCover'
import Header from './Header'
import TableOfContentsView from './TableOfContentsView'
import IntroductionView from './IntroductionView'
import NewYorkChapterView from './NewYorkChapterView'
import GameMasteringView from './GameMasteringView'
import NewYorkContinuedView from './NewYorkContinuedView'
import LondonChapterView from './LondonChapterView'
import LondonContinuedView from './LondonContinuedView'
import CairoChapterView from './CairoChapterView'
import CairoContinuedView from './CairoContinuedView'
import KenyaChapterView from './KenyaChapterView'
import KenyaContinuedView from './KenyaContinuedView'
import AustraliaChapterView from './AustraliaChapterView'
import AustraliaContinuedView from './AustraliaContinuedView'
import ShanghaiChapterView from './ShanghaiChapterView'
import ShanghaiContinuedView from './ShanghaiContinuedView'
import ShanghaiFinalView from './ShanghaiFinalView'
import HandoutsView from './HandoutsView'
import IndexView from './IndexView'
import BackCoverView from './BackCoverView'

export default function App() {
    return (
        <div
            id="masks-root-canvas"
            className="min-h-screen bg-[#F5F2E9] text-black font-sans antialiased pb-24 px-4 sm:px-6 md:px-8 select-text">
            {/* Container mimicking printed textbook edge shadowings */}
            <div
                id="masks-container"
                className="max-w-7xl mx-auto py-12 space-y-24 relative">
                {/* Frontispiece & Cover */}
                <BookCover />

                {/* Core Title Header */}
                <Header />

                {/* Side-by-side Table of Contents */}
                <TableOfContentsView />

                {/* Full Introduction Dossier (Pages 6-17) */}
                <IntroductionView />

                {/* New York Chapter (Pages 18-19) */}
                <NewYorkChapterView />

                {/* Game Mastering & Campaign Running Guidelines (Pages 20-21) */}
                <GameMasteringView />

                {/* New York Continued (Pages 37-41) */}
                <NewYorkContinuedView />

                {/* London Chapter (Pages 42-55) */}
                <LondonChapterView />

                {/* London Continued (Pages 56-71) */}
                <LondonContinuedView />

                {/* Cairo Chapter (Pages 72-90) */}
                <CairoChapterView />

                {/* Cairo Continued (Pages 93-108) */}
                <CairoContinuedView />

                {/* Kenya Chapter (Pages 108-120) */}
                <KenyaChapterView />

                {/* Kenya Continued (Pages 124-128) */}
                <KenyaContinuedView />

                {/* Australia Chapter (Pages 134-140) */}
                <AustraliaChapterView />

                {/* Australia Continued (Pages 153-160) */}
                <AustraliaContinuedView />

                {/* Shanghai Chapter (Pages 171-175) */}
                <ShanghaiChapterView />

                {/* Shanghai Continued (Pages 191-200) */}
                <ShanghaiContinuedView />

                {/* Shanghai Final Section (Pages 179, 182, 183, 189, 198, 205, 206) */}
                <ShanghaiFinalView />

                {/* Campaign Handouts Module (#1 to #45) */}
                <HandoutsView />

                {/* Campaign Index (Page 224) */}
                <IndexView />

                {/* Back Jacket */}
                <BackCoverView />

                {/* Global Page Marker Footer */}
                <div
                    id="masks-footer-marker"
                    className="border-t-2 border-black pt-6 flex justify-between text-xs font-mono text-stone-500">
                    <span>
                        MASKS OF NYARLATHOTEP CAMPAIGN CODEX * SEC-1925-M
                    </span>
                    <span>CHRONOS SYSTEMS INTEGRATION * DOSSIER COMPLETE</span>
                </div>
            </div>
        </div>
    )
}
