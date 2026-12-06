/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Adventure } from './types'

export const DEFAULT_ADVENTURE: Adventure = {
    meta: {
        adventure_id: 'LE-101',
        title: 'The Lickskillet Express',
        authors: ['Master Conductor'],
        schemaVersion: '13.0_AAA_Engine',
        design_philosophy:
            'Urgency and confinement in a fast-paced train catastrophe scenario.',
        system: 'D&D 5th Edition (SRD 5.2)',
        character_levels: '3-5',
    },

    safety_and_accessibility: {
        content_warnings: [
            'Train Crash',
            'Suffocation',
            'Severe Weather Hazards',
        ],
        dynamic_filters: {
            filter_arachnophobia: {
                target_entity: 'monsters.giant_spider',
                replacement_entity: 'monsters.venomous_vine_blight',
                text_scrub_array: [
                    'webs',
                    'spiders',
                    'skittering',
                    'eight legs',
                    'spinnerets',
                ],
            },
        },
    },

    theme: {
        core_concept: 'Luxury Amidst Catastrophe',
        moral_question:
            'Do you secure the tickets of the wealthy, or risk lives to save the stowaways?',
        mood: 'Claustrophobic, urgent, and storm-wracked, transitioning from gilded luxury to raw muddy survival.',
    },

    narrative: {
        synopsis:
            'Boarding the high-speed Lickskillet Express train toward a high-society luxury spa resort, the party is suddenly ambushed by a coiling smog beast 30 minutes before arrival. Defending the carriages and the strict Conductor Mercer, they are forced to derail and trek on foot to the rural town of Lickskillet to survive a rapidly advancing hurricane.',
        dramatis_personae: {
            conductor_mercer:
                'The strict, neat, but brave train conductor who stamps tickets and coordinates evacuation.',
            engineer_hatcher:
                'The stubborn locomotive engineer trying to fix the steam valve core.',
            doctor_chase:
                'A wealthy luxury passenger headed to the resort who helps treat wounds.',
            madame_vanderbilt:
                'A wealthy, gossiping high-society aristocrat residing in the Pullman Sleeper Car.',
        },
        story_beats: {
            paradigm: 'three_act_structure',
            beats: {
                inciting_incident: {
                    name: 'Ticket Audit & Steam Failure',
                    linked_scene: 'scene_arrival_at_oakhaven',
                },
                plot_point_1: {
                    name: 'The Monster Ambush',
                    linked_scene: 'scene_journey_barrowmoors',
                },
                midpoint: {
                    name: 'The Derailed Ledger',
                    linked_scene: 'scene_journey_barrowmoors',
                },
                climax: {
                    name: 'Foot Trek to Lickskillet',
                    linked_scene: 'scene_burial_chamber_climax',
                },
            },
        },
    },

    journal: {
        main_quest: {
            id: 'mq_lickskillet_escape',
            title: 'Survive the sabotaged train ride and safely reach Lickskillet before the hurricane strikes',
            stages: {
                'Social Investigation': {
                    objective:
                        'Social Audit - Gather passenger tickets, audit the dining car, and assist Conductor Mercer as he stamps passes during an intense mechanical pressure leak.',
                    state: 'completed',
                    trigger_start: 'adventure_start',
                    xp_reward: 500,
                    sub_nodes: [
                        {
                            id: 'node_1_sub_1',
                            objective:
                                'Interview Conductor Mercer in the Dining Car.',
                            state: 'completed',
                            xp_reward: 150,
                        },
                        {
                            id: 'node_1_sub_2',
                            objective:
                                'Inspect the leaking steam values at the central train carriage.',
                            state: 'completed',
                            xp_reward: 150,
                        },
                    ],
                },
                'Wilderness Exploration': {
                    objective:
                        'Wilderness Survival - Evacuating the stalled Pullman carriages and defending the survivors from the coiling smog parasites amidst high winds.',
                    state: 'active',
                    trigger_start: 'scene_journey_barrowmoors',
                    xp_reward: 800,
                    sub_nodes: [
                        {
                            id: 'node_2_sub_1',
                            objective:
                                'Bypass or defeat the trackside crawlers latching to the coach roof.',
                            state: 'active',
                            xp_reward: 250,
                        },
                        {
                            id: 'node_2_sub_2',
                            objective:
                                'Settle the dispute of elite passengers demanding primary rescue spots.',
                            state: 'locked',
                            xp_reward: 350,
                        },
                    ],
                },
                'Spirit Climax Resolution': {
                    objective:
                        'Hurricane Escape - Leading the ticketed survivors and stowaways on foot across the muddy swamplands to seek shelter in Lickskillet before the eye of the storm passes.',
                    state: 'locked',
                    trigger_start: 'scene_burial_chamber_climax',
                    xp_reward: 1500,
                    sub_nodes: [
                        {
                            id: 'node_3_sub_1',
                            objective:
                                "Navigate the storm-drenched marsh path to Lickskillet's borders.",
                            state: 'locked',
                            xp_reward: 400,
                        },
                        {
                            id: 'node_3_sub_2',
                            objective:
                                'Safely seal the town hall storm shelter gate.',
                            state: 'locked',
                            xp_reward: 600,
                        },
                    ],
                },
            },
        },
    },

    party_integration: {
        background_hooks: {
            acolyte: {
                linked_secret: 'secret_vorguns_true_death',
                bonus: 'Gain advantage on Insight checks when testing passenger ticket authenticity.',
                location: 'First Class Sleeper Car',
            },
            criminal: {
                linked_secret: 'secret_smugglers_tunnel',
                bonus: 'Knowledge of luggage compartment trapdoors; can bypass one containment lock.',
                location: 'Luggage Cargo Van',
            },
            sage: {
                linked_secret: 'secret_ancient_pact',
                bonus: 'Can translate locomotive pressure metrics and manuals without any ability checks.',
                location: 'Locomotive Engine Room',
            },
            soldier: {
                linked_secret: 'secret_giant_guard_tactics',
                bonus: 'Gain +2 to weapon damage inside confined train car spaces.',
                location: 'Passenger Coach Car',
            },
            outlander: {
                linked_secret: 'secret_willow_wisp',
                bonus: 'Immune to navigation penalties caused by heavy driving rain on tracks.',
                location: 'Swampy Track Foothills',
            },
            folk_hero: {
                linked_secret: 'secret_ritualist_herbal',
                bonus: 'Gain double healing output from hot dining car rations when resting.',
                location: 'Dining Car Kitchen',
            },
            hermit: {
                linked_secret: 'secret_lost_conclave',
                bonus: 'Can locate pressure drops in the boilers by listening to pipe vibrations.',
                location: 'Sooty Engineers Outpost',
            },
            noble: {
                linked_secret: 'secret_founders_betrayal',
                bonus: 'Immediate social leverage and reputation benefits with Madame Vanderbilt.',
                location: 'Pullman Sleeper Car',
            },
        },
    },

    chronology: {
        calendar_system: 'Continental_Express_Schedule',
        day_of_week: 'Tuesday',
        month: 'September',
        year: 1923,
        celestial_bodies: [
            {
                name: 'The Hurricane Eye',
                current_phase: 'Storm Front Approaching',
                mechanical_impact:
                    'Ranged attacks have double disadvantage due to heavy swirling wind gusts.',
            },
        ],
        daily_cycle: {
            dawn: '06:00',
            dusk: '18:00',
            on_dawn: {
                action: 'execute_procedure',
                proc_id: 'proc_dawn_blessing',
            },
            on_dusk: {
                action: 'execute_procedure',
                proc_id: 'proc_night_terrors',
            },
        },
    },

    lore_web: {
        secrets: {
            secret_vorguns_true_death: {
                id: 'secret_vorguns_true_death',
                truth: 'Conductor Mercer has been running the express with fake tickets to hide a cargo of stolen high-class jewelry.',
                clues_required: 3,
                clue_locations: [
                    'handout_thieves_diary',
                    'dialogue_elara_secret',
                    'rune_memory_vision',
                ],
                xp_reward: 500,
            },
            secret_smugglers_tunnel: {
                id: 'secret_smugglers_tunnel',
                truth: 'There is an old, abandoned maintenance turnoff that bypasses the broken track directly to Lickskillet town outskirts.',
                clues_required: 2,
                clue_locations: ['map_fragment', 'guild_ledger'],
                xp_reward: 300,
            },
            secret_ancient_pact: {
                id: 'secret_ancient_pact',
                truth: 'The railroad founders signed a secret pact with Lickskillet authorities to ignore track structural failures to maximize spa revenue.',
                clues_required: 2,
                clue_locations: ['sacred_tome', 'altar_inscription'],
                xp_reward: 400,
            },
            secret_giant_guard_tactics: {
                id: 'secret_giant_guard_tactics',
                truth: "The coiling smog creatures are grounded by high-voltage sparks from the locomotive's secondary generator valves.",
                clues_required: 1,
                clue_locations: ['blacksmith_notes'],
                xp_reward: 200,
            },
            secret_willow_wisp: {
                id: 'secret_willow_wisp',
                truth: 'The strange lanterns floating outside are actually signals left by earlier smugglers marking safe escape paths up the foothills.',
                clues_required: 2,
                clue_locations: ['spirit_dialogue', 'weathered_gravestone'],
                xp_reward: 300,
            },
            secret_founders_betrayal: {
                id: 'secret_founders_betrayal',
                truth: "Madame Vanderbilt hired mercenaries to sabotage the engine's brakes so she could collect the massive insurance coverage of the luxury express lines.",
                clues_required: 3,
                clue_locations: [
                    'diary_entry_7',
                    'underground_shrine_inscription',
                    'ancient_key_engraving',
                ],
                xp_reward: 600,
            },
        },
    },

    tension_engine: {
        pool_mechanic: {
            max_dice: 6,
            die_type: 'd6',
            triggers_to_add_die: [
                'player_fails_stealth_check',
                'player_action:steam_pressure_rises',
                'player_action:prolonged_argument_with_mercer',
                'player_action:entering_derailed_cars_unprepared',
            ],
            triggers_to_roll_pool: ['pool_reaches_max'],
            on_roll_complication: {
                condition: 'roll_contains_1',
                action: 'execute_procedure',
                proc_id: 'proc_storm_escalates',
            },
        },
        categories: [
            {
                category_name: 'Hurricane Tempest',
                description:
                    'Devastating atmospheric hazards as the eye of the hurricane fast approaches.',
                sub_complications: [
                    {
                        name: 'Shattering Window Shards',
                        description:
                            'High-speed wind shatters passenger windows, creating toxic glass torrents.',
                        severity: 'High',
                    },
                    {
                        name: 'Toppling Marsh Fir',
                        description:
                            'A waterlogged pine collapses onto the escape path, blocking progress.',
                        severity: 'Medium',
                    },
                    {
                        name: 'Torrential Downpour',
                        description:
                            'Vision is reduced to ten feet, rendering coordination difficult.',
                        severity: 'Low',
                    },
                ],
            },
            {
                category_name: 'Locomotive Chaos',
                description:
                    'Mechanical failures on the express as steam pressures rise.',
                sub_complications: [
                    {
                        name: 'Ruptured Steam Valve',
                        description:
                            'Superheated steam jets out into a narrow passage, burning blockages.',
                        severity: 'High',
                    },
                    {
                        name: 'Derailed Tail Vault',
                        description:
                            'The rear luggage car breaks loose, threatening to drag the passenger cabin off the ridge.',
                        severity: 'Medium',
                    },
                    {
                        name: 'Flikering Coal Lighting',
                        description:
                            'The express lanterns sputter out, plunging the narrow halls into pitch blackness.',
                        severity: 'Low',
                    },
                ],
            },
            {
                category_name: 'Smog Manifestations',
                description:
                    'Eldritch vapor anomalies stalking the train routes.',
                sub_complications: [
                    {
                        name: 'Steel Screeches',
                        description:
                            'Eerie screeches of steel on steel that freeze hearts with dread.',
                        severity: 'High',
                    },
                    {
                        name: 'Vapor Seepage',
                        description:
                            'Corrosive cold gray mist leaks through the vents, choking players.',
                        severity: 'Medium',
                    },
                    {
                        name: 'Engine Spark Blast',
                        description:
                            'Unstable electric currents surge through metal rails and baggage locks.',
                        severity: 'High',
                    },
                ],
            },
            {
                category_name: 'Resource Depletion',
                description:
                    'The decay of high-society luxury assets into survival detritus.',
                sub_complications: [
                    {
                        name: 'Soaked Rations',
                        description:
                            'Silt and water flood the dinning pantry, reducing healing items.',
                        severity: 'Low',
                    },
                    {
                        name: 'Sputtered Flares',
                        description:
                            'Rainwater spoils signaling matches, neutralizing flares.',
                        severity: 'Low',
                    },
                    {
                        name: 'Buckled Brake Lock',
                        description:
                            'Friction and acid rain weaken the brake joints, locking carriage handles.',
                        severity: 'Medium',
                    },
                ],
            },
        ],
    },

    audiovisual_cues: {
        soundscapes: {
            bgm_storm_exterior: {
                asset_path: 'audio/music/train_storm_gale.mp3',
                loop: true,
            },
            bgm_sorrowful_ambient: {
                asset_path: 'audio/music/mechanical_pant_sorrow.mp3',
                loop: true,
            },
        },
        lighting_states: {
            village_dusk: {
                ambient_light: '#2C3E50',
                fog_of_war: false,
                intensity: 0.35,
                climate_phenomenon: 'Hurricane Gertrude approaching',
            },
            tomb_interior: {
                ambient_light: '#1F1F2E',
                fog_of_war: true,
                intensity: 0.15,
                climate_phenomenon: 'Flickering Carriage gaslights',
            },
        },
        vfx_states: {
            heavy_rain_particle: {
                asset_path: 'vfx/particles/rain_tempest.pfx',
                density: 0.9,
            },
            ghost_aura_particle: {
                asset_path: 'vfx/particles/smog_clog_smoke.pfx',
                density: 0.65,
            },
        },
        environment_groups: {
            preset_stormy_village: {
                name: 'Train Interior Preset',
                description:
                    'Binds the howling hurricane gale to the moving carriage cabins.',
                soundscape_id: 'bgm_storm_exterior',
                lighting_id: 'village_dusk',
                vfx_id: 'heavy_rain_particle',
            },
            preset_gloomy_tomb: {
                name: 'Stalled Smog Preset',
                description:
                    'Binds heavy steam leakage, failing gaslights, and static aura particles.',
                soundscape_id: 'bgm_sorrowful_ambient',
                lighting_id: 'tomb_interior',
                vfx_id: 'ghost_aura_particle',
            },
            preset_peaceful_shrine: {
                name: 'Safe Shelter Preset',
                description:
                    'Binds fading storms, bright warm tavern coal heat, and clear atmospheres.',
                soundscape_id: 'bgm_sorrowful_ambient',
                lighting_id: 'village_dusk',
                vfx_id: 'ghost_aura_particle',
            },
        },
    },

    definitions: {
        entities: {
            monsters: {
                vorguns_ghost: {
                    name: 'Coiling Smog Beast',
                    base_stat_block: 'Demon',
                    hp: 80,
                    size: 'Large',
                    default_vfx: 'ghost_aura_particle',
                    locations: [
                        'Engine No. 9 Cab',
                        'Dining Car Roof',
                        'Luggage Cargo Compartment',
                    ],
                },
                barrow_ghoul: {
                    name: 'Trackside Crawler',
                    base_stat_block: 'Ghoul',
                    hp: 20,
                    size: 'Medium',
                    default_vfx: 'decay_cloud_particle',
                    locations: [
                        'Derailed Pullman Car',
                        'Track Foothills Base',
                        'Luggage Cargo Compartment',
                    ],
                },
                lightning_mephit: {
                    name: 'Steam Vent Parasite',
                    base_stat_block: 'Mephit',
                    hp: 18,
                    size: 'Small',
                    default_vfx: 'spark_aura_particle',
                    locations: [
                        'Locomotive Boiler',
                        'Sleeper Valve pipe',
                        'Water Tank Spigot',
                    ],
                },
                barrowmoor_hag: {
                    name: 'Hurricane Witch',
                    base_stat_block: 'Hag',
                    hp: 85,
                    size: 'Medium',
                    default_vfx: 'swamp_fog_particle',
                    locations: [
                        'Silt Marsh Shore',
                        'Lickskillet Crossroads',
                        'Forest Foothills Track',
                    ],
                },
            },
            npcs: {
                elara: {
                    name: 'Conductor Mercer',
                    location: 'Dining Car Desk',
                    roleplaying: {
                        ideal: 'Absolute ticketing order',
                        flaw: 'Refuses to recognize stowaways in immediate danger',
                    },
                },
                brennan: {
                    name: 'Engineer Hatcher',
                    location: 'Boiler Maintenance Deck',
                    roleplaying: {
                        ideal: 'Iron engine pride',
                        flaw: 'Extremely stubborn and ignores warning sirens',
                    },
                },
                kaelen: {
                    name: 'Dr. Chase',
                    location: 'Luxury Sleeper Berth',
                    roleplaying: {
                        ideal: 'Medical oath',
                        flaw: 'Naively believes high-society gold can bribe nature',
                    },
                },
                mira: {
                    name: 'Madame Vanderbilt',
                    location: 'Pullman Parlor Car',
                    roleplaying: {
                        ideal: 'Refined luxury comfort',
                        flaw: 'Gossip-monger who hoards escape supplies',
                    },
                },
                dorn: {
                    name: 'Stoker Jake',
                    location: 'Engine Coal Bin',
                    roleplaying: {
                        ideal: 'Pure kinetic labor',
                        flaw: 'Aggressively hates first class high-society snobs',
                    },
                },
                silas: {
                    name: 'Charles Stretton',
                    location: 'Luggage Van Stowaway',
                    roleplaying: {
                        ideal: 'Freedom out of bounds',
                        flaw: 'Greedy thief who tries to steal cargo during panic',
                    },
                },
            },
            items: {
                blade_of_guardianship: {
                    name: 'Gilded Ticket Puncher',
                    type: 'Heavy Conductive Tool',
                    properties:
                        'Deals double damage specifically to steam parasites; stamps valid tickets.',
                    location: 'Dining Car Cabin Desk',
                },
                stormrider_ring: {
                    name: 'Luxurious Spa Pass',
                    type: 'Pass Card',
                    properties:
                        'Provides safety credentials and class protection inside sleeper vans.',
                    location: 'Luxury Sleeper Berth',
                },
                barrow_scepter: {
                    name: 'Steam Vent Lever',
                    type: 'Heavy Tool',
                    properties:
                        'Deals massive kinetic impact, vents high steam pressure jets.',
                    location: 'Boiler Maintenance Deck',
                },
                celestial_vial: {
                    name: 'Medicinal Sulphur Salve',
                    type: 'Healing Salve',
                    properties:
                        'Cures extreme hot water burns and toxic spore gas inhalation.',
                    location: 'First Class Sleeper Car',
                },
                crystalline_shield: {
                    name: 'Reinforced Train Luggage Lid',
                    type: 'Makeshift Shield',
                    properties:
                        'Can reflect boiling steam sprays and debris safely.',
                    location: 'Luggage Cargo Compartment',
                },
                skyward_bow: {
                    name: 'Railroad Signaling Flare',
                    type: 'Flare Gun',
                    properties:
                        'Signals rescuers, lights pitch black paths, burns vapor beats.',
                    location: 'Passenger Coach Car Locker',
                },
                giants_girdle: {
                    name: 'Stoker Shovel',
                    type: 'Heavy Steel Shovel',
                    properties:
                        'Temporarily increases raw strength checks by 4.',
                    location: 'Engine Coal Bin',
                },
                ancient_key: {
                    name: 'Master Conductor Key',
                    type: 'Key Ring',
                    properties:
                        'Unlocks any train gate, car partition, or luggage vault.',
                    location: "Conductor Mercer's Vault",
                },
            },
        },
        tables: {
            storm_echoes: {
                name: 'Express Rails Hazards Table',
                roll_type: 'd12',
                auto_trigger: {
                    type: 'event',
                    event_name: 'per_hex',
                    condition: 'outdoors == true',
                },
                entries: [
                    {
                        roll: 1,
                        name: 'Deafening train horn blast',
                        script_id: 'script_sorrow',
                    },
                    {
                        roll: 2,
                        name: 'High-voltage static spark along the iron seat',
                        script_id: 'script_lightning',
                    },
                    {
                        roll: 3,
                        name: 'Sudden pressure loss drops heater temperatures',
                        script_id: 'script_cold_snap',
                    },
                    {
                        roll: 4,
                        name: 'Shrieking soot clouds billow past the windows',
                        script_id: 'script_cloud_face',
                    },
                    {
                        roll: 5,
                        name: 'A violent jolt shakes the dining tables clean',
                        script_id: 'script_lightning_strike',
                    },
                    {
                        roll: 6,
                        name: 'A sudden mechanical steam backfire fills the corridor',
                        script_id: 'script_power_surge',
                    },
                    {
                        roll: 7,
                        name: 'Eerie high-pitch screeching of metal wheels below',
                        script_id: 'script_static_whispers',
                    },
                    {
                        roll: 8,
                        name: 'The carriage tilts slightly as a rail joint buckles',
                        script_id: 'script_distant_quake',
                    },
                    {
                        roll: 9,
                        name: 'Water condensation stains fine velvet drapery',
                        script_id: 'script_phantom_rain',
                    },
                    {
                        roll: 10,
                        name: 'Ash and hot charcoal specs blow through ceiling grates',
                        script_id: 'script_runic_sand',
                    },
                    {
                        roll: 11,
                        name: 'Howling hurricane winds rattle the coal cars outside',
                        script_id: 'script_wailing_winds',
                    },
                    {
                        roll: 12,
                        name: 'Total gasline sputter shuts down compartment lights',
                        script_id: 'script_eclipse_state',
                    },
                ],
            },
            wilderness_hazards: {
                name: 'Swamp Path Escapes Table',
                roll_type: 'd8',
                auto_trigger: {
                    type: 'event',
                    event_name: 'on_failed_navigation',
                    condition: 'is_swamp == true',
                },
                entries: [
                    {
                        roll: 1,
                        name: 'Sinking Bog Pit',
                        script_id: 'script_sinkhole',
                    },
                    {
                        roll: 2,
                        name: 'Choking Carbon Gas',
                        script_id: 'script_spores',
                    },
                    {
                        roll: 3,
                        name: 'Scurrying Marsh Rats Swarm',
                        script_id: 'script_leeches',
                    },
                    {
                        roll: 4,
                        name: 'Fallen Telephone Pole Spark',
                        script_id: 'script_arc_shock',
                    },
                    {
                        roll: 5,
                        name: 'Slick Mudslide down the track bed',
                        script_id: 'script_mudslide',
                    },
                    {
                        roll: 6,
                        name: 'Hallucinogenic Moss Aromas',
                        script_id: 'script_fern_pollen',
                    },
                    {
                        roll: 7,
                        name: 'Bouncing Ignis Fatuus decoy glow',
                        script_id: 'script_willow_lure',
                    },
                    {
                        roll: 8,
                        name: 'Ruptured boiler boiler oil pool ignites',
                        script_id: 'script_gas_explosion',
                    },
                ],
            },
        },
        handouts: {
            handout_thieves_diary: {
                id: 'handout_thieves_diary',
                type: 'manifest logbook',
                content:
                    "Conductor Mercer's secret notes: passenger manifests are falsified. Three guests boarding at the border are smuggling unmarked jewelry destined for the spa fence...",
            },
            handout_elder_scroll: {
                id: 'handout_elder_scroll',
                type: 'railroad charter scroll',
                content:
                    'Be it decreed by the Eastern Lines Association, the tracks leading through the Lickskillet Lowlands are classified under high-subsidence danger. Cross only under strict caution...',
            },
            handout_blacksmith_blueprint: {
                id: 'handout_blacksmith_blueprint',
                type: 'boiler schematic blueprint',
                content:
                    'To safely dump excess reactor steam, pull the safety lever. If locked, apply high impact force to the copper release pin.',
            },
            handout_shrine_hymn: {
                id: 'handout_shrine_hymn',
                type: 'ticket log ticket',
                content:
                    'Valid for one single First-Class travel package to Sulphur Springs Spa Grand Hotel. Stamp required at boarding.',
            },
            handout_smuggler_map: {
                id: 'handout_smuggler_map',
                type: 'smuggler sketch map',
                content:
                    'Charcoal map: If the tracks derail near the wetlands, escape by climbing the old rocky incline to Lickskillet town hall.',
            },
            handout_vorgun_will: {
                id: 'handout_vorgun_will',
                type: 'railway manual',
                content:
                    'In emergency derailment under hurricane warning, secure all coach passengers inside the dining carriage first...',
            },
            handout_rangers_journal: {
                id: 'handout_rangers_journal',
                type: 'engineer field note',
                content:
                    'Soot pressures are spiking uncontrollably. Something is wrapping around the boiler tubes from the outside...',
            },
        },
        hexmaps: {
            'hex-00': {
                q: 0,
                r: 0,
                s: 0,
                layer: 0,
                scale_miles: 6,
                terrain_override: 'dining_car',
                runic_wind: 'Heavy Compartment Gale',
                etheric_pressure: '1.02 atm (Dining Salon)',
                relative_humidity: '45% (Dry Warmth)',
                spectral_density: '0.2% Steam Leak Ratio',
                acoustic_echo: 'Clattering Gilded Tableware Echo',
            },
            'hex-01': {
                q: 1,
                r: -1,
                s: 0,
                layer: 0,
                scale_miles: 6,
                terrain_override: 'derailed_coach',
                runic_wind: 'Swirling Rain Gusts',
                etheric_pressure: '1.08 atm (Damp Corridor)',
                relative_humidity: '98% (Saturated Steam)',
                spectral_density: '35% Choking Soot Mist Ratio',
                acoustic_echo: 'Screaming Vent Exhaust Vibrations',
            },
            'hex-02': {
                q: 3,
                r: -2,
                s: -1,
                layer: -1,
                scale_ft: 5,
                terrain_override: 'swampy_tracks',
                runic_wind: 'Hurricane Force gale',
                etheric_pressure: '0.94 atm (Outdoors)',
                relative_humidity: '100% (Drifting Rainstorm)',
                spectral_density: '15% Eldritch Smog Particles',
                acoustic_echo: 'Deafening Torrential Storm Roar',
            },
            'hex-02-surface': {
                q: 3,
                r: -2,
                s: -1,
                layer: 0,
                scale_miles: 6,
                terrain_override: 'lickskillet_township',
                runic_wind: 'Muted Shelter Drafts',
                etheric_pressure: '1.01 atm (Sheltered)',
                relative_humidity: '88% (Damp Wood)',
                spectral_density: '2.1% Soot Resonances',
                acoustic_echo: 'Hollow Timber Hall Resonances',
            },
        },
        screenplays: {
            sp_vorguns_resolution: {
                id: 'sp_vorguns_resolution',
                name: 'Lickskillet Climax',
                slugline: {
                    text: 'INT. LICKSKILLET TOWN SHELTER - CLIMAX',
                    vtt_automation: {
                        lighting: 'bright_warm_light',
                        sfx: 'sfx_storm_fading',
                    },
                },
                screenplay_blocks: [
                    {
                        type: 'action_line',
                        text: 'The heavy wooden shelter bolt drops into place. Outside, the hurricane gales scream in defeat.',
                    },
                    {
                        type: 'vtt_animation',
                        target_id: 'conductor_mercer',
                        animation_clip: 'anim_rest_and_thank_party',
                    },
                ],
            },
            sp_arrival_oakhaven: {
                id: 'sp_arrival_oakhaven',
                name: 'Train Carriage Boarding',
                slugline: {
                    text: 'INT. EXP-101 PASSENGER COACH - DAY',
                    vtt_automation: {
                        lighting: 'village_dusk',
                        sfx: 'bgm_storm_exterior',
                    },
                },
                screenplay_blocks: [
                    {
                        type: 'action_line',
                        text: 'Heavy rain pelts the windowpanes of the clattering passenger carriages as the journey starts.',
                    },
                ],
            },
            sp_elara_greeting: {
                id: 'sp_elara_greeting',
                name: "The Conductor's Ticket Audit",
                slugline: {
                    text: 'INT. LUXURY EXPRESS DINING SALON - NIGHT',
                    vtt_automation: {
                        lighting: 'bright_warm_light',
                        sfx: 'bgm_sorrowful_ambient',
                    },
                },
                screenplay_blocks: [
                    { type: 'character', name: 'CONDUCTOR_MERCER' },
                    {
                        type: 'dialogue',
                        text: 'Tickets, please! Keep your documents handy. We have a mechanical pressure warning, but lines remain stable.',
                    },
                ],
            },
            sp_storm_escalates: {
                id: 'sp_storm_escalates',
                name: 'The Smog Infiltration',
                slugline: {
                    text: 'EXT. EXPRESS EXPRESS COACH - NIGHT',
                    vtt_automation: {
                        lighting: 'tomb_interior',
                        sfx: 'bgm_storm_exterior',
                    },
                },
                screenplay_blocks: [
                    {
                        type: 'action_line',
                        text: 'A massive claw of dark gray vapor wraps around the passenger coach glass, screaming out of the gale.',
                    },
                ],
            },
            sp_monolith_rune: {
                id: 'sp_monolith_rune',
                name: 'Locomotive Boiler Gauges',
                slugline: {
                    text: 'EXT. BOILER CONTROL CABIN - DUSK',
                    vtt_automation: {
                        lighting: 'village_dusk',
                        sfx: 'sfx_storm_fading',
                    },
                },
                screenplay_blocks: [
                    {
                        type: 'action_line',
                        text: 'The circular steam dials glow a violent luminescent hot orange inside the soot-choked cabin.',
                    },
                ],
            },
            sp_tomb_breach: {
                id: 'sp_tomb_breach',
                name: 'The Derailed Doorways',
                slugline: {
                    text: 'INT. DERAILED SLEEPER CAR - EMERGENCY',
                    vtt_automation: {
                        lighting: 'tomb_interior',
                        sfx: 'bgm_sorrowful_ambient',
                    },
                },
                screenplay_blocks: [
                    {
                        type: 'action_line',
                        text: 'The carriage grinds on its side, revealing a gaping hole looking out onto muddy swamplands.',
                    },
                ],
            },
            sp_ghost_apparition: {
                id: 'sp_ghost_apparition',
                name: 'Eldritch Smog Beast Apparition',
                slugline: {
                    text: 'INT. STEAM MACHINE DECK - NIGHT',
                    vtt_automation: {
                        lighting: 'tomb_interior',
                        sfx: 'bgm_sorrowful_ambient',
                    },
                },
                screenplay_blocks: [
                    {
                        type: 'action_line',
                        text: 'A massive, vaporous monstrosity rises from the ruptured turbine vents.',
                    },
                ],
            },
            sp_relic_awakens: {
                id: 'sp_relic_awakens',
                name: 'Awakening of Gilded Ticket Puncher',
                slugline: {
                    text: 'INT. DINING DESK - SPECIAL',
                    vtt_automation: {
                        lighting: 'bright_warm_light',
                        sfx: 'sfx_storm_fading',
                    },
                },
                screenplay_blocks: [
                    {
                        type: 'action_line',
                        text: 'The heavy brass ticket tool atop the desk starts hums with electric charge.',
                    },
                ],
            },
        },
        dialogue_trees: {
            dt_elara_hub: {
                id: 'dt_elara_hub',
                nodes: {
                    start: {
                        npc_text:
                            'Tickets, please! Keep your documents handy. We have a mechanical pressure warning, but lines remain stable.',
                        speaking_intent:
                            'Orderly professional audit and alert check',
                        player_options: [
                            {
                                text: 'Here is our valid spa pass.',
                                next_node: 'accept',
                                trigger_script: 'seq_accept_main_quest',
                                speaking_intent: 'Present legitimate ticket',
                            },
                            {
                                text: 'We noticed anomalies on the roof.',
                                next_node: 'lore_dump',
                                speaking_intent:
                                    'Report trackside crawler traces',
                            },
                        ],
                    },
                    lore_dump: {
                        npc_text:
                            'Smog on the windows? Nonsense. The boiler merely has minor carbon output leaks...',
                        speaking_intent:
                            'Defiant dismissal of eldritch horror claims',
                        player_options: [
                            {
                                text: 'Take our passes and check.',
                                next_node: 'accept',
                                trigger_script: 'seq_accept_main_quest',
                                speaking_intent: 'Re-assert document check',
                            },
                        ],
                    },
                    accept: {
                        npc_text:
                            'Perfect. Have a safe journey to the Sulphur Grand Spa. Watch the doors.',
                        speaking_intent:
                            'Polite dismissal and warning of windy tracks',
                        player_options: [
                            {
                                text: '[End Dialogue]',
                                next_node: 'exit_dialogue',
                                speaking_intent: 'Leave carriage',
                            },
                        ],
                    },
                },
            },
        },
    },

    factions: {
        oakhaven_villagers: {
            name: 'Passengers & Crew',
            relations: { restless_spirits: 'Hostile' },
            controlled_areas: [
                'Passenger Coach Car',
                'Dining Car Cabin',
                'Locomotive Cab No. 9',
            ],
        },
        restless_spirits: {
            name: 'Smog Parasites & Crawlers',
            relations: {
                oakhaven_villagers: 'Hostile',
                player_party: 'Hostile',
            },
            controlled_areas: [
                'Dining Car Roof',
                'Water Tank Spigot',
                'Track Foothills Base',
            ],
        },
    },

    locations: {
        loc_oakhaven: {
            id: 'loc_oakhaven',
            name: 'The Express',
            type: 'train_carriage',
            hexmap_id: 'hex-00',
            default_lighting: 'lighting_states.village_dusk',
        },
        loc_barrowmoors: {
            id: 'loc_barrowmoors',
            name: 'Derailed Cars',
            type: 'crash_site',
            hexmap_id: 'hex-01',
        },
        loc_vorguns_tomb: {
            id: 'loc_vorguns_tomb',
            name: 'Lickskillet Town',
            type: 'township_shelter',
            hexmap_id: 'hex-02',
            default_lighting: 'lighting_states.tomb_interior',
        },
    },

    scripts: {
        seq_accept_main_quest: { id: 'seq_accept_main_quest', sequence: [] },
    },

    procedures: {
        global_weather: {
            id: 'proc_global_weather',
            name: 'The Gilded Express',
            trigger: { type: 'per_hour_outdoor' },
            script: {
                sequence: [
                    {
                        type: 'apply_global_effect',
                        effect: 'Carriage clatter and wind gales.',
                    },
                ],
            },
        },
        restless_souls_rise: {
            id: 'proc_restless_souls_rise',
            name: 'Boiler Spark Sputter',
            trigger: { type: 'nighttime_check' },
            script: {
                sequence: [
                    {
                        type: 'spawn_entities',
                        effect: 'Steam vent parasites bubble inside fuel pipes.',
                    },
                    {
                        type: 'apply_fog',
                        effect: 'Heavy grease smoke and gray vapor clogs hallways.',
                    },
                ],
            },
        },
        wild_magic_surge: {
            id: 'proc_wild_magic_surge',
            name: 'Steam Boiler Surge',
            trigger: { type: 'spellcast_detected' },
            script: {
                sequence: [
                    {
                        type: 'camera_shake',
                        effect: 'Hot steam bursts from pipes.',
                    },
                ],
            },
        },
    },

    scenes: {
        scene_arrival_at_oakhaven: {
            id: 'scene_arrival_at_oakhaven',
            location_id: 'loc_oakhaven',
            description:
                'The characters sit in the luxury passenger carriage of the Express as Conductor Mercer conducts his signature ticket audit.',
            constraints_fulfilled: [
                'State: Boarded Express',
                'Entity: Conductor Mercer Present',
                'VFX: Rain Overlay',
            ],
            actors: [{ id: 'elara', role: 'quest_giver' }],
            social_encounters: [
                {
                    id: 'soc_arrival_elara',
                    npc_id: 'elara',
                    npc_name: 'Conductor Mercer (The Ticket Regulator)',
                    context:
                        'Dressed in an immaculate dark blue uniform despite the storm, Conductor Mercer stands beside your table holding a heavy iron puncher. He inspects your passes with an experienced, critical gaze.',
                    skill_challenges: [
                        {
                            skill: 'Insight (Empathetic Assessment)',
                            dc: 11,
                            success_outcome:
                                'You point out a subtle ticket printing ink flaw, gaining his absolute professional respect (+100 XP, skip first mechanical car hazard).',
                            failure_outcome:
                                'He stands tall, reminding you that all unticketed stowaways are subject to immediate expulsion at the rural Lickskillet stop.',
                        },
                    ],
                },
            ],
            outcomes: [
                {
                    condition: 'world_state:main_quest_accepted == true',
                    next_scene_id: 'scene_journey_barrowmoors',
                },
            ],
            screenplays_attached: ['sp_arrival_oakhaven', 'sp_elara_greeting'],
        },
        scene_journey_barrowmoors: {
            id: 'scene_journey_barrowmoors',
            location_id: 'loc_barrowmoors',
            description:
                'A sudden mechanical crash. Rear Pullman carriages derail on the wet tracks, and trackside crawlers climb onto the metal carriage frames.',
            constraints_fulfilled: [
                'Required: Completed audit',
                'Quest Stage: main_quest_accepted == true',
                'Coordinates: Hex [0, 1] Discovered',
            ],
            outcomes: [],
            screenplays_attached: ['sp_storm_escalates', 'sp_monolith_rune'],
        },
        scene_burial_chamber_climax: {
            id: 'scene_burial_chamber_climax',
            location_id: 'loc_vorguns_tomb',
            description:
                "The final desperate stand at the sealed steel gates of Lickskillet's town hall storm shelter, holding off the coiling smog beast.",
            constraints_fulfilled: [
                'Required: Train Car Evacuated',
                'Track Encounter Activated',
                'Clues Discovered: >= 2',
            ],
            encounters: [
                {
                    id: 'enc_vorguns_ghost',
                    actors: [
                        { entity_id: 'monsters.vorguns_ghost', quantity: 1 },
                    ],
                    on_actor_takes_damage: {
                        action: 'add_die_to_tension_pool',
                    },
                },
            ],
            outcomes: [],
            screenplays_attached: [
                'sp_vorguns_resolution',
                'sp_tomb_breach',
                'sp_ghost_apparition',
                'sp_relic_awakens',
            ],
        },
    },

    world_state: {
        time_elapsed_hours: 14,
        current_time_of_day: '15:30',
        tension_pool_current_dice: 4,
        discovered_clues: ['handout_thieves_diary'],
        unlocked_secrets: [],
        active_global_effects: ['proc_global_weather'],
        completed_scenes: ['scene_arrival_at_oakhaven'],
        active_scene: 'scene_journey_barrowmoors',
        weather_vector:
            'Storm Intensity Category 5 (Devastating Atmospheric Pressure Hurricane Gertrude)',
        leyline_resonance:
            '74% Resonance Ratio (Conductor Valve Spark Lock Active)',
        challenge_rating_tier: 'Level 4 Challenge Rating',
        time_before_tomb_collapse: '30 Minutes to Derailment',
        critical_doom_factor: 'Threat level 2 (Moderate Carriage Panic)',
        planar_instability: '12% Instability Ratio (Hurricane Proximity)',
        sanctuary_ward_level: 'Level 3 Dynamic Train Brake System',
        anomaly_gravitational_pull: 'Express Speed: 62 mph (Rapid Rail Flight)',
        flags: {
            rage_appeased: false,
            memory_appeased: false,
            main_quest_accepted: true,
            storms_cease_fully: false,
        },
        dynamic_factions: {
            oakhaven_villagers: { attitude_to_party: 'Friendly' },
        },
    },
}
