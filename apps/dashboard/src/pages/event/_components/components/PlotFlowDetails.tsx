import React from 'react'
import { BookOpen, Map, ShieldCheck, ArrowRight, Star } from 'lucide-react'

interface PlotItem {
    id: string
    stageName: string
    title: string
    sceneTarget: string
    category: string
    narrativeOverview: string
    loreFleshOut: string
    triggers: string[]
    mechanicalImpact: string
    difficultyRating: string
    rewardXP: number
}

export function PlotFlowDetails() {
    const plotBeats: PlotItem[] = [
        {
            id: 'inciting_incident',
            stageName: 'Inciting Incident',
            title: 'The Ticket Audit & Steam Leak',
            sceneTarget: 'scene_arrival_at_oakhaven',
            category: 'Phase 1: Ticket Verification',
            narrativeOverview:
                "Conductor Mercer performs his meticulous carriage rounds to audit passenger tickets. Suddenly, the train's central steam manifolds fracture, warning lights flash amber, and soot-clogged mists leak into the passenger coach cabins.",
            loreFleshOut:
                'The Lickskillet Express runs along high metallic suspension bridges. Mercer enforces absolute ticketing protocol to keep passengers organized, but the localized steam failure has let superheated gases bypass the safety valves. Mercer fears someone has purposefully rigged the pipes to trigger automated cargo emergency gates.',
            triggers: [
                "Completing the introduction dialogue sequence 'seq_elara_greeting' with Conductor Mercer.",
                'Inspecting the cracked steam pipes inside the Dining Car with an Arcana or Investigation check (DC 10).',
                "Engaging with the wealthy passengers regarding Madame Vanderbilt's cargo insurance policies.",
            ],
            mechanicalImpact:
                'Unlocks the coordinate paths leading to adjacent coach sectors. Grants the party a Gilded Ticket Puncher as a makeshift brass heavy tool, and allows access to resting seats in the Parlor Car.',
            difficultyRating: 'Low (Investigative)',
            rewardXP: 150,
        },
        {
            id: 'plot_point_1',
            stageName: 'Plot Point 1',
            title: 'The Smog Ambush & Derailment',
            sceneTarget: 'scene_journey_barrowmoors',
            category: 'Phase 2: Carriage Defenses',
            narrativeOverview:
                "Exactly 30 minutes before reaching the luxury spa resort, a terrifying amorphous smog beast wraps around the locomotive's boiler domes. The train buckles, couplers snap, and several passenger carriages derail into the muddy silt foothills.",
            loreFleshOut:
                'The swampy lowlands of the Lickskillet tracks are home to carbon parasites that feed on heavy steam exhausts. Drawn by the unvented hot boilers, these monsters have climbs the rooftops, cracking outer windowpanes. Passengers crawl through overturned compartments as lightning and a brutal rainstorm begin to hammer the ridge.',
            triggers: [
                'Leaving the safe zones of the dining saloon as couplers snap.',
                'Extinguishing the carriage gasline leaks using Dexterity/Strength checks (DC 11) to avoid steam burns.',
                'Locating the ruined tail carriage guard locker at coordinate Hex grid [1, -1].',
            ],
            mechanicalImpact:
                "Applies the 'Drenched' environmental status to all characters, which reduces friction but increases electric shock vulnerability from the failing dynamos. Triggers active trackside beast raids.",
            difficultyRating: 'Medium (Survival & Skirmish)',
            rewardXP: 250,
        },
        {
            id: 'midpoint',
            stageName: 'Midpoint',
            title: 'The Smuggling Logbook',
            sceneTarget: 'scene_journey_barrowmoors',
            category: 'Phase 3: The Luxury Betrayal',
            narrativeOverview:
                "Deep within the luggage compartment of the overturned Pullman cabin, the players pry open a heavy steel-reinforced trunk. Inside, they discover Conductor Mercer's secret manifest log detailing a massive high-society insurance conspiracy.",
            loreFleshOut:
                "The log reveals that Madame Vanderbilt paid rogue stokers to lock the steam release systems, ensuring a catastrophic boiler explosion. This sabotage would allow her to claim a multi-million dollar insurance payout for 'act of god' tempest damage, bypassing the spa resort's bankruptcy. The log has footprints trailing outward, indicating a stowaway escaped with the master carriage key.",
            triggers: [
                "Unlocking the Vanderbilt steel vanity trunk using Thieves' Tools (DC 12).",
                'Succeeding in a History or Society check (DC 13) to recognize the official rail seal on the smuggling papers.',
                'Matching the stolen cargo logs with the accounts of stoker Jake in the locomotive coal bin.',
            ],
            mechanicalImpact:
                "Adds the smuggling ledger to the party's quest files. Grants key coordination insights that lower ultimate Lickskillet border checks by confirming the railroad's guilt.",
            difficultyRating: 'Medium (Deductive Investigation)',
            rewardXP: 300,
        },
        {
            id: 'climax',
            stageName: 'Climax',
            title: 'Desperate Foot Trek',
            sceneTarget: 'scene_burial_chamber_climax',
            category: 'Phase 4: Storm Escape',
            narrativeOverview:
                'With the category-5 hurricane bearing down, the party leads the shivering survivors on foot across swampy train tracks. At the gates of Lickskillet, the coiling smog beast makes a final lunging attack, seeking to feed on the remaining boiler residues.',
            loreFleshOut:
                "Lickskillet's town hall represents the only secure storm shelter with thick stone walls. The smog entity is not a spirit of vengeance, but a wild storm parasite. Players have an ultimate moral dilemma: sacrifice Madame Vanderbilt's stolen jewelry stash to supercharge the town's copper grounding rod and banish the beast safely, or fight it in a direct bloodbath, risking passenger casualties as the wind picks up.",
            triggers: [
                'Opening the heavy metal mechanical gates of Lickskillet town hall.',
                'Surviving the ultimate skirmish against the coiling smog creature outside the shelter.',
                'Making the final moral choice via the action screen: sacrifice luxury gems or defend with steel.',
            ],
            mechanicalImpact:
                'Triggers the final campaign resolution. Sacrificing the jewelry safely anchors the electrical currents (+Fame & absolute passenger survival), while brute defense preserves the gold but inflicts severe casualty consequences.',
            difficultyRating: 'High (Combat & Moral Dilemma)',
            rewardXP: 500,
        },
    ]

    return (
        <div
            id="plot-flow-details-panel"
            className="border border-black p-6 rounded bg-stone-50/15 flex flex-col gap-6 w-full mt-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-black pb-4 gap-2">
                <div className="flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-indigo-800" />
                    <h3 className="font-serif text-lg font-black uppercase tracking-wide text-neutral-900">
                        Plot Flow
                    </h3>
                </div>
                <div className="flex items-center gap-2 font-mono text-[9px] text-indigo-800 bg-indigo-50 border border-indigo-200 px-2 py-1 rounded">
                    <span>
                        Schema Model: <b>Dynamic Campaign Matrix</b>
                    </span>
                </div>
            </div>

            <p className="font-sans text-xs text-neutral-600 leading-relaxed -mt-2">
                The complete sequence of chronological narrative milestones
                detailing story progression, train derailments, player
                objectives, passenger logs, and system triggers.
            </p>

            <div className="flex flex-col gap-8">
                {plotBeats.map((beat) => (
                    <div
                        key={beat.id}
                        id={`plot-beat-card-${beat.id}`}
                        className="border border-neutral-300 rounded bg-white shadow-sm overflow-hidden font-sans text-xs">
                        <div className="bg-neutral-900 text-[#F5F2E9] px-4 py-3 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                            <div>
                                <span className="font-mono text-[9px] uppercase text-neutral-450 font-bold block opacity-90">
                                    {beat.stageName} &bull; {beat.category}
                                </span>
                                <h4 className="font-serif font-black text-sm uppercase tracking-wide">
                                    {beat.title}
                                </h4>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="bg-white/10 text-white font-mono text-[9px] px-2.5 py-0.5 rounded border border-white/20">
                                    Difficulty:{' '}
                                    <b className="text-[#FFC107]">
                                        {beat.difficultyRating}
                                    </b>
                                </span>
                                <span className="bg-emerald-500/20 text-emerald-300 font-mono text-[9px] px-2 py-0.5 rounded border border-emerald-500/30 font-bold flex items-center gap-1">
                                    <Star className="w-2.5 h-2.5 fill-current" />
                                    +{beat.rewardXP} XP
                                </span>
                            </div>
                        </div>

                        <div className="p-5 flex flex-col lg:flex-row gap-6">
                            <div className="flex-1 flex flex-col gap-4">
                                <div>
                                    <span className="font-mono text-[8.5px] font-bold text-neutral-400 uppercase tracking-widest block mb-1">
                                        DRAMATIC NARRATIVE OVERVIEW
                                    </span>
                                    <p className="font-serif text-sm font-medium text-neutral-900 leading-relaxed italic">
                                        &ldquo;{beat.narrativeOverview}&rdquo;
                                    </p>
                                </div>

                                <div className="border-t border-neutral-100 pt-3">
                                    <span className="font-mono text-[8.5px] font-bold text-neutral-400 uppercase tracking-widest block mb-1">
                                        ELABORATE CAMPAIGN HISTORY & DETAILS
                                    </span>
                                    <p className="text-neutral-600 leading-relaxed text-[11px]">
                                        {beat.loreFleshOut}
                                    </p>
                                </div>
                            </div>

                            <div className="w-full lg:w-[320px] shrink-0 flex flex-col gap-4 border-t lg:border-t-0 lg:border-l border-neutral-200 pt-4 lg:pt-0 lg:pl-6 bg-neutral-50/40 p-4 rounded-lg">
                                <div>
                                    <span className="font-mono text-[8.5px] font-bold text-neutral-400 uppercase block mb-1">
                                        TARGET CAMPAIGN SCENE
                                    </span>
                                    <div className="bg-white border border-neutral-200 rounded p-2.5 flex items-center justify-between shadow-sm">
                                        <div className="flex items-center gap-1.5 font-mono text-[10px]">
                                            <Map className="w-3.5 h-3.5 text-indigo-700" />
                                            <span className="font-bold text-neutral-700">
                                                {beat.sceneTarget}
                                            </span>
                                        </div>
                                        <ArrowRight className="w-3 h-3 text-neutral-400" />
                                    </div>
                                </div>

                                <div>
                                    <span className="font-mono text-[8.5px] font-bold text-neutral-400 uppercase block mb-1 font-semibold">
                                        REQUIRED EXECUTION CRITERIA
                                    </span>
                                    <ul className="flex flex-col gap-1.5">
                                        {beat.triggers.map((trigger, i) => (
                                            <li
                                                key={i}
                                                className="flex gap-2 items-start text-neutral-600 text-[10.5px] leading-tight font-mono">
                                                <span className="text-indigo-700 font-bold shrink-0">
                                                    *
                                                </span>
                                                <span>{trigger}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="border-t border-neutral-200/80 pt-3 mt-1">
                                    <span className="font-mono text-[8.5px] font-bold text-neutral-400 uppercase block mb-1.5 flex items-center gap-1">
                                        <ShieldCheck className="w-3 h-3 text-emerald-700" />{' '}
                                        SYSTEM RESOLUTION EFFECTS:
                                    </span>
                                    <p className="text-neutral-700 text-[10.5px] font-mono leading-relaxed bg-[#FDFCF7] p-2.5 border border-amber-200/40 rounded italic shadow-sm">
                                        {beat.mechanicalImpact}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
