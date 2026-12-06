import React from 'react'
import { Braces } from 'lucide-react'

interface ScriptSpec {
    id: string
    name: string
    description: string
    category: string
    parameters: {
        name: string
        type: string
        required: boolean
        description: string
    }[]
    example: string
}

const SCRIPT_SPECIFICATIONS: ScriptSpec[] = [
    {
        id: 'apply_fog',
        name: 'Apply Fog',
        description:
            'Spawns dense misty clouds blocking regional line-of-sight tracking parameters.',
        category: 'Atmospheric Control',
        parameters: [
            {
                name: 'density_percent',
                type: 'string',
                required: true,
                description: 'Percent density value of current fog.',
            },
            {
                name: 'perception_modifier_dc',
                type: 'number',
                required: true,
                description: 'Handicap value added to passive perception.',
            },
            {
                name: 'dynamic_vision_blocked',
                type: 'boolean',
                required: true,
                description:
                    'Instructs coordinate systems that long sight is unavailable.',
            },
        ],
        example:
            '{ type: "apply_fog", dat: { density_percent: "92%", perception_modifier_dc: 4, dynamic_vision_blocked: true } }',
    },
    {
        id: 'apply_global_effect',
        name: 'Apply Global Effect',
        description:
            'Mutates atmospheric parameters across standard travel environments.',
        category: 'Atmospheric Control',
        parameters: [
            {
                name: 'rain_rate_dc',
                type: 'number',
                required: false,
                description: 'Weather travel skill difficulty check.',
            },
            {
                name: 'ambient_light_opacity',
                type: 'string',
                required: false,
                description: 'Visibility obscuration rating.',
            },
            {
                name: 'primary_element',
                type: 'string',
                required: false,
                description: 'The overriding element.',
            },
        ],
        example:
            '{ type: "apply_global_effect", dat: { rain_rate_dc: 12, ambient_light_opacity: "85%", primary_element: "Acid Rainstorm" } }',
    },
    {
        id: 'apply_vfx',
        name: 'Apply Visual Effects (VFX)',
        description:
            'Fires atmospheric elemental graphic shaders across selected grid positions or players.',
        category: 'Atmospheric Control',
        parameters: [
            {
                name: 'effect_name',
                type: 'string',
                required: true,
                description: 'Visual shader preset key.',
            },
            {
                name: 'intensity',
                type: 'string',
                required: true,
                description:
                    "Strength scaling coefficients ('low' | 'medium' | 'high').",
            },
            {
                name: 'target_player',
                type: 'string',
                required: false,
                description: 'Target participant key.',
            },
        ],
        example:
            '{ type: "apply_vfx", dat: { effect_name: "electric_conduit", intensity: "medium", target_player: "party_tank" } }',
    },
    {
        id: 'aurora_discharge',
        name: 'Aurora Discharge',
        description:
            'Creates severe high-canopy electromagnetic storm arrays scrambling visual compass targets.',
        category: 'Atmospheric Control',
        parameters: [
            {
                name: 'color_spectrum',
                type: 'string',
                required: true,
                description: 'Visual emission preset colors.',
            },
            {
                name: 'interference_field_strength',
                type: 'string',
                required: true,
                description: 'Signal degradation tier.',
            },
            {
                name: 'metallic_attraction',
                type: 'boolean',
                required: true,
                description: 'Attracts discharges to metallic structures.',
            },
        ],
        example:
            '{ type: "aurora_discharge", dat: { color_spectrum: "violet-blue", interference_field_strength: "severe", metallic_attraction: true } }',
    },
    {
        id: 'camera_shake',
        name: 'Camera Shake',
        description:
            'Shakes DM and player views, warning of geological destabilizations in underground chambers.',
        category: 'Procedural Danger',
        parameters: [
            {
                name: 'intensity_magnitude',
                type: 'number',
                required: true,
                description:
                    'Magnitude intensity coefficient of seismic tremor.',
            },
            {
                name: 'decay_duration_seconds',
                type: 'number',
                required: true,
                description: 'Tremor decay time.',
            },
            {
                name: 'structural_fatigue_index',
                type: 'string',
                required: true,
                description: 'Relative tomb structural damage scaling.',
            },
        ],
        example:
            '{ type: "camera_shake", dat: { intensity_magnitude: 4.5, decay_duration_seconds: 3.2, structural_fatigue_index: "1.2%" } }',
    },
    {
        id: 'cold_snap',
        name: 'Cold Snap',
        description:
            'Triggers a rapid dropping of temperatures, freezing surface wet mud layers and inflicting chilled status.',
        category: 'Atmospheric Control',
        parameters: [
            {
                name: 'temperature_drop_fahrenheit',
                type: 'number',
                required: true,
                description: 'Amount of temperature drop inside target area.',
            },
        ],
        example:
            '{ type: "cold_snap", dat: { temperature_drop_fahrenheit: 15 } }',
    },
    {
        id: 'consume_spell_slot',
        name: 'Consume Spell Slot',
        description:
            'Reduces caster dynamic elemental spellslot values inside resources database.',
        category: 'State Modifier',
        parameters: [
            {
                name: 'level',
                type: 'number',
                required: true,
                description:
                    'Integer representing spell tier ranking slots (1 to 9).',
            },
        ],
        example: '{ type: "consume_spell_slot", dat: { level: 2 } }',
    },
    {
        id: 'damage_party',
        name: 'Damage Party',
        description:
            'Reduces active hitpoints across party arrays from hazards.',
        category: 'Procedural Danger',
        parameters: [
            {
                name: 'damage_type',
                type: 'string',
                required: true,
                description: 'Elemental affinity profile of hit.',
            },
            {
                name: 'roll',
                type: 'string',
                required: true,
                description: 'Roll code calculating final loss values.',
            },
        ],
        example:
            '{ type: "damage_party", dat: { damage_type: "force", roll: "2d10" } }',
    },
    {
        id: 'dawn_automation',
        name: 'Dawn Automation',
        description:
            'Automated standard morning sweep. Resets daily activity budgets and sweeps resting nocturnal creatures.',
        category: 'Automated Process',
        parameters: [],
        example: '{ type: "dawn_automation", dat: {} }',
    },
    {
        id: 'deduct_currency',
        name: 'Deduct Currency',
        description:
            'Extracts specific currency amounts from party financial balances.',
        category: 'State Modifier',
        parameters: [
            {
                name: 'gold',
                type: 'number',
                required: true,
                description: 'Amount of gold raw coins to subtract.',
            },
        ],
        example: '{ type: "deduct_currency", dat: { gold: 150 } }',
    },
    {
        id: 'disable_entity',
        name: 'Disable Entity',
        description:
            'Deactivates physical traps, security monitors, energy shields, or hostile triggers.',
        category: 'State Modifier',
        parameters: [
            {
                name: 'target_id',
                type: 'string',
                required: true,
                description: 'Target entity reference path.',
            },
        ],
        example:
            '{ type: "disable_entity", dat: { target_id: "traps.coffin_static_charge" } }',
    },
    {
        id: 'dusk_automation',
        name: 'Dusk Automation',
        description:
            'Enables village twilight lantern assets and schedules nocturnal guard shifts.',
        category: 'Automated Process',
        parameters: [],
        example: '{ type: "dusk_automation", dat: {} }',
    },
    {
        id: 'echo_battle',
        name: 'Echo of Battle',
        description:
            'Plays faint, metallic battlefield clashing echoes and prompts wisdom sanity checks among participants.',
        category: 'Atmospheric Control',
        parameters: [
            {
                name: 'volume_db',
                type: 'number',
                required: true,
                description: 'Sound volume decibel rating.',
            },
        ],
        example: '{ type: "echo_battle", dat: { volume_db: -12 } }',
    },
    {
        id: 'echo_sorrow',
        name: 'Echo of Sorrow',
        description:
            'Broadcasts weeping acoustic sighs of giant origins, briefly reducing party movement speed.',
        category: 'Atmospheric Control',
        parameters: [
            {
                name: 'duration_rounds',
                type: 'number',
                required: true,
                description:
                    'Movement speed penalty lifetime in active game cycles.',
            },
        ],
        example: '{ type: "echo_sorrow", dat: { duration_rounds: 3 } }',
    },
    {
        id: 'elemental_damage',
        name: 'Elemental Damage Strike',
        description:
            'Smites coordinates, delivering severe direct affinity-based damage dynamically.',
        category: 'Procedural Danger',
        parameters: [
            {
                name: 'damage',
                type: 'string',
                required: false,
                description: 'Damage die equation roll.',
            },
            {
                name: 'metal_preference',
                type: 'boolean',
                required: false,
                description:
                    'Pins lightning strikes specifically to metallic structures.',
            },
        ],
        example:
            '{ type: "elemental_damage", dat: { damage: "3d6", metal_preference: true } }',
    },
    {
        id: 'every_six_turns',
        name: 'Pacing Interval',
        description:
            'Fires once every six consecutive game turns during stagnant exploration to introduce tension shifts.',
        category: 'Automated Process',
        parameters: [],
        example: '{ type: "every_six_turns", dat: {} }',
    },
    {
        id: 'flee_attempt',
        name: 'Desperate Retreat Check',
        description:
            'Evaluates immediate escape action requests, prompting free penalty attacks for nearby foes.',
        category: 'Combat Resolution',
        parameters: [],
        example: '{ type: "flee_attempt", dat: {} }',
    },
    {
        id: 'geomagnetic_pull',
        name: 'Geomagnetic Pull Shift',
        description:
            'Alters gravity profiles, imposing extreme action costs on heavy metal armored participants.',
        category: 'Atmospheric Control',
        parameters: [
            {
                name: 'relative_gravity_rating',
                type: 'string',
                required: true,
                description: "Gravity rating (e.g. '0.8G').",
            },
            {
                name: 'heavy_armor_action_tax',
                type: 'string',
                required: true,
                description: 'Action points penalty added.',
            },
            {
                name: 'levitation_threshold_weight_g',
                type: 'number',
                required: true,
                description: 'Maximum threshold weight in grams for floating.',
            },
        ],
        example:
            '{ type: "geomagnetic_pull", dat: { relative_gravity_rating: "0.8G", heavy_armor_action_tax: "+2", levitation_threshold_weight_g: 50 } }',
    },
    {
        id: 'grant_item',
        name: 'Grant Item',
        description:
            "Places a named, specific item from regional blueprints directly into the adventurers' storage containers.",
        category: 'State Modifier',
        parameters: [
            {
                name: 'item_id',
                type: 'string',
                required: true,
                description:
                    'The resource path identifying the item catalog key.',
            },
            {
                name: 'count',
                type: 'number',
                required: false,
                description: 'Amount of copy stacks to include. Defaults to 1.',
            },
            {
                name: 'awakened',
                type: 'boolean',
                required: false,
                description:
                    'Instructs the items system to wake dormant elemental properties immediately.',
            },
        ],
        example:
            '{ type: "grant_item", dat: { item_id: "items.blade_of_guardianship", awakened: true } }',
    },
    {
        id: 'grant_party_buff',
        name: 'Grant Party Buff',
        description:
            'Gifts dynamic resistances, stat enhancements, or protection boons to all party members.',
        category: 'State Modifier',
        parameters: [
            {
                name: 'buff_name',
                type: 'string',
                required: true,
                description: 'The active immunity trait name.',
            },
            {
                name: 'duration_minutes',
                type: 'number',
                required: true,
                description: 'Lifetime countdown duration of active benefits.',
            },
        ],
        example:
            '{ type: "grant_party_buff", dat: { buff_name: "Lightning Resistance", duration_minutes: 60 } }',
    },
    {
        id: 'initiate_dialogue',
        name: 'Initiate Dialogue',
        description:
            'Summons and locks the UI focus onto active branch choice lists with defined NPCs.',
        category: 'Narrative Orchestrator',
        parameters: [
            {
                name: 'dialogue_tree_id',
                type: 'string',
                required: true,
                description:
                    'Identifier of the branching node discussion graph.',
            },
            {
                name: 'target_npc_id',
                type: 'string',
                required: true,
                description: 'Unique character ID code within the region.',
            },
        ],
        example:
            '{ type: "initiate_dialogue", dat: { dialogue_tree_id: "dt_elara_hub", target_npc_id: "elara" } }',
    },
    {
        id: 'magical_chaos',
        name: 'Magical Chaos Surge Tracker',
        description:
            'Applies wild, volatile high-magic interference parameters to physical spells.',
        category: 'Atmospheric Control',
        parameters: [
            {
                name: 'core_surge_chance',
                type: 'string',
                required: true,
                description: 'Trigger probability percentage string.',
            },
            {
                name: 'backlash_coefficient',
                type: 'string',
                required: true,
                description: 'Thermal hazard level ratings.',
            },
            {
                name: 'volatile_potency',
                type: 'boolean',
                required: true,
                description:
                    'Enhances base spell damage output at the risk of backfiring.',
            },
        ],
        example:
            '{ type: "magical_chaos", dat: { core_surge_chance: "25%", backlash_coefficient: "high", volatile_potency: true } }',
    },
    {
        id: 'mana_static',
        name: 'Mana Static Field',
        description:
            'Floods the air current with shimmering magical dust particles, boosting spell output but increasing spell casting failure rates.',
        category: 'Atmospheric Control',
        parameters: [
            {
                name: 'damage_multiplier',
                type: 'string',
                required: true,
                description: 'Arcane damage magnifier scaling.',
            },
            {
                name: 'failed_spellcast_penalty',
                type: 'string',
                required: true,
                description: 'Spell failure probability increment.',
            },
            {
                name: 'particle_luminosity',
                type: 'number',
                required: true,
                description: 'Luminosity rate measured in Lumens.',
            },
        ],
        example:
            '{ type: "mana_static", dat: { damage_multiplier: "1.5x", failed_spellcast_penalty: "+15%", particle_luminosity: 180 } }',
    },
    {
        id: 'merchant_refresh',
        name: 'Merchant Refresh',
        description:
            'Restores village inventory sheets, restocking high-demand tools and random spell components.',
        category: 'Automated Process',
        parameters: [],
        example: '{ type: "merchant_refresh", dat: {} }',
    },
    {
        id: 'nighttime_check',
        name: 'Nighttime Check',
        description:
            'Initializes specialized nocturnal hazard checks, adjusting ambient visibility levels across moist regional zones.',
        category: 'Automated Process',
        parameters: [],
        example: '{ type: "nighttime_check", dat: {} }',
    },
    {
        id: 'per_round_combat',
        name: 'Combat Round Trigger',
        description:
            'Executed at the end of each active combat round to process environmental conditions or hazards.',
        category: 'Combat Resolution',
        parameters: [],
        example: '{ type: "per_round_combat", dat: {} }',
    },
    {
        id: 'planar_resonance',
        name: 'Planar Resonance Whisper',
        description:
            'Siphons deep runic knowledge from interplanar boundaries, taxing party sanity limits.',
        category: 'Atmospheric Control',
        parameters: [
            {
                name: 'ambient_sanity_drain_roll',
                type: 'string',
                required: true,
                description: 'Sanity drain roll value.',
            },
            {
                name: 'cognitive_inspiration_benefit',
                type: 'string',
                required: true,
                description: 'Inspirational trait profit bonus.',
            },
            {
                name: 'rift_frequency_hz',
                type: 'number',
                required: true,
                description: 'Dimensional energy wavelength resonance index.',
            },
        ],
        example:
            '{ type: "planar_resonance", dat: { ambient_sanity_drain_roll: "1d4", cognitive_inspiration_benefit: "+1d6", rift_frequency_hz: 432 } }',
    },
    {
        id: 'play_audio',
        name: 'Play Audio',
        description:
            'Dispatches ambient sound effects or swaps active tactical background battle tracks.',
        category: 'Atmospheric Control',
        parameters: [
            {
                name: 'cue',
                type: 'string',
                required: true,
                description:
                    'Reference selector parameter of the target soundscape asset.',
            },
        ],
        example:
            '{ type: "play_audio", dat: { cue: "audiovisual_cues.soundscapes.sfx_rune_hum" } }',
    },
    {
        id: 'play_cutscene',
        name: 'Play Cutscene',
        description:
            'Halts real-time gameplay controls and plays an engaging narrative screenplay sequence.',
        category: 'Narrative Orchestrator',
        parameters: [
            {
                name: 'screenplay_id',
                type: 'string',
                required: true,
                description:
                    'Must match an ID in the screenplay definitions database.',
            },
            {
                name: 'playback_behavior',
                type: 'string',
                required: true,
                description:
                    "Governs input lock layers (e.g., 'blocking' or 'non_blocking').",
            },
            {
                name: 'interruptible',
                type: 'boolean',
                required: false,
                description:
                    'Determines if players can actively click past cinematic dialogue strings.',
            },
        ],
        example:
            '{ type: "play_cutscene", dat: { screenplay_id: "sp_vorguns_resolution", playback_behavior: "blocking" } }',
    },
    {
        id: 'player_action:loud_noise',
        name: 'Loud Noise Detection',
        description:
            'Instantly alerts nearby wandering monsters, creating stealth check penalties after high-acoustic activities.',
        category: 'Procedural Danger',
        parameters: [],
        example: '{ type: "player_action:loud_noise", dat: {} }',
    },
    {
        id: 'player_action:trigger_trap',
        name: 'Trap Detonation Actuator',
        description:
            'Processes physical trap triggers when a character steps onto pressure-sensitive floor tiles.',
        category: 'Procedural Danger',
        parameters: [],
        example: '{ type: "player_action:trigger_trap", dat: {} }',
    },
    {
        id: 'remove_item',
        name: 'Remove Item',
        description:
            'Extracts and discards targeted inventory materials from party bags.',
        category: 'State Modifier',
        parameters: [
            {
                name: 'item_id',
                type: 'string',
                required: true,
                description: 'Target resource path ID of the expendable.',
            },
            {
                name: 'count',
                type: 'number',
                required: false,
                description:
                    'Quantity of item structures to delete. Defaults to 1.',
            },
        ],
        example:
            '{ type: "remove_item", dat: { item_id: "items.ancient_stone_rune", count: 1 } }',
    },
    {
        id: 'rest_interrupted',
        name: 'Camp Rest Interruption',
        description:
            'Triggers camp rest disruptions and ambush encounters when sleeping in unwarded wilderness locations.',
        category: 'Procedural Danger',
        parameters: [],
        example: '{ type: "rest_interrupted", dat: {} }',
    },
    {
        id: 'roll_saving_throw',
        name: 'Roll Saving Throw',
        description:
            'Performs reactive stat checks to shrug off environmental blast fallout.',
        category: 'Procedural Danger',
        parameters: [
            {
                name: 'ability',
                type: 'string',
                required: true,
                description: 'Primary character stat used for checks.',
            },
            {
                name: 'dc',
                type: 'number',
                required: true,
                description: 'Boundary pass index.',
            },
        ],
        example:
            '{ type: "roll_saving_throw", dat: { ability: "Intelligence (Arcana)", dc: 16 } }',
    },
    {
        id: 'roll_skill_check',
        name: 'Roll Skill Check',
        description:
            'Evaluates standard attribute proficiency boundaries against targeted action obstacles.',
        category: 'Procedural Danger',
        parameters: [
            {
                name: 'skill',
                type: 'string',
                required: true,
                description: 'Skill asset identifier name.',
            },
            {
                name: 'dc',
                type: 'number',
                required: true,
                description:
                    'Difficulty Class (DC), the boundary index required to succeed.',
            },
        ],
        example:
            '{ type: "roll_skill_check", dat: { skill: "Sleight of Hand (Thieves\' Tools)", dc: 14 } }',
    },
    {
        id: 'script_arc_shock',
        name: 'Script: Arc-Lightning Shock',
        description:
            'Discharges static electricity arcs onto metal armor wearers, forcing saving throws in stormy environments.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'severity_multiplier',
                type: 'number',
                required: true,
                description: 'A multiplier scaling the damage output.',
            },
        ],
        example:
            '{ type: "script_arc_shock", dat: { severity_multiplier: 1.2 } }',
    },
    {
        id: 'script_cloud_face',
        name: 'Script: Giant Cloud Face',
        description:
            "Creates high-canopy cloud vapor formations portraying the sleeping giant's solemn profile.",
        category: 'Table Outcome',
        parameters: [
            {
                name: 'visual_duration_seconds',
                type: 'number',
                required: true,
                description: 'Lifespan of the visual atmospheric presentation.',
            },
        ],
        example:
            '{ type: "script_cloud_face", dat: { visual_duration_seconds: 45 } }',
    },
    {
        id: 'script_cold_snap',
        name: 'Script: Cold Snap Trigger',
        description:
            'Evaluates standard temperature drop outcomes and issues chilled status overlays.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'intensity',
                type: 'string',
                required: true,
                description:
                    "Cold intensity scaling coefficient ('low' | 'high').",
            },
        ],
        example: '{ type: "script_cold_snap", dat: { intensity: "high" } }',
    },
    {
        id: 'script_crypt_flame',
        name: 'Script: Crypt Flame Shift',
        description:
            'Mutates ambient torch light levels in subterranean chambers, shifting them to a spiritual indigo tone.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'intensity_ratio',
                type: 'number',
                required: true,
                description: 'The color ratio shift index.',
            },
        ],
        example:
            '{ type: "script_crypt_flame", dat: { intensity_ratio: 0.85 } }',
    },
    {
        id: 'script_crypt_orbs',
        name: 'Script: Crypt Orbs Locator',
        description:
            'Spawns hovering, radiant spectral guidelines pointing toward hidden vault doors.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'guide_count',
                type: 'number',
                required: true,
                description: 'Total glowing particles spawned.',
            },
        ],
        example: '{ type: "script_crypt_orbs", dat: { guide_count: 3 } }',
    },
    {
        id: 'script_crypt_regrets',
        name: 'Script: Crypt Echo Regrets',
        description:
            'Whispers back deeply buried regrets of party members, forcing minor wisdom sanity saving throws.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'volume_factor',
                type: 'number',
                required: true,
                description: 'Whisper decibel rating multiplier.',
            },
        ],
        example:
            '{ type: "script_crypt_regrets", dat: { volume_factor: 0.9 } }',
    },
    {
        id: 'script_crypt_shudder',
        name: 'Script: Crypt Sarcophagi Shudder',
        description:
            'Vibrates heavy stone sarcophagi lids violently, warning adventurers of nearby high pressure levels.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'vibration_magnitude',
                type: 'number',
                required: true,
                description:
                    'Magnitude intensity coefficient of seismic tremor.',
            },
        ],
        example:
            '{ type: "script_crypt_shudder", dat: { vibration_magnitude: 2.4 } }',
    },
    {
        id: 'script_crypt_weep',
        name: 'Script: Crypt Weeping Statues',
        description:
            'Causes giant wall relief engravings to weep moisture that sparkles with positive elemental charges.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'salinity_percent',
                type: 'number',
                required: true,
                description: 'Moisture salt density content.',
            },
        ],
        example:
            '{ type: "script_crypt_weep", dat: { salinity_percent: 12.5 } }',
    },
    {
        id: 'script_crypt_weightless',
        name: 'Script: Crypt Gravity Drift',
        description:
            'Induces brief gravitational anomalies inside deep burial cells, floating dust particles around.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'duration_sec',
                type: 'number',
                required: true,
                description: 'Anomaly status lifespan.',
            },
        ],
        example:
            '{ type: "script_crypt_weightless", dat: { duration_sec: 15 } }',
    },
    {
        id: 'script_distant_quake',
        name: 'Script: Distant Seismic Tremor',
        description:
            'Fires shaking feedback parameters as deep subterranean seismic booms sound from the moors.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'seismic_scale',
                type: 'number',
                required: true,
                description: 'Seismic rating multiplier.',
            },
        ],
        example:
            '{ type: "script_distant_quake", dat: { seismic_scale: 1.8 } }',
    },
    {
        id: 'script_echo_battle',
        name: 'Script: Battle Echo',
        description:
            'Resolves spectral audio segments recalling older giant battle campaigns.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'channel_index',
                type: 'number',
                required: true,
                description: 'Target audio segment output index.',
            },
        ],
        example: '{ type: "script_echo_battle", dat: { channel_index: 3 } }',
    },
    {
        id: 'script_echo_sorrow',
        name: 'Script: Sorrow Echo',
        description:
            'Plays heavy giant crying vocal cues, imposing temporary standard navigation penalties outdoors.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'sorrow_depth',
                type: 'number',
                required: true,
                description: 'Sanity check difficulty modifier coefficients.',
            },
        ],
        example: '{ type: "script_echo_sorrow", dat: { sorrow_depth: 8 } }',
    },
    {
        id: 'script_eclipse_state',
        name: 'Script: Eclipse Transition',
        description:
            'Swaps environment master clock indicators, forcing instant artificial dusk/night phases.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'eclipse_magnitude',
                type: 'number',
                required: true,
                description: 'Solar coverage percent from 0 to 1.',
            },
        ],
        example:
            '{ type: "script_eclipse_state", dat: { eclipse_magnitude: 0.98 } }',
    },
    {
        id: 'script_fern_pollen',
        name: 'Script: Fern Pollen Cloud',
        description:
            'Dispatches hallucinogenic pollen sweeps over damp marsh segments, taxing navigation checks.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'hallucination_factor',
                type: 'number',
                required: true,
                description: 'Confusion index ranking of target cloud.',
            },
        ],
        example:
            '{ type: "script_fern_pollen", dat: { hallucination_factor: 3 } }',
    },
    {
        id: 'script_flora_bulb',
        name: 'Script: Silver Silt Forage',
        description:
            'Awards high-nutritional swamp roots, doubling healing values upon subsequent short resting.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'forager_level',
                type: 'number',
                required: true,
                description: 'The survival skills rank of the discoverer.',
            },
        ],
        example: '{ type: "script_flora_bulb", dat: { forager_level: 2 } }',
    },
    {
        id: 'script_flora_calyx',
        name: 'Script: Willow-Calyx Forage',
        description:
            'Handles foraging discoveries of weeping calyx willow herbs that alleviate open physical wounds.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'item_purity',
                type: 'number',
                required: true,
                description: 'Active medical chemical ratio of sample.',
            },
        ],
        example: '{ type: "script_flora_calyx", dat: { item_purity: 0.95 } }',
    },
    {
        id: 'script_flora_lichen',
        name: 'Script: Ectoplasmic Lichen Forage',
        description:
            'Processes discoveries of glowing mosses that restore spell focuses without standard rests.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'charge_count',
                type: 'number',
                required: true,
                description: 'Available uses remaining.',
            },
        ],
        example: '{ type: "script_flora_lichen", dat: { charge_count: 1 } }',
    },
    {
        id: 'script_flora_lotus',
        name: 'Script: Grave-Lotus Forage',
        description:
            'Handles forage finds of lotus leaves capable of purging severe regional swamp illnesses.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'cleanse_power',
                type: 'number',
                required: true,
                description: 'Bacterial neutralization strength coefficients.',
            },
        ],
        example: '{ type: "script_flora_lotus", dat: { cleanse_power: 100 } }',
    },
    {
        id: 'script_flora_spores',
        name: 'Script: Sorrow-Spore Forage',
        description:
            'Awards specialized spore organisms capable of capturing volatile magical feedback surges.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'absorption_coefficient',
                type: 'number',
                required: true,
                description: 'Surge protection factor.',
            },
        ],
        example:
            '{ type: "script_flora_spores", dat: { absorption_coefficient: 0.4 } }',
    },
    {
        id: 'script_flora_vines',
        name: 'Script: Tempest Vine Forage',
        description:
            'Processes find of highly elastic vines capable of venting high electrical currents outdoors.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'conductivity_rating',
                type: 'number',
                required: true,
                description: 'Direct grounding effectiveness rating.',
            },
        ],
        example:
            '{ type: "script_flora_vines", dat: { conductivity_rating: 0.05 } }',
    },
    {
        id: 'script_gas_explosion',
        name: 'Script: Swamp Gas Detonation',
        description:
            'Fires volatile high-heat pockets instantly, affecting standard travel health markers.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'detonation_radius',
                type: 'number',
                required: true,
                description: 'Threat radius measured in meters.',
            },
        ],
        example:
            '{ type: "script_gas_explosion", dat: { detonation_radius: 8 } }',
    },
    {
        id: 'script_leeches',
        name: 'Script: Leech Swarm',
        description:
            'Triggers aggressive swamp parasitizing forces draining dynamic coordination stats.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'swarm_density',
                type: 'number',
                required: true,
                description: 'Parasite count estimates in target lock space.',
            },
        ],
        example: '{ type: "script_leeches", dat: { swarm_density: 45 } }',
    },
    {
        id: 'script_lightning_strike',
        name: 'Script: Lightning Bolt Strike',
        description:
            'Directs server-authoritative heavy lightning bolts onto outdoor coordinate nodes.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'bolt_voltage_kv',
                type: 'number',
                required: true,
                description: 'Electrical discharge peak potential in kV.',
            },
        ],
        example:
            '{ type: "script_lightning_strike", dat: { bolt_voltage_kv: 500 } }',
    },
    {
        id: 'script_loot_brooch',
        name: 'Script: Brooch Loot Allocation',
        description:
            'Grants stylized wave-engraved giant brooches from ancient crypt containers.',
        category: 'Loot & Resource Distribution',
        parameters: [
            {
                name: 'is_authentic',
                type: 'boolean',
                required: true,
                description: 'Confirms historic validation of the find.',
            },
        ],
        example: '{ type: "script_loot_brooch", dat: { is_authentic: true } }',
    },
    {
        id: 'script_loot_electrum',
        name: 'Script: Electrum Loot Allocation',
        description:
            'Distributes pristine, giant-sized coin sacks from historical vaults into party balances.',
        category: 'Loot & Resource Distribution',
        parameters: [
            {
                name: 'coin_count',
                type: 'number',
                required: true,
                description: 'Total electrum currency allocated.',
            },
        ],
        example: '{ type: "script_loot_electrum", dat: { coin_count: 50 } }',
    },
    {
        id: 'script_loot_map',
        name: 'Script: Map Loot Allocation',
        description:
            'Uncovers valuable map fragments tracing underground water ways and security bypass paths.',
        category: 'Loot & Resource Distribution',
        parameters: [
            {
                name: 'region_id',
                type: 'string',
                required: true,
                description: 'Designated exploration sector coordinates.',
            },
        ],
        example:
            '{ type: "script_loot_map", dat: { region_id: "region.barrowmoor_underground" } }',
    },
    {
        id: 'script_loot_potion',
        name: 'Script: Potion Loot Allocation',
        description:
            'Grants translucent vials of distilled storm-water potion, providing lightning resistance.',
        category: 'Loot & Resource Distribution',
        parameters: [
            {
                name: 'potency_level',
                type: 'number',
                required: true,
                description: 'Healing potency and immunity tier level.',
            },
        ],
        example: '{ type: "script_loot_potion", dat: { potency_level: 2 } }',
    },
    {
        id: 'script_loot_ring',
        name: 'Script: Ring Loot Allocation',
        description:
            'Allocates ancient volcanic giant rings carrying dynamic protection layers.',
        category: 'Loot & Resource Distribution',
        parameters: [
            {
                name: 'ring_radius',
                type: 'number',
                required: true,
                description: 'Structural fitting diameter measurements.',
            },
        ],
        example: '{ type: "script_loot_ring", dat: { ring_radius: 3.5 } }',
    },
    {
        id: 'script_loot_rod',
        name: 'Script: Rod Loot Allocation',
        description:
            'Awards high-grade silver monolithic activator rods used to channel residual obelisk sparks.',
        category: 'Loot & Resource Distribution',
        parameters: [
            {
                name: 'charge_count',
                type: 'number',
                required: true,
                description: 'Activation counts pre-loaded.',
            },
        ],
        example: '{ type: "script_loot_rod", dat: { charge_count: 6 } }',
    },
    {
        id: 'script_memory_betrayal',
        name: 'Script: Betrayal Memory',
        description:
            'Fires mental projection seqs depicting founder Elric stealing the sacred monolith cores.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'narrative_id',
                type: 'string',
                required: true,
                description: 'Dialogue registry index code.',
            },
        ],
        example:
            '{ type: "script_memory_betrayal", dat: { narrative_id: "mem_betrayal_elric" } }',
    },
    {
        id: 'script_memory_burial',
        name: 'Script: Burial Memory',
        description:
            'Projects tragic psychic overlays portraying Vorgun laying his young daughter to rest within deep barrows.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'narrative_id',
                type: 'string',
                required: true,
                description: 'Historical diary reference registration keys.',
            },
        ],
        example:
            '{ type: "script_memory_burial", dat: { narrative_id: "mem_burial_kailina" } }',
    },
    {
        id: 'script_memory_chanting',
        name: 'Script: Chanting Memory',
        description:
            'Streams ancient celestial giant chant records directly into party memory matrices, offering sanity buffs.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'narrative_id',
                type: 'string',
                required: true,
                description: 'Sound clip identifiers inside database.',
            },
        ],
        example:
            '{ type: "script_memory_chanting", dat: { narrative_id: "mem_chanting_primeval" } }',
    },
    {
        id: 'script_memory_crafting',
        name: 'Script: Crafting Memory',
        description:
            "Displays vivid scenic holograms reproducing Vorgun's creation of Oakhaven's lightning wardstones.",
        category: 'Table Outcome',
        parameters: [
            {
                name: 'narrative_id',
                type: 'string',
                required: true,
                description: 'Historical library records registry codes.',
            },
        ],
        example:
            '{ type: "script_memory_crafting", dat: { narrative_id: "mem_craft_monoliths" } }',
    },
    {
        id: 'script_memory_peaks',
        name: 'Script: Mountain Peaks Memory',
        description:
            'Manifests spatial memories of standing atop colossal mountain heights as regional oceans froze over.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'narrative_id',
                type: 'string',
                required: true,
                description: 'Ancient database imagery index.',
            },
        ],
        example:
            '{ type: "script_memory_peaks", dat: { narrative_id: "mem_glacial_freeze" } }',
    },
    {
        id: 'script_memory_warmth',
        name: 'Script: Town Protection Memory',
        description:
            'Floods the current coordinates with a reassuring warm feeling, lowering regional stress dice pools.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'narrative_id',
                type: 'string',
                required: true,
                description: 'Mental files database identifiers.',
            },
        ],
        example:
            '{ type: "script_memory_warmth", dat: { narrative_id: "mem_protective_warmth" } }',
    },
    {
        id: 'script_mudslide',
        name: 'Script: Barrowmoor Mudslide',
        description:
            'Triggers structural mud torrent sweeps that wash away non-secured regional tools.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'flow_depth_cm',
                type: 'number',
                required: true,
                description: 'Soil and water wave density altitude in cm.',
            },
        ],
        example: '{ type: "script_mudslide", dat: { flow_depth_cm: 120 } }',
    },
    {
        id: 'script_phantom_rain',
        name: 'Script: Spectral Phantom Rain',
        description:
            'Applies specialized dry blue rainfall that does not damp gear but sings on metal plate surfaces.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'duration_sec',
                type: 'number',
                required: true,
                description: 'Status effect visibility lifetime in seconds.',
            },
        ],
        example: '{ type: "script_phantom_rain", dat: { duration_sec: 180 } }',
    },
    {
        id: 'script_power_surge',
        name: 'Script: Leyline Power Surge',
        description:
            'Evaluates standard obelisk nodes, resetting trigger limits and increasing magical static levels.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'surge_ratio',
                type: 'number',
                required: true,
                description: 'The electrostatic enhancement scale.',
            },
        ],
        example: '{ type: "script_power_surge", dat: { surge_ratio: 1.5 } }',
    },
    {
        id: 'script_rune_binding',
        name: 'Script: Rune Binding History',
        description:
            'Unlocks ancient pact coordinates detailing agreements between giant-kin and first settlers.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'rune_age_years',
                type: 'number',
                required: true,
                description: 'Estimated age of monument.',
            },
        ],
        example:
            '{ type: "script_rune_binding", dat: { rune_age_years: 1200 } }',
    },
    {
        id: 'script_rune_crest',
        name: 'Script: Rune Curse Validation',
        description:
            'Validates severe defensive curses triggered by tomb looting.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'saving_throw_dc',
                type: 'number',
                required: true,
                description: 'Base DC to resist the grave-robbing afflictions.',
            },
        ],
        example: '{ type: "script_rune_crest", dat: { saving_throw_dc: 15 } }',
    },
    {
        id: 'script_rune_kailina',
        name: 'Script: Rune Kailina Sorrow',
        description:
            'Deciphers giant-kin runes on deep sarcophagi detailing historical sorrow.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'glyph_id',
                type: 'string',
                required: true,
                description: 'Symbol index code parsed.',
            },
        ],
        example:
            '{ type: "script_rune_kailina", dat: { glyph_id: "glyph.kailina_sorrow" } }',
    },
    {
        id: 'script_rune_seal',
        name: 'Script: Rune Seal Lore',
        description:
            "Translates monument blueprints to detail Vorgun's voluntary anchor sacrifice.",
        category: 'Table Outcome',
        parameters: [
            {
                name: 'glyph_id',
                type: 'string',
                required: true,
                description: 'Symbol coordinates index in monuments.',
            },
        ],
        example:
            '{ type: "script_rune_seal", dat: { glyph_id: "glyph.structural_anchor" } }',
    },
    {
        id: 'script_rune_sky',
        name: 'Script: Rune secondary gate Sky',
        description:
            'Maps planar sky gateways, providing dimensional teleport coordinates.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'gate_coordinate_xyz',
                type: 'string',
                required: true,
                description: 'System structural location tags.',
            },
        ],
        example:
            '{ type: "script_rune_sky", dat: { gate_coordinate_xyz: "12, -4, 88" } }',
    },
    {
        id: 'script_rune_storm',
        name: 'Script: Rune Storm-Call',
        description:
            'Mpas ritual processes used to ground lightning strikes into lightning ward stones.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'voltage_threshold_kv',
                type: 'number',
                required: true,
                description: 'Grounding limit capacity in kV.',
            },
        ],
        example:
            '{ type: "script_rune_storm", dat: { voltage_threshold_kv: 450 } }',
    },
    {
        id: 'script_runic_sand',
        name: 'Script: Glowing Sand Swirl',
        description:
            'Swirls glowing silicon dust in the dry draft layers, restricting far-sight ranges temporarily.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'occlusion_ratio',
                type: 'number',
                required: true,
                description: 'Visual handicap intensity bounds (0 to 1).',
            },
        ],
        example:
            '{ type: "script_runic_sand", dat: { occlusion_ratio: 0.75 } }',
    },
    {
        id: 'script_sinkhole',
        name: 'Script: Quicksand Sinkhole',
        description:
            'Fires physical hazard saves for participants crossing swamp silt pockets.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'depth_meters',
                type: 'number',
                required: true,
                description: 'The spatial depth multiplier of the silt layer.',
            },
        ],
        example: '{ type: "script_sinkhole", dat: { depth_meters: 4 } }',
    },
    {
        id: 'script_spawn_ghouls',
        name: 'Script: Ghoul Spawner',
        description:
            'Fires animated Barrow Ghouls down from ceiling slots to defend tomb borders.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'ghoul_count',
                type: 'number',
                required: true,
                description: 'Spawning count limits.',
            },
        ],
        example: '{ type: "script_spawn_ghouls", dat: { ghoul_count: 2 } }',
    },
    {
        id: 'script_spawn_mephits',
        name: 'Script: Mephit Spawner',
        description:
            'Deploys static lightning elementals out of monolith storm-wells.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'mephit_count',
                type: 'number',
                required: true,
                description: 'Total mephit spawn allocations.',
            },
        ],
        example: '{ type: "script_spawn_mephits", dat: { mephit_count: 3 } }',
    },
    {
        id: 'script_spawn_monolith',
        name: 'Script: Defense Monolith Glow',
        description:
            'Activates physical defensive searchlight sweeps across target subterranean nodes.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'scan_range_meters',
                type: 'number',
                required: true,
                description: 'Radius of structural monitoring beam.',
            },
        ],
        example:
            '{ type: "script_spawn_monolith", dat: { scan_range_meters: 30 } }',
    },
    {
        id: 'script_spawn_rats',
        name: 'Script: Spectral Rats Swarm',
        description:
            'Launches dynamic spectral rat swarms fitted with microscopic electrical collars.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'swarm_count',
                type: 'number',
                required: true,
                description: 'The density index of the spawned swarm.',
            },
        ],
        example: '{ type: "script_spawn_rats", dat: { swarm_count: 15 } }',
    },
    {
        id: 'script_spawn_shade',
        name: 'Script: Shade Sentinel Spawner',
        description:
            'Manifests a heavy static-charged giant shadow defender to intercept vault intruders.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'shade_level',
                type: 'number',
                required: true,
                description: 'Threat tier rating of the phantom.',
            },
        ],
        example: '{ type: "script_spawn_shade", dat: { shade_level: 4 } }',
    },
    {
        id: 'script_spawn_skeleton',
        name: 'Script: Skeletal Giant Spawner',
        description:
            'Assembles iron-bound titan skeletons clutched with colossal broadswords.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'blade_length_cm',
                type: 'number',
                required: true,
                description:
                    'Measures length configuration of standard greatsword asset.',
            },
        ],
        example:
            '{ type: "script_spawn_skeleton", dat: { blade_length_cm: 220 } }',
    },
    {
        id: 'script_spores',
        name: 'Script: Mushroom Acid Spores',
        description:
            'Spawns corrosive spore traps that degrade non-magical shields and metal boots.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'potency_index',
                type: 'number',
                required: true,
                description: 'Severity of acid dissolution checks (1 to 5).',
            },
        ],
        example: '{ type: "script_spores", dat: { potency_index: 3 } }',
    },
    {
        id: 'script_static_whispers',
        name: 'Script: Whispering Static Sparks',
        description:
            'Drives static crackles carrying spectral voices whispering lost giant name tags.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'name_revelation_key',
                type: 'string',
                required: true,
                description: 'Active name index matching story states.',
            },
        ],
        example:
            '{ type: "script_static_whispers", dat: { name_revelation_key: "name_kailina" } }',
    },
    {
        id: 'script_wailing_winds',
        name: 'Script: Fluted Wailing Winds',
        description:
            'Drives low whistling acoustics past cliff nodes, decreasing active character focus parameters.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'demoralize_tax',
                type: 'number',
                required: true,
                description: 'Focus reduction points.',
            },
        ],
        example: '{ type: "script_wailing_winds", dat: { demoralize_tax: 2 } }',
    },
    {
        id: 'script_weather_chill',
        name: 'Script: Swamp Chill Wave',
        description:
            'Modulates ambient regional climate profiles, applying chilling fog templates.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'temperature_change',
                type: 'number',
                required: true,
                description: 'The localized air temperature shift in degrees.',
            },
        ],
        example:
            '{ type: "script_weather_chill", dat: { temperature_change: -10 } }',
    },
    {
        id: 'script_weather_clear',
        name: 'Script: Cloud Break Event',
        description:
            'Creates momentary tears in local dense storm ceilings, projecting path-finding moonlight templates.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'moonlight_intensity',
                type: 'number',
                required: true,
                description: 'Direct illumination scale from 0 to 1.',
            },
        ],
        example:
            '{ type: "script_weather_clear", dat: { moonlight_intensity: 0.8 } }',
    },
    {
        id: 'script_weather_gales',
        name: 'Script: Giant Monument Gales',
        description:
            'Accelerates local wind models, activating monumental giant chimes.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'wind_speed_knots',
                type: 'number',
                required: true,
                description: 'Wind speed velocity index in knots.',
            },
        ],
        example:
            '{ type: "script_weather_gales", dat: { wind_speed_knots: 45 } }',
    },
    {
        id: 'script_weather_mist',
        name: 'Script: Blue Spore Drizzle',
        description:
            'Renders blue bio-luminescent swamp spore drizzling rains.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'spore_density_ratio',
                type: 'number',
                required: true,
                description: 'Chemical spores volume ratio per cubic meter.',
            },
        ],
        example:
            '{ type: "script_weather_mist", dat: { spore_density_ratio: 0.35 } }',
    },
    {
        id: 'script_weather_static',
        name: 'Script: Dry Static Lightning',
        description:
            'Triggers sky heat lightning without moisture, casting sharp inverted shadows.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'shadow_intensity',
                type: 'number',
                required: true,
                description: 'Brightness of the contrast layers.',
            },
        ],
        example:
            '{ type: "script_weather_static", dat: { shadow_intensity: 0.95 } }',
    },
    {
        id: 'script_weather_torrential',
        name: 'Script: Torrential Floods',
        description:
            'Drives extreme driving sheet-rains that halve local vision fields in outdoors.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'vis_range_percent',
                type: 'number',
                required: true,
                description: 'Resulting horizontal vision scale output.',
            },
        ],
        example:
            '{ type: "script_weather_torrential", dat: { vis_range_percent: 50 } }',
    },
    {
        id: 'script_willow_lure',
        name: 'Script: Will-o-the-Wisp Lure',
        description:
            'Deploys moving blue coordinate anchors drawing careless players into swamp silt traps.',
        category: 'Table Outcome',
        parameters: [
            {
                name: 'lure_strength',
                type: 'number',
                required: true,
                description: 'Attraction field multiplier coefficient.',
            },
        ],
        example: '{ type: "script_willow_lure", dat: { lure_strength: 0.7 } }',
    },
    {
        id: 'show_item_presentation',
        name: 'Show Item Presentation',
        description:
            'Brings up a high-contrast visual detail card presenting important relics.',
        category: 'Narrative Orchestrator',
        parameters: [
            {
                name: 'item_id',
                type: 'string',
                required: true,
                description: 'Item catalog entry to present.',
            },
        ],
        example:
            '{ type: "show_item_presentation", dat: { item_id: "items.blade_of_guardianship" } }',
    },
    {
        id: 'spawn_entity',
        name: 'Spawn Entity',
        description:
            'Spawns dynamic physical structures, interactive landmarks, or tactical shields across active grids.',
        category: 'Procedural Danger',
        parameters: [
            {
                name: 'entity_id',
                type: 'string',
                required: true,
                description:
                    'The configuration template registry address of the entity.',
            },
            {
                name: 'duration_rounds',
                type: 'number',
                required: true,
                description:
                    'Lifespan measured in action cycles before automatic dissipation.',
            },
        ],
        example:
            '{ type: "spawn_entity", dat: { entity_id: "wards.weather_protection_sphere", duration_rounds: 10 } }',
    },
    {
        id: 'spell_suppression',
        name: 'Spell Suppression Ward',
        description:
            'Dispatches ancient nullifying sigil pulses, suppressing low-level defensive spells.',
        category: 'Atmospheric Control',
        parameters: [
            {
                name: 'active_sigil_tier',
                type: 'number',
                required: true,
                description: 'Rating of the pulse suppressor.',
            },
            {
                name: 'nullification_area_radius_meters',
                type: 'number',
                required: true,
                description: 'Radius range of the anti-magic field.',
            },
            {
                name: 'disruption_vector',
                type: 'string',
                required: true,
                description: 'Type of magic suppression applied.',
            },
        ],
        example:
            '{ type: "spell_suppression", dat: { active_sigil_tier: 3, nullification_area_radius_meters: 15, disruption_vector: "anti-magic-pulse" } }',
    },
    {
        id: 'temperature_drop_check',
        name: 'Temperature Drop Event',
        description:
            'Applies cold-exposure fatigue and disables passive health regeneration during extreme climate shifts.',
        category: 'Atmospheric Control',
        parameters: [],
        example: '{ type: "temperature_drop_check", dat: {} }',
    },
    {
        id: 'threat_escalation',
        name: 'Threat Escalation Check',
        description:
            'Triggers on high alert levels, spawning secondary hazard patrols and lock reinforcements.',
        category: 'Procedural Danger',
        parameters: [],
        example: '{ type: "threat_escalation", dat: {} }',
    },
    {
        id: 'update_faction_relation',
        name: 'Update Faction Relation',
        description:
            'Amends the diplomatic standings and active hostility indexes between named organizations.',
        category: 'State Modifier',
        parameters: [
            {
                name: 'faction',
                type: 'string',
                required: true,
                description: 'Target faction identifier name code.',
            },
            {
                name: 'target',
                type: 'string',
                required: true,
                description: 'Reciprocal system actor group.',
            },
            {
                name: 'new_status',
                type: 'string',
                required: true,
                description:
                    "Diplomatic classification rank ('Hostile' | 'Neutral' | 'Friendly' | 'Allied').",
            },
        ],
        example:
            '{ type: "update_faction_relation", dat: { faction: "restless_spirits", target: "player_party", new_status: "Neutral" } }',
    },
    {
        id: 'update_item_state',
        name: 'Update Item State',
        description:
            'Directly reconfigures parameters of unique active objects inside inventory databases.',
        category: 'State Modifier',
        parameters: [
            {
                name: 'item_id',
                type: 'string',
                required: true,
                description: 'Unique catalog key registration reference.',
            },
            {
                name: 'property',
                type: 'string',
                required: true,
                description: 'Item metadata state key.',
            },
            {
                name: 'value',
                type: 'any',
                required: true,
                description: "The value applied to the item's targeting state.",
            },
        ],
        example:
            '{ type: "update_item_state", dat: { item_id: "items.aegis_of_gale", property: "awakened", value: true } }',
    },
    {
        id: 'update_journal_node',
        name: 'Update Journal Node',
        description:
            'Tracks active quests, updating objective log progression tiers dynamically.',
        category: 'State Modifier',
        parameters: [
            {
                name: 'quest_id',
                type: 'string',
                required: true,
                description: 'Specific quest sheet registration code.',
            },
            {
                name: 'node',
                type: 'string',
                required: true,
                description: 'Quest node progress milestone identifier.',
            },
            {
                name: 'new_state',
                type: 'string',
                required: true,
                description:
                    "Progression tier coordinates ('inactive' | 'active' | 'completed' | 'failed').",
            },
        ],
        example:
            '{ type: "update_journal_node", dat: { quest_id: "mq_vorguns_peace", node: "Spirit Climax Resolution", new_state: "completed" } }',
    },
    {
        id: 'update_world_state',
        name: 'Update World State',
        description:
            'Mutates regional boolean flags, timer counts, or text registers in the global database state.',
        category: 'State Modifier',
        parameters: [
            {
                name: 'key',
                type: 'string',
                required: true,
                description:
                    'The target status directory address point to alter.',
            },
            {
                name: 'value',
                type: 'any (boolean | string | number)',
                required: true,
                description: 'The updated state to assign to the key.',
            },
        ],
        example:
            '{ type: "update_world_state", dat: { key: "storms_cease_fully", value: true } }',
    },
    // Storm Echoes Table Additions
    {
        id: 'script_echo_static_armor',
        name: 'Script: Echo Static Armor',
        description:
            'Builds severe atmospheric static tension in metal armors.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_echo_static_armor", dat: {} }',
    },
    {
        id: 'script_echo_storm_rift',
        name: 'Script: Echo Storm Rift',
        description: 'Opens a flashing fissure into storm-vessels temporarily.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_echo_storm_rift", dat: {} }',
    },
    {
        id: 'script_echo_giant_laughter',
        name: 'Script: Echo Giant Laughter',
        description:
            'Echoes booming physical spirit laughter across the valley.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_echo_giant_laughter", dat: {} }',
    },
    {
        id: 'script_echo_mountain_drums',
        name: 'Script: Echo Mountain Drums',
        description:
            'Drums thunder on coordinate peaks warning of spiritual armies.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_echo_mountain_drums", dat: {} }',
    },
    {
        id: 'script_echo_blue_wisps',
        name: 'Script: Echo Blue Wisps',
        description:
            'Spawns wisps which drift in highly ordered geographic grids.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_echo_blue_wisps", dat: {} }',
    },
    {
        id: 'script_echo_sea_scent',
        name: 'Script: Echo Sea Scent',
        description:
            'Infuses the regional atmosphere with the heavy damp scent of salt shores.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_echo_sea_scent", dat: {} }',
    },
    {
        id: 'script_echo_gravity_ripple',
        name: 'Script: Echo Gravity Ripple',
        description:
            'Discharges a local gravity inversion flinging debris upwards.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_echo_gravity_ripple", dat: {} }',
    },
    {
        id: 'script_echo_screaming_crows',
        name: 'Script: Echo Screaming Crows',
        description:
            'Summons a flock of screaming ravens crossing coordinates.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_echo_screaming_crows", dat: {} }',
    },
    {
        id: 'script_echo_profound_silence',
        name: 'Script: Echo Profound Silence',
        description:
            'Cutes all outdoor soundwaves immediately, leaving eerie quietness.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_echo_profound_silence", dat: {} }',
    },
    // Wilderness Hazards Table Additions
    {
        id: 'script_hazard_grave_tremor',
        name: 'Script: Grave Dirt Tremor',
        description:
            'Vibrates barrow grounds, releasing acidic mud-flats onto travel paths.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_hazard_grave_tremor", dat: {} }',
    },
    {
        id: 'script_hazard_moss_slime',
        name: 'Script: Toxic Moss Slime',
        description:
            'Discharges sticky runic slimes which increase navigation DCs.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_hazard_moss_slime", dat: {} }',
    },
    {
        id: 'script_hazard_bramble_snare',
        name: 'Script: Swamp Bramble Snare',
        description:
            'Entangles traveler ankles with thorny vines in soggy territory.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_hazard_bramble_snare", dat: {} }',
    },
    {
        id: 'script_hazard_fog_gas',
        name: 'Script: Stagnant Fog Gas',
        description:
            'Casts pockets of sulfurous fog that can ignite spontaneously.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_hazard_fog_gas", dat: {} }',
    },
    {
        id: 'script_hazard_past_phantoms',
        name: 'Script: Past Crimes Phantoms',
        description:
            'Projects haunting spiritual visuals of historic tribal conflicts.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_hazard_past_phantoms", dat: {} }',
    },
    {
        id: 'script_hazard_mud_pools',
        name: 'Script: Leech-infested Mud Pools',
        description: 'Alters marsh pools to manifest aggressive water pests.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_hazard_mud_pools", dat: {} }',
    },
    {
        id: 'script_hazard_electric_vines',
        name: 'Script: Electrified Swamp Vines',
        description:
            'Conducts electric sparks into travelers via wet flora veins.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_hazard_electric_vines", dat: {} }',
    },
    {
        id: 'script_hazard_drowning_silt',
        name: 'Script: Drowning Silt Sinks',
        description:
            'Spawns heavy silt mud fields sinking physical weight down.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_hazard_drowning_silt", dat: {} }',
    },
    {
        id: 'script_hazard_thorn_brushes',
        name: 'Script: Spore Thorn Brushes',
        description: 'Fires toxic thorn spray when brushed by heavy armors.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_hazard_thorn_brushes", dat: {} }',
    },
    {
        id: 'script_hazard_marsh_reeds',
        name: 'Script: Whispering Marsh Reeds',
        description:
            'Moans hollow frequencies carrying mental static warnings.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_hazard_marsh_reeds", dat: {} }',
    },
    {
        id: 'script_hazard_acidic_vapor',
        name: 'Script: Blinding Acidic Vapor',
        description: 'Blinds travelers with stinging gas clouds.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_hazard_acidic_vapor", dat: {} }',
    },
    {
        id: 'script_hazard_giant_bones',
        name: 'Script: Decomposing Giant Bones',
        description: 'Triggers bone structure collapses, blocking routes.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_hazard_giant_bones", dat: {} }',
    },
    {
        id: 'script_hazard_quicksand_whirlpool',
        name: 'Script: Quicksand Whirlpool',
        description: 'Draws all nearby objects into a spiraling mud vortex.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_hazard_quicksand_whirlpool", dat: {} }',
    },
    // Loot Cache Table Additions
    {
        id: 'script_loot_bone_amulet',
        name: 'Script: Primal Bone Amulet',
        description: 'Grants a relic amulet that provides magic resistivity.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_loot_bone_amulet", dat: {} }',
    },
    {
        id: 'script_loot_gilded_key',
        name: 'Script: Gilded Giant Key',
        description:
            'Awards a gold-gilded heavy key to match barrow vault locks.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_loot_gilded_key", dat: {} }',
    },
    {
        id: 'script_loot_electric_spear',
        name: 'Script: Electrified Spearhead',
        description:
            'Awards a static sparking spearhead used for ritual crafting.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_loot_electric_spear", dat: {} }',
    },
    {
        id: 'script_loot_giant_feather',
        name: 'Script: Storm Giant Feather',
        description: 'Finds a runic glowing headdress feather.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_loot_giant_feather", dat: {} }',
    },
    {
        id: 'script_loot_pearl_necklet',
        name: 'Script: Luminous Pearl Necklet',
        description: 'Grants an ambient-glowing ancient pearl collar.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_loot_pearl_necklet", dat: {} }',
    },
    {
        id: 'script_loot_coin_hoard',
        name: 'Script: Ancient Coin Hoard',
        description: 'Discovers a small pouch of vintage coin treasures.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_loot_coin_hoard", dat: {} }',
    },
    {
        id: 'script_loot_runic_tablet',
        name: 'Script: Engraved Runic Tablet',
        description: 'Provides a stone tablet depicting historical murals.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_loot_runic_tablet", dat: {} }',
    },
    {
        id: 'script_loot_giant_blood',
        name: 'Script: Preserved Giant Blood',
        description:
            'Finds a crystallizing elixir bottle containing giant blood.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_loot_giant_blood", dat: {} }',
    },
    {
        id: 'script_loot_leather_logbook',
        name: 'Script: Weathered Leather Logbook',
        description: 'Awards a leather-bound journal tracking weather details.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_loot_leather_logbook", dat: {} }',
    },
    {
        id: 'script_loot_silver_belt',
        name: 'Script: Silver Threaded Belt',
        description: 'Finds a valuable silver belt with stormy carvings.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_loot_silver_belt", dat: {} }',
    },
    {
        id: 'script_loot_core_shard',
        name: 'Script: Polished Core Shard',
        description: 'Grants a glowing chunk from a broken storm core.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_loot_core_shard", dat: {} }',
    },
    {
        id: 'script_loot_alchemical_urn',
        name: 'Script: Sealed Alchemical Urn',
        description:
            'Awards a sealed jar filled with ancient active compounds.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_loot_alchemical_urn", dat: {} }',
    },
    {
        id: 'script_loot_skull_goblet',
        name: 'Script: Bejeweled Skull Goblet',
        description:
            'Discovers a majestic skull chalice studded with emeralds.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_loot_skull_goblet", dat: {} }',
    },
    {
        id: 'script_loot_battle_banner',
        name: 'Script: Ancient Battle Banner',
        description:
            'Awards a sacred tattered battle flag of giant-kin warriors.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_loot_battle_banner", dat: {} }',
    },
    {
        id: 'script_loot_sarcophagus_chest',
        name: 'Script: Sarcophagus Treasure Chest',
        description: 'Opens a heavy chest with valuable ritual components.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_loot_sarcophagus_chest", dat: {} }',
    },
    // Weather Patterns Additions
    {
        id: 'script_weather_dust_storm',
        name: 'Script: Blinding Dust Storm',
        description:
            'Simulates high wind dust storms that block coordinates navigation.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_weather_dust_storm", dat: {} }',
    },
    {
        id: 'script_weather_double_rainbow',
        name: 'Script: Double Rainbow of Light',
        description:
            'Paints a high-luminance light event soothing nearby ghosts.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_weather_double_rainbow", dat: {} }',
    },
    {
        id: 'script_weather_acidic_rain',
        name: 'Script: Acidic Rainfall',
        description:
            'Damages exposed organic matter with corrosive rain droplets.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_weather_acidic_rain", dat: {} }',
    },
    {
        id: 'script_weather_heat_wave',
        name: 'Script: Humid Heat Wave',
        description:
            'Increases dehydration rate and fatigues heavy armor wearers.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_weather_heat_wave", dat: {} }',
    },
    {
        id: 'script_weather_hailstorm',
        name: 'Script: Violent Hailstorm',
        description:
            'Flinger heavy ice shards inflicting physical damage blocks.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_weather_hailstorm", dat: {} }',
    },
    {
        id: 'script_weather_fog_bank',
        name: 'Script: Swirling Fog Bank',
        description: 'Generates heavy mist pockets limiting visual ranges.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_weather_fog_bank", dat: {} }',
    },
    {
        id: 'script_weather_ash_fall',
        name: 'Script: Thick Ash Fall',
        description: 'Drops volcanic grey soot coating the ground coordinates.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_weather_ash_fall", dat: {} }',
    },
    {
        id: 'script_weather_aurora_sparks',
        name: 'Script: Arcane Aurora Sparks',
        description:
            'Ignites sparkling skies recharging spell reserves of casters.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_weather_aurora_sparks", dat: {} }',
    },
    {
        id: 'script_weather_blizzard',
        name: 'Script: Freezing Blizzard Gusts',
        description: 'Fires biting wind gusts causing severe cold conditions.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_weather_blizzard", dat: {} }',
    },
    {
        id: 'script_weather_crimson_twilight',
        name: 'Script: Crimson Twilight',
        description:
            'Colors twilight skies deep bloody red, raising phantom spawns.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_weather_crimson_twilight", dat: {} }',
    },
    {
        id: 'script_weather_sulfur_haze',
        name: 'Script: Sulfurous Ground Haze',
        description: 'Hangs toxic smelly gases low over wet barrow soils.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_weather_sulfur_haze", dat: {} }',
    },
    {
        id: 'script_weather_silt_tornado',
        name: 'Script: Swirling Silt Tornado',
        description: 'Funnels heavy silt wind columns throwing loose objects.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_weather_silt_tornado", dat: {} }',
    },
    {
        id: 'script_weather_static_vortex',
        name: 'Script: Static Storm Vortex',
        description:
            'Creates spinning lightning domes over active monolith spots.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_weather_static_vortex", dat: {} }',
    },
    {
        id: 'script_weather_eclipse_darkness',
        name: 'Script: Total Eclipse',
        description:
            'Puts sun rays out completely, forcing full nighttime mechanics.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_weather_eclipse_darkness", dat: {} }',
    },
    {
        id: 'script_weather_perfect_calm',
        name: 'Script: Perfect Calm Sky',
        description: 'Clears up sky clouds fully, easing up barrow adventures.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_weather_perfect_calm", dat: {} }',
    },
    // Giant Runes Additions
    {
        id: 'script_rune_shattered',
        name: 'Script: Shattered Mountains Sign',
        description:
            'Depicts high seismic historical tales of the giant clans.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_rune_shattered", dat: {} }',
    },
    {
        id: 'script_rune_iron_will',
        name: 'Script: Rune of Iron Will',
        description: 'Inspires traveler shields, boosting maximum defenses.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_rune_iron_will", dat: {} }',
    },
    {
        id: 'script_rune_whispering_silt',
        name: 'Script: Mark of Whispering Silt',
        description: 'Whispers directions of underlying stone vaults.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_rune_whispering_silt", dat: {} }',
    },
    {
        id: 'script_rune_eternal_frost',
        name: 'Script: Glyph of Eternal Frost',
        description: 'Shows frost magic coordinates used by old shamans.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_rune_eternal_frost", dat: {} }',
    },
    {
        id: 'script_rune_deep_waters',
        name: 'Script: Sigil of Deep Waters',
        description: 'Describes water ritual filters used in barrow cells.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_rune_deep_waters", dat: {} }',
    },
    {
        id: 'script_rune_suns_dawn',
        name: "Script: Crest of Sun's Dawn",
        description: 'Details solar glyph locks placed on critical chests.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_rune_suns_dawn", dat: {} }',
    },
    {
        id: 'script_rune_unyielding_earth',
        name: 'Script: Ward of Unyielding Earth',
        description: 'Fortifies active party nodes with stone shielding magic.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_rune_unyielding_earth", dat: {} }',
    },
    {
        id: 'script_rune_quiet_rest',
        name: 'Script: Rune of Quiet Rest',
        description: 'Protects target sleep sites from nighttime hauntings.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_rune_quiet_rest", dat: {} }',
    },
    {
        id: 'script_rune_star_trails',
        name: 'Script: Sigil of Star Trails',
        description: 'Charts astral celestial alignments observed by sages.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_rune_star_trails", dat: {} }',
    },
    {
        id: 'script_rune_broken_chains',
        name: 'Script: Seal of Broken Chains',
        description:
            'Fills travelers with a persistent urge for freedom and escape.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_rune_broken_chains", dat: {} }',
    },
    {
        id: 'script_rune_lost_colony',
        name: 'Script: Mark of Lost Colony',
        description: 'Details structural blueprints of ancient giant cities.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_rune_lost_colony", dat: {} }',
    },
    {
        id: 'script_rune_searing_sparks',
        name: 'Script: Glyph of Searing Sparks',
        description: 'Spits small fire sparks when analyzed in closed niches.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_rune_searing_sparks", dat: {} }',
    },
    {
        id: 'script_rune_planar_sanctuary',
        name: 'Script: Ward of Planar Sanctuary',
        description: 'Shields coordinates from inter-dimensional vacuum pulls.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_rune_planar_sanctuary", dat: {} }',
    },
    {
        id: 'script_rune_storm_lord',
        name: 'Script: Rune of the Storm Lord',
        description:
            'Empowers electric spells cast during precipitation events.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_rune_storm_lord", dat: {} }',
    },
    {
        id: 'script_rune_infinite_wisdom',
        name: 'Script: Crest of Infinite Wisdom',
        description:
            'Reveals high-valency magical solutions to historic locks.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_rune_infinite_wisdom", dat: {} }',
    },
    // Crypt Incidents Additions
    {
        id: 'script_crypt_organ_music',
        name: 'Script: Eerie Organ Chords',
        description:
            'Plays spooky ambient echoes from hollow ventilation pipes.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_crypt_organ_music", dat: {} }',
    },
    {
        id: 'script_crypt_dust_figures',
        name: 'Script: Ghostly Dust Figures',
        description: 'Arranges ancient dust piles into moving shadow forms.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_crypt_dust_figures", dat: {} }',
    },
    {
        id: 'script_crypt_bleeding_murals',
        name: 'Script: Bleeding Wall Murals',
        description:
            'Squeezes black ectoplasmic syrup out of historical carvings.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_crypt_bleeding_murals", dat: {} }',
    },
    {
        id: 'script_crypt_sulfury_vapor',
        name: 'Script: Crypt Sulfury Vapor',
        description: 'Releases dense yellow gas layers along the tomb tiles.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_crypt_sulfury_vapor", dat: {} }',
    },
    {
        id: 'script_crypt_locking_doors',
        name: 'Script: Locking Vault Doors',
        description: 'Bangs heavy slate doors shut using psychic air sweeps.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_crypt_locking_doors", dat: {} }',
    },
    {
        id: 'script_crypt_glowing_runes',
        name: 'Script: Glowing Crypt Columns',
        description: 'Lights up geometric structures, showing ward paths.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_crypt_glowing_runes", dat: {} }',
    },
    {
        id: 'script_crypt_phantom_step',
        name: 'Script: Phantom Giant Steps',
        description: 'Simulates huge shadow walk sounds shifting deep walls.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_crypt_phantom_step", dat: {} }',
    },
    {
        id: 'script_crypt_rattling_chains',
        name: 'Script: Rattling Iron Chains',
        description: 'Rattles metal chain bundles inside sewer grates.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_crypt_rattling_chains", dat: {} }',
    },
    {
        id: 'script_crypt_cold_sweat',
        name: 'Script: Crypt Cold Sweat',
        description: 'Drops temperatures sharply, triggering nervous shivers.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_crypt_cold_sweat", dat: {} }',
    },
    {
        id: 'script_crypt_infant_crying',
        name: 'Script: Echoing Baby Cries',
        description:
            'Simulates high-pitched distress voices from ceiling vaults.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_crypt_infant_crying", dat: {} }',
    },
    {
        id: 'script_crypt_brick_circle',
        name: 'Script: Falling Brick Circle',
        description: 'Drops rotting ceiling stones in a perfect ring pattern.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_crypt_brick_circle", dat: {} }',
    },
    {
        id: 'script_crypt_crown_glimmer',
        name: 'Script: Glimmering Gold Crown',
        description: 'Flashes illusory golden light prompts down dark wells.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_crypt_crown_glimmer", dat: {} }',
    },
    {
        id: 'script_crypt_weight_whispers',
        name: 'Script: Whispering scale weight',
        description: 'Echoes precise traveler weight statistics inside heads.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_crypt_weight_whispers", dat: {} }',
    },
    {
        id: 'script_crypt_spiritual_warmth',
        name: 'Script: Cozy Spiritual Warmth',
        description:
            'Releases calming warm vapor that temporarily cleans statuses.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_crypt_spiritual_warmth", dat: {} }',
    },
    {
        id: 'script_crypt_celestial_rift',
        name: 'Script: Blinding Celestial Flash',
        description: 'Opens a white cosmic portal flinging runic runes out.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_crypt_celestial_rift", dat: {} }',
    },
    // Swamp Flora Additions
    {
        id: 'script_flora_crimson_moss',
        name: 'Script: Crimson Moss-Weave',
        description: 'Provides highly value mosses that seal open wounds.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_flora_crimson_moss", dat: {} }',
    },
    {
        id: 'script_flora_marsh_threep',
        name: 'Script: Glow-Capped Marsh Threep',
        description:
            'Forages bright mushroom spores emitting lighting signals.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_flora_marsh_threep", dat: {} }',
    },
    {
        id: 'script_flora_bellflower',
        name: 'Script: Poison Bellflower',
        description: 'Harvests stinging flower juices used to coat daggers.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_flora_bellflower", dat: {} }',
    },
    {
        id: 'script_flora_whistling_reed',
        name: 'Script: Whistling Swamp Reed',
        description: 'Finds musical reeds that can calm wild swamp pests.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_flora_whistling_reed", dat: {} }',
    },
    {
        id: 'script_flora_marsh_mint',
        name: 'Script: Swamp-Mint Leaflets',
        description: 'Finds refreshing herb leaves that cure poison debuffs.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_flora_marsh_mint", dat: {} }',
    },
    {
        id: 'script_flora_electric_shoots',
        name: 'Script: Electric Root Shoots',
        description:
            'Gears up electric stems that can fire stun bolts when chewed.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_flora_electric_shoots", dat: {} }',
    },
    {
        id: 'script_flora_mud_truffle',
        name: 'Script: Mud-Hugging Truffle',
        description:
            'Finds heavy organic truffles that restore party nourishment.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_flora_mud_truffle", dat: {} }',
    },
    {
        id: 'script_flora_fern_frond',
        name: 'Script: Static Fern Frond',
        description: 'Harvests highly charge leaves that store sparks.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_flora_fern_frond", dat: {} }',
    },
    {
        id: 'script_flora_acid_sedge',
        name: 'Script: Acid-Absorbing Sedge',
        description:
            'Spawns grassy roots which completely digest acid poisons.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_flora_acid_sedge", dat: {} }',
    },
    {
        id: 'script_flora_bog_lily',
        name: 'Script: Bog Breathing Lily',
        description:
            'Supplies heavy swamp flowers used to breathe under slime.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_flora_bog_lily", dat: {} }',
    },
    {
        id: 'script_flora_marsh_thistle',
        name: 'Script: Blue-Spit Thistle',
        description: 'Harvests spiky plants that spit glowing blue sap.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_flora_marsh_thistle", dat: {} }',
    },
    {
        id: 'script_flora_silt_lichen',
        name: 'Script: Luminous Silt Lichen',
        description: 'Scrapes damp wall lichens useful as dark torches.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_flora_silt_lichen", dat: {} }',
    },
    {
        id: 'script_flora_iron_root',
        name: 'Script: Iron-Root Vine',
        description: 'Harvests hard woody roots that act as strong ropes.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_flora_iron_root", dat: {} }',
    },
    {
        id: 'script_flora_storm_buttercup',
        name: 'Script: Storm Buttercup',
        description: 'Finds lovely yellow flowers that absorb storm energy.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_flora_storm_buttercup", dat: {} }',
    },
    {
        id: 'script_flora_golden_lotus',
        name: 'Script: Golden Lotus Husk',
        description:
            'Gathers historic dry hulls carrying celestial magic spores.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_flora_golden_lotus", dat: {} }',
    },
    // Undead Encounters Additions
    {
        id: 'script_spawn_glowing_hand',
        name: 'Script: Floating Skeletal Hand',
        description: 'Spawns moving skeleton hand traps seeking lockpicks.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_spawn_glowing_hand", dat: {} }',
    },
    {
        id: 'script_spawn_shadow_knight',
        name: 'Script: Shadow Knight Warrior',
        description:
            'Materializes a spectral heavy warrior defending tomb stairs.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_spawn_shadow_knight", dat: {} }',
    },
    {
        id: 'script_spawn_tomb_spirits',
        name: 'Script: Tomb Spirits swarm',
        description:
            'Summons minor swamp spirits that aggregate magic charges.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_spawn_tomb_spirits", dat: {} }',
    },
    {
        id: 'script_spawn_spectral_sentinel',
        name: 'Script: Spectral Sentinel',
        description:
            'Deploys a huge giant-kin gatekeeper asking coordinate passwords.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_spawn_spectral_sentinel", dat: {} }',
    },
    {
        id: 'script_spawn_zombie_casket',
        name: 'Script: Casket Zombie',
        description:
            'Manifests a decaying mummy clutching a brass treasure box.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_spawn_zombie_casket", dat: {} }',
    },
    {
        id: 'script_spawn_bone_beetles',
        name: 'Script: Bone Beetle Swarm',
        description: 'Pours out massive hordes of flesh-devouring beetles.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_spawn_bone_beetles", dat: {} }',
    },
    {
        id: 'script_spawn_armored_skeletons',
        name: 'Script: Armored Skeletons',
        description: 'Awakens ancient guards in water channels.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_spawn_armored_skeletons", dat: {} }',
    },
    {
        id: 'script_spawn_weeping_spirit',
        name: 'Script: Weeping Ghost',
        description: 'Spawns sobbing phantoms casting electrostatic blocks.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_spawn_weeping_spirit", dat: {} }',
    },
    {
        id: 'script_spawn_wight',
        name: 'Script: Barrow Wight Shaman',
        description: 'Awakens high-valency magical wights using runic daggers.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_spawn_wight", dat: {} }',
    },
    {
        id: 'script_spawn_death_fire',
        name: 'Script: Death Fire Drones',
        description: 'Deploys floating fire balls tracking metal wearers.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_spawn_death_fire", dat: {} }',
    },
    {
        id: 'script_spawn_copper_mummies',
        name: 'Script: Copper niche mummies',
        description: 'Draws out heavy copper-bound mummies from side vaults.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_spawn_copper_mummies", dat: {} }',
    },
    {
        id: 'script_spawn_spitting_skull',
        name: 'Script: Spitting Skull Drone',
        description:
            'Summons hovering skeletal skulls spitting electric projectiles.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_spawn_spitting_skull", dat: {} }',
    },
    {
        id: 'script_spawn_giant_bat',
        name: 'Script: Giant Necrotic Bat',
        description:
            'Drops an aggressive flying chiropter from the cavern roof.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_spawn_giant_bat", dat: {} }',
    },
    {
        id: 'script_spawn_bone_golem',
        name: 'Script: Bone Golem construct',
        description: 'Fuses skeleton debris into a giant bone-golem warrior.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_spawn_bone_golem", dat: {} }',
    },
    {
        id: 'script_spawn_spirit_king',
        name: 'Script: Restless Spirit King',
        description:
            'Unleashes the massive ghostly master of the burial barrows.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_spawn_spirit_king", dat: {} }',
    },
    // Memory Fragments Additions
    {
        id: 'script_memory_cooperative_oath',
        name: 'Script: Oath ceremony',
        description:
            'Projects historic scenes of cooperative village covenants.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_memory_cooperative_oath", dat: {} }',
    },
    {
        id: 'script_memory_human_ships',
        name: 'Script: First human sails',
        description:
            'Flashes visions of first mortal ships entering the delta.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_memory_human_ships", dat: {} }',
    },
    {
        id: 'script_memory_raising_monoliths',
        name: 'Script: Raising Monoliths',
        description:
            'Shows giant sorcerers carrying monumental storm obelisks.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_memory_raising_monoliths", dat: {} }',
    },
    {
        id: 'script_memory_sky_rocks',
        name: 'Script: Crystalline Starstorms',
        description: 'Visualizes historic meteorite rain falling onto the bog.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_memory_sky_rocks", dat: {} }',
    },
    {
        id: 'script_memory_carving_runic_wind',
        name: 'Script: Carving Runic Winds',
        description:
            'Shows Vorgun sketching atmospheric algorithms in wet soil.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_memory_carving_runic_wind", dat: {} }',
    },
    {
        id: 'script_memory_autumn_festival',
        name: 'Script: Giant Autumn Feast',
        description: 'Flashes cheerful memory snippets of cross-race banquets.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_memory_autumn_festival", dat: {} }',
    },
    {
        id: 'script_memory_earthquake_split',
        name: 'Script: Barrow Ground Split',
        description:
            'Depicts massive earth tremors parsing the old burial sites.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_memory_earthquake_split", dat: {} }',
    },
    {
        id: 'script_memory_lightning_towers',
        name: 'Script: Lightning Towers Ritual',
        description:
            'Visualizes old shamans singing to activate mountain pylons.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_memory_lightning_towers", dat: {} }',
    },
    {
        id: 'script_memory_shadow_theft',
        name: 'Script: Shadow Theft Whispers',
        description:
            'Shows Elric talking to spiritual phantoms before taking the core.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_memory_shadow_theft", dat: {} }',
    },
    {
        id: 'script_memory_seal_crown',
        name: "Script: Sealing Vorgun's Crown",
        description: 'Flashes coordinates where giant treasures were buried.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_memory_seal_crown", dat: {} }',
    },
    {
        id: 'script_memory_blue_juice_wells',
        name: 'Script: Blue magic wells',
        description:
            'Visualizes leylines overloading regional water storage cells.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_memory_blue_juice_wells", dat: {} }',
    },
    {
        id: 'script_memory_final_conversation',
        name: 'Script: Final oath breach',
        description:
            'Shows Vorgun talking with Oakhaven elders before passing away.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_memory_final_conversation", dat: {} }',
    },
    {
        id: 'script_memory_final_coffin_ward',
        name: "Script: Daughter's Sleep Ward",
        description:
            "Shows Vorgun casting permanent seal fields over Kailina's coffin.",
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_memory_final_coffin_ward", dat: {} }',
    },
    {
        id: 'script_memory_storm_lord_glimpse',
        name: 'Script: Lord of Storms throne',
        description: 'Shows a lightning throne orbiting cosmic stars.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_memory_storm_lord_glimpse", dat: {} }',
    },
    {
        id: 'script_memory_warm_dawn_breeze',
        name: 'Script: Ancient warm breeze',
        description:
            'Restores standard cozy temperatures across regional memory blocks.',
        category: 'Table Outcome',
        parameters: [],
        example: '{ type: "script_memory_warm_dawn_breeze", dat: {} }',
    },
]

