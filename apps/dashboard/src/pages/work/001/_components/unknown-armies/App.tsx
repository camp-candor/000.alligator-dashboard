import React, { useState } from 'react'
import BookCover from './BookCover'
import Header from './Header'
import TableOfContentsView from './TableOfContentsView'
import OccultUndergroundView from './OccultUndergroundView'
import WitnessesView from './WitnessesView'
import RumorsView from './RumorsView'
import StreetCampaignView from './StreetCampaignView'
import ConceptionView from './ConceptionView'
import CombatView from './CombatView'
import MadnessView from './MadnessView'
import PlayingTheGameView from './PlayingTheGameView'
import GlobalOverviewView from './GlobalOverviewView'
import GlobalCampaignView from './GlobalCampaignView'
import MagickView from './MagickView'
import RulesView from './RulesView'
import AdeptsContinuedView from './AdeptsContinuedView'
import AvatarsView from './AvatarsView'
import CosmicOverviewView from './CosmicOverviewView'
import CosmicCampaignView from './CosmicCampaignView'
import AssumptionAscensionView from './AssumptionAscensionView'
import DemonsView from './DemonsView'
import ArtifactsView from './ArtifactsView'
import GmOverviewView from './GmOverviewView'
import GmCampaignsView from './GmCampaignsView'
import RunningTheGameView from './RunningTheGameView'
import GmArtifactsView from './GmArtifactsView'
import TheUnnaturalView from './TheUnnaturalView'
import TheUnexplainedView from './TheUnexplainedView'
import ScenarioBillIntroView from './ScenarioBillIntroView'
import ScenarioBillSceneTwoView from './ScenarioBillSceneTwoView'
import ScenarioBillSceneThreeView from './ScenarioBillSceneThreeView'
import ScenarioPinfeathersIntroView from './ScenarioPinfeathersIntroView'
import ScenarioPinfeathersPartTwoView from './ScenarioPinfeathersPartTwoView'
import ScenarioPinfeathersPartThreeView from './ScenarioPinfeathersPartThreeView'
import ScenarioPinfeathersPartFourView from './ScenarioPinfeathersPartFourView'
import GuideToSourcebooksView from './GuideToSourcebooksView'
import IndexView from './IndexView'
import BackCoverView from './BackCoverView'
import { ChevronRight } from 'lucide-react'

export default function App() {
    const [showFaq, setShowFaq] = useState(false)
    const [showTour, setShowTour] = useState(false)
    const [showPartyRequest, setShowPartyRequest] = useState(false)
    const [isCreatingOp, setIsCreatingOp] = useState(false)
    const [customOperationTitle, setCustomOperationTitle] = useState('')
    const activeOp = {
        title: 'UNKNOWN ARMIES REFERENCE CODEX',
        location: 'SEC-2026-X',
    }
    const currentPage = 1
    const totalPages = 330

    const handleCreateNewOperation = () => {
        alert('Operation Initialized: ' + customOperationTitle)
        setIsCreatingOp(false)
    }

    return (
        <div
            id="ua-root-canvas"
            className="min-h-screen bg-[#F5F2E9] text-black font-sans antialiased pb-24 px-4 sm:px-6 md:px-8">
            {/* Decorative vertical outer page edges mimicking xerox book shadows */}
            <div
                id="ua-container"
                className="max-w-7xl mx-auto py-12 space-y-24 relative">
                {/* Immersive Book Frontispiece & Cover */}
                <BookCover />

                {/* Core Chapter Headers */}
                <Header />

                {/* Book Page Sequence in Exact Order as defined by the true TOC */}
                <TableOfContentsView />
                <OccultUndergroundView />
                <WitnessesView />
                <RumorsView />
                <StreetCampaignView />
                <ConceptionView />
                <CombatView />
                <MadnessView />
                <PlayingTheGameView />
                <GlobalOverviewView />
                <GlobalCampaignView />
                <MagickView />
                <RulesView />
                <AdeptsContinuedView />
                <AvatarsView />
                <CosmicOverviewView />
                <CosmicCampaignView />
                <AssumptionAscensionView />
                <DemonsView />
                <ArtifactsView />
                <GmOverviewView />
                <GmCampaignsView />
                <RunningTheGameView />
                <GmArtifactsView />
                <TheUnnaturalView />
                <TheUnexplainedView />
                <ScenarioBillIntroView />
                <ScenarioBillSceneTwoView />
                <ScenarioBillSceneThreeView />
                <ScenarioPinfeathersIntroView />
                <ScenarioPinfeathersPartTwoView />
                <ScenarioPinfeathersPartThreeView />
                <ScenarioPinfeathersPartFourView />
                <GuideToSourcebooksView />
                <IndexView />
                <BackCoverView />

                {/* Decorative global page marker */}
                <div
                    id="ua-footer-marker"
                    className="border-t-2 border-black pt-6 flex justify-between text-xs font-mono text-stone-500">
                    <span>UNKNOWN ARMIES REFERENCE CODEX * SEC-2026-X</span>
                    <span>STREETS DIVISION * INDEX COMPLETE</span>
                </div>
            </div>
        </div>
    )
}
