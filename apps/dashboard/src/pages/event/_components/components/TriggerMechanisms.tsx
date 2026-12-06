import React from 'react'
import {
    Zap,
    Activity,
    Clock,
    Flame,
    ShieldAlert,
    Sparkles,
    Volume2,
    Moon,
    Sun,
    Shield,
    HelpCircle,
    Skull,
    TrendingUp,
    Compass,
    AlertTriangle,
    Lightbulb,
} from 'lucide-react'

interface SystemTriggerDetail {
    id: string
    triggerName: string
    triggeringCause: string
    executionFrequency: string
    resultingImpact: string
    icon: React.ElementType
    badgeStyle: string
    cardStyle: string
    conditionCheck?: string
}

const DETAILED_TRIGGERS: SystemTriggerDetail[] = [
    {
        id: 'per_hour_outdoor',
        triggerName: 'Trigger: per_hour_outdoor',
        triggeringCause:
            'Party travels over coordinates on the outdoor swamp track grid, or is actively moving within wilderness locations. Each simulated clock hour advancement triggers this check.',
        executionFrequency:
            'Every 1 hour of simulated campaign travel or outdoor exploration time.',
        resultingImpact:
            'Drives atmospheric shifts, updates weather intensity vectors (such as escalating the Hurricane Gertrude severity), and rolls for random environment encounters.',
        icon: Clock,
        badgeStyle: 'bg-indigo-50 border-indigo-200 text-indigo-700',
        cardStyle: 'border-indigo-150 bg-indigo-50/10',
        conditionCheck: "is_outdoors == true AND travel_activity == 'active'",
    },
    {
        id: 'nighttime_check',
        triggerName: 'Trigger: nighttime_check',
        triggeringCause:
            'The active clock shifts past 18:00 (Dusk) or the party initiates a prolonged rest segment in the open storm marshes without proper sheltering wards.',
        executionFrequency:
            'Triggered instantly at the transition check block from daylight to night status.',
        resultingImpact:
            'Initiates specialized storm-night phase tables. Carbon parasites manifest outside, local monster detection ranges double, and ambient cabin lighting is dynamically dimmed.',
        icon: Moon,
        badgeStyle: 'bg-purple-50 border-purple-200 w-max text-purple-700',
        cardStyle: 'border-purple-150 bg-purple-50/10',
        conditionCheck: 'game_time >= 18:00 OR duration_hours >= 6',
    },
    {
        id: 'dawn_automation',
        triggerName: 'Trigger: dawn_automation_action',
        triggeringCause:
            'The active simulator master clock reaches exactly 06:00 (Dawn). Daylight begins to break through the dark hurricane cloud covers.',
        executionFrequency:
            'Runs exactly once per simulated day cycle at dawn transition (06:00).',
        resultingImpact:
            'Clears night phase sneaking attributes, resets standard character search action pools, and sweeps low-grade swamp fog from active coordinates.',
        icon: Sun,
        badgeStyle: 'bg-amber-50 border-amber-200 text-amber-700 w-max',
        cardStyle: 'border-amber-150 bg-amber-50/10',
        conditionCheck: 'game_time == 06:00 AND cycle_complete == false',
    },
    {
        id: 'dusk_automation',
        triggerName: 'Trigger: dusk_automation_action',
        triggeringCause:
            'The active simulator master clock reaches exactly 18:00 (Dusk) as daylight fades out entirely.',
        executionFrequency:
            'Runs exactly once per simulated day cycle at dusk transition (18:00).',
        resultingImpact:
            'Dims localized lighting layers, deploys passenger emergency gas lanterns, triggers crawler activity, and shifts character stealth thresholds.',
        icon: Moon,
        badgeStyle: 'bg-zinc-100 border-zinc-200 text-zinc-700 w-max',
        cardStyle: 'border-zinc-200 bg-zinc-50/10',
        conditionCheck: 'game_time == 18:00 AND cycle_complete == false',
    },
    {
        id: 'spellcast_detected',
        triggerName: 'Trigger: spellcast_detected',
        triggeringCause:
            'An active electronic tool or static shock is triggered within the boundaries of the storm domain. High electric charges spark local atmosphere levels.',
        executionFrequency:
            'Immediately upon casting any dynamic level spell or triggering generator valves.',
        resultingImpact:
            'Triggers a Boiler Discharge probability matrix. Results in gauge failures, flashing dynamo spark emissions, or flickering carriage lighting.',
        icon: Sparkles,
        badgeStyle: 'bg-blue-50 border-blue-2 w-max text-blue-700',
        cardStyle: 'border-blue-150 bg-blue-50/10',
        conditionCheck:
            'arcane_power_expended > 0 AND magical_suppression_active == false',
    },
    {
        id: 'every_six_turns',
        triggerName: 'Trigger: every_six_turns',
        triggeringCause:
            'Sloppy, static campaign pacing, or excessive lingering inside the narrow derailed carriage channels.',
        executionFrequency:
            'Checked once every six consecutive game turns during stagnant exploration status.',
        resultingImpact:
            'Fires structural stress responses. Prompts compartment roof buckling warnings, carriage shifts on unstable bog muds, and pressure spikes.',
        icon: Activity,
        badgeStyle: 'bg-rose-50 border-rose-2 w-max text-rose-700',
        cardStyle: 'border-rose-150 bg-rose-50/10',
        conditionCheck: 'consecutive_idle_turns >= 6',
    },
    {
        id: 'per_round_combat',
        triggerName: 'Trigger: per_round_combat',
        triggeringCause:
            'Entering active combat state against elite threats. Aggressive combat actions or clashes generate severe weapon and steam field friction.',
        executionFrequency:
            'Fired automatically at the completion of each individual combat initiative round.',
        resultingImpact:
            'Localized thermodynamic sparks vent randomly, imposing fire and steam damage hazards on combatants regardless of position.',
        icon: Flame,
        badgeStyle: 'bg-red-50 border-red-2 w-max text-red-700',
        cardStyle: 'border-red-150 bg-red-50/10',
        conditionCheck:
            "combat_state == 'active' AND is_environmental_round == true",
    },
    {
        id: 'pool_reaches_max',
        triggerName: 'Trigger: pool_reaches_max',
        triggeringCause:
            'Tension dice accumulate in the pool (due to stealth check failures or over-stretching rests) up to the limit set by the current tier guidelines.',
        executionFrequency:
            'Instantly fires once the current dice count matches the pool maximum capacity (Max: 6).',
        resultingImpact:
            'Forces an immediate maximum-tension bypass cascade. The entire accumulated pool must be rolled immediately, provoking severe complications.',
        icon: ShieldAlert,
        badgeStyle: 'bg-amber-50 border-amber-2 w-max text-amber-700',
        cardStyle: 'border-amber-150 bg-amber-50/10',
        conditionCheck: 'current_tension_pool_dice >= maximum_die_capacity',
    },
    {
        id: 'loud_noise',
        triggerName: 'Trigger: player_action:loud_noise',
        triggeringCause:
            'Uncaring or clumsy actions by characters, such as blowing open baggage locks with gunpowder, detonating pressure tubes, or shouting close to quiet berths.',
        executionFrequency:
            'Fires in real-time each time a noisy, audio-breaching activity occurs.',
        resultingImpact:
            'Instantly alerts nearby wandering trackside crawlers, adds permanent penalties to subsequent party stealth checks, and triggers passenger panic.',
        icon: Volume2,
        badgeStyle: 'bg-emerald-50 border-emerald-2 w-max text-emerald-700',
        cardStyle: 'border-emerald-150 bg-emerald-50/10',
        conditionCheck:
            'acoustic_decibel_level > 80 AND detection_immunity == false',
    },
    {
        id: 'trap_triggered',
        triggerName: 'Trigger: player_action:trigger_trap',
        triggeringCause:
            'Rolling below the required safety threshold on boiler valves, or stepping blindly onto trapped security baggage locker plates.',
        executionFrequency:
            'Evaluated instantaneously on physical carriage cell intersection checking.',
        resultingImpact:
            'Launches scalding steam jets, floods the segment with choking gray smoke, or triggers a localized overhead baggage collapse.',
        icon: Skull,
        badgeStyle: 'bg-red-100 border-red-350 text-red-800',
        cardStyle: 'border-red-200 bg-red-50/5',
        conditionCheck:
            'trap_detection_check_failed == true AND mechanical_disarm_failed == true',
    },
    {
        id: 'rest_interrupted',
        triggerName: 'Trigger: rest_interrupted',
        triggeringCause:
            'Setting camp inside designated red high-risk swamp zones without placing signal flares or maintaining awake watch schedules.',
        executionFrequency: 'Checked once per 4 hours of sleeping status.',
        resultingImpact:
            'Interrupts healing loops, cancels temporary stamina buffs, and initiates a surprise combat segment with nearby swamp crawlers.',
        icon: AlertTriangle,
        badgeStyle: 'bg-rose-100 border-rose-300 text-rose-800',
        cardStyle: 'border-rose-150 bg-rose-50/5',
        conditionCheck: 'wilderness_rest_ongoing == true AND shelter_level < 3',
    },
    {
        id: 'leyline_resonance',
        triggerName: 'Trigger: dynamo_overload',
        triggeringCause:
            'Approaching high-voltage dynamo generators or steam piping grids while carrying highly conductive mechanical tooling artifacts.',
        executionFrequency:
            'Fires instantly when entering coordinates adjacent to dynamo machinery structures.',
        resultingImpact:
            "Increases the caster's electric damage out by +2 ranks while doubling wild steam explosion risks during active combat turns.",
        icon: Sparkles,
        badgeStyle: 'bg-cyan-50 border-cyan-200 text-cyan-800',
        cardStyle: 'border-cyan-150 bg-cyan-50/5',
        conditionCheck:
            'leyline_overload_ratio >= 0.50 AND crystal_charge_level > 0',
    },
    {
        id: 'stealth_detection',
        triggerName: 'Trigger: stealth_detection_check',
        triggeringCause:
            'Sneaking directly into the visual arcs of carriage conductors or guards while wearing noisy boots or carrying burning flare torches.',
        executionFrequency:
            'Checked during each movement tick across targeted hostile security zones.',
        resultingImpact:
            'Blows character cover completely, triggers localized warning sirens, and forces Conductor Mercer to demand immediate ticket verification.',
        icon: Shield,
        badgeStyle: 'bg-amber-100 border-amber-300 text-amber-800',
        cardStyle: 'border-amber-150 bg-amber-50/5',
        conditionCheck: 'stealth_roll_result < target_perception_rating',
    },
    {
        id: 'temperature_drop',
        triggerName: 'Trigger: temperature_drop_check',
        triggeringCause:
            'Reaching unheated derailed cargo compartments in deep swamp marshes, or when external hurricane gales compromise coach windows.',
        executionFrequency: 'Checked once every hour of deep exploration.',
        resultingImpact:
            'Inflicts cold wet-weather exposure fatigue. Disables standard passive health regeneration until heaters are stoked or dry coach clothes are donned.',
        icon: ShieldAlert,
        badgeStyle: 'bg-blue-100 border-blue-200 text-blue-800',
        cardStyle: 'border-blue-100 bg-blue-50/5',
        conditionCheck:
            'subterranean_depth_meters >= 100 OR blizzard_storm_active == true',
    },
    {
        id: 'item_identified',
        triggerName: 'Trigger: player_action:identify_artifact',
        triggeringCause:
            'Employing specialized high-level appraisal sheets or inspecting cargo logs under clean gaslights inside the first class passenger car.',
        executionFrequency: 'Fires on user command resolution.',
        resultingImpact:
            'Unlocks bonus lore narratives, details weapon safety checks, and checks for cargo ownership marks before equipping items.',
        icon: Lightbulb,
        badgeStyle: 'bg-emerald-100 border-emerald-250 text-emerald-800',
        cardStyle: 'border-emerald-150 bg-emerald-50/5',
        conditionCheck:
            'appraisal_tool_present == true OR sanctuary_font_active == true',
    },
    {
        id: 'threat_escalation',
        triggerName: 'Trigger: threat_escalation',
        triggeringCause:
            'Allowing warning network gauge sirens to reach maximum threshold, such as repeatedly raising local cargo panic levels.',
        executionFrequency: 'Instantly upon alert gauges reaching level 5.',
        resultingImpact:
            'Spawns heavy trackside crawler elite groups, locks secondary carriage gates, and doubles loot parameters for high-risk passenger evacuations.',
        icon: TrendingUp,
        badgeStyle: 'bg-orange-50 border-orange-200 text-orange-850',
        cardStyle: 'border-orange-100 bg-orange-50/5',
        conditionCheck: 'security_network_alert_level >= 5',
    },
    {
        id: 'flee_attempt',
        triggerName: 'Trigger: player_action:flee_combat',
        triggeringCause:
            'Declaring a desperate retreat out the carriage doors during active combat steps when current player hitpoints reach a critically low state.',
        executionFrequency:
            'Checked in real-time when the flee command triggers.',
        resultingImpact:
            'Triggers immediate free opportunity attacks for surrounding crawlers, and drops random baggage items on the train platforms.',
        icon: Compass,
        badgeStyle: 'bg-violet-100 border-violet-250 text-violet-850',
        cardStyle: 'border-violet-150 bg-violet-50/5',
        conditionCheck:
            'combat_flee_declared == true AND surrounding_foes_count > 0',
    },
    {
        id: 'merchant_refresh',
        triggerName: 'Trigger: stoker_supply_refresh',
        triggeringCause:
            'Advancing the core quest checkpoints to new chapters or returning to the locomotive after clearing the derailed carriage sites.',
        executionFrequency:
            'Fired upon entering stoker outposts after key quest updates.',
        resultingImpact:
            'Restores empty vendor supply sheets with superior grade steam valves, higher quality metal shields, and healing sulphur salve.',
        icon: HelpCircle,
        badgeStyle: 'bg-teal-50 border-teal-200 text-teal-850',
        cardStyle: 'border-teal-100 bg-teal-50/5',
        conditionCheck:
            'major_quest_stage_updated == true OR returning_from_completed_tomb == true',
    },
    {
        id: 'npc_hostility',
        triggerName: 'Trigger: npc_hostility_check',
        triggeringCause:
            'Failing ticket audits, uttering physical slurs, or attempting to pickpocket crew members during active cargo dialogue loops.',
        executionFrequency: 'Checked at dialogue node termination.',
        resultingImpact:
            'Shifts regional passenger standing instantly to hostile, locks cabin access doors, and disables trading inside the Dining Car.',
        icon: Activity,
        badgeStyle: 'bg-stone-200 border-stone-300 text-stone-800',
        cardStyle: 'border-stone-200 bg-stone-100/10',
        conditionCheck:
            'dialog_persuasion_failed == true OR critical_theft_failure == true',
    },
    {
        id: 'per_hex_traveled',
        triggerName: 'Trigger: per_hex_traveled',
        triggeringCause:
            'The party token moves exactly one train segment block across the outdoor regional swamp track grid.',
        executionFrequency:
            'Checked once per hex cell boundary crossed during active wilderness travel states.',
        resultingImpact:
            'Prompts a roll on the Express Rails Hazards Table, potentially inducing howling wind gusts, localized lightning flashes, or steel shrieks.',
        icon: Compass,
        badgeStyle: 'bg-teal-50 border-teal-200 text-teal-800',
        cardStyle: 'border-teal-150 bg-teal-50/5',
        conditionCheck:
            'hex_boundary_crossed == true AND current_movement_speed > 0',
    },
    {
        id: 'on_failed_navigation',
        triggerName: 'Trigger: on_failed_navigation',
        triggeringCause:
            'The party rolls a failure margin on their swamp track pathfinding or orientation attempt during the storm.',
        executionFrequency:
            'Occurs immediately upon declaring a failed coordinate pathfinding outcome.',
        resultingImpact:
            'Forces an instant roll on the Swamp Path Escapes Table, triggering sinking bog pits, toxic soot gas, or mudslides.',
        icon: AlertTriangle,
        badgeStyle: 'bg-rose-50 border-rose-200 text-rose-800',
        cardStyle: 'border-rose-150 bg-rose-50/5',
        conditionCheck: 'pathfinding_roll_result < 10',
    },
    {
        id: 'on_investigate_barrow_grave',
        triggerName: 'Trigger: on_investigate_cargo_crate',
        triggeringCause:
            'A character deploys physical inspection, tools, or search skills on any luggage lock or baggage pile coordinate.',
        executionFrequency:
            'Checked on completing a full search Action block inside old luggage compartments.',
        resultingImpact:
            'Initiates a lookup on the Compartment Luggage Cache roll matrix to distribute useful passenger accessories and defensive relics.',
        icon: Sparkles,
        badgeStyle: 'bg-indigo-50 border-indigo-200 text-indigo-800',
        cardStyle: 'border-indigo-150 bg-indigo-50/5',
        conditionCheck:
            'search_action_duration_hours >= 1 AND barrow_coordinate_match == true',
    },
    // --- USER SPECIFIED THEMATIC TRIGGERS ---
    {
        id: 'on_touch_giant_effigy',
        triggerName: 'Trigger: on_touch_boiler_dynamo',
        triggeringCause:
            'Direct physical touch or interaction sequence with the high-voltage electrical dynamo generator rods in the engine car.',
        executionFrequency:
            'Checked instantly upon player touch attempt inputs without insulated protective rubber shields.',
        resultingImpact:
            'Triggers immediate electric feedback shock hazards or trips the cabin safety breaker valves.',
        icon: Zap,
        badgeStyle: 'bg-blue-50 border-blue-200 text-blue-700',
        cardStyle: 'border-blue-150 bg-blue-50/5',
        conditionCheck: 'is_outdoors == true AND has_relic_shield == false',
    },
    {
        id: 'on_failed_stealth_tomb',
        triggerName: 'Trigger: on_failed_stealth_carriage',
        triggeringCause:
            "Stealth check roll falls below Conductor Mercer's ambient detection radius inside the passenger coach.",
        executionFrequency:
            'Evaluated instantly on failed active sneak maneuvers inside locked coach car lines.',
        resultingImpact:
            'Alerts Conductor Mercer who demands valid ticket credentials immediately and adds +1 die to the active Tension Pool.',
        icon: ShieldAlert,
        badgeStyle: 'bg-red-50 border-red-2 w-max text-red-700',
        cardStyle: 'border-red-150 bg-red-50/5',
        conditionCheck:
            "stealth_roll_result < 12 AND location_type == 'subterranean_tomb'",
    },
    {
        id: 'on_forage_swamp',
        triggerName: 'Trigger: on_forage_swamp',
        triggeringCause:
            'Engaging in foraging activities for swamp medicine or survival wood along the wet track limits.',
        executionFrequency:
            'Evaluated during active resource-gathering action phases in swamp coordinates.',
        resultingImpact:
            'Yields wild swamp plants (+3 Healing Reagents) or triggers deep silt sinkhole water trap checks.',
        icon: Compass,
        badgeStyle: 'bg-teal-50 border-teal-200 text-teal-800',
        cardStyle: 'border-teal-150 bg-[#ECFDF5]/20',
        conditionCheck:
            "action_type == 'forage_reagents' AND weather_intensity_severity >= 3",
    },
    {
        id: 'on_entering_undiscovered_crypt',
        triggerName: 'Trigger: on_entering_derailed_carriage',
        triggeringCause:
            'Crossing boundary thresholds into a newly discovered derailed carriage coordinate structure.',
        executionFrequency:
            'Fires exactly once when exploring previously unmapped carriage wreckage sites.',
        resultingImpact:
            'Distributes discovery XP, deploys ambient low lighting effects, and loads initial trackside crawler monster groups.',
        icon: Sparkles,
        badgeStyle: 'bg-indigo-50 border-indigo-200 text-indigo-800',
        cardStyle: 'border-indigo-150 bg-[#EEF2FF]/20',
        conditionCheck:
            'crypt_mapped_state == false AND party_hex_intersection == crypt_entrance',
    },
    {
        id: 'on_decipher_runes',
        triggerName: 'Trigger: on_decipher_blueprints',
        triggeringCause:
            "Attempting to read or translate the train's complicated piping schematics and engine valve registers.",
        executionFrequency:
            'Checked on active mechanical inspection command completion.',
        resultingImpact:
            'Reveals vital boiler operations logs, cargo manifests, or accidentally triggers a safety steam release feedback spray.',
        icon: Lightbulb,
        badgeStyle: 'bg-emerald-100 border-emerald-250 text-emerald-800',
        cardStyle: 'border-emerald-150 bg-[#ECFDF5]/20',
        conditionCheck:
            'character_language_comprehension_skills.giant_dialect >= 1',
    },
    {
        id: 'hourly_climate_shift',
        triggerName: 'Trigger: hourly_climate_shift',
        triggeringCause:
            'The automated regional master calendar clock advances by exactly one full weather scheduling hour.',
        executionFrequency:
            'Evaluated every 60 real-time simulated environment ticks.',
        resultingImpact:
            'Cycles outdoor rainstorms, drifting heavy hurricane center winds, and updating storm surges.',
        icon: Clock,
        badgeStyle: 'bg-zinc-100 border-zinc-200 text-zinc-700 w-max',
        cardStyle: 'border-zinc-200 bg-zinc-50/10',
        conditionCheck:
            "simulation_ticks % 60 == 0 AND current_zone_layer == 'outdoor_wilderness'",
    },
]

