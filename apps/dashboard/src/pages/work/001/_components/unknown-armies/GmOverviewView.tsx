import React from 'react'

// Chapter 17 Custom SVG Sigils for GM aesthetic
const SigilGMCrow = () => (
    <svg
        className="w-10 h-10 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <path d="M10,12 C10,12 16,6 20,6 C24,6 30,12 30,12 L20,24 Z" />
        <path d="M20,24 L20,34 L16,38 M20,34 L24,38" />
        <circle cx="20" cy="14" r="2.5" fill="currentColor" />
    </svg>
)

const SigilKeyholeRing = () => (
    <svg
        className="w-10 h-10 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <circle cx="20" cy="20" r="14" />
        <circle cx="20" cy="16" r="4" />
        <path d="M18,20 L22,20 L24,28 L16,28 Z" />
    </svg>
)

const SigilCrownShattered = () => (
    <svg
        className="w-10 h-10 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <path d="M8,26 L12,12 L18,20 L20,10 L22,20 L28,12 L32,26 Z" />
        <line x1="6" y1="28" x2="34" y2="28" />
        <line x1="14" y1="28" x2="11" y2="34" />
        <line x1="26" y1="28" x2="29" y2="34" />
    </svg>
)

const SigilSwordsCrossed = () => (
    <svg
        className="w-10 h-10 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <line x1="8" y1="32" x2="32" y2="8" />
        <line x1="32" y1="32" x2="8" y2="8" />
        <line x1="10" y1="30" x2="6" y2="34" />
        <line x1="30" y1="30" x2="34" y2="34" />
        <line x1="14" y1="18" x2="18" y2="14" strokeDasharray="1,1" />
    </svg>
)

// Character Stat Box Component to avoid repetitive code and keep files light & secure
interface CharacterProps {
    name: string
    sub: string
    quote?: string
    stats: {
        body: string
        speed: string
        mind: string
        soul: string
        wounds: string
    }
    skills: string[]
    madness?: {
        v: string // Violence
        u: string // Unnatural
        h: string // Helplessness
        i: string // Isolation
        s: string // Self
    }
    stimuli?: {
        rage?: string
        fear?: string
        noble?: string
    }
    possessions?: string[]
    notes?: string
}

const CharacterCard: React.FC<CharacterProps> = ({
    name,
    sub,
    quote,
    stats,
    skills,
    madness,
    stimuli,
    possessions,
    notes,
}) => (
    <div className="border-2 border-black bg-white p-6 relative shadow-md select-text flex flex-col justify-between space-y-4">
        <div>
            <div className="border-b border-stone-400 pb-2">
                <span className="font-mono text-[9px] tracking-widest text-stone-500 font-bold block">
                    GMC SYSTEM DOSSIER // SHEET
                </span>
                <h4 className="font-serif text-lg font-black tracking-tight text-black uppercase">
                    {name}
                </h4>
                <p className="font-mono text-[10px] uppercase text-stone-700 italic tracking-wider">
                    {sub}
                </p>
            </div>

            {quote && (
                <p className="font-serif text-xs text-stone-500 italic border-l-2 border-stone-300 pl-3 my-2 text-justify">
                    "{quote}"
                </p>
            )}

            {/* Stats Block */}
            <div className="grid grid-cols-5 gap-2 text-center py-2 bg-stone-100 border border-stone-300 font-mono text-[11px] font-bold text-black my-3">
                <div>
                    <span className="block text-[8px] text-stone-500 uppercase font-black">
                        BODY
                    </span>
                    <span>{stats.body}</span>
                </div>
                <div>
                    <span className="block text-[8px] text-stone-500 uppercase font-black">
                        SPEED
                    </span>
                    <span>{stats.speed}</span>
                </div>
                <div>
                    <span className="block text-[8px] text-stone-500 uppercase font-black">
                        MIND
                    </span>
                    <span>{stats.mind}</span>
                </div>
                <div>
                    <span className="block text-[8px] text-stone-500 uppercase font-black">
                        SOUL
                    </span>
                    <span>{stats.soul}</span>
                </div>
                <div className="border-l border-stone-300 bg-stone-200">
                    <span className="block text-[8px] text-stone-700 uppercase font-black">
                        WOUNDS
                    </span>
                    <span className="text-red-800 font-black">
                        {stats.wounds}
                    </span>
                </div>
            </div>

            {/* Skills */}
            <div className="space-y-1 my-2">
                <span className="font-mono text-[9px] font-bold text-stone-900 block uppercase">
                    [ KEY SKILLS ]
                </span>
                <p className="font-serif text-xs text-stone-800 leading-relaxed text-justify">
                    {skills.join(' * ')}
                </p>
            </div>

            {/* Madness Meter */}
            {madness && (
                <div className="border border-stone-300 p-2 bg-stone-50/50 rounded space-y-1 my-2">
                    <span className="font-mono text-[8px] font-bold text-stone-700 block uppercase">
                        MADNESS STRESS PROFILE:
                    </span>
                    <div className="grid grid-cols-5 gap-1 text-[9px] font-mono text-stone-800 text-center">
                        <div className="border border-stone-200 p-0.5">
                            V: {madness.v}
                        </div>
                        <div className="border border-stone-200 p-0.5">
                            U: {madness.u}
                        </div>
                        <div className="border border-stone-200 p-0.5">
                            H: {madness.h}
                        </div>
                        <div className="border border-stone-200 p-0.5">
                            I: {madness.i}
                        </div>
                        <div className="border border-stone-200 p-0.5">
                            S: {madness.s}
                        </div>
                    </div>
                </div>
            )}

            {/* Stimuli */}
            {stimuli && (stimuli.rage || stimuli.fear || stimuli.noble) && (
                <div className="space-y-1 my-2 font-serif text-xs text-stone-800 leading-relaxed">
                    <span className="font-mono text-[8px] font-bold text-stone-700 block uppercase">
                        STIMULI RESPONSES:
                    </span>
                    {stimuli.rage && (
                        <p>
                            <strong>Rage:</strong> {stimuli.rage}
                        </p>
                    )}
                    {stimuli.fear && (
                        <p>
                            <strong>Fear:</strong> {stimuli.fear}
                        </p>
                    )}
                    {stimuli.noble && (
                        <p>
                            <strong>Noble:</strong> {stimuli.noble}
                        </p>
                    )}
                </div>
            )}

            {/* Possessions */}
            {possessions && possessions.length > 0 && (
                <div className="border-t border-dotted border-stone-300 pt-2 mt-2">
                    <span className="font-mono text-[9px] font-black text-stone-800 block uppercase">
                        [ KEY POSSESSIONS ]
                    </span>
                    <p className="font-serif text-[11px] text-stone-700 leading-relaxed text-justify">
                        {possessions.join(' * ')}
                    </p>
                </div>
            )}
        </div>

        {/* Notes */}
        {notes && (
            <div className="border-t border-black pt-2 mt-2 bg-stone-50 p-2 border border-stone-200">
                <span className="font-mono text-[8px] font-bold text-stone-600 uppercase block">
                    CLERICAL OBSERVATIONS:
                </span>
                <p className="font-mono text-[10px] italic text-stone-700 leading-snug text-justify">
                    {notes}
                </p>
            </div>
        )}
    </div>
)

