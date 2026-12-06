import React from 'react'
import {
    Skull,
    Brain,
    Heart,
    ShieldAlert,
    Activity,
    Flame,
    AlertTriangle,
    BookOpen,
} from 'lucide-react'

interface AfflictionTrack {
    name: string
    type:
        | 'Disease (Physical)'
        | 'Disease (Mental)'
        | 'Poison (Str)'
        | 'Poison (Dex)'
        | 'Poison (Con)'
        | 'Poison (Int)'
        | 'Poison (Wis)'
        | 'Poison (Cha)'
    stages: string[]
    descriptions: { [stage: string]: string }
}

interface SpecificAffliction {
    name: string
    type: 'Curse' | 'Disease' | 'Drug' | 'Poison'
    save: string
    track: string
    frequency: string
    effect: string
    cure: string
}

export default function GMAfflictions() {
    const tracks: AfflictionTrack[] = [
        {
            name: 'Physical Disease Track',
            type: 'Disease (Physical)',
            stages: [
                'Healthy',
                'Latent',
                'Weakened',
                'Impaired',
                'Debilitated',
                'Bedridden',
                'Comatose',
                'Dead',
            ],
            descriptions: {
                Latent: 'Contracted disease; incubation phase. No current ill symptoms; however, the host may still pass on or carry the infection.',
                Weakened:
                    'The host becomes Sickened and Fatigued, feeling the initial physical onset.',
                Impaired:
                    'Exhausted. Any standard or full action requires a Fortitude save or the host is Nauseated for 1 minute.',
                Debilitated:
                    'The physical infection deteriorates muscles; host loses 1 Hit Point whenever they attempt any standard action.',
                Bedridden:
                    'Awake and capable of simple conversation; completely unable to stand, walk, or perform any standard actions or reactions.',
                Comatose:
                    'Unconscious and highly feverish; cannot be awoken by standard stimuli.',
                Dead: 'Biological expiration. The corpse may still remain extremely contagious.',
            },
        },
        {
            name: 'Mental Disease Track',
            type: 'Disease (Mental)',
            stages: [
                'Healthy',
                'Latent',
                'Weakened',
                'Impaired',
                'Befuddled',
                'Disassociated',
                'Comatose',
                'Dead',
            ],
            descriptions: {
                Latent: 'Incubation phase; no apparent symptoms.',
                Weakened:
                    'The host is Shaken; spell and ability DCs are reduced by -2, and they are incapable of casting their highest spell level.',
                Impaired:
                    'Flat-footed; lose mental ability modifiers on daily use arrays. Spells are DC -2 and highest 2 spell levels are locked.',
                Befuddled:
                    'Loose daily grasp. 50% chance each round to take no relevant actions (babbles, wanders, or speaks to imaginary voices).',
                Disassociated:
                    'Disconnect from reality. Host cannot willingly accept external aid (healing, magic) unless passing a Will save vs the Disease DC.',
                Comatose:
                    'Entirely lose grip. Enters a permanent dream world or deep sleep; cannot be awoken.',
                Dead: 'Mental cessation. Corpse remains highly infectious.',
            },
        },
        {
            name: 'Strength Poison Track',
            type: 'Poison (Str)',
            stages: [
                'Healthy',
                'Weakened',
                'Impaired',
                'Staggered',
                'Immobile',
                'Dead',
            ],
            descriptions: {
                Weakened:
                    'Strength-based checks, attack rolls, and DCs are reduced by -2; carrying capacity drops by 2/3rds, inducing Encumbered.',
                Impaired:
                    'Additional -2 penalty applied to all physical checks, rolls, and DCs; host becomes Overburdened.',
                Staggered:
                    'Staggered condition (can take only a standard or a move action per turn, not both) but can execute mental actions.',
                Immobile:
                    'Helpless; unable to move. Can take purely mental actions only.',
                Dead: 'Muscular and circulatory arrest.',
            },
        },
        {
            name: 'Dexterity Poison Track',
            type: 'Poison (Dex)',
            stages: [
                'Healthy',
                'Sluggish',
                'Stiffened',
                'Staggered',
                'Immobile',
                'Dead',
            ],
            descriptions: {
                Sluggish:
                    'Host takes a -2 penalty to Reflex saves, Dexterity-based checks, and ranged attack rolls; flat-footed.',
                Stiffened:
                    'Complete loss of Dexterity bonus to Armor Class (AC). Cannot execute reactions of any kind.',
                Staggered:
                    'Staggered condition due to rigid limbs; can perform purely mental actions without physical strain.',
                Immobile:
                    'Helplessly frozen in place. Purely mental actions only.',
                Dead: 'Nervous system seizure.',
            },
        },
        {
            name: 'Constitution Poison Track',
            type: 'Poison (Con)',
            stages: [
                'Healthy',
                'Weakened',
                'Impaired',
                'Debilitated',
                'Unconscious',
                'Dead',
            ],
            descriptions: {
                Weakened:
                    'Takes -2 to Fortitude saves, Constitution checks, and Con DCs; loses HP equal to DC - 10 on each saving throw failure.',
                Impaired:
                    'Takes an additional -2 penalty to all Constitution checks and DCs.',
                Debilitated:
                    'Muscle and organ failure. Takes 1 HP penalty on any physical actions.',
                Unconscious: 'Deep coma, unable to be woken by normal stimuli.',
                Dead: 'Organ failure.',
            },
        },
        {
            name: 'Intelligence Poison Track',
            type: 'Poison (Int)',
            stages: [
                'Healthy',
                'Weakened',
                'Impaired',
                'Animalistic',
                'Comatose',
                'Dead',
            ],
            descriptions: {
                Weakened:
                    '-2 to Intelligence-based checks/skills; spell DCs are -2, and cannot cast highest spell level.',
                Impaired:
                    'Additional -2 penalty to mental checks; cannot cast highest 2 spell levels.',
                Animalistic:
                    "The host's brain deteriorates to animalistic levels; behaves as under a feeblemind spell effect, except Charisma is unaffected.",
                Comatose: 'Unconscious; brain activity drops to trace levels.',
                Dead: 'Brain death.',
            },
        },
        {
            name: 'Wisdom Poison Track',
            type: 'Poison (Wis)',
            stages: [
                'Healthy',
                'Weakened',
                'Impaired',
                'Confused',
                'Comatose',
                'Dead',
            ],
            descriptions: {
                Weakened:
                    '-2 to Will saves, Wisdom checks and skill checks. Spell DCs reduce by -2, and highest spell level is locked.',
                Impaired:
                    'Additional -2 to all Wisdom checks and DCs. Highest 2 spell levels are locked.',
                Confused:
                    'Suffer permanent Confused condition due to loss of perceptual filter.',
                Comatose: 'Deep catatonic sleep; completely unresponsive.',
                Dead: 'Loss of autonomic nervous function control.',
            },
        },
        {
            name: 'Charisma Poison Track',
            type: 'Poison (Cha)',
            stages: [
                'Healthy',
                'Weakened',
                'Impaired',
                'Pliable',
                'Catatonic',
                'Dead',
            ],
            descriptions: {
                Weakened:
                    '-2 to Charisma checks and social skill checks. Spell DCs reduce by -2; highest spell level is locked.',
                Impaired:
                    'Additional -2 penalty to Charisma; highest 2 spell levels locked.',
                Pliable:
                    'Subject loses all sense of self or personal agency; Bluff, Diplomacy, and Intimidate checks automatically succeed against them.',
                Catatonic:
                    'Total loss of willful interaction capabilities; stares blankly, incapable of speech or simple motions.',
                Dead: 'Loss of fundamental autonomic drive.',
            },
        },
    ]

    const specificAfflictions: SpecificAffliction[] = [
        // 5 curses
        {
            name: 'Curse of Lethargy',
            type: 'Curse',
            save: 'Will DC 20',
            track: 'Speed Decay',
            frequency: 'None (Passive)',
            effect: 'Affected perpetually as by slow spell; completely immune to any magical/tech speed increases.',
            cure: 'Perform intense physical hustle for 4 hours/day for 1 week.',
        },
        {
            name: 'Curse of the Miser',
            type: 'Curse',
            save: 'Will DC 20',
            track: 'Hoarding Hunger',
            frequency: 'None',
            effect: 'Lose 10% of total net worth each week as credits mysteriously vanish or items break beyond repair.',
            cure: 'Donate 20% or more of your total net worth selflessly to a charity or public cause.',
        },
        {
            name: 'Curse of the Ravenous',
            type: 'Curse',
            save: 'Will DC 20',
            track: 'Starvation Spasms',
            frequency: 'None',
            effect: 'Must consume decent food each hour or immediately trigger water/food deprivation checks; immune to sustenance-avoiding effects.',
            cure: 'Drink only pure spring water and flavorless starch gruel for 1 month flat.',
        },
        {
            name: 'Curse of the Vainglorious',
            type: 'Curse',
            save: 'Will DC 20',
            track: 'Ego Fracture',
            frequency: 'None',
            effect: 'Takes a -2 penalty to all checks and rolls for 1 minute whenever they suffer any mechanical skill failure.',
            cure: 'Spend 1 month humbly apprenticing under a lower-level character or tradesperson.',
        },
        {
            name: 'Curse of the Zealous',
            type: 'Curse',
            save: 'Will DC 20',
            track: 'Hate Feedback',
            frequency: 'None',
            effect: 'Whenever host takes their first hostile action in combat, they become Confused for 1d4 rounds.',
            cure: 'Take absolutely no hostile combat actions for 1 month of consecutive adventure.',
        },

        // 13 diseases
        {
            name: 'Drug Addiction',
            type: 'Disease',
            save: 'Special (Drug Base DC)',
            track: 'Physical, Mental, or Both',
            frequency: '1 / Day when not using',
            effect: 'Craving locks. Promotes progressive tracks until drug is consumed.',
            cure: 'Pass 3 consecutive Fortitude saves without using drugs.',
        },
        {
            name: 'Blinding Sickness',
            type: 'Disease',
            save: 'Fort DC 16 (Ingested)',
            track: 'Physical',
            frequency: '1 / Day',
            effect: 'At Impaired state, host becomes permanently and organically blind.',
            cure: '2 consecutive saves.',
        },
        {
            name: 'Bubonic Plague',
            type: 'Disease',
            save: 'Fort DC 17 (Inhaled/Injury)',
            track: 'Physical',
            frequency: '1 / Day',
            effect: 'Causes intense swollen glands (buboes), physical decomposition, and high fever.',
            cure: '2 consecutive saves.',
        },
        {
            name: 'Cackle Fever',
            type: 'Disease',
            save: 'Will DC 16 (Inhaled)',
            track: 'Mental',
            frequency: '1 / Day',
            effect: 'Intense laughing fits. At impaired stage, spell slots deplete by 1 per hour.',
            cure: '2 consecutive saves.',
        },
        {
            name: 'Demon Fever',
            type: 'Disease',
            save: 'Fort DC 18 (Injury)',
            track: 'Physical',
            frequency: '1 / Day',
            effect: 'At impaired stage, any Weakened penalties become permanent drain until restoration.',
            cure: '2 consecutive saves.',
        },
        {
            name: 'Devil Chills',
            type: 'Disease',
            save: 'Fort DC 14 (Injury)',
            track: 'Physical',
            frequency: '1 / Day',
            effect: 'High fever. Incubation period is extremely short (1d4 hours).',
            cure: '3 consecutive saves.',
        },
        {
            name: 'Filth Fever',
            type: 'Disease',
            save: 'Fort DC 12 (Injury)',
            track: 'Physical',
            frequency: '1 / Day',
            effect: 'Body aches and raw swelling from dirty sewer environments or garbage pile infections.',
            cure: '2 consecutive saves.',
        },
        {
            name: 'Leprosy',
            type: 'Disease',
            save: 'Fort DC 12 (Contact/Inhale)',
            track: 'Physical (Special: Healthy -> Latent -> Sluggish -> Stiffened)',
            frequency: '1 / Week',
            effect: 'Nerves deaden; skin decays and becomes gray.',
            cure: '2 consecutive saves.',
        },
        {
            name: 'Mindfire',
            type: 'Disease',
            save: 'Fort DC 12 (Inhaled)',
            track: 'Mental',
            frequency: '1 / Day',
            effect: 'Fungus infection in brain cavity; causes severe delirium.',
            cure: '2 consecutive saves.',
        },
        {
            name: 'Mummy Rot',
            type: 'Disease',
            save: 'Fort DC 16 (Injury)',
            track: 'Physical and Mental (Special)',
            frequency: '1 / Day',
            effect: 'No latent state. Takes penalties from physical and mental tracks simultaneously.',
            cure: 'Must benefit from 2 successful remove affliction castings within 1 minute.',
        },
        {
            name: 'Red Ache',
            type: 'Disease',
            save: 'Fort DC 15 (Injury)',
            track: 'Physical',
            frequency: '1 / Day',
            effect: 'Skin swells in bright red patches; raw joints locked in painful spasm.',
            cure: '2 consecutive saves.',
        },
        {
            name: 'Shakes',
            type: 'Disease',
            save: 'Fort DC 13 (Contact)',
            track: 'Physical',
            frequency: '1 / Day',
            effect: 'Severe body tremors. Ranged attack rolls are -4.',
            cure: '2 consecutive saves.',
        },
        {
            name: 'Slimy Doom',
            type: 'Disease',
            save: 'Fort DC 14 (Contact)',
            track: 'Physical',
            frequency: '1 / Day',
            effect: 'At impaired stage, Weakened penalties are permanent drains until restoration.',
            cure: '2 consecutive saves.',
        },

        // 4 drugs
        {
            name: 'Dreamshiver',
            type: 'Drug',
            save: 'Fort DC 18 (Ingest/Injury)',
            track: 'Constitution Poison',
            frequency: 'Addiction DC 18',
            effect: '50% chance of falling unconscious for 1d4 hours; or +8 morale bonus to saves against fear for 1d20 minutes.',
            cure: 'Sustenance rest.',
        },
        {
            name: 'Hyperleaf',
            type: 'Drug',
            save: 'Fort DC 12 (Ingest/Inhale)',
            track: 'Strength Poison',
            frequency: 'Addiction DC 12',
            effect: 'Provides a +2 morale bonus to saving throws against mind-affecting effects for 1 hour.',
            cure: 'Sustenance rest.',
        },
        {
            name: 'Megaopiate',
            type: 'Drug',
            save: 'Fort DC 20 (Ingest/Inhale)',
            track: 'Strength Poison',
            frequency: 'Addiction DC 20',
            effect: 'Provides +4 morale bonus to saves against pain, and grants Damage Reduction (DR) 5/- for 1 hour.',
            cure: 'Sustenance rest.',
        },
        {
            name: 'Transdimensional Pesh',
            type: 'Drug',
            save: 'Fort DC 20 (Ingest/Inhale)',
            track: 'Dexterity & Wisdom Poison',
            frequency: 'Addiction DC 20',
            effect: '+2 morale bonus vs fear for 1 hour; gain temporary stamina points equal to 2x character level.',
            cure: 'Sustenance rest.',
        },

        // 8 poisons
        {
            name: 'Black Lotus Extract',
            type: 'Poison',
            save: 'Fort DC 20 (Contact)',
            track: 'Constitution (Special: Healthy -> Weakened -> Debilitated -> Dead)',
            frequency: '1 / Round for 6 rounds (Onset 1 min)',
            effect: 'Cellular toxin; causes immediate violent vomiting of blood.',
            cure: '2 consecutive saves.',
        },
        {
            name: 'Blue Whinnis',
            type: 'Poison',
            save: 'Fort DC 14 (Injury)',
            track: 'Constitution (Special: Healthy -> Weakened -> Unconscious)',
            frequency: '1 / Round for 2 rounds',
            effect: 'Tranquilizer injection; muscles immediately go flaccid.',
            cure: '1 save.',
        },
        {
            name: 'Deathblade',
            type: 'Poison',
            save: 'Fort DC 20 (Injury)',
            track: 'Constitution Poison',
            frequency: '1 / Round for 6 rounds',
            effect: 'Vascular toxin; targets heart muscle directly.',
            cure: '2 saves.',
        },
        {
            name: 'Green Lotus Extract',
            type: 'Poison',
            save: 'Fort DC 18 (Contact)',
            track: 'Charisma (Special: Healthy -> Weakened -> Impaired -> Pliable -> Pliable)',
            frequency: '1 / Round for 6 rounds (Onset 1 min)',
            effect: 'Euphoric grease; strips away self-preservation drive.',
            cure: '1 save.',
        },
        {
            name: 'Id Moss',
            type: 'Poison',
            save: 'Fort DC 14 (Ingested)',
            track: 'Intelligence Poison',
            frequency: '1 / Minute for 6 minutes (Onset 10 mins)',
            effect: 'Spore paste; destroys synapses and capacity for complex thought.',
            cure: '1 save.',
        },
        {
            name: 'Insanity Mist',
            type: 'Poison',
            save: 'Fort DC 15 (Inhaled)',
            track: 'Wisdom Poison',
            frequency: '1 / Round for 6 rounds',
            effect: 'Hallucinogenic gas; promotes permanent paranoid symptoms.',
            cure: '1 save.',
        },
        {
            name: 'Shadow Essence',
            type: 'Poison',
            save: 'Fort DC 17 (Injury)',
            track: 'Strength Poison',
            frequency: '1 / Round for 6 rounds',
            effect: 'At impaired stage, Weakened penalties are permanent drains until restoration.',
            cure: '1 save.',
        },
        {
            name: 'Ungol Dust',
            type: 'Poison',
            save: 'Fort DC 15 (Inhaled)',
            track: 'Charisma Poison',
            frequency: '1 / Round for 4 rounds',
            effect: 'At impaired stage, Weakened penalties are permanent drains until restoration.',
            cure: '1 save.',
        },
    ]

    return (
        <div className="bg-amber-50/40 p-6 rounded-lg border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-6">
            {/* Title Header */}
            <div className="border-b-4 border-slate-900 pb-4">
                <div className="flex items-center gap-2 text-violet-700">
                    <Brain className="w-6 h-6" />
                    <span className="font-mono text-xs font-bold tracking-widest bg-violet-200 px-2 py-0.5 rounded border border-slate-900">
                        SECTION 05 / TOXICOLOGY
                    </span>
                </div>
                <h2 className="font-sans text-3xl font-black text-slate-900 tracking-tight mt-1">
                    PROGRESSIVE AFFLICTION TRACKS
                </h2>
                <p className="font-sans text-sm text-slate-700 mt-1">
                    Mechanical paths for diseases, biological agents, chemical
                    poisons, and space curses. Ref: Corebook Pag. 414-419.
                </p>
            </div>

            {/* Grid: 8 Affliction Tracks */}
            <div className="space-y-4">
                <h3 className="font-sans text-xl font-black text-slate-900 flex items-center gap-2">
                    <Activity className="w-5 h-5 text-violet-600 animate-pulse" />
                    The Eight Standard Escalation Tracks
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {tracks.map((track, tIdx) => (
                        <div
                            key={tIdx}
                            className="bg-white p-4 rounded-md border-2 border-slate-100 border-b-4 border-r-4 border-slate-900 space-y-3 relative">
                            <div className="border-b border-slate-200 pb-1.5">
                                <h4 className="font-sans text-sm font-black text-slate-900 uppercase tracking-tight">
                                    {track.name}
                                </h4>
                                <span className="font-mono text-[9px] bg-violet-100 text-violet-700 font-bold px-1.5 py-px rounded border border-violet-300 inline-block mt-0.5">
                                    {track.type}
                                </span>
                            </div>

                            {/* Graphical representation of the track stages list */}
                            <div className="flex flex-wrap gap-1 font-mono text-[9px]">
                                {track.stages.map((st, sIdx) => {
                                    const isHealthy = st === 'Healthy'
                                    const isDead = st === 'Dead'
                                    return (
                                        <span
                                            key={sIdx}
                                            className={`px-1.5 py-0.5 rounded border border-slate-900 font-bold ${
                                                isHealthy
                                                    ? 'bg-emerald-100 text-emerald-800'
                                                    : isDead
                                                      ? 'bg-rose-950 text-white'
                                                      : 'bg-slate-50 text-slate-600'
                                            }`}>
                                            {st}
                                        </span>
                                    )
                                })}
                            </div>

                            {/* Stages detailed definition breakdown */}
                            <div className="space-y-2 text-[11px] font-sans text-slate-700 border-t border-slate-100 pt-2">
                                {Object.entries(track.descriptions).map(
                                    ([stage, desc], dIdx) => (
                                        <div key={dIdx} className="space-y-0.5">
                                            <span className="font-mono text-[10px] font-bold text-slate-900 uppercase underline block">
                                                {stage}:
                                            </span>
                                            <p className="text-slate-600 leading-tight pl-1">
                                                {desc}
                                            </p>
                                        </div>
                                    ),
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Specific Curses, Diseases, Drugs, and Poisons */}
            <div className="bg-white p-5 rounded-lg border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] space-y-4">
                <h3 className="font-sans text-lg font-bold text-slate-900 flex items-center gap-2 border-b-2 border-slate-900 pb-1.5">
                    <Skull className="w-5 h-5 text-violet-600" />
                    Active Pathologies Compendium
                </h3>

                <div className="border border-slate-300 rounded overflow-hidden">
                    <table className="w-full font-mono text-[10px] text-left">
                        <thead className="bg-[#1e293b] text-white">
                            <tr>
                                <th className="p-2 border-r border-slate-800 font-normal">
                                    Affliction Name
                                </th>
                                <th className="p-2 border-r border-slate-800 text-center font-normal">
                                    Type
                                </th>
                                <th className="p-2 border-r border-slate-800 text-center font-normal">
                                    Save DC
                                </th>
                                <th className="p-2 border-r border-slate-800 text-center font-normal">
                                    Target Track
                                </th>
                                <th className="p-2 border-r border-slate-800 text-center font-normal">
                                    Frequency
                                </th>
                                <th className="p-2 border-r border-slate-800 font-normal">
                                    Initial Effect
                                </th>
                                <th className="p-2 font-normal">
                                    Cure Condition
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 text-[11px]">
                            {specificAfflictions.map((aff, idx) => {
                                const isCurse = aff.type === 'Curse'
                                const isPoison = aff.type === 'Poison'
                                const isDrug = aff.type === 'Drug'
                                return (
                                    <tr
                                        key={idx}
                                        className={
                                            idx % 2 === 0
                                                ? 'bg-white'
                                                : 'bg-slate-50'
                                        }>
                                        <td className="p-2 border-r border-slate-200 font-sans font-bold text-slate-900">
                                            {aff.name}
                                        </td>
                                        <td className="p-2 border-r border-slate-200 text-center">
                                            <span
                                                className={`px-2 py-0.5 rounded border border-slate-900 text-[10px] font-bold ${
                                                    isCurse
                                                        ? 'bg-purple-100 text-purple-800'
                                                        : isPoison
                                                          ? 'bg-rose-100 text-rose-800'
                                                          : isDrug
                                                            ? 'bg-cyan-100 text-cyan-800'
                                                            : 'bg-teal-100 text-teal-800'
                                                }`}>
                                                {aff.type}
                                            </span>
                                        </td>
                                        <td className="p-2 border-r border-slate-200 text-center text-slate-600 font-semibold">
                                            {aff.save}
                                        </td>
                                        <td className="p-2 border-r border-slate-200 text-center text-slate-800 font-medium">
                                            {aff.track}
                                        </td>
                                        <td className="p-2 border-r border-slate-200 text-center text-slate-500">
                                            {aff.frequency}
                                        </td>
                                        <td className="p-2 border-r border-slate-200 font-sans text-slate-600 leading-normal">
                                            {aff.effect}
                                        </td>
                                        <td className="p-2 font-sans text-slate-700 font-medium leading-normal">
                                            {aff.cure}
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