const TRIGGER_LABELS: Record<string, string> = {
    per_hour_outdoor: 'HOURLY TRAVEL',
    nighttime_check: 'NIGHT PHASE',
    dawn_automation: 'DAWN RESET',
    dusk_automation: 'DUSK PHASE',
    spellcast_detected: 'BOILER CHARGE',
    every_six_turns: 'PACE INTERVAL',
    per_round_combat: 'ROUND DYNAMICS',
    pool_reaches_max: 'TENSION REACH',
    loud_noise: 'ACOUSTIC ALERT',
    trap_triggered: 'HAZARD ACTION',
    rest_interrupted: 'REST INTERRUPT',
    leyline_resonance: 'DYNAMO OVERLOAD',
    parent_loc: 'CARRIAGE STATE',
    stealth_detection: 'SECURITY CHECK',
    temperature_drop: 'CLIMATE UPDATE',
    item_identified: 'APPRAISAL CMD',
    threat_escalation: 'CRAWLER ATTACK',
    flee_attempt: 'TACTICAL FLEE',
    merchant_refresh: 'SUPPLY RESTOCK',
    npc_hostility: 'NPC DIALOGUE',
    per_hex_traveled: 'TRACK STEPPING',
    on_failed_navigation: 'NAVIGATION FAIL',
    on_investigate_barrow_grave: 'CRATE EXPLORE',
    on_touch_giant_effigy: 'ROD TOUCH Check',
    on_failed_stealth_tomb: 'TICKET AUDIT',
    on_forage_swamp: 'SWAMP FORAGE',
    on_entering_undiscovered_crypt: 'CARRIAGE DISCOVER',
    on_decipher_runes: 'BLUEPRINTS DISCOVER',
    hourly_climate_shift: 'WEATHER CYCLE',
}

