import React from 'react'

const SigilMapBranches = () => (
    <svg
        className="w-10 h-10 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <path d="M20,6 L20,34 M20,20 L30,12 M20,20 L10,28 M10,28 L30,28" />
        <circle cx="20" cy="6" r="2.5" fill="currentColor" />
        <circle cx="30" cy="12" r="2.5" fill="currentColor" />
        <circle cx="10" cy="28" r="2.5" fill="currentColor" />
    </svg>
)

const SigilCrossedLines = () => (
    <svg
        className="w-10 h-10 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <path d="M8,8 L32,32 M32,8 L8,32" strokeDasharray="1,1" />
        <circle cx="20" cy="20" r="8" />
        <circle cx="20" cy="20" r="3" fill="currentColor" />
    </svg>
)

const SigilHourglass = () => (
    <svg
        className="w-10 h-10 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <path d="M12,10 L28,10 L28,14 L20,20 L12,24 L12,28 L28,28 M12,10 L12,14 L20,20 L28,24 L28,28 L12,28 Z" />
        <line x1="16" y1="26" x2="24" y2="26" />
        <circle cx="20" cy="14" r="1" fill="currentColor" />
    </svg>
)

export default function GmCampaignsView() {
    return (
        <div
            id="ua-gmcampaigns-chapter"
            className="space-y-16 mt-24 border-t-8 border-black pt-20 bg-[#FAF8F5] p-6 md:p-12 relative select-text">
            {/* CHAPTER HEADER */}
            <div
                id="ua-gmcampaigns-cover"
                className="border-4 border-double border-black p-8 text-center bg-[#FCFBF8] space-y-6 select-text">
                <div className="flex justify-center space-x-6 opacity-75">
                    <SigilMapBranches />
                    <SigilCrossedLines />
                    <SigilHourglass />
                </div>

                <div className="space-y-3 py-4">
                    <span className="font-mono text-sm font-black tracking-[0.2em] text-stone-500 uppercase block">
                        CHAPTER EIGHTEEN
                    </span>
                    <h1 className="font-serif text-4xl md:text-5xl font-black text-black uppercase tracking-tight leading-none">
                        GM CAMPAIGNS
                    </h1>
                    <p className="font-mono text-[10px] uppercase text-stone-500 tracking-widest mt-2">
                        NARRATIVE PLANNING * STRUCTURING Obsession AND
                        CONSEQUENCES
                    </p>
                </div>
            </div>

            {/* INTRO */}
            <div
                id="ua-gmcampaigns-intro"
                className="space-y-6 max-w-4xl mx-auto font-serif text-sm text-stone-900 leading-relaxed text-justify">
                <h3 className="font-sans font-bold text-stone-900 uppercase tracking-wider text-xs border-b border-stone-300 pb-1">
                    THE SHAPE OF STORIES IN THE UNDERGROUND
                </h3>
                <p className="first-letter:float-left first-letter:text-5xl first-letter:font-black first-letter:mr-2 first-letter:font-serif first-letter:text-black">
                    Unknown Armies campaigns are not about clearing dungeons or
                    saving the realm from dark lords. They are stories about
                    human beings who want things so badly they are willing to
                    shatter their own minds to get them. As the Gamemaster, your
                    role is not to write a script for them to follow, but to
                    build a loaded gun, place it in their hands, and watch where
                    they aim it.
                </p>
                <p>
                    A campaign is structured around momentum: the tension
                    between what the characters desire and the terrible price
                    they have to pay to maintain their progress. In this
                    chapter, we outline how to structure these arcs, how to
                    balance different play styles, and how to conclude your
                    campaign in a way that feels structurally complete and
                    emotionally devastating.
                </p>
            </div>

            {/* CAMPAIGN TYPES & PLAY STYLES */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto border-t border-black pt-12">
                <div className="space-y-4 font-serif text-xs text-stone-800 leading-relaxed text-justify">
                    <h3 className="font-mono text-[11px] font-black text-black uppercase tracking-wider border-b border-stone-300 pb-1">
                        CAMPAIGN TYPES: STREET, GLOBAL, COSMIC
                    </h3>
                    <p>
                        <strong>Street-Level:</strong> Campaigns focus on
                        localized fear, poverty, and survival. The characters
                        are clued-in mundanes or minor adepts trying to survive
                        local weirdness. The supernatural is terrifying,
                        unexplained, and close to home.
                    </p>
                    <p>
                        <strong>Global-Level:</strong> Campaigns focus on
                        cabals, dukes, and the struggle for power in the occult
                        underground. Characters have access to significant
                        magick, seek rare artifacts, and fight established
                        factions like TNI or the Sleepers.
                    </p>
                    <p>
                        <strong>Cosmic-Level:</strong> Campaigns focus on the
                        godwalkers, the Invisible Clergy, and the paradigm
                        reset. The characters are battling to define the very
                        nature of human reality, preparing to ascend as
                        archetypes or sabotage existing gods.
                    </p>
                </div>

                <div className="space-y-4 font-serif text-xs text-stone-800 leading-relaxed text-justify md:border-l border-stone-300 md:pl-8">
                    <h3 className="font-mono text-[11px] font-black text-black uppercase tracking-wider border-b border-stone-300 pb-1">
                        PLAY STYLES & ATMOSPHERICS
                    </h3>
                    <p>
                        <strong>Gritty Realism:</strong> Focuses heavily on
                        resource scarcity, wound recovery times, municipal
                        politics, and the direct, messy consequences of street
                        violence. Magick should feel rare, unstable, and deeply
                        unsettling.
                    </p>
                    <p>
                        <strong>Occult Noir:</strong> Emphasizes mysteries,
                        investigation, moral ambiguity, and deep atmospheric
                        dread. The characters spend their time chasing whispers,
                        trading secrets, and discovering that their worst
                        enemies are their own past choices.
                    </p>
                    <p>
                        <strong>High-Stakes Absurdity:</strong> Leans into the
                        surreal, transgressive, and black-comedy aspects of
                        Unknown Armies. Burger-flipping magick, cosmic goths,
                        and bizarre rituals are common, though the psychological
                        trauma and madness remain entirely real.
                    </p>
                </div>
            </div>

            {/* NARRATIVE STRUCTURES & THEMES */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto border-t border-stone-300 pt-8">
                <div className="space-y-4 font-serif text-xs text-stone-800 leading-relaxed text-justify">
                    <h3 className="font-mono text-[11px] font-black text-black uppercase tracking-wider border-b border-stone-300 pb-1">
                        NARRATIVE STRUCTURES (LINEAR, BRANCHING, SANDBOX)
                    </h3>
                    <p>
                        <strong>The Linear Track:</strong> Best for short,
                        tightly focused scenarios. The characters have a clear
                        goal (e.g., survive a siege or secure a specific book)
                        with an established sequence of clues or milestones.
                        While simple, it requires careful pacing to avoid
                        feeling like a railroad.
                    </p>
                    <p>
                        <strong>The Branching Web:</strong> A structured layout
                        of clues and leads. Each scene provides multiple paths
                        forward, allowing players to decide which thread to
                        pull. It offers the illusion of complete freedom while
                        maintaining an organized structure of key plot points.
                    </p>
                    <p>
                        <strong>The Sandbox Grid:</strong> The ultimate layout
                        for a long-term campaign. The GM maps out the key
                        cabals, their resources, and their active agendas. The
                        players are dropped into this landscape and are free to
                        interact, build alliances, or start wars. The narrative
                        emerges organically from their actions.
                    </p>
                </div>

                <div className="space-y-4 font-serif text-xs text-stone-800 leading-relaxed text-justify md:border-l border-stone-300 md:pl-8">
                    <h3 className="font-mono text-[11px] font-black text-black uppercase tracking-wider border-b border-stone-300 pb-1">
                        CORE THEMES: Obsession & CONSEQUENCES
                    </h3>
                    <p>
                        <strong>Obsession as Fuel:</strong> Every campaign
                        element must trace back to what the characters want. If
                        a plotline doesn't challenge, exploit, or reward a
                        character's obsession, it shouldn't exist in the
                        campaign. Obsession is the driving engine of action.
                    </p>
                    <p>
                        <strong>The Cost of Power:</strong> In the occult
                        underground, nothing is free. Every spell cast, every
                        artifact used, and every secret uncovered costs
                        something--usually a piece of the character's humanity,
                        relationships, or mental stability.
                    </p>
                    <p>
                        <strong>The Consensual Cage:</strong> Reality is what we
                        believe it is. The characters are fighting to break free
                        of a cage they have collectively built. The ultimate
                        tragedy is realizing that the prison guards are just
                        other human beings.
                    </p>
                </div>
            </div>

            {/* CONTENT, PLOTLINES & PIVOTAL EVENTS */}
            <div className="border border-stone-400 bg-white p-6 md:p-8 space-y-6 max-w-5xl mx-auto">
                <h3 className="font-mono text-sm font-black text-black uppercase tracking-wider border-b border-stone-300 pb-2">
                    [ NARRATIVE ENGINE ] DESIGNING PLOTLINES & PIVOTAL EVENTS
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-serif text-xs leading-relaxed text-justify text-stone-700">
                    <div>
                        <strong className="block font-sans text-[10px] text-stone-900 uppercase tracking-wider">
                            01 // THE TRIGGER EVENT
                        </strong>
                        <p className="mt-1">
                            Every plot begins with an anomaly: an event that
                            cannot be explained, a sudden power vacuum, or an
                            artifact that surfaces in the local market. This
                            trigger disrupts the status quo, forcing the cabal
                            and other factions to react immediately.
                        </p>
                    </div>
                    <div>
                        <strong className="block font-sans text-[10px] text-stone-900 uppercase tracking-wider">
                            02 // THE CLIMBING ACTION
                        </strong>
                        <p className="mt-1">
                            As the cabal investigates, they cross paths with
                            other actors. Agendas clash, resources are spent,
                            and the madness meter ticks upward. The GM should
                            introduce escalating complications, showing the
                            ripple effects of the players' initial choices.
                        </p>
                    </div>
                    <div>
                        <strong className="block font-sans text-[10px] text-stone-900 uppercase tracking-wider">
                            03 // THE PIVOTAL MOMENT
                        </strong>
                        <p className="mt-1">
                            A point of no return where the players must make a
                            definitive choice. There are no safe paths; every
                            option involves a profound sacrifice of safety,
                            morality, or sanity. This moment redefines the
                            characters and shapes the campaign's climax.
                        </p>
                    </div>
                </div>
            </div>

            {/* COPING WITH CHANGES & CONCLUDING THE CAMPAIGN */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto border-t border-stone-300 pt-8 font-serif text-xs text-stone-800 leading-relaxed text-justify">
                <div className="space-y-3">
                    <h4 className="font-mono text-[11px] font-black text-black uppercase tracking-wider">
                        COPING WITH PLAYER-DRIVEN CHANGES
                    </h4>
                    <p>
                        In Unknown Armies, players will derail your plans. They
                        will kill key GMCs, ignore your carefully laid clues,
                        and use bizarre magickal tactics to bypass obstacles.
                        This is not a failure; it is the goal of the game.
                    </p>
                    <p>
                        Do not force them back onto your track. Instead, apply
                        the <strong>Law of Consequences</strong>. If they kill a
                        Sleeper agent, how does the Sleeper network respond? If
                        they destroy an artifact, what supernatural ripple
                        sweeps through the city? The plot should adjust
                        dynamically, treating the players' actions as the
                        primary narrative fuel.
                    </p>
                </div>

                <div className="space-y-3 md:border-l border-stone-300 md:pl-8">
                    <h4 className="font-mono text-[11px] font-black text-black uppercase tracking-wider">
                        CONCLUDING THE CAMPAIGN: THE FINAL RESETS
                    </h4>
                    <p>
                        A satisfying campaign ending requires resolution of the
                        core obsessions. It should culminate in a final,
                        climactic confrontation where the stakes are absolute:
                        ascension, self-destruction, or a quiet, tragic return
                        to a normal life that no longer fits.
                    </p>
                    <p>
                        Whether they succeed or fail, the ending should
                        emphasize the human cost. Let the survivors count their
                        scars, look at what they have built, and ask themselves:{' '}
                        <em>Was it worth it?</em> The answer should always be a
                        beautiful, complex question mark.
                    </p>
                </div>
            </div>

            {/* PAGE FOOTER MARKER */}
            <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-6">
                CHAPTER EIGHTEEN * BOOK FOUR FOR THE GAMEMASTER VERBATIM COPY
            </div>
        </div>
    )
}
