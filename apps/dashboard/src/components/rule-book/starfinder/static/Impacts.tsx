import React from 'react'
import {
    CheckCircle2,
    XCircle,
    AlertCircle,
    Award,
    Compass,
    MessageSquare,
    ShieldAlert,
} from 'lucide-react'
import { generateChallengeId, getImaginativeTitleFromId } from '../utils'

interface MechanicalChallengeItem {
    id: string
    sceneId: string
    sceneName: string
    npcOrHazard: string
    context: string
    type: 'social' | 'exploration'
    skill: string
    dc: number
    successOutcome: string
    failureOutcome: string
}

function getImaginativeTitle(item: MechanicalChallengeItem): string {
    return getImaginativeTitleFromId(item.id, item.npcOrHazard, item.skill)
}

function getAlignedScriptsAndSequences(challengeId: string): {
    sequences: string[]
    signatures: string[]
} {
    const id = challengeId.toUpperCase()

    if (id.includes('ELARA') && id.includes('INSIGHT')) {
        return {
            sequences: ['seq_elara_greeting', 'seq_accept_main_quest'],
            signatures: [
                'initiate_dialogue',
                'update_journal_node',
                'update_world_state',
            ],
        }
    }
    if (id.includes('ARGUN') && id.includes('PERSUASION')) {
        return {
            sequences: ['seq_appease_village_council'],
            signatures: ['grant_currency', 'update_faction_relation'],
        }
    }
    if (id.includes('ARGUN') && id.includes('INTIMIDATION')) {
        return {
            sequences: ['seq_appease_village_council'],
            signatures: ['update_faction_relation'],
        }
    }
    if (id.includes('REYNA') && id.includes('HISTORY')) {
        return {
            sequences: ['seq_accept_main_quest'],
            signatures: ['update_world_state', 'update_journal_node'],
        }
    }
    if (id.includes('BARKEEP')) {
        return {
            sequences: ['seq_accept_main_quest'],
            signatures: ['grant_item', 'update_world_state'],
        }
    }
    if (id.includes('NEXUS') && id.includes('ARCANA')) {
        return {
            sequences: ['seq_summon_weather_ward', 'seq_wild_magic_surge'],
            signatures: ['consume_spell_slot', 'spawn_entity', 'apply_vfx'],
        }
    }
    if (id.includes('WANDERER') && id.includes('PERSUASION')) {
        return {
            sequences: ['seq_guardian_peace'],
            signatures: ['update_faction_relation', 'play_cutscene'],
        }
    }
    if (id.includes('WANDERER') && id.includes('HISTORY')) {
        return {
            sequences: ['seq_guardian_peace', 'seq_activate_monolith'],
            signatures: ['update_world_state'],
        }
    }
    if (id.includes('CORBIN') && id.includes('DECEPTION')) {
        return {
            sequences: ['seq_accept_main_quest'],
            signatures: ['grant_item', 'update_world_state'],
        }
    }
    if (id.includes('CARGO') && id.includes('ATHLETICS')) {
        return {
            sequences: ['seq_disarm_coffin_trap'],
            signatures: ['grant_item', 'update_journal_node'],
        }
    }
    if (id.includes('CARGO') && id.includes('THIEVES_TOOLS')) {
        return {
            sequences: ['seq_disarm_coffin_trap'],
            signatures: ['disable_entity', 'grant_item', 'update_journal_node'],
        }
    }

    return {
        sequences: ['seq_accept_main_quest'],
        signatures: ['update_world_state'],
    }
}

