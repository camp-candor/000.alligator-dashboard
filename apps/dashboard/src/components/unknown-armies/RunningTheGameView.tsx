import React from 'react'

const SigilDicesAndLines = () => (
    <svg
        className="w-10 h-10 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <rect x="10" y="10" width="12" height="12" rx="1.5" />
        <rect x="18" y="18" width="12" height="12" rx="1.5" />
        <circle cx="16" cy="16" r="1.5" fill="currentColor" />
        <circle cx="24" cy="24" r="1.5" fill="currentColor" />
        <path d="M6,34 L34,6" strokeDasharray="2,2" />
    </svg>
)

const SigilSerratedHeart = () => (
    <svg
        className="w-10 h-10 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <path d="M12,14 C10,6 20,6 20,14 C20,6 30,6 28,14 C26,20 20,30 20,32 C20,30 14,20 12,14 Z" />
        <path d="M10,18 L30,18 M12,24 L28,24" />
    </svg>
)

const SigilTigerWake = () => (
    <svg
        className="w-10 h-10 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <path d="M10,12 L14,18 L18,12 L22,18 L26,12 L30,18" />
        <path d="M12,28 C12,28 16,34 20,34 C24,34 28,28 28,28" />
        <circle cx="15" cy="22" r="2" fill="currentColor" />
        <circle cx="25" cy="22" r="2" fill="currentColor" />
        <path d="M8,10 L32,10 M6,32 L34,32" strokeWidth="1" />
    </svg>
)