export default function GmOverviewView() {
    return (
        <div
            id="ua-gmoverview-chapter"
            className="space-y-16 mt-24 border-t-8 border-black pt-20 bg-[#FAF8F5] p-6 md:p-12 relative select-text">
            {/* ========================================================== */}
            {/* CHAPTER HEADER */}
            {/* ========================================================== */}
            <div
                id="ua-gmoverview-cover"
                className="border-4 border-double border-black p-8 text-center bg-[#FCFBF8] space-y-6 select-text">
                <div className="flex justify-center space-x-6 opacity-75">
                    <SigilGMCrow />
                    <SigilKeyholeRing />
                    <SigilCrownShattered />
                    <SigilSwordsCrossed />
                </div>

                <div className="space-y-3 py-4">
                    <span className="font-mono text-sm font-black tracking-[0.2em] text-stone-500 uppercase block">
                        BOOK FOUR: FOR THE GAMEMASTER
                    </span>
                    <h1 className="font-serif text-4xl md:text-5xl font-black text-black uppercase tracking-tight leading-none">
                        CHAPTER SEVENTEEN: GM OVERVIEW
                    </h1>
                    <p className="font-mono text-[10px] uppercase text-stone-500 tracking-widest mt-2">
                        THE OCCULT UNDERGROUND TOOL BOX // THE COMPREHENSIVE
                        FACTION ARCHIVES
                    </p>
                </div>
            </div>

            {/* ========================================================== */}
            {/* INTRODUCTION ESSAY */}
            {/* ========================================================== */}
            <div
                id="ua-gmoverview-intro"
                className="space-y-6 max-w-4xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-serif text-sm text-stone-900 leading-relaxed text-justify">
                    <div className="space-y-4">
                        <h3 className="font-sans font-bold text-stone-900 uppercase tracking-wider text-xs">
                            HERE IS THE OCCULT UNDERGROUND
                        </h3>
                        <p className="first-letter:float-left first-letter:text-5xl first-letter:font-black first-letter:mr-2 first-letter:font-serif first-letter:text-black">
                            Now you've seen the slow build, step by step,
                            through the initiatory mysteries of this roleplaying
                            game. Now we drop-kick the atmosphere and the
                            three-dollar words and get down to business. This is
                            your tool box. Here are your tools. It's that
                            simple.
                        </p>
                        <p>
                            The occult underground is intended to be a big grab
                            bag of characters and cabals for you to choose from.
                            You should take what you want, modify what you need,
                            and throw away the rest. The key is to make this
                            setting yours. Use these elements to build a living,
                            breathing landscape of fear, obsession, and raw
                            human agency.
                        </p>
                    </div>
                    <div className="space-y-4 md:border-l border-stone-300 md:pl-8">
                        <h3 className="font-sans font-bold text-stone-900 uppercase tracking-wider text-xs">
                            THE INVISIBLE CLERGY & THE AFTERLIFE
                        </h3>
                        <p>
                            Of the 333 available slots in the Invisible Clergy,
                            how many archetypes are active right now? Some say
                            almost all; others believe there are dozens of
                            vacant seats waiting for the right ambitious human
                            soul to ascend.
                        </p>
                        <p>
                            And what's up with the afterlife? What is the veil,
                            and who are the Cruel Ones? Are demons telling the
                            truth about this stuff? What happens to the souls
                            who don't become demons? We have no freaking clue,
                            and that is exactly how it should be. The mystery is
                            the fuel that drives the characters.
                        </p>
                        <div className="border-l-4 border-black pl-4 py-2 bg-stone-100 font-sans text-xs uppercase tracking-wider text-stone-700">
                            <strong>GM TOOLKIT:</strong> DO NOT PROVIDE EASY
                            ANSWERS. EXPLOIT THE BLANK SPACES IN THE FILES.
                        </div>
                    </div>
                </div>
            </div>

            {/* ========================================================== */}
            {/* LORE: THE COMTE DE SAINT-GERMAIN & THE HOUSE OF RENUNCIATION */}
            {/* ========================================================== */}
            <div className="space-y-12 max-w-5xl mx-auto border-t border-black pt-12">
                <h2 className="font-serif text-2xl font-black text-center text-black uppercase tracking-widest border-b border-black pb-2">
                    THE COSMIC ARCHETYPES & THE HOUSE OF RENUNCIATION
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-serif text-xs text-stone-800 leading-relaxed">
                    <div className="space-y-4 text-justify">
                        <h3 className="font-mono text-[11px] font-black text-black uppercase tracking-wider border-b border-stone-300 pb-1">
                            THE COMTE DE SAINT-GERMAIN
                        </h3>
                        <p>
                            In case you don't know, there really was (is?) a guy
                            named Saint-Germain. He was an 18th-century
                            adventurer, courtier, alchemist, and general-purpose
                            mystery man. In the world of Unknown Armies, he is
                            the First Man, the survivor who lived through the
                            previous cosmic paradigm and acts as the ultimate
                            witness to humanity's slow struggle.
                        </p>
                        <p>
                            He does not use magick; he does not need to. His
                            very presence is a anchoring force for human
                            reality. Some believe he is preparing for the final
                            paradigm reset, while others think he is simply a
                            tired observer who has seen too many civilizations
                            crumble into dust.
                        </p>
                    </div>

                    <div className="space-y-4 text-justify md:border-l border-stone-300 md:pl-8">
                        <h3 className="font-mono text-[11px] font-black text-black uppercase tracking-wider border-b border-stone-300 pb-1">
                            THE HOUSE OF RENUNCIATION & THE OTHERSIDE ROOM
                        </h3>
                        <p>
                            Among the most common dreams are dreams of houses,
                            and rooms within houses. Deep within the astral
                            architecture sits the House of Renunciation. It is a
                            place of profound crisis, where individuals are
                            brought when their old identities have collapsed
                            utterly under the weight of their obsession.
                        </p>
                        <p>
                            The House contains many Rooms, most notably the{' '}
                            <strong>Otherside Room</strong>. Its agenda is
                            absolute, radical transformation. It finds people
                            who are stuck in destructive loops and forces them
                            into a moment of pure, blinding choice.
                        </p>
                        <p>
                            <strong>Moment of Weakness & Test of Faith:</strong>{' '}
                            The transition within the Room requires a total
                            surrender of the ego. The person must renounce their
                            core obsession, or be consumed by it. Those who
                            emerge are changed forever, often becoming Agents
                            who hunt down other obsessives.
                        </p>
                    </div>
                </div>
            </div>

            {/* ========================================================== */}
            {/* CORE AGENT: LILI MORGAN */}
            {/* ========================================================== */}
            <div className="space-y-8 max-w-4xl mx-auto border-t border-stone-300 pt-8">
                <div className="bg-white border-2 border-black p-6 md:p-8 space-y-4">
                    <div className="border-b border-stone-400 pb-2 flex justify-between items-center font-mono text-xs font-bold text-black">
                        <span>COSMIC AGENT PROFILE</span>
                        <span>STATUS: ACTIVE UNDERGROUND</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-3 font-serif text-xs text-stone-800 leading-relaxed text-justify">
                            <h3 className="font-sans text-sm font-bold text-stone-900 uppercase">
                                LILI MORGAN, AGENT OF RENUNCIATION
                            </h3>
                            <p>
                                If someone opts to become an Agent of the Room,
                                she gains some unusual abilities, but she must
                                pay a terrible price. She no longer has a home
                                or a normal human identity; she belongs to the
                                Otherside Room, and must go where it directs
                                her.
                            </p>
                            <p>
                                Lili Morgan was once a normal woman who was
                                destroyed by grief. Now she is a chillingly calm
                                agent of absolute change. She specializes in
                                finding people on the brink of self-destruction
                                and dragging them into the Room.
                            </p>
                            <div className="space-y-1 border-l-2 border-purple-800 pl-3">
                                <span className="font-mono text-[10px] text-purple-900 block font-bold">
                                    SPECIAL ABILITIES:
                                </span>
                                <p>
                                    <strong>No Peace at the Gate:</strong> Lili
                                    is immune to any form of local mental wards
                                    or psychic defenses.
                                </p>
                                <p>
                                    <strong>Wicked Luck:</strong> Lili can force
                                    any target to reroll a successful action
                                    once per scene.
                                </p>
                                <p>
                                    <strong>The Chameleon Purse:</strong> Her
                                    purse always contains the exact minor item
                                    or key needed to bypass a physical obstacle.
                                </p>
                            </div>
                        </div>

                        <CharacterCard
                            name="Lili Morgan"
                            sub="Agent of the Otherside Room"
                            quote="You think you know what you want. Let me show you what you're willing to give up."
                            stats={{
                                body: '55',
                                speed: '65',
                                mind: '70',
                                soul: '80',
                                wounds: '55',
                            }}
                            skills={[
                                'Otherside Intuit 85%',
                                'Bypass Barriers 75%',
                                'Uncanny Persuasion 80%',
                                'Unnatural Lore 70%',
                                'Observe Vulnerabilities 90%',
                            ]}
                            madness={{
                                v: 'H4/F2',
                                u: 'H5/F1',
                                h: 'H4/F2',
                                i: 'H5/F0',
                                s: 'H5/F0',
                            }}
                            stimuli={{
                                rage: 'When someone refuses to acknowledge their own complicity in their ruin.',
                                fear: 'The scent of dry lavender (reminds her of her dead daughter).',
                                noble: 'Unconditionally protecting someone who has truly surrendered their ego.',
                            }}
                            possessions={[
                                'The Chameleon Purse',
                                'A silver key with no notches',
                                'A compact mirror that shows no reflection',
                            ]}
                            notes="Subject exhibits profound flat affect. Extremely dangerous to obsessives. Do not engage in philosophical debate."
                        />
                    </div>
                </div>
            </div>

            {/* ========================================================== */}
            {/* SECTIONS: THE SIX FACTIONS & THEIR MEMBERS */}
            {/* ========================================================== */}
            <div className="space-y-16 pt-12 border-t border-black">
                <div className="text-center max-w-xl mx-auto space-y-2">
                    <span className="font-mono text-[10px] font-bold text-stone-500 uppercase tracking-widest">
                        THE OCCULT FACTIONS * ARCHIVAL RECORDS
                    </span>
                    <h2 className="font-serif text-3xl font-black text-black uppercase">
                        THE CORE FACTIONS
                    </h2>
                </div>

                {/* 1. THE SLEEPERS */}
                <div className="border border-stone-400 bg-white p-6 md:p-8 space-y-6">
                    <div className="border-b border-stone-300 pb-3 flex justify-between items-center">
                        <h3 className="font-mono text-sm font-black text-black uppercase tracking-wider">
                            [ FACTION 01 ] THE SLEEPERS
                        </h3>
                        <span className="font-mono text-[9px] text-zinc-700 font-bold uppercase tracking-widest bg-zinc-50 px-2 py-0.5 border border-zinc-200">
                            STATUS: PRESERVATION DIVISION
                        </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-serif text-xs leading-relaxed text-justify">
                        <div>
                            <strong className="block font-sans text-[10px] text-stone-900 uppercase tracking-wider">
                                HISTORY
                            </strong>
                            <p className="mt-1 text-stone-700">
                                The Sleepers are the oldest and most extensive
                                cabal in the occult underground. Founded in the
                                late 19th century, their primary goal is
                                preservation: keeping the existence of magick
                                and the occult hidden from the general public.
                                They believe that if humanity at large becomes
                                aware of the underlying rules of reality, the
                                resulting chaos would destroy civilization
                                utterly.
                            </p>
                        </div>
                        <div>
                            <strong className="block font-sans text-[10px] text-stone-900 uppercase tracking-wider">
                                OPERATIONS
                            </strong>
                            <p className="mt-1 text-stone-700">
                                They operate as a loose network of cells. When
                                an adept or duke becomes too loud, the Sleepers
                                step in. For minor infractions, they use
                                gaslighting and social ruin. For major threats
                                to the secrecy of the underground, they deploy
                                extreme violence--quietly erasing the
                                transgressor from history.
                            </p>
                        </div>
                        <div>
                            <strong className="block font-sans text-[10px] text-stone-900 uppercase tracking-wider">
                                RESOURCES
                            </strong>
                            <p className="mt-1 text-stone-700">
                                Immoderate funding, high-level municipal
                                contacts, and specialized silencing rituals.
                                They have eyes in police departments, news
                                outlets, and municipal governments across the
                                globe, allowing them to redirect investigations
                                and bury evidence instantly.
                            </p>
                        </div>
                    </div>

                    {/* Members list */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-stone-200">
                        <CharacterCard
                            name="Cletus Crowe"
                            sub="Sleeper and Beat Cop"
                            quote="Move along, folks. Just a blown transformer. Nothing to see here."
                            stats={{
                                body: '70',
                                speed: '55',
                                mind: '60',
                                soul: '50',
                                wounds: '70',
                            }}
                            skills={[
                                'Law Enforcement 65%',
                                'Suppress Rumors 75%',
                                'Grapple 60%',
                                'Streetwise 70%',
                            ]}
                            possessions={[
                                'Police Cruiser',
                                'Standard Issue .38 Revolver',
                                'Sleeper Signal Transmitter',
                            ]}
                            notes="Crowe handles low-level urban anomalies. Reliable, unimaginative, and completely dedicated to the code of silence."
                        />
                        <CharacterCard
                            name="Angela Forsythe"
                            sub="Sleeper Analyst"
                            quote="A rumor is a virus. If you don't kill the patient zero, the whole town burns."
                            stats={{
                                body: '45',
                                speed: '50',
                                mind: '80',
                                soul: '65',
                                wounds: '45',
                            }}
                            skills={[
                                'Data Analysis 85%',
                                'Cliomancy 60%',
                                'Deception 70%',
                                'Network Intuit 75%',
                            ]}
                            possessions={[
                                'Secure Laptop',
                                'Custom Encryption Keys',
                                'A notebook bound in grey lead',
                            ]}
                            notes="Angela tracks probability spikes online. She is responsible for initiating cover-up procedures in the Midwest."
                        />
                        <CharacterCard
                            name="Daoud Mabsut"
                            sub="Bodyguard to Angela Forsythe"
                            quote="Talk to her again, and I'll break your fingers. It's that simple."
                            stats={{
                                body: '85',
                                speed: '70',
                                mind: '50',
                                soul: '45',
                                wounds: '85',
                            }}
                            skills={[
                                'Close Combat 80%',
                                'Intimidation 75%',
                                'Firearms 70%',
                                'Bodyguard Tactics 80%',
                            ]}
                            possessions={[
                                'Concealed Glock 19',
                                'Telescopic Baton',
                                'Heavy Kevlar Vest',
                            ]}
                            notes="Daoud is a silent, terrifying presence. He has no interest in magick, only in keeping Angela alive and secure."
                        />
                    </div>
                </div>

                {/* 2. THE NEW INQUISITION */}
                <div className="border border-stone-400 bg-white p-6 md:p-8 space-y-6">
                    <div className="border-b border-stone-300 pb-3 flex justify-between items-center">
                        <h3 className="font-mono text-sm font-black text-black uppercase tracking-wider">
                            [ FACTION 02 ] THE NEW INQUISITION (TNI)
                        </h3>
                        <span className="font-mono text-[9px] text-red-800 font-bold uppercase tracking-widest bg-red-50 px-2 py-0.5 border border-red-200">
                            STATUS: DOMINATION & WEALTH
                        </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-serif text-xs leading-relaxed text-justify">
                        <div>
                            <strong className="block font-sans text-[10px] text-stone-900 uppercase tracking-wider">
                                HISTORY
                            </strong>
                            <p className="mt-1 text-stone-700">
                                Founded by billionaire industrialist Alex Abel,
                                the New Inquisition is a highly centralized
                                corporate machine designed to weaponize the
                                occult underground. Abel realized that magick is
                                simply another resource--like oil or rare earth
                                metals--that can be bought, processed, and used
                                to consolidate absolute global power.
                            </p>
                        </div>
                        <div>
                            <strong className="block font-sans text-[10px] text-stone-900 uppercase tracking-wider">
                                OPERATIONS
                            </strong>
                            <p className="mt-1 text-stone-700">
                                TNI operates like a private intelligence firm.
                                They map out the locations of powerful
                                artifacts, track down isolated adepts, and force
                                them to work for TNI's corporate interests. They
                                use extreme corporate espionage and
                                state-of-the-art mercenary forces to take what
                                they want.
                            </p>
                        </div>
                        <div>
                            <strong className="block font-sans text-[10px] text-stone-900 uppercase tracking-wider">
                                RESOURCES
                            </strong>
                            <p className="mt-1 text-stone-700">
                                Virtually unlimited corporate funding,
                                cutting-edge private military gear, and a
                                collection of the world's most powerful
                                artifacts--including Alex Abel's personal vault
                                of consecrated occult relics.
                            </p>
                        </div>
                    </div>

                    {/* Members list */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-6 border-t border-stone-200">
                        <CharacterCard
                            name="Alex Abel"
                            sub="TNI Mastermind // Level A"
                            quote="Everything has a price, Mr. Smith. Even the laws of physics. Especially the laws of physics."
                            stats={{
                                body: '60',
                                speed: '55',
                                mind: '95',
                                soul: '85',
                                wounds: '60',
                            }}
                            skills={[
                                'Corporate Domination 95%',
                                'Occult Evaluation 90%',
                                'Intimidation 80%',
                                'Cliomancy 75%',
                            ]}
                            possessions={[
                                'Amulet of Retribution',
                                'Shield Against Assassins',
                                'The Tongue of Abrahim Elkhabba',
                            ]}
                            notes="Abel is the richest man in the underground. His personal relics render him immune to direct mystical assassinations."
                        />
                        <CharacterCard
                            name="Eponymous"
                            sub="Bodyguard to Alex Abel"
                            quote="My name does not matter. Your survival depends on keeping your distance."
                            stats={{
                                body: '80',
                                speed: '80',
                                mind: '60',
                                soul: '50',
                                wounds: '80',
                            }}
                            skills={[
                                'Hand-to-Hand Combat 90%',
                                'Tactical Fire 85%',
                                'Security Strategy 80%',
                                'Perception 75%',
                            ]}
                            possessions={[
                                'Tactical SMG',
                                'Heavy Ballistic Armor',
                                "Earpiece tied to Abel's secure terminal",
                            ]}
                            notes="Eponymous is an absolute professional. He has foiled twelve assassination attempts on Abel's life without blinking."
                        />
                        <CharacterCard
                            name="Violet McIntyre"
                            sub="TNI Warbuck // Level C"
                            quote="We don't need to understand your magick, kid. We just need to know which box it fits in."
                            stats={{
                                body: '50',
                                speed: '60',
                                mind: '75',
                                soul: '60',
                                wounds: '50',
                            }}
                            skills={[
                                'Corporate Extraction 80%',
                                'Artifact Appraisal 75%',
                                'Bureaucracy 70%',
                                'Negotiation 80%',
                            ]}
                            possessions={[
                                'Custom briefcase with lead lining',
                                'Occult Scanner',
                                'TNI Gold Card',
                            ]}
                            notes="Violet is the operational lead for field acquisitions. She is cold, efficient, and deeply ambitious."
                        />
                        <CharacterCard
                            name="Cage"
                            sub="TNI's Meat on the Street"
                            quote="Mr. Abel says you need to leave. I'm here to help you pack."
                            stats={{
                                body: '85',
                                speed: '60',
                                mind: '45',
                                soul: '40',
                                wounds: '85',
                            }}
                            skills={[
                                'Close Combat 85%',
                                'Intimidation 80%',
                                'Firearms 65%',
                                'Athletics 70%',
                            ]}
                            possessions={[
                                'Concealed Glock 17',
                                'Heavy brass knuckles',
                                'Custom earpiece tied to TNI command',
                            ]}
                            notes="Cage is Abel's primary street-level muscle. An imposing force of mechanical violence, completely loyal to the pay and the plan."
                        />
                    </div>
                </div>

                {/* 3. THE SECT OF THE NAKED GODDESS */}
                <div className="border border-stone-400 bg-white p-6 md:p-8 space-y-6">
                    <div className="border-b border-stone-300 pb-3 flex justify-between items-center">
                        <h3 className="font-mono text-sm font-black text-black uppercase tracking-wider">
                            [ FACTION 03 ] THE SECT OF THE NAKED GODDESS
                        </h3>
                        <span className="font-mono text-[9px] text-pink-800 font-bold uppercase tracking-widest bg-pink-50 px-2 py-0.5 border border-pink-200">
                            STATUS: REVELATION & ECSTASY
                        </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-serif text-xs leading-relaxed text-justify">
                        <div>
                            <strong className="block font-sans text-[10px] text-stone-900 uppercase tracking-wider">
                                HISTORY
                            </strong>
                            <p className="mt-1 text-stone-700">
                                The Sect is built around the ascension of a
                                former adult film star who became the Naked
                                Goddess, the archetype of absolute, unashamed
                                physical liberation. They believe that physical
                                ecstasy and complete sensory breakdown are the
                                only paths to spiritual truth, rejecting the
                                prudish restrictions of standard religions.
                            </p>
                        </div>
                        <div>
                            <strong className="block font-sans text-[10px] text-stone-900 uppercase tracking-wider">
                                OPERATIONS
                            </strong>
                            <p className="mt-1 text-stone-700">
                                They operate secret, underground clubs and
                                sensory temples. They use specialized,
                                drug-infused rituals and hyper-sexualized
                                performances to break down the egos of their
                                initiates, turning them into fanatic disciples
                                of physical liberation.
                            </p>
                        </div>
                        <div>
                            <strong className="block font-sans text-[10px] text-stone-900 uppercase tracking-wider">
                                RESOURCES
                            </strong>
                            <p className="mt-1 text-stone-700">
                                Exclusive nightclubs, high-density networks of
                                wealthy patrons, and powerful, mind-altering
                                chemical potions that induce fits of absolute
                                religious ecstasy in spectators.
                            </p>
                        </div>
                    </div>

                    {/* Members list */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-6 border-t border-stone-200">
                        <CharacterCard
                            name="Daphnee Lee"
                            sub="Imperatrix of the Sect"
                            quote="Let the clothes slide off, darling. Let the shame go with them."
                            stats={{
                                body: '50',
                                speed: '60',
                                mind: '70',
                                soul: '90',
                                wounds: '50',
                            }}
                            skills={[
                                'Sect Leadership 90%',
                                'Erotic Enchantment 85%',
                                'Perform Ecstasy 80%',
                                'Intuition 75%',
                            ]}
                            possessions={[
                                'Stole of the Rose',
                                'Golden Chalice',
                                'Lotus Oil Spray',
                            ]}
                            notes="Daphnee is a mesmerizing figure who commands absolute devotion from her circle of followers."
                        />
                        <CharacterCard
                            name="Hiram Ganz"
                            sub="Sect Guardian"
                            quote="Do not touch the Imperatrix. She belongs to the Goddess."
                            stats={{
                                body: '75',
                                speed: '65',
                                mind: '55',
                                soul: '60',
                                wounds: '75',
                            }}
                            skills={[
                                'Defend 80%',
                                'Intimidation 70%',
                                'Brawl 75%',
                                'Perception 65%',
                            ]}
                            possessions={[
                                'Ceremonial Silver Dagger',
                                'Leather Bindings',
                                'Vials of Poppy Extract',
                            ]}
                            notes="Hiram Ganz acts as the quiet guardian of the inner temple. Coldly alert and fiercely protective."
                        />
                        <CharacterCard
                            name="Lucius Garcia"
                            sub="Sect Recruiter"
                            quote="You look tired of the rat race. Let me take you somewhere warm."
                            stats={{
                                body: '55',
                                speed: '70',
                                mind: '65',
                                soul: '75',
                                wounds: '55',
                            }}
                            skills={[
                                'Seduction 85%',
                                'Fast Talk 80%',
                                'Streetwise 70%',
                                'Empathy 75%',
                            ]}
                            possessions={[
                                'Sleek Designer Suit',
                                'VIP Club Passes',
                                'A silver pocketbook of contacts',
                            ]}
                            notes="Lucius targets the wealthy and disillusioned, drawing them into the Sect's lucrative inner circles."
                        />
                        <CharacterCard
                            name="Andrea Deutch"
                            sub="Priestess of the Temple"
                            quote="The Goddess does not speak in words. She speaks in the heat of the skin."
                            stats={{
                                body: '45',
                                speed: '55',
                                mind: '70',
                                soul: '85',
                                wounds: '45',
                            }}
                            skills={[
                                'Ritual Consecration 80%',
                                'Apothecary 75%',
                                'Sensory Deprivation 70%',
                                'Intuition 80%',
                            ]}
                            possessions={[
                                'Incense of the Naked Soul',
                                'Stained Glass Lamp',
                                'Silver Basin',
                            ]}
                            notes="Andrea prepares the candidates for the high-level sensory rituals. Highly devoted."
                        />
                        <CharacterCard
                            name="Chloe Green"
                            sub="Acolyte of the Sect"
                            quote="I was nothing before Daphnee touched me. Now I can see the stars."
                            stats={{
                                body: '50',
                                speed: '65',
                                mind: '50',
                                soul: '70',
                                wounds: '50',
                            }}
                            skills={[
                                'Temple Dance 75%',
                                'Stealth 65%',
                                'Perform 70%',
                                "Lover's Touch 60%",
                            ]}
                            possessions={[
                                'Silk Scarf of the Goddess',
                                'Sect Emblem',
                                'A handful of dried poppies',
                            ]}
                            notes="Chloe is a young initiate who has given up her family and career to serve the temple."
                        />
                    </div>
                </div>

                {/* 4. MAK ATTAX */}
                <div className="border border-stone-400 bg-white p-6 md:p-8 space-y-6">
                    <div className="border-b border-stone-300 pb-3 flex justify-between items-center">
                        <h3 className="font-mono text-sm font-black text-black uppercase tracking-wider">
                            [ FACTION 04 ] MAK ATTAX
                        </h3>
                        <span className="font-mono text-[9px] text-amber-800 font-bold uppercase tracking-widest bg-amber-50 px-2 py-0.5 border border-amber-200">
                            STATUS: CLANDESTINE LIBERATION
                        </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-serif text-xs leading-relaxed text-justify">
                        <div>
                            <strong className="block font-sans text-[10px] text-stone-900 uppercase tracking-wider">
                                HISTORY
                            </strong>
                            <p className="mt-1 text-stone-700">
                                Mak Attax is a decentralized, rebel faction of
                                fast-food workers and street adepts. They
                                believe that the big corporate players are
                                trapping humanity's potential in a prison of
                                mundane routine. Their signature methodology is
                                "Burger-Flipping Magick"--using localized,
                                low-level food chains to spread minor protective
                                blessings and wake-up spells to the working
                                class.
                            </p>
                        </div>
                        <div>
                            <strong className="block font-sans text-[10px] text-stone-900 uppercase tracking-wider">
                                OPERATIONS
                            </strong>
                            <p className="mt-1 text-stone-700">
                                They operate out of standard franchise fast-food
                                locations. By slipping custom-prepared, ritually
                                consecrated herbs and ingredients into the
                                standard burgers and shakes, they perform
                                mass-scale micro-blessings that subtly disrupt
                                the corporate control grids of the Sleepers.
                            </p>
                        </div>
                        <div>
                            <strong className="block font-sans text-[10px] text-stone-900 uppercase tracking-wider">
                                RESOURCES
                            </strong>
                            <p className="mt-1 text-stone-700">
                                A massive network of underpaid retail employees,
                                kitchen grease formulas, and localized "Ketchup
                                Sigils" that redirect bad luck away from the
                                patrons.
                            </p>
                        </div>
                    </div>

                    {/* Members list */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-stone-200">
                        <CharacterCard
                            name="Derek Jackson"
                            sub="Hidden Master of Mak Attax"
                            quote="Would you like fries with that revolution?"
                            stats={{
                                body: '55',
                                speed: '65',
                                mind: '80',
                                soul: '75',
                                wounds: '55',
                            }}
                            skills={[
                                'Franchise Subversion 85%',
                                'Kitchen Alchymy 80%',
                                'Fast Talk 70%',
                                'Organize 75%',
                            ]}
                            possessions={[
                                'Golden Spatula of Blessing',
                                'Recipe Notebook',
                                'Mak Attax Apron',
                            ]}
                            notes="Derek coordinates the regional kitchen cells. He is highly intelligent and completely unassuming."
                        />
                        <CharacterCard
                            name="Harvey Duopolous"
                            sub="Burger-Flipped Adept"
                            quote="The grease has its own language, man. It tells you who's coming."
                            stats={{
                                body: '60',
                                speed: '60',
                                mind: '50',
                                soul: '80',
                                wounds: '60',
                            }}
                            skills={[
                                'Grease Scrying 80%',
                                'Brawl 65%',
                                'Short Order Cook 75%',
                                'Sleight of Hand 70%',
                            ]}
                            possessions={[
                                'Stained spatula',
                                'Pouch of consecrated salt',
                                'Deep-fryer thermometer',
                            ]}
                            notes="Harvey can read the patterns in deep-fryer grease to divine future threats with terrifying accuracy."
                        />
                        <CharacterCard
                            name="Monica Barberry"
                            sub="Manager and Mak Attaxer"
                            quote="Clean the tables, count the till, and keep the sigils fresh under the register."
                            stats={{
                                body: '50',
                                speed: '55',
                                mind: '70',
                                soul: '65',
                                wounds: '50',
                            }}
                            skills={[
                                'Store Administration 75%',
                                'Sigil Hiding 80%',
                                'Customer Deception 70%',
                                'Accounting 65%',
                            ]}
                            possessions={[
                                'Store Keys',
                                'Log book with hidden sigils',
                                'Roll of receipt tape with watermarks',
                            ]}
                            notes="Monica ensures the physical safety of the kitchen cell, using standard corporate logic to baffle auditors."
                        />
                    </div>
                </div>

                {/* 5. THE GLOBAL LIBERATION SOCIETY */}
                <div className="border border-stone-400 bg-white p-6 md:p-8 space-y-6">
                    <div className="border-b border-stone-300 pb-3 flex justify-between items-center">
                        <h3 className="font-mono text-sm font-black text-black uppercase tracking-wider">
                            [ FACTION 05 ] THE GLOBAL LIBERATION SOCIETY (GLS)
                        </h3>
                        <span className="font-mono text-[9px] text-blue-800 font-bold uppercase tracking-widest bg-blue-50 px-2 py-0.5 border border-blue-200">
                            STATUS: REBELLIOUS ANARCHY
                        </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-serif text-xs leading-relaxed text-justify">
                        <div>
                            <strong className="block font-sans text-[10px] text-stone-900 uppercase tracking-wider">
                                HISTORY
                            </strong>
                            <p className="mt-1 text-stone-700">
                                The GLS is a militant, anti-authoritarian cabal
                                dedicated to throwing down the Invisible Clergy
                                and revealing the truth of magick to the world.
                                They believe that every human has the inherent
                                right to shape reality, and they view the
                                Sleepers and TNI as tyrannical jailers who must
                                be destroyed.
                            </p>
                        </div>
                        <div>
                            <strong className="block font-sans text-[10px] text-stone-900 uppercase tracking-wider">
                                OPERATIONS
                            </strong>
                            <p className="mt-1 text-stone-700">
                                They launch daring, asymmetric attacks on
                                Sleeper vaults and corporate laboratories. They
                                use specialized, highly public acts of "magickal
                                terror"--such as making buildings float or
                                causing rain to fall upwards--to crack the
                                public's perception of normalcy.
                            </p>
                        </div>
                        <div>
                            <strong className="block font-sans text-[10px] text-stone-900 uppercase tracking-wider">
                                RESOURCES
                            </strong>
                            <p className="mt-1 text-stone-700">
                                Improvised explosive sigils, stolen ritual
                                archives, and a network of fanatical street
                                activists who are willing to sacrifice their
                                lives for the cause of absolute human freedom.
                            </p>
                        </div>
                    </div>

                    {/* Members list */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-stone-200">
                        <CharacterCard
                            name="Randy Douglas"
                            sub="President for Life of the GLS"
                            quote="The Clergy are just squatter gods. It's time to evict them."
                            stats={{
                                body: '65',
                                speed: '60',
                                mind: '75',
                                soul: '80',
                                wounds: '65',
                            }}
                            skills={[
                                'Militant Oratory 90%',
                                'Tactical Planning 80%',
                                'Demolitions 75%',
                                'Occult History 70%',
                            ]}
                            possessions={[
                                'Bullhorn',
                                'Improvised Explosive Runes',
                                'Map of Sleeper vaults',
                            ]}
                            notes="Randy is a charismatic, paranoid fanatic. He is completely convinced of his own historic mission."
                        />
                        <CharacterCard
                            name="Darla Cooper"
                            sub="GLS Captain // Master Trainer"
                            quote="Keep your head down, light the fuse, and remember: reality is a consensus we can break."
                            stats={{
                                body: '70',
                                speed: '70',
                                mind: '65',
                                soul: '60',
                                wounds: '70',
                            }}
                            skills={[
                                'Tactical Combat 85%',
                                'Physical Training 80%',
                                'Sigil Placement 75%',
                                'Intimidation 70%',
                            ]}
                            possessions={[
                                'Custom combat knife',
                                'Thermite sigil chalk',
                                'Sleeper tracker device',
                            ]}
                            notes="Darla handles the physical conditioning and tactical drilling of new recruits. Highly dangerous."
                        />
                        <CharacterCard
                            name="Michael Hauser"
                            sub="GLS Field Agent"
                            quote="They told me I was crazy. Now I'm going to show them what crazy can do."
                            stats={{
                                body: '60',
                                speed: '65',
                                mind: '55',
                                soul: '70',
                                wounds: '60',
                            }}
                            skills={[
                                'Urban Infiltration 80%',
                                'Improvised Weapons 75%',
                                'Athletics 70%',
                                'Stealth 75%',
                            ]}
                            possessions={[
                                'Spray paint canisters',
                                'Pocket tools',
                                'Laminated GLS manifesto',
                            ]}
                            notes="Michael is a reckless frontline operative. He specializes in tagging municipal structures with disruptive sigils."
                        />
                    </div>
                </div>

                {/* 6. THE ORDER OF ST. CECIL */}
                <div className="border border-stone-400 bg-white p-6 md:p-8 space-y-6">
                    <div className="border-b border-stone-300 pb-3 flex justify-between items-center">
                        <h3 className="font-mono text-sm font-black text-black uppercase tracking-wider">
                            [ FACTION 06 ] THE ORDER OF ST. CECIL
                        </h3>
                        <span className="font-mono text-[9px] text-amber-900 font-bold uppercase tracking-widest bg-amber-50 px-2 py-0.5 border border-amber-200">
                            STATUS: HOLY DEFENSE
                        </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-serif text-xs leading-relaxed text-justify">
                        <div>
                            <strong className="block font-sans text-[10px] text-stone-900 uppercase tracking-wider">
                                HISTORY
                            </strong>
                            <p className="mt-1 text-stone-700">
                                A secretive, monastic order within the Catholic
                                Church, the Order of St. Cecil dedicates itself
                                to defending humanity against the worst
                                supernatural incursions--specifically demonic
                                possession and transgressive curses. They
                                operate under absolute papal secrecy, completely
                                separate from standard diocesan hierarchies.
                            </p>
                        </div>
                        <div>
                            <strong className="block font-sans text-[10px] text-stone-900 uppercase tracking-wider">
                                OPERATIONS
                            </strong>
                            <p className="mt-1 text-stone-700">
                                They handle cases of extreme demonic activity.
                                Their agents--usually highly trained Jesuit
                                priests and lay specialists--travel to affected
                                sites to perform specialized, agonizing
                                exorcisms and construct permanent divine warding
                                barriers.
                            </p>
                        </div>
                        <div>
                            <strong className="block font-sans text-[10px] text-stone-900 uppercase tracking-wider">
                                RESOURCES
                            </strong>
                            <p className="mt-1 text-stone-700">
                                Vatican archival clearance, consecrated relics
                                of saints, and a collection of ancient,
                                leather-bound demonological grimoires detailing
                                the true names of the Seventh House parasites.
                            </p>
                        </div>
                    </div>

                    {/* Members list */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-stone-200 max-w-4xl mx-auto">
                        <div className="bg-stone-50 p-4 border border-stone-300 font-serif text-xs text-stone-800 space-y-3">
                            <span className="font-mono text-[9px] text-stone-500 font-bold block">
                                ORDER RECORD CASES:
                            </span>
                            <p>
                                <strong>Hauntings:</strong> Resolved the 1994
                                Chicago Rectory haunting, discovering a buried
                                skeleton of an 18th-century murderer who had
                                been ritually bound to the hearth.
                            </p>
                            <p>
                                <strong>Incarnations:</strong> Thwarted three
                                attempts by local cultists to house a Demon of
                                the Fifth House inside the body of an innocent
                                child artist.
                            </p>
                        </div>
                        <CharacterCard
                            name="Father Jose Carrillo"
                            sub="Cecilite Exorcist"
                            quote="In the name of the Father, and of the Son, and of the Holy Spirit... get out of her."
                            stats={{
                                body: '50',
                                speed: '50',
                                mind: '80',
                                soul: '85',
                                wounds: '50',
                            }}
                            skills={[
                                'Theological Exorcism 90%',
                                'Demonology Lore 85%',
                                'Resolve 80%',
                                'Empathy 75%',
                            ]}
                            possessions={[
                                'Consecrated Silver Crucifix',
                                'Holy Water',
                                'Vatican Clearance Documents',
                            ]}
                            notes="Father Jose is a veteran of forty-two successful exorcisms. He bears physical and mental scars from his battles."
                        />
                    </div>
                </div>

                {/* 7. SATAN'S CHOSEN TEMPLE */}
                <div className="border border-stone-400 bg-white p-6 md:p-8 space-y-6">
                    <div className="border-b border-stone-300 pb-3 flex justify-between items-center">
                        <h3 className="font-mono text-sm font-black text-black uppercase tracking-wider">
                            [ FACTION 07 ] SATAN'S CHOSEN TEMPLE (SCT)
                        </h3>
                        <span className="font-mono text-[9px] text-purple-900 font-bold uppercase tracking-widest bg-purple-50 px-2 py-0.5 border border-purple-200">
                            STATUS: AMATEUR OBSESSION
                        </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-serif text-xs leading-relaxed text-justify">
                        <div>
                            <strong className="block font-sans text-[10px] text-stone-900 uppercase tracking-wider">
                                HISTORY
                            </strong>
                            <p className="mt-1 text-stone-700">
                                Satan's Chosen Temple is a highly dramatic,
                                mostly amateur cult of self-styled "Satanists"
                                and goth teenagers. They have almost no
                                understanding of the true occult underground or
                                the real mechanics of magick, relying instead on
                                horror movie tropes and heavy metal aesthetics.
                            </p>
                        </div>
                        <div>
                            <strong className="block font-sans text-[10px] text-stone-900 uppercase tracking-wider">
                                OPERATIONS
                            </strong>
                            <p className="mt-1 text-stone-700">
                                They meet in abandoned basements and graveyard
                                clearings, performing mock sacrifices and
                                chanting dog-latin prayers. However, they are a
                                threat because their obsessive, highly emotional
                                play-acting can occasionally trigger a real,
                                accidental transgressive ripple.
                            </p>
                        </div>
                        <div>
                            <strong className="block font-sans text-[10px] text-stone-900 uppercase tracking-wider">
                                RESOURCES
                            </strong>
                            <p className="mt-1 text-stone-700">
                                Stolen altar candles, plastic skull goblets, and
                                an collection of self-published goth-zine
                                manuals detailing "forbidden black rituals" that
                                are actually translated cooking recipes.
                            </p>
                        </div>
                    </div>

                    {/* Members list */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-stone-200">
                        <CharacterCard
                            name="Rebecca DeGhoule"
                            sub="SCT leader // High Priestess"
                            quote="Behold! The blood of the innocent shall quench our dark thirst!"
                            stats={{
                                body: '45',
                                speed: '55',
                                mind: '60',
                                soul: '50',
                                wounds: '45',
                            }}
                            skills={[
                                'Dramatic Performance 85%',
                                'Goth Subculture 80%',
                                'Fast Talk 65%',
                                'Sewing 70%',
                            ]}
                            possessions={[
                                'Velvet Hooded Robe',
                                'Stolen Church Candelabra',
                                'Folder of black-ink poetry',
                            ]}
                            notes="Rebecca is a suburban teenager who legally changed her name. Completely oblivious to real magick, but highly dedicated."
                        />
                        <CharacterCard
                            name="T. Joe Walters"
                            sub="Satanist Wannabe"
                            quote="I'm totally ready to sell my soul, man. I just need a guitar that shreds."
                            stats={{
                                body: '55',
                                speed: '50',
                                mind: '45',
                                soul: '40',
                                wounds: '55',
                            }}
                            skills={[
                                'Guitar 65%',
                                'Heavy Metal Lore 70%',
                                'Brawl 55%',
                                'Intimidation 50%',
                            ]}
                            possessions={[
                                'Flying V Guitar',
                                'Leather jacket with studs',
                                'Pouch of cheap weed',
                            ]}
                            notes="T. Joe believes that real demons will help him pass his algebra tests and become a rock god. harmless but foolish."
                        />
                        <CharacterCard
                            name="Josie Reed"
                            sub="Satanist Hanger-On"
                            quote="Rebecca is so cool. I'm just here for the eyeliner tips."
                            stats={{
                                body: '50',
                                speed: '60',
                                mind: '55',
                                soul: '55',
                                wounds: '50',
                            }}
                            skills={[
                                'Make-up Artistry 75%',
                                'Stealth 60%',
                                'Observe 65%',
                                'Lying 70%',
                            ]}
                            possessions={[
                                'Black eyeliner pencils',
                                'SCT membership card',
                                'Silver skull ring',
                            ]}
                            notes="Josie treats the Temple like an exclusive high school clique. She has no idea what she would do if a real demon showed up."
                        />
                    </div>
                </div>
            </div>

            {/* ========================================================== */}
            {/* SECTION: INDEPENDENT CHARACTERS (STREET, GLOBAL, COSMIC) */}
            {/* ========================================================== */}
            <div className="space-y-12 max-w-5xl mx-auto border-t border-black pt-12">
                <h2 className="font-serif text-2xl font-black text-center text-black uppercase tracking-widest border-b border-black pb-2">
                    INDEPENDENT STREET, GLOBAL & COSMIC CHARACTERS
                </h2>

                {/* 1. STREET-LEVEL GMCS */}
                <div className="space-y-6">
                    <h3 className="font-mono text-xs font-black text-stone-900 uppercase tracking-widest border-l-4 border-black pl-3">
                        STREET-LEVEL GMCS
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <CharacterCard
                            name="Selena Ramirez"
                            sub="Investigative Reporter"
                            quote="The truth isn't out there. It's buried in the municipal sewer records."
                            stats={{
                                body: '50',
                                speed: '60',
                                mind: '80',
                                soul: '70',
                                wounds: '50',
                            }}
                            skills={[
                                'Investigative Journalism 85%',
                                'Research 80%',
                                'Streetwise 75%',
                                'Photography 70%',
                            ]}
                            possessions={[
                                'Professional DSLR Camera',
                                'Digital Recorder',
                                'Press Badge',
                            ]}
                            notes="Selena has been tracking weird municipal cover-ups. She is on the verge of discovering the Sleepers."
                        />
                        <CharacterCard
                            name="Jim Smith"
                            sub="Compulsive Personality Confabulater"
                            quote="I was a pilot in the Gulf War. No, wait... I was an alchemist in 18th-century Venice."
                            stats={{
                                body: '55',
                                speed: '55',
                                mind: '40',
                                soul: '75',
                                wounds: '55',
                            }}
                            skills={[
                                'Lying 95%',
                                'Mimic Persona 85%',
                                'Stealth 70%',
                                'Observe 75%',
                            ]}
                            possessions={[
                                'Folder of fake ID cards',
                                'Stolen military medals',
                                'A silver pocketwatch',
                            ]}
                            notes="Jim suffers from a rare psychic anomaly: he temporarily absorbs the memories of anyone he touches."
                        />
                        <CharacterCard
                            name="Molly Wilson"
                            sub="Decompressionist"
                            quote="Let the pressure out of your skull, kid. You've been holding too much magick."
                            stats={{
                                body: '45',
                                speed: '60',
                                mind: '75',
                                soul: '80',
                                wounds: '45',
                            }}
                            skills={[
                                'Psychological Decompression 85%',
                                'Meditation 80%',
                                'Empathy 75%',
                                'Occult Lore 70%',
                            ]}
                            possessions={[
                                'Incense burner',
                                'Soft chime bells',
                                'Pouch of lavender herbs',
                            ]}
                            notes="Molly provides safe-houses and psychological decompression therapy for burnt-out street adepts."
                        />
                    </div>
                </div>

                {/* 2. GLOBAL-LEVEL DUKES */}
                <div className="space-y-6 pt-6 border-t border-stone-200">
                    <h3 className="font-mono text-xs font-black text-stone-900 uppercase tracking-widest border-l-4 border-black pl-3">
                        GLOBAL-LEVEL DUKES
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                        <CharacterCard
                            name="Jeeter"
                            sub="Weird Old Duke"
                            quote="They think they can sweep me under the rug. I built the rug, sonny."
                            stats={{
                                body: '40',
                                speed: '45',
                                mind: '85',
                                soul: '90',
                                wounds: '40',
                            }}
                            skills={[
                                'High Adept Magick 90%',
                                'Occult History 85%',
                                'Resolve 80%',
                                'Intimidation 75%',
                            ]}
                            possessions={[
                                'A wooden cane carved with snake heads',
                                'A bag of silver coins',
                                'A jar of pickled eyes',
                            ]}
                            notes="Jeeter is a survivor of the old school. He is paranoid, highly powerful, and completely unpredictable."
                        />
                        <CharacterCard
                            name="Dirk Allen"
                            sub="Boozehound Duke"
                            quote="A bottle of whiskey is the best magic wand ever invented."
                            stats={{
                                body: '60',
                                speed: '50',
                                mind: '70',
                                soul: '85',
                                wounds: '60',
                            }}
                            skills={[
                                'Dipsomancy 85%',
                                'Street Fight 75%',
                                'Lying 70%',
                                'Observe 65%',
                            ]}
                            possessions={[
                                'Hip flask of high-proof rum',
                                'Stolen police cruiser key',
                                'Cracked lighter',
                            ]}
                            notes="Dirk is a highly volatile dipsomancer. His magickal power spikes when he is profoundly intoxicated."
                        />
                    </div>
                </div>

                {/* 3. CURIOUS AUTOMATON & THE FREAK */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-stone-200">
                    <div className="space-y-4">
                        <h3 className="font-mono text-xs font-black text-stone-900 uppercase tracking-widest border-l-4 border-black pl-3">
                            CURIOUS AUTOMATON
                        </h3>
                        <CharacterCard
                            name="Tina Lovac"
                            sub="Ruth Hunter // Curious Automaton"
                            quote="I have a clock inside my ribs. It does not measure hours; it measures choices."
                            stats={{
                                body: '75',
                                speed: '55',
                                mind: '60',
                                soul: '50',
                                wounds: '75',
                            }}
                            skills={[
                                'Mechanical Logic 85%',
                                'Observe 80%',
                                'Grapple 70%',
                                'Silence 75%',
                            ]}
                            possessions={[
                                'A brass key',
                                'An antique pocketbook of drawings',
                                'A mechanical music box',
                            ]}
                            notes="Tina was built in the late 19th century. She functions perfectly, but is obsessed with understanding the concept of a soul."
                        />
                    </div>

                    <div className="bg-stone-100 border-2 border-black p-6 space-y-4 flex flex-col justify-between">
                        <div>
                            <div className="border-b border-stone-400 pb-2 flex justify-between items-center">
                                <div>
                                    <span className="font-mono text-[9px] tracking-widest text-stone-500 font-bold block">
                                        COSMIC ENTITY // FABLE
                                    </span>
                                    <h4 className="font-serif text-lg font-black tracking-tight text-black uppercase">
                                        THE FREAK
                                    </h4>
                                </div>
                                <span className="font-mono text-[9px] text-red-700 font-bold uppercase tracking-widest bg-red-50 px-2 py-0.5 border border-red-200">
                                    UNKILLABLE PLOT DEVICE
                                </span>
                            </div>

                            <p className="font-serif text-xs text-stone-800 leading-relaxed text-justify italic mt-3">
                                "The Freak is not a character you can fight. It
                                is a fable that walks. It is a rumor that has
                                taken on flesh and bone. If you shoot it, the
                                bullet passes through its chest and hits the
                                person standing behind you. If you run, you find
                                yourself walking back towards its door."
                            </p>

                            <div className="space-y-2 mt-4 font-serif text-xs text-stone-700">
                                <p>
                                    <strong>[!] SYSTEM DIRECTIVE:</strong> The
                                    Freak has no physical statistics or wound
                                    points. It cannot be killed by any mortal
                                    weapon or magickal effect. It functions as a
                                    pure, cosmic force designed to enforce
                                    thematic consistency in the campaign.
                                </p>
                                <p>
                                    <strong>Core Concept:</strong> Represents
                                    the terrifying, random nature of the occult
                                    underground--a walking reminder that some
                                    forces are completely beyond human control.
                                </p>
                            </div>
                        </div>

                        <div className="border-t border-stone-300 pt-3 text-[10px] font-mono text-stone-500 text-center">
                            REFERENCE CODEX * SEC-2026-X // ENTITY CLASSIFIED AS
                            COSMIC-LEVEL FABLE
                        </div>
                    </div>
                </div>

                {/* 4. GENERIC CHARACTERS */}
                <div className="space-y-6 pt-6 border-t border-stone-200">
                    <h3 className="font-mono text-xs font-black text-stone-900 uppercase tracking-widest border-l-4 border-black pl-3">
                        GENERIC SYSTEM CHARACTERS
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <CharacterCard
                            name="Average Police Officer"
                            sub="Generic System GMC"
                            stats={{
                                body: '60',
                                speed: '50',
                                mind: '50',
                                soul: '50',
                                wounds: '60',
                            }}
                            skills={[
                                'Law Enforcement 55%',
                                'Shoot 50%',
                                'Brawl 50%',
                                'Drive 50%',
                            ]}
                            possessions={[
                                'Police Cruiser',
                                'Pistol',
                                'Handcuffs',
                            ]}
                        />
                        <CharacterCard
                            name="Average Police Detective"
                            sub="Generic System GMC"
                            stats={{
                                body: '55',
                                speed: '55',
                                mind: '60',
                                soul: '50',
                                wounds: '55',
                            }}
                            skills={[
                                'Investigation 60%',
                                'Streetwise 55%',
                                'Shoot 50%',
                                'Interrogation 55%',
                            ]}
                            possessions={[
                                'Unmarked Sedan',
                                'Concealed Pistol',
                                'Notebook',
                            ]}
                        />
                        <CharacterCard
                            name="Stock Thug"
                            sub="Generic System GMC"
                            stats={{
                                body: '65',
                                speed: '50',
                                mind: '40',
                                soul: '40',
                                wounds: '65',
                            }}
                            skills={[
                                'Brawl 60%',
                                'Intimidation 55%',
                                'Streetwise 45%',
                                'Melee Weapon 50%',
                            ]}
                            possessions={[
                                'Baseball Bat or Knife',
                                'Stolen cash',
                                'Cheap cellphone',
                            ]}
                        />
                    </div>
                </div>
            </div>

            {/* ========================================================== */}
            {/* PAGE FOOTER MARKER */}
            {/* ========================================================== */}
            <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-6">
                CHAPTER SEVENTEEN VERBATIM ARCHIVE * BOOK FOUR FOR THE
                GAMEMASTER VERBATIM COPY
            </div>
        </div>
    )
}