function getFailureSignatures(challengeId: string): string[] {
    const id = challengeId.toUpperCase()

    if (id.includes('ELARA') && id.includes('INSIGHT')) {
        return [
            'decrease_faction_relation',
            'apply_status_effect',
            'update_journal_node',
        ]
    }
    if (id.includes('ARGUN') && id.includes('PERSUASION')) {
        return [
            'trigger_environment_hazard',
            'raise_alarm',
            'decrease_faction_relation',
        ]
    }
    if (id.includes('ARGUN') && id.includes('INTIMIDATION')) {
        return ['spawn_entity', 'start_combat', 'raise_alarm']
    }
    if (id.includes('REYNA') && id.includes('HISTORY')) {
        return [
            'update_world_state',
            'apply_status_effect',
            'decrease_faction_relation',
        ]
    }
    if (id.includes('BARKEEP')) {
        return [
            'decrease_faction_relation',
            'raise_alarm',
            'apply_status_effect',
        ]
    }
    if (id.includes('NEXUS') && id.includes('ARCANA')) {
        return [
            'spawn_entity',
            'apply_vfx',
            'apply_status_effect',
            'consume_spell_slot',
        ]
    }
    if (id.includes('WANDERER') && id.includes('PERSUASION')) {
        return ['spawn_entity', 'start_combat', 'decrease_faction_relation']
    }
    if (id.includes('WANDERER') && id.includes('HISTORY')) {
        return [
            'decrease_faction_relation',
            'apply_status_effect',
            'update_world_state',
        ]
    }
    if (id.includes('CORBIN') && id.includes('DECEPTION')) {
        return ['raise_alarm', 'spawn_entity', 'decrease_faction_relation']
    }
    if (id.includes('CARGO') && id.includes('ATHLETICS')) {
        return [
            'trigger_environment_hazard',
            'apply_status_effect',
            'update_journal_node',
        ]
    }
    if (id.includes('CARGO') && id.includes('THIEVES_TOOLS')) {
        return [
            'trigger_environment_hazard',
            'apply_status_effect',
            'update_journal_node',
        ]
    }

    return ['apply_status_effect', 'update_world_state']
}