const getCategoryStyles = (category: string) => {
    switch (category) {
        case 'Narrative Orchestrator':
            return 'bg-[#EEF2F6] border-indigo-200/55 text-indigo-950 font-bold'
        case 'Atmospheric Control':
            return 'bg-[#ECFDFC] border-cyan-300/40 text-cyan-900 font-bold'
        case 'State Modifier':
            return 'bg-[#FFF9E6] border-amber-300/40 text-amber-950 font-bold'
        case 'Combat Resolution':
            return 'bg-[#FFF1F2] border-rose-300/40 text-rose-950 font-bold'
        case 'Procedural Danger':
            return 'bg-[#FEF2F2] border-red-300/40 text-red-950 font-bold'
        case 'Automated Process':
            return 'bg-[#F3E8FF] border-purple-300/40 text-purple-950 font-bold'
        case 'Loot & Resource Distribution':
            return 'bg-[#ECFDF5] border-emerald-300/40 text-emerald-950 font-bold'
        case 'Table Outcome':
            return 'bg-[#FAF7EF] border-neutral-300/40 text-[#4338CA] font-bold'
        default:
            return 'bg-[#F3F4F6] border-stone-300/40 text-stone-900 font-bold'
    }
}

const cleanExample = (example: string) => {
    return example.replace(/type:\s*"([a-zA-Z0-9_:]+)"/, (match, p1) => {
        const cleanPart = p1
            .split(':')
            .map((part: string) => {
                return part.replace(/_([a-z0-0])/g, (_: any, letter: string) =>
                    letter.toUpperCase(),
                )
            })
            .join(':')
        return `type: "${cleanPart}"`
    })
}