export function TriggerMechanisms({ subject }: { subject: any }) {
    // Sort the triggers list alphabetically by clean display name
    const sortedTriggers = [...DETAILED_TRIGGERS].sort((a, b) => {
        const nameA = a.triggerName
            .replace(/^Trigger:\s*/i, '')
            .replace(/^Script:\s*/i, '')
            .toLowerCase()
        const nameB = b.triggerName
            .replace(/^Trigger:\s*/i, '')
            .replace(/^Script:\s*/i, '')
            .toLowerCase()
        return nameA.localeCompare(nameB)
    })

    // Split the triggers list evenly into 2 columns for a clean sidebar-free grid
    const midIndex = Math.ceil(sortedTriggers.length / 2)
    const column1Triggers = sortedTriggers.slice(0, midIndex)
    const column2Triggers = sortedTriggers.slice(midIndex)

    return (
        <section
            id="section-trigger-mechanisms"
            className="border border-black p-6 rounded bg-[#FCFAF2] flex flex-col gap-6 select-all">
            <div className="flex items-center gap-2 border-b border-black pb-3">
                <Zap className="w-5 h-5 text-indigo-700 animate-pulse" />
                <h2 className="font-serif text-xl font-black uppercase tracking-wide text-neutral-900">
                    Triggers
                </h2>
            </div>

            {/* Two-Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 font-mono text-[10px]">
                {/* Column 1 */}
                <div className="flex flex-col gap-4">
                    {column1Triggers.map((t) => {
                        const IconComponent = t.icon
                        return (
                            <div
                                key={t.id}
                                className={`p-4 rounded border border-neutral-900 bg-white flex flex-col gap-2.5 transition-all shadow-xs`}>
                                <div className="flex justify-between items-start gap-1">
                                    <div className="flex items-center gap-2">
                                        <IconComponent className="w-4 h-4 text-neutral-800" />
                                        <span className="font-black text-neutral-900 leading-tight uppercase select-all">
                                            {t.triggerName
                                                .replace(/^Trigger:\s*/i, '')
                                                .replace(/^Script:\s*/i, '')}
                                        </span>
                                    </div>
                                    <span
                                        className={`text-[8px] font-mono px-1.5 py-0.5 border rounded uppercase font-bold text-center ${t.badgeStyle}`}>
                                        {TRIGGER_LABELS[t.id] ||
                                            'ACTIVE PROTOCOL'}
                                    </span>
                                </div>

                                <div className="text-neutral-700 select-all leading-relaxed">
                                    <span className="font-bold text-neutral-400 uppercase text-[8px] block">
                                        Triggering Cause:
                                    </span>
                                    {t.triggeringCause}
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 border-t border-black/5 pt-2">
                                    <div>
                                        <span className="font-bold text-neutral-400 uppercase text-[8px] block">
                                            Check Frequency:
                                        </span>
                                        <span className="text-neutral-600 select-all">
                                            {t.executionFrequency}
                                        </span>
                                    </div>
                                    <div>
                                        <span className="font-bold text-neutral-400 uppercase text-[8px] block">
                                            System Consequence:
                                        </span>
                                        <span className="text-neutral-600 select-all">
                                            {t.resultingImpact}
                                        </span>
                                    </div>
                                </div>

                                {t.conditionCheck && (
                                    <div className="border-t border-black/5 pt-2 flex flex-col gap-0.5">
                                        <span className="font-bold text-neutral-400 uppercase text-[8px] block">
                                            Condition check:
                                        </span>
                                        <code className="text-rose-700 bg-rose-50/50 px-1.5 py-0.5 rounded border border-rose-200/50 text-[9px] font-bold w-fit font-mono">
                                            {t.conditionCheck}
                                        </code>
                                    </div>
                                )}
                            </div>
                        )
                    })}
                </div>

                {/* Column 2 */}
                <div className="flex flex-col gap-4">
                    {column2Triggers.map((t) => {
                        const IconComponent = t.icon
                        return (
                            <div
                                key={t.id}
                                className={`p-4 rounded border border-neutral-900 bg-white flex flex-col gap-2.5 transition-all shadow-xs`}>
                                <div className="flex justify-between items-start gap-1">
                                    <div className="flex items-center gap-2">
                                        <IconComponent className="w-4 h-4 text-neutral-800" />
                                        <span className="font-black text-neutral-900 leading-tight uppercase select-all">
                                            {t.triggerName
                                                .replace(/^Trigger:\s*/i, '')
                                                .replace(/^Script:\s*/i, '')}
                                        </span>
                                    </div>
                                    <span
                                        className={`text-[8px] font-mono px-1.5 py-0.5 border rounded uppercase font-bold text-center ${t.badgeStyle}`}>
                                        {TRIGGER_LABELS[t.id] ||
                                            'ACTIVE PROTOCOL'}
                                    </span>
                                </div>

                                <div className="text-neutral-700 select-all leading-relaxed">
                                    <span className="font-bold text-neutral-400 uppercase text-[8px] block">
                                        Triggering Cause:
                                    </span>
                                    {t.triggeringCause}
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 border-t border-black/5 pt-2">
                                    <div>
                                        <span className="font-bold text-neutral-400 uppercase text-[8px] block">
                                            Check Frequency:
                                        </span>
                                        <span className="text-neutral-600 select-all">
                                            {t.executionFrequency}
                                        </span>
                                    </div>
                                    <div>
                                        <span className="font-bold text-neutral-400 uppercase text-[8px] block">
                                            System Consequence:
                                        </span>
                                        <span className="text-neutral-600 select-all">
                                            {t.resultingImpact}
                                        </span>
                                    </div>
                                </div>

                                {t.conditionCheck && (
                                    <div className="border-t border-black/5 pt-2 flex flex-col gap-0.5">
                                        <span className="font-bold text-neutral-400 uppercase text-[8px] block">
                                            Condition check:
                                        </span>
                                        <code className="text-rose-700 bg-rose-50/50 px-1.5 py-0.5 rounded border border-rose-200/50 text-[9px] font-bold w-fit font-mono">
                                            {t.conditionCheck}
                                        </code>
                                    </div>
                                )}
                            </div>
                        )
                    })}
                </div>
            </div>

            {/* Timecoded Triggers Ledger Section */}
            <div className="border bg-white mt-4 p-5 rounded border-neutral-300 shadow-sm font-sans">
                <div className="flex items-center gap-2 border-b border-neutral-200 pb-2.5 mb-4">
                    <Clock className="w-4 h-4 text-indigo-700" />
                    <h3 className="font-serif text-sm font-black uppercase text-neutral-900 tracking-wide">
                        Timecoded Triggers Reference
                    </h3>
                </div>
                <p className="text-neutral-600 text-[11px] mb-4 leading-relaxed">
                    The following diagnostic ledger maps active system triggers
                    onto specific train timelines and operational scenarios,
                    helping path planners anticipate real-time game state
                    updates.
                </p>

                <div className="flex flex-col gap-6">
                    {[
                        {
                            categoryName: 'Express Daily Cycles',
                            description:
                                'Scheduled automation events triggered as the campaign master clock moves through day and night phases.',
                            triggers: [
                                {
                                    timecode: '06:00:00',
                                    name: 'Dawn Phase Weather Refresh',
                                    id: 'dawn_automation',
                                },
                                {
                                    timecode: '12:00:00',
                                    name: 'Spontaneous Fuel Core Stock Refresh',
                                    id: 'merchant_refresh',
                                },
                                {
                                    timecode: '18:00:00',
                                    name: 'Dusk Phase Carriage Lamp Deployments',
                                    id: 'dusk_automation',
                                },
                                {
                                    timecode: '22:00:00',
                                    name: 'Nighttime Parasite Attacks in Swamp',
                                    id: 'nighttime_check',
                                },
                            ],
                        },
                        {
                            categoryName: 'Combat Round Increments',
                            description:
                                'Real-time action increments and boiler fail-safes checked during active skirmish tracking.',
                            triggers: [
                                {
                                    timecode: 'T+0:00:06 (Round 1)',
                                    name: 'Scalding Boiler Steam Discharge Hazard',
                                    id: 'per_round_combat',
                                },
                                {
                                    timecode: 'T+0:00:36 (Round 6)',
                                    name: 'Overhead Carriage Shifting Fatigue Check',
                                    id: 'every_six_turns',
                                },
                                {
                                    timecode: 'T+0:01:00 (Round 10)',
                                    name: 'Trackside Crawler Vanguard Swarm',
                                    id: 'threat_escalation',
                                },
                                {
                                    timecode: 'T+0:01:12 (Round 12)',
                                    name: 'Desperate Carriage Jump & Opportunity Strikes',
                                    id: 'flee_attempt',
                                },
                            ],
                        },
                        {
                            categoryName: 'Hazard & Exploration Intervals',
                            description:
                                'Interval triggers that track party resource depletion, noise levels, and spatial security parameters.',
                            triggers: [
                                {
                                    timecode: 'T+0:10:00',
                                    name: 'Acoustic Noise Signal Check',
                                    id: 'player_action:loud_noise',
                                },
                                {
                                    timecode: 'T+0:30:00',
                                    name: 'Carriage Breaker Valve Intercept',
                                    id: 'player_action:trigger_trap',
                                },
                                {
                                    timecode: 'T+1:00:00',
                                    name: 'Wet Marsh Cold-Exposure Fatigue Shift',
                                    id: 'temperature_drop_check',
                                },
                                {
                                    timecode: 'T+4:00:00',
                                    name: 'Damp Swamp Rest Interruption Roll',
                                    id: 'rest_interrupted',
                                },
                            ],
                        },
                    ].map((group, groupIdx) => (
                        <div
                            key={groupIdx}
                            className="bg-neutral-50/70 p-4 border border-neutral-200 rounded flex flex-col gap-3">
                            <div>
                                <span className="font-mono font-bold text-neutral-400 uppercase text-[8px] tracking-[0.05em] block">
                                    Category:
                                </span>
                                <span className="font-serif font-black text-xs text-neutral-900 uppercase">
                                    {group.categoryName}
                                </span>
                                <p className="text-[10px] text-neutral-500 mt-0.5 leading-relaxed">
                                    {group.description}
                                </p>
                            </div>

                            <div className="flex flex-col border border-neutral-200 rounded bg-white overflow-hidden font-mono text-[10.5px]">
                                {group.triggers.map((trigger, triggerIdx) => (
                                    <div
                                        key={trigger.id}
                                        className={`grid grid-cols-1 md:grid-cols-2 items-center hover:bg-neutral-50/50 transition-colors ${
                                            triggerIdx !==
                                            group.triggers.length - 1
                                                ? 'border-b border-neutral-200'
                                                : ''
                                        }`}>
                                        {/* Timecode Column */}
                                        <div className="p-3 bg-neutral-50 border-r border-neutral-200 flex items-center gap-2">
                                            <span className="text-neutral-400 text-[8.5px] font-bold">
                                                TIMECODE
                                            </span>
                                            <code className="bg-neutral-200 text-neutral-800 px-2 py-0.5 rounded leading-none text-[9.5px] font-bold">
                                                {trigger.timecode}
                                            </code>
                                        </div>

                                        {/* Name & ID Column */}
                                        <div className="p-3 flex justify-between items-center gap-4 flex-wrap">
                                            <div className="flex flex-col select-all">
                                                <span className="font-bold text-neutral-900 font-sans">
                                                    {trigger.name}
                                                </span>
                                                <div className="flex items-center gap-1 mt-0.5">
                                                    <span className="text-[8px] text-neutral-400 font-bold uppercase tracking-wider">
                                                        ID:
                                                    </span>
                                                    <code className="text-[9px] bg-neutral-100 text-neutral-600 px-1 py-0.1 rounded font-bold">
                                                        {trigger.id}
                                                    </code>
                                                </div>
                                            </div>
                                            <span className="text-[8px] bg-indigo-50 border border-indigo-200/50 text-indigo-700 px-1.5 py-0.5 rounded font-bold leading-none uppercase">
                                                SCHEDULED
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