function getParameterizedSignature(sigId: string, challengeId: string): string {
    const id = challengeId.toUpperCase()

    if (sigId === 'decrease_faction_relation') {
        if (id.includes('ELARA'))
            return `decrease_faction_relation(faction="Oakhaven_Elders", amount=-15)`
        if (id.includes('ARGUN'))
            return `decrease_faction_relation(faction="Harvester_Guild", amount=-20)`
        if (id.includes('REYNA'))
            return `decrease_faction_relation(faction="Border_Garrison", amount=-10)`
        if (id.includes('BARKEEP'))
            return `decrease_faction_relation(faction="Town_Watch", amount=-10)`
        return `decrease_faction_relation(faction="Local_Settlers", amount=-10)`
    }

    if (sigId === 'apply_status_effect') {
        if (id.includes('ELARA'))
            return `apply_status_effect(target="party_leader", effect="Heavy_Heart", duration="1d")`
        if (id.includes('REYNA'))
            return `apply_status_effect(target="active_char", effect="Disfavored_Stature", duration="3h")`
        if (id.includes('NEXUS'))
            return `apply_status_effect(target="caster", effect="Leyline_Fatigue", duration="4h")`
        if (id.includes('WANDERER'))
            return `apply_status_effect(target="party", effect="Haunted_Whispers", duration="12h")`
        if (id.includes('CARGO'))
            return `apply_status_effect(target="active_char", effect="Injured_Back", duration="2d")`
        return `apply_status_effect(target="target_entity", effect="Fatigued", duration="1h")`
    }

    if (sigId === 'update_journal_node') {
        if (id.includes('ELARA'))
            return `update_journal_node(id="elara_plea_denied", status="active")`
        if (id.includes('CARGO') && id.includes('THIEVES'))
            return `update_journal_node(id="water_trap_tripped", status="resolved")`
        if (id.includes('CARGO'))
            return `update_journal_node(id="salvaged_mahogany", status="active")`
        return `update_journal_node(id="challenge_completed_node", status="active")`
    }

    if (sigId === 'trigger_environment_hazard') {
        if (id.includes('ARGUN'))
            return `trigger_environment_hazard(hazard_type="collapsing_scaffolding", damage="1d8", dc=12)`
        if (id.includes('CARGO')) {
            if (id.includes('THIEVES_TOOLS'))
                return `trigger_environment_hazard(hazard_type="needle_trap", damage="2d4_piercing", poison=true)`
            return `trigger_environment_hazard(hazard_type="collapsing_mud", difficulty="athletics_dc14")`
        }
        return `trigger_environment_hazard(hazard_type="minor_cave_in", damage="1d6")`
    }

    if (sigId === 'raise_alarm') {
        if (id.includes('ARGUN'))
            return `raise_alarm(zone="farmstead_outpost", alert_level=3)`
        if (id.includes('BARKEEP'))
            return `raise_alarm(zone="inn_common_room", alert_level=1)`
        if (id.includes('CORBIN'))
            return `raise_alarm(zone="smugglers_cove", alert_level=4)`
        return `raise_alarm(zone="general_vicinity", alert_level=2)`
    }

    if (sigId === 'spawn_entity') {
        if (id.includes('ARGUN'))
            return `spawn_entity(type="angry_farmhands", count=3, hostile=true)`
        if (id.includes('NEXUS'))
            return `spawn_entity(type="leyline_phantom", count=1, difficulty="elite")`
        if (id.includes('WANDERER'))
            return `spawn_entity(type="restless_spirit", count=1, hostile=true)`
        if (id.includes('CORBIN'))
            return `spawn_entity(type="smuggler_enforcer", count=2, hostile=true)`
        return `spawn_entity(type="hostile_scout", count=1)`
    }

    if (sigId === 'start_combat') {
        if (id.includes('ARGUN'))
            return `start_combat(encounter_id="argun_skirmish", surprise="none")`
        if (id.includes('WANDERER'))
            return `start_combat(encounter_id="phantom_clash", surprise="spirit")`
        return `start_combat(encounter_id="generic_skirmish", surprise="none")`
    }

    if (sigId === 'update_world_state') {
        if (id.includes('REYNA'))
            return `update_world_state(key="border_security_alerted", val=true)`
        if (id.includes('WANDERER'))
            return `update_world_state(key="apparition_appeased", val=false)`
        return `update_world_state(key="general_alert", val=true)`
    }

    if (sigId === 'consume_spell_slot') {
        return `consume_spell_slot(target="caster", level=2)`
    }

    if (sigId === 'apply_vfx') {
        return `apply_vfx(vfx_name="leyline_spark_explosion", coordinates="nexus_core")`
    }

    if (sigId === 'initiate_dialogue') {
        if (id.includes('ELARA'))
            return `initiate_dialogue(npc="Elara_Oakhaven", node="plea_greeting")`
        return `initiate_dialogue(npc="active_conversant", node="start")`
    }

    if (sigId === 'grant_currency') {
        return `grant_currency(currency_type="gold", amount=75)`
    }

    if (sigId === 'update_faction_relation') {
        if (id.includes('ARGUN'))
            return `update_faction_relation(faction="Harvester_Guild", amount=15)`
        if (id.includes('WANDERER'))
            return `update_faction_relation(faction="Ghostly_Order", amount=20)`
        return `update_faction_relation(faction="Local_Settlers", amount=10)`
    }

    if (sigId === 'grant_item') {
        if (id.includes('BARKEEP'))
            return `grant_item(item_id="aged_spirit_potion", count=1)`
        if (id.includes('CORBIN'))
            return `grant_item(item_id="smuggled_parchment", count=1)`
        if (id.includes('CARGO'))
            return `grant_item(item_id="ancient_coffin_heirloom", count=1)`
        return `grant_item(item_id="basic_rations", count=3)`
    }

    if (sigId === 'play_cutscene') {
        return `play_cutscene(id="apparition_revealed_01", skippable=false)`
    }

    if (sigId === 'disable_entity') {
        return `disable_entity(target_id="coffin_needle_trigger")`
    }

    return `${sigId}(challenge="${id.toLowerCase()}")`
}