export function ScriptsRegistry() {
    const sortedSpecs = [...SCRIPT_SPECIFICATIONS].sort((x, y) =>
        x.id.localeCompare(y.id),
    )

    return (
        <section
            id="section-scripts-registry"
            className="border border-black p-6 rounded bg-white/25 flex flex-col gap-6">
            <div className="flex items-center justify-between border-b border-black pb-3">
                <div className="flex items-center gap-2">
                    <Braces className="w-5 h-5 text-neutral-700 font-bold" />
                    <h2 className="font-serif text-xl font-black uppercase tracking-wide text-neutral-900">
                        Script Signatures
                    </h2>
                </div>
                <span className="font-mono text-[9px] bg-neutral-900 text-stone-100 px-2 py-1 rounded font-bold uppercase">
                    {SCRIPT_SPECIFICATIONS.length} FUNCTIONS COPIED
                </span>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 font-mono text-xs">
                {sortedSpecs.map((spec) => (
                    <div
                        key={spec.id}
                        className="border border-neutral-300 rounded p-4 bg-white/90 flex flex-col gap-3.5 shadow-xs">
                        <div className="flex justify-between items-start gap-2 border-b border-neutral-100 pb-2">
                            <div className="flex flex-col gap-0.5">
                                <span className="font-serif font-black text-sm uppercase text-neutral-900 tracking-wide">
                                    {spec.name.replace(/^Script:\s*/i, '')}
                                </span>
                                <code className="text-[10px] text-indigo-700 bg-indigo-50 px-1.5 py-0.25 font-bold rounded select-all w-fit">
                                    {spec.id}
                                </code>
                            </div>
                            <span
                                className={`text-[8.5px] border px-2 py-0.5 rounded uppercase text-right leading-none ${getCategoryStyles(spec.category)}`}>
                                {spec.category}
                            </span>
                        </div>

                        <p className="text-[11px] text-neutral-600 leading-normal font-sans">
                            {spec.description}
                        </p>

                        {spec.parameters.length > 0 ? (
                            <div>
                                <span className="text-[9px] uppercase font-bold text-neutral-400 block mb-1.5">
                                    Parameters Interface Signature
                                </span>
                                <div className="flex flex-col gap-1.5 bg-neutral-50 border border-neutral-200 p-2.5 rounded">
                                    {spec.parameters.map((param) => (
                                        <div
                                            key={param.name}
                                            className="flex flex-col sm:flex-row sm:items-baseline justify-between text-[10px] pb-1.5 border-b border-neutral-150 last:border-0 last:pb-0">
                                            <div className="flex gap-2 flex-wrap items-baseline">
                                                <code className="text-black font-extrabold select-all">
                                                    {param.name}
                                                </code>
                                                <span className="text-neutral-400 font-normal text-[8.5px]">
                                                    ({param.type})
                                                </span>
                                                {param.required && (
                                                    <span className="text-rose-600 font-sans font-black text-[7.5px] uppercase tracking-wide">
                                                        [Required]
                                                    </span>
                                                )}
                                            </div>
                                            <span className="text-neutral-500 sm:text-right font-sans text-[10px] max-w-xs">
                                                {param.description}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <div>
                                <span className="text-[9px] uppercase font-bold text-neutral-450 block mb-1">
                                    Parameters Interface Signature
                                </span>
                                <div className="text-[9px] text-neutral-400 italic bg-neutral-50 border border-neutral-200 px-2.5 py-2 rounded">
                                    No parameters required for this automation
                                    trigger.
                                </div>
                            </div>
                        )}

                        <div>
                            <span className="text-[9px] uppercase font-bold text-neutral-400 block mb-1">
                                Code Pattern Example
                            </span>
                            <code className="block bg-neutral-900 text-amber-400 text-[9.5px] p-2 rounded border border-neutral-950 overflow-x-auto whitespace-pre select-all">
                                {cleanExample(spec.example)}
                            </code>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