export default function RunningTheGameView() {
    return (
        <div
            id="ua-running-chapter"
            className="space-y-16 mt-24 border-t-8 border-black pt-20 bg-[#FAF8F5] p-6 md:p-12 relative select-text">
            {/* CHAPTER HEADER */}
            <div
                id="ua-running-cover"
                className="border-4 border-double border-black p-8 text-center bg-[#FCFBF8] space-y-6 select-text">
                <div className="flex justify-center space-x-6 opacity-75">
                    <SigilDicesAndLines />
                    <SigilSerratedHeart />
                    <SigilTigerWake />
                </div>

                <div className="space-y-3 py-4">
                    <span className="font-mono text-sm font-black tracking-[0.2em] text-stone-500 uppercase block">
                        CHAPTER NINETEEN
                    </span>
                    <h1 className="font-serif text-4xl md:text-5xl font-black text-black uppercase tracking-tight leading-none">
                        RUNNING THE GAME
                    </h1>
                    <p className="font-mono text-[10px] uppercase text-stone-500 tracking-widest mt-2">
                        GAMEMASTER FLUIDITY * SYSTEM MECHANICS * ENVIRONMENTAL
                        DRAG
                    </p>
                </div>
            </div>

            {/* INTRO */}
            <div
                id="ua-running-intro"
                className="space-y-6 max-w-4xl mx-auto font-serif text-sm text-stone-900 leading-relaxed text-justify">
                <h3 className="font-sans font-bold text-stone-900 uppercase tracking-wider text-xs border-b border-stone-300 pb-1">
                    NARRATION AND THE ART OF ENVIRONMENTAL DRAG
                </h3>
                <p className="first-letter:float-left first-letter:text-5xl first-letter:font-black first-letter:mr-2 first-letter:font-serif first-letter:text-black">
                    Running Unknown Armies requires a fast, flexible mind. The
                    rules are not a straightjacket, but a scaffolding. Your
                    primary job is narration: establishing the heavy, obsessive
                    atmosphere of the setting. Use descriptive details--the
                    smell of stale fryer grease, the high-pitched hum of a
                    flickering neon sign, the cold condensation on a cheap
                    bottle of beer. These elements ground the surreal events of
                    the game, making the horror and weirdness feel immediate and
                    visceral.
                </p>
                <p>
                    As the GM, you must manage the flow of information. Do not
                    hide clues behind boring, pass/fail skill rolls. If the
                    characters look in the right place and have a reasonable
                    skill, give them the clue! Use dice rolls for high-stress
                    situations, moments of conflict, or where failure carries
                    dramatic, interesting consequences. Below, we break down the
                    core mechanical engines of the game: skill checks, combat
                    pacing, car chases, magickal tilts, madness meters, and the
                    debilitating effects of chemical impairments.
                </p>
            </div>

            {/* SKILL CHECKS & FUZZY LOGIC */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto border-t border-black pt-12">
                <div className="space-y-4 font-serif text-xs text-stone-800 leading-relaxed text-justify">
                    <h3 className="font-mono text-[11px] font-black text-black uppercase tracking-wider border-b border-stone-300 pb-1">
                        FUZZY LOGIC SKILL CHECKS & LEVELS
                    </h3>
                    <p>
                        Unknown Armies uses a <strong>Fuzzy Logic</strong>{' '}
                        system to handle actions. Instead of a single pass/fail
                        boundary, rolls are evaluated based on the situation's
                        tension level:
                    </p>
                    <p>
                        <strong>Minor Checks:</strong> Under normal, low-stress
                        conditions, if your skill is equal to or higher than the
                        task difficulty, you succeed automatically without
                        rolling. Rolling is only required if you want to achieve
                        a "cherry" (critical success).
                    </p>
                    <p>
                        <strong>Significant Checks:</strong> Used under standard
                        stress or time limits. A roll equal to or under your
                        skill rating is a success; anything over is a failure.
                    </p>
                    <p>
                        <strong>Major Checks:</strong> High-stakes,
                        life-or-death situations. Success requires a roll under
                        your skill rating, and the GM may apply significant
                        negative shifts depending on the stress level.
                    </p>
                </div>

                <div className="space-y-4 font-serif text-xs text-stone-800 leading-relaxed text-justify md:border-l border-stone-300 md:pl-8">
                    <h3 className="font-mono text-[11px] font-black text-black uppercase tracking-wider border-b border-stone-300 pb-1">
                        EXCEPTIONAL SKILLS & MATCHED ROLLS
                    </h3>
                    <p>
                        <strong>Matched Success:</strong> Rolling double numbers
                        that are successful (e.g., 11, 22, 33 under a skill of
                        45). This represents a spectacular success, often
                        triggering special combat bonuses ("cherries") or
                        secondary benefits.
                    </p>
                    <p>
                        <strong>Matched Failure:</strong> Rolling double numbers
                        that fail (e.g., 55, 66, 77 over a skill of 45). This is
                        a critical failure, representing a catastrophic mishap,
                        immediate gun jams, or a severe, sudden psychological
                        shock.
                    </p>
                    <p>
                        <strong>The 01 and 100:</strong> A roll of 01 is always
                        an absolute, miraculous success. A roll of 100 (00) is a
                        legendary, world-shaking disaster.
                    </p>
                </div>
            </div>

            {/* COMBAT & CAR CHASES */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto border-t border-stone-300 pt-8">
                <div className="space-y-4 font-serif text-xs text-stone-800 leading-relaxed text-justify">
                    <h3 className="font-mono text-[11px] font-black text-black uppercase tracking-wider border-b border-stone-300 pb-1">
                        RUNNING COMBAT & WOUNDS
                    </h3>
                    <p>
                        Combat in Unknown Armies is fast, chaotic, and
                        terrifyingly lethal. When a fight breaks out, do not let
                        players sit back and calculate. Force rapid decisions.
                    </p>
                    <p>
                        <strong>Wound Points:</strong> Keep wound totals hidden
                        from the players. Tell them what it feels like:{' '}
                        <em>
                            "You feel a hot, tearing pain in your shoulder, and
                            your sleeve is rapidly soaking with blood,"
                        </em>{' '}
                        rather than <em>"You take 12 damage."</em> This
                        maintains high dramatic tension and prevents mechanical
                        optimization.
                    </p>
                    <p>
                        <strong>Injury Penalties:</strong> When a character is
                        reduced to under 20% of their total wounds, they suffer
                        a global -20% shift to all actions due to shock, blood
                        loss, and physical trauma.
                    </p>
                </div>

                <div className="space-y-4 font-serif text-xs text-stone-800 leading-relaxed text-justify md:border-l border-stone-300 md:pl-8">
                    <h3 className="font-mono text-[11px] font-black text-black uppercase tracking-wider border-b border-stone-300 pb-1">
                        RUNNING CAR CHASES & VECHICULAR CRASHES
                    </h3>
                    <p>
                        Car chases are not about tactical distances; they are
                        about raw nerves and mechanical drag. Structure a chase
                        as a series of **Tension Milestones**:
                    </p>
                    <p>
                        Each turn, the fleeing driver and pursuing driver make
                        matched Drive skill checks. The relative margin of
                        success increases or decreases the "Chase Gap" (measured
                        from 1 to 5).
                    </p>
                    <p>
                        If the pursuer reduces the Gap to 0, they can ram or
                        pit-maneuver the target. A failed Drive check during
                        high-speed maneuvers triggers a **Crash Check**.
                        Vehicles colliding at high speed inflict automatic,
                        massive hand-to-hand damage to all passengers, bypassing
                        standard armor ratings.
                    </p>
                </div>
            </div>

            {/* RUNNING MAGICK & TILTS */}
            <div className="border border-stone-400 bg-white p-6 md:p-8 space-y-6 max-w-5xl mx-auto">
                <h3 className="font-mono text-sm font-black text-black uppercase tracking-wider border-b border-stone-300 pb-2">
                    [ ARCANUM RUNTIME ] RUNNING MAGICK, SPELLS & TILTS
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-serif text-xs leading-relaxed text-justify text-stone-700">
                    <div>
                        <strong className="block font-sans text-[10px] text-stone-900 uppercase tracking-wider">
                            01 // CHARGE TRACKING
                        </strong>
                        <p className="mt-1">
                            GMs must strictly audit the gain and expenditure of
                            magickal charges. Minor, Significant, and Major
                            charges are hard-won assets. Auditing the taboos of
                            each school is crucial: if an adept breaks a taboo,
                            all accumulated charges are lost instantly.
                        </p>
                    </div>
                    <div>
                        <strong className="block font-sans text-[10px] text-stone-900 uppercase tracking-wider">
                            02 // THE TILT ENGINE
                        </strong>
                        <p className="mt-1">
                            When an adept casts a spell, they create a "Tilt"--a
                            localized distortion of physical or social reality.
                            Tilts disrupt the local environment, causing
                            physical compasses to spin, lights to flicker, or
                            nearby people to experience sudden, unexplained fits
                            of weeping or anger.
                        </p>
                    </div>
                    <div>
                        <strong className="block font-sans text-[10px] text-stone-900 uppercase tracking-wider">
                            03 // RITUAL INGREDIENTS
                        </strong>
                        <p className="mt-1">
                            Rituals require bizarre, highly specific ingredients
                            (e.g., dirt from a fresh grave, water used to clean
                            an instrument of execution). GMs should treat the
                            acquisition of these ingredients as modular
                            mini-quests, highlighting the dark and tedious
                            reality of occult operations.
                        </p>
                    </div>
                </div>
            </div>

            {/* MADNESS & THE SLEEPING TIGER */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto border-t border-stone-300 pt-8 font-serif text-xs text-stone-800 leading-relaxed text-justify">
                <div className="space-y-3">
                    <h4 className="font-mono text-[11px] font-black text-black uppercase tracking-wider border-b border-stone-200 pb-1">
                        THE SLEEPING TIGER OF MADNESS
                    </h4>
                    <p>
                        The human mind is a sleeping tiger. If you poke it too
                        many times, it wakes up and tears your life apart. In
                        Unknown Armies, madness is tracked across five distinct
                        stress meters: Violence, Unnatural, Helplessness,
                        Isolation, and Self.
                    </p>
                    <p>
                        <strong>The Tiger Wakes:</strong> When a character fails
                        a stress check, they experience an immediate panic
                        response: Fight, Flight, or Freeze.
                    </p>
                    <p>
                        <strong>Catastrophic Riots:</strong> If multiple
                        characters experience severe mental shocks
                        simultaneously, the resulting collective hysteria can
                        trigger a "psychic riot." The local reality tears
                        slightly, making physical objects heavy or causing
                        shadows to detach from walls.
                    </p>
                </div>

                <div className="space-y-3 md:border-l border-stone-300 md:pl-8">
                    <h4 className="font-mono text-[11px] font-black text-black uppercase tracking-wider border-b border-stone-200 pb-1">
                        CHEMICAL IMPAIRMENTS & TOXINS
                    </h4>
                    <p>
                        Characters will often seek solace or power in chemical
                        substances. The GM should enforce severe mechanical
                        shifts for substance use:
                    </p>
                    <p>
                        <strong>Alcohol:</strong> Dulls the mind. Provides a
                        temporary hardened notch against Helplessness and
                        Violence, but applies a -15% shift to all Speed and
                        Mind-based skill checks.
                    </p>
                    <p>
                        <strong>Uppers (Stimulants):</strong> Increases Speed
                        and focus. Grants +1 to initiative counts and a +10%
                        shift to alert actions, but forces a Helplessness check
                        once the drug wears off due to severe physical
                        exhaustion.
                    </p>
                    <p>
                        <strong>Downers (Sedatives):</strong> Calms panic.
                        Prevents panic responses, but applies a -20% shift to
                        all active combat rolls and Speed actions.
                    </p>
                    <p>
                        <strong>Psychedelics:</strong> Shatters boundaries.
                        Applies a -30% shift to all normal, mundane skill
                        checks, but increases Unnatural skill checks by +20% and
                        triggers terrifying, prophetic hallucinations.
                    </p>
                </div>
            </div>

            {/* PAGE FOOTER MARKER */}
            <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-6">
                CHAPTER NINETEEN * BOOK FOUR FOR THE GAMEMASTER VERBATIM COPY
            </div>
        </div>
    )
}