export function MechanicalSkillChallenges({
    activeAdventure,
}: {
    activeAdventure: any
}) {
    // Helper to get type-safe entries of an object
    const entries = (obj: any): [string, any][] => Object.entries(obj || {})

    // Extract all mechanical skill challenges dynamically from all active scenes
    const challengesList: MechanicalChallengeItem[] = []

    if (activeAdventure && activeAdventure.scenes) {
        entries(activeAdventure.scenes).forEach(([sceneId, scene]) => {
            const sceneTitleClean = sceneId
                .replace('scene_', '')
                .replace(/_/g, ' ')
                .toUpperCase()

            // Process Social / Conversational Encounters
            if (
                scene.social_encounters &&
                Array.isArray(scene.social_encounters)
            ) {
                scene.social_encounters.forEach((soc: any) => {
                    if (
                        soc.skill_challenges &&
                        Array.isArray(soc.skill_challenges)
                    ) {
                        soc.skill_challenges.forEach((chal: any) => {
                            const mscId = generateChallengeId(
                                sceneId,
                                'soc',
                                soc.id || soc.npc_id,
                                chal.skill,
                            )
                            challengesList.push({
                                id: mscId,
                                sceneId,
                                sceneName: sceneTitleClean,
                                npcOrHazard: soc.npc_name || soc.npc_id,
                                context: soc.context,
                                type: 'social',
                                skill: chal.skill,
                                dc: chal.dc,
                                successOutcome: chal.success_outcome,
                                failureOutcome: chal.failure_outcome,
                            })
                        })
                    }
                })
            }

            // Process Exploration Encounters
            if (
                scene.exploration_encounters &&
                Array.isArray(scene.exploration_encounters)
            ) {
                scene.exploration_encounters.forEach((exp: any) => {
                    if (
                        exp.skill_challenges &&
                        Array.isArray(exp.skill_challenges)
                    ) {
                        exp.skill_challenges.forEach((chal: any) => {
                            const mscId = generateChallengeId(
                                sceneId,
                                'exp',
                                exp.id || exp.name,
                                chal.skill,
                            )
                            challengesList.push({
                                id: mscId,
                                sceneId,
                                sceneName: sceneTitleClean,
                                npcOrHazard: exp.name || exp.hazard_or_feature,
                                context: exp.context,
                                type: 'exploration',
                                skill: chal.skill,
                                dc: chal.dc,
                                successOutcome: chal.success_outcome,
                                failureOutcome: chal.failure_outcome,
                            })
                        })
                    }
                })
            }
        })
    }

    return (
        <section
            id="section-mechanical-challenges"
            className="border border-black p-6 rounded bg-amber-50/15 flex flex-col gap-6 select-all w-full mt-6">
            {/* Title Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-black pb-4 gap-2">
                <div className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-emerald-800 animate-pulse" />
                    <h2 className="font-serif text-xl font-black uppercase tracking-wide text-neutral-900">
                        Mechanical Skill Challenges
                    </h2>
                </div>
                <div className="flex items-center gap-2 font-mono text-[9px] text-emerald-800 bg-emerald-50 border border-emerald-250 px-2.5 py-1 rounded">
                    <span>
                        Active Challenge Nodes:{' '}
                        <b>{challengesList.length} Integrated Matrices</b>
                    </span>
                </div>
            </div>

            {/* Grid of Challenges */}
            {challengesList.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[...challengesList]
                        .sort((a, b) =>
                            getImaginativeTitle(a).localeCompare(
                                getImaginativeTitle(b),
                            ),
                        )
                        .map((item) => {
                            const alignedScripts =
                                getAlignedScriptsAndSequences(item.id)

                            return (
                                <div
                                    key={item.id}
                                    id={`mechanical-challenge-card-${item.id}`}
                                    className="border-2 border-stone-300 rounded-lg bg-white p-5 shadow-sm flex flex-col justify-between scroll-mt-24 cursor-default select-none text-left">
                                    <div className="flex flex-col gap-2.5">
                                        {/* Header scene label & type badge (Moved above Title box) */}
                                        <div className="flex justify-between items-center border-b border-neutral-100 pb-2">
                                            <span className="font-mono text-[8.5px] text-neutral-400 font-bold tracking-widest block uppercase">
                                                {item.sceneName}
                                            </span>
                                            <span
                                                className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase border flex items-center gap-1 ${
                                                    item.type === 'social'
                                                        ? 'bg-blue-50 border-blue-200 text-blue-800'
                                                        : 'bg-emerald-50 border-emerald-200 text-emerald-800'
                                                }`}>
                                                {item.type === 'social' ? (
                                                    <>
                                                        <MessageSquare className="w-3 h-3 text-blue-700" />
                                                        SOCIAL ENCOUNTER
                                                    </>
                                                ) : (
                                                    <>
                                                        <Compass className="w-3 h-3 text-emerald-700" />
                                                        EXPLORATION
                                                    </>
                                                )}
                                            </span>
                                        </div>

                                        {/* DYNAMIC IMAGINATIVE TITLE HEADER PANEL */}
                                        <div className="bg-neutral-900 text-[#F5F2E9] p-3.5 rounded-lg border border-neutral-800/85 -mx-1 flex items-center justify-between shadow-sm">
                                            <div className="font-serif font-black text-amber-300 text-xs sm:text-[13.5px] tracking-wide select-all leading-snug">
                                                {getImaginativeTitle(item)}
                                            </div>
                                        </div>

                                        {/* Challenge Target and DC Box */}
                                        <div className="flex flex-col gap-2.5 bg-amber-50/20 p-3 rounded border border-amber-900/10">
                                            <span className="font-mono text-[8px] font-black text-neutral-450 uppercase tracking-wider block border-b border-amber-900/5 pb-1">
                                                Mechanical Check Target
                                            </span>
                                            <div className="flex justify-between items-start gap-3">
                                                <div className="flex flex-col gap-1">
                                                    {(() => {
                                                        const match =
                                                            item.skill.match(
                                                                /([^(]+)(?:\(([^)]+)\))?/,
                                                            )
                                                        const mainSkill = match
                                                            ? match[1].trim()
                                                            : item.skill
                                                        const subSkill =
                                                            match && match[2]
                                                                ? match[2].trim()
                                                                : ''
                                                        return (
                                                            <>
                                                                <div className="text-[9.5px] text-neutral-500 font-mono uppercase tracking-wider leading-snug">
                                                                    Skill
                                                                    Domain:{' '}
                                                                    <span className="font-serif font-black text-xs text-neutral-900">
                                                                        {
                                                                            mainSkill
                                                                        }
                                                                    </span>
                                                                </div>
                                                                {subSkill && (
                                                                    <div className="text-[9.5px] text-neutral-500 font-mono uppercase tracking-wider leading-snug">
                                                                        Specialization:{' '}
                                                                        <span className="font-serif font-black text-xs text-neutral-800">
                                                                            {
                                                                                subSkill
                                                                            }
                                                                        </span>
                                                                    </div>
                                                                )}
                                                            </>
                                                        )
                                                    })()}
                                                </div>
                                                <span className="font-mono text-xl font-black text-amber-900 bg-amber-100/60 border border-amber-300/60 px-2.5 py-1 rounded select-all whitespace-nowrap leading-none align-middle">
                                                    DC {item.dc}
                                                </span>
                                            </div>
                                            {item.context && (
                                                <p className="mt-1 text-[10px] text-neutral-500 italic leading-relaxed border-t border-amber-900/5 pt-2">
                                                    {item.context}
                                                </p>
                                            )}
                                        </div>

                                        {/* Associated Encounter or NPC */}
                                        <div className="flex items-center gap-1.5 font-sans text-xs">
                                            <span className="font-mono text-[8.5px] text-neutral-400 uppercase font-medium">
                                                ASSOCIATED ENCOUNTER:
                                            </span>
                                            <span className="font-mono text-[9px] text-stone-700 font-bold">
                                                {item.npcOrHazard}
                                            </span>
                                        </div>

                                        {/* Outcomes */}
                                        <div className="flex flex-col gap-2 mt-1">
                                            {/* Success State */}
                                            <div className="bg-emerald-500/[0.02] border border-emerald-500/15 p-3 rounded-lg flex flex-col gap-2">
                                                <div className="flex items-center gap-1.5 font-mono text-[9.5px] font-bold text-emerald-800">
                                                    <span></span>{' '}
                                                    <span>
                                                        ON SUCCESS ROUTINE
                                                    </span>
                                                </div>
                                                <p className="font-sans text-xs text-neutral-700 leading-relaxed italic">
                                                    &ldquo;{item.successOutcome}
                                                    &rdquo;
                                                </p>

                                                {/* Connected Scripts & Sequences List */}
                                                <div className="border-t border-emerald-500/10 pt-2 mt-1 flex flex-col gap-2">
                                                    {/* Sequences listed first */}
                                                    {alignedScripts.sequences &&
                                                        alignedScripts.sequences
                                                            .length > 0 && (
                                                            <div className="flex flex-col gap-1">
                                                                <span className="font-mono text-[8px] font-extrabold text-neutral-400 uppercase tracking-wider block">
                                                                    Connected
                                                                    Sequences
                                                                </span>
                                                                <div className="flex flex-wrap gap-1">
                                                                    {alignedScripts.sequences.map(
                                                                        (
                                                                            seqId,
                                                                        ) => (
                                                                            <code
                                                                                key={
                                                                                    seqId
                                                                                }
                                                                                className="text-[8.5px] bg-indigo-50 text-indigo-700 border border-indigo-200/50 px-1.5 py-0.5 rounded font-mono font-bold">
                                                                                {
                                                                                    seqId
                                                                                }
                                                                            </code>
                                                                        ),
                                                                    )}
                                                                </div>
                                                            </div>
                                                        )}

                                                    {/* Script Signatures listed second (below Sequences) */}
                                                    {alignedScripts.signatures &&
                                                        alignedScripts
                                                            .signatures.length >
                                                            0 && (
                                                            <div className="flex flex-col gap-1">
                                                                <span className="font-mono text-[8px] font-extrabold text-neutral-400 uppercase tracking-wider block">
                                                                    Script
                                                                    Signatures
                                                                </span>
                                                                <div className="flex flex-wrap gap-1">
                                                                    {alignedScripts.signatures.map(
                                                                        (
                                                                            sigId,
                                                                        ) => (
                                                                            <code
                                                                                key={
                                                                                    sigId
                                                                                }
                                                                                className="text-[8.5px] bg-amber-50 text-amber-800 border border-amber-200/50 px-1.5 py-0.5 rounded font-mono font-bold select-all break-all whitespace-pre-wrap leading-relaxed text-left w-full block">
                                                                                {getParameterizedSignature(
                                                                                    sigId,
                                                                                    item.id,
                                                                                )}
                                                                            </code>
                                                                        ),
                                                                    )}
                                                                </div>
                                                            </div>
                                                        )}
                                                </div>
                                            </div>

                                            {/* Failure State */}
                                            <div className="bg-rose-500/[0.02] border border-rose-500/15 p-3 rounded-lg flex flex-col gap-2">
                                                <div className="flex items-center gap-1.5 font-mono text-[9.5px] font-bold text-rose-800">
                                                    <span></span>{' '}
                                                    <span>
                                                        ON FAILURE ROUTINE
                                                    </span>
                                                </div>
                                                <p className="font-sans text-xs text-[#8c3535] leading-relaxed italic">
                                                    &ldquo;{item.failureOutcome}
                                                    &rdquo;
                                                </p>

                                                {/* Connected Failure Script Signatures */}
                                                {getFailureSignatures(
                                                    item.id,
                                                ) &&
                                                    getFailureSignatures(
                                                        item.id,
                                                    ).length > 0 && (
                                                        <div className="border-t border-rose-500/10 pt-2 mt-1 flex flex-col gap-1.5">
                                                            <span className="font-mono text-[8px] font-extrabold text-neutral-400 uppercase tracking-wider block">
                                                                Script
                                                                Signatures
                                                            </span>
                                                            <div className="flex flex-wrap gap-1">
                                                                {getFailureSignatures(
                                                                    item.id,
                                                                ).map(
                                                                    (sigId) => (
                                                                        <code
                                                                            key={
                                                                                sigId
                                                                            }
                                                                            className="text-[8.5px] bg-rose-50 text-rose-800 border border-rose-200/50 px-1.5 py-0.5 rounded font-mono font-bold select-all break-all whitespace-pre-wrap leading-relaxed text-left w-full block">
                                                                            {getParameterizedSignature(
                                                                                sigId,
                                                                                item.id,
                                                                            )}
                                                                        </code>
                                                                    ),
                                                                )}
                                                            </div>
                                                        </div>
                                                    )}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Footer descriptor */}
                                    <div className="mt-4 pt-3 border-t border-dashed border-neutral-150 flex justify-between items-center text-[9px] font-mono text-neutral-400">
                                        <span>NODE_REF: {item.id}</span>
                                        <span className="uppercase text-[8.5px] bg-neutral-100 text-neutral-600 px-2 py-0.5 rounded font-bold font-mono">
                                            {item.sceneName} |{' '}
                                            {item.type === 'social'
                                                ? 'SOCIAL ENCOUNTER'
                                                : 'EXPLORATION'}
                                        </span>
                                    </div>
                                </div>
                            )
                        })}
                </div>
            ) : (
                <div className="border border-dashed border-neutral-300 p-8 rounded text-center text-neutral-500 font-sans text-xs bg-white flex flex-col items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-neutral-400" />
                    <p className="font-bold">
                        No mechanical skill challenges cataloged
                    </p>
                </div>
            )}
        </section>
    )
}

// Alias to maintain compatibility with any external default reference or App.tsx imports originally referencing Impacts
export const Impacts = MechanicalSkillChallenges
