/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { CharacterRecord } from './types'

export const DEFAULT_SUBJECTS: CharacterRecord[] = [
    {
        meta: {
            character_id: 'bleak-sough-basin',
            user_id: 'usr_analyst_vesper',
            schemaVersion: '5.1',
            active_sources: ['NADIR_INFRA_V4', 'SEAWALL_SURVEILLANCE_2026'],
            createdAt: '2024-03-19T10:00:00Z',
            updatedAt: '2026-07-05T14:30:00Z',
        },
        identity: {
            name: 'Aura Marina Underbelly Net',
            alignment: 'Extreme Blackmail Vigilantism',
            background: 'Trashy Seaside Slum Siphon',
            species: 'Nadir Decryption Hub V3',
        },
        description: {
            age: 8, // Operational years
            height: 'Coverage: 1.2 Kilometers',
            weight: 'Terminal Core: 8.5 Metric Tons',
            eyes: 'Primary Star Class: Sub-marine Fiber Loop',
            skin: 'Crust bedrock bedrock: Reinforced sea-wall alloy & rusted rebar foundations',
            hair: 'Atmosphere composition: Coastal bio-active copper sea-moss receivers',
            nationality: 'Marina de la Sombra',
        },
        personality: {
            traits: 'Thick, salty ocean mist mixed with toxic chemical runoff from executive clifftop estates. Coastal drone patrols regularly sweep the dark, neon-lit shantytowns.',
            ideals: 'Strategic Yields: Unredacted boardroom logs, CEO offshore shell transfer keys, and executive yacht movement coordinates.',
            bonds: "Boundary Regions: Hardwired directly beneath the trashy cabaret 'Red Tide Lounge' and connected to Silt Shore refugee encampments.",
            flaws: 'Planar fractures: Highly vulnerable to saltwater corrosion, Aegis security division raids, and sudden biometric signal decoupling.',
            familyHistory:
                "Geological & Cataclysm Logs: Created in secret during the Coastal Cleansing Act of '71. Leverages the neural resonance and distress signatures of disappearing outcasts to form an un-decryptable encryption shield.",
        },
        vitalRecords: {
            gender: 'Director Vesper Sombra',
            placeOfBirth: 'AURA MARINA SUB-DOCK SECTOR 4',
            dateOfBirth: 'Epoch III, Cycle 12',
            employerAffiliation: 'NADIR INTEL SYSTEM',
            nationality: 'Marina de la Sombra',
        },
        notes: 'A covert, under-dock intelligence hub disguised as a rusted marine power grid. By monitoring the biometric despair and tracking the unexplained disappearances of the seaside outcast population, Nadir compiles high-density cognitive encryption keys. These keys are used to break into high-security corporate networks, gathering the leverage needed to inflict financial and political ruin on corrupt corporate CEOs.',
        definition: {
            abilityScoreGeneration: {
                method: 'PointBuy',
                scores: {
                    Strength: 14, // Structural anchor durability
                    Dexterity: 15, // Signal routing speed
                    Constitution: 12, // Corrosive environment resilience
                    Intelligence: 16, // Mainframe breach processing
                    Wisdom: 10, // Diagnostic delay
                    Charisma: 17, // CEO blackmail leverage
                },
                magicScores: {
                    FORC: 'hydraulic lock',
                    FRIC: 'tide drag',
                    SPED: 'packet latency',
                    MASS: 'alloy weight',
                    BEIN: 'outcast pulse',
                    CTRL: 'vault encrypt',
                    RSLV: 'despair resonance',
                    WITS: 'query feedback',
                    TUDE: 'salty air',
                    VIZN: 'neon fog',
                    POST: 'unstable dock',
                    STYL: 'rust aesthetics',
                    KOUD: 'emp dispersion',
                    GRIT: 'sand corrosion',
                    BYTE: 'database flux',
                    FLOW: 'marine signal stream',
                },
            },
            progression: {
                '1': {
                    class: 'Nadir Calibration Unit',
                    choices: [
                        {
                            type: 'Data-Packet Fissure Interceptor',
                            values: [
                                'Sub-marine Fiber',
                                'CEO Yacht Satellite',
                                'Outcast Neural Feeds',
                            ],
                        },
                        {
                            type: 'Power-Core Feed',
                            value: 'Siphoned Outcast Despair',
                        },
                    ],
                },
                '2': {
                    class: 'Corporate Blackmail Containment',
                    choices: [
                        {
                            type: 'Evidence Extractor',
                            value: 'Mainframe Backdoor Siphon',
                        },
                        {
                            type: 'Venting Protocol',
                            value: 'Public Blackmail Leak',
                        },
                    ],
                },
            },
        },
        proficiencies: {
            skills: [
                {
                    name: 'Ocean-Silt Insertion',
                    source: 'Infiltration Protocol',
                    modifier: 'expertise',
                },
                {
                    name: 'Underbelly Tradecraft',
                    source: 'Infiltration Protocol',
                    modifier: 'expertise',
                },
                {
                    name: 'Blackmail Delivery',
                    source: 'CEO Negotiations',
                    modifier: 'expertise',
                },
                {
                    name: 'Outcast Liaison',
                    source: 'Despair Harvesting',
                    modifier: 'expertise',
                },
                {
                    name: 'Corporate Infiltration',
                    source: 'Penthouse Entry',
                    modifier: 'proficient',
                },
                {
                    name: 'Brine-Mist Sneaking',
                    source: 'Coast Traversal',
                    modifier: 'proficient',
                },
            ],
            detailedSkills: [
                {
                    isClassSkill: true,
                    name: 'Pneumatic Siphon Intercept',
                    keyAbility: 'ATM',
                    modifier: 14,
                    abilityMod: 2,
                    ranks: 10,
                    fill: 2,
                    miscMod: 2,
                } as any,
                {
                    isClassSkill: true,
                    name: 'CEO Leverage Bargaining',
                    keyAbility: 'SOV',
                    modifier: 8,
                    abilityMod: 3,
                    ranks: 5,
                    miscMod: 0,
                },
                {
                    isClassSkill: false,
                    name: 'Outcast signal bluffing',
                    keyAbility: 'SOV',
                    modifier: 8,
                    abilityMod: 3,
                    ranks: 4,
                    miscMod: 1,
                },
                {
                    isClassSkill: true,
                    name: 'Sub-dock structural sheering',
                    keyAbility: 'TCT',
                    modifier: 7,
                    abilityMod: 1,
                    ranks: 8,
                    miscMod: -2,
                },
                {
                    isClassSkill: true,
                    name: 'Bio-metric Distress Monitoring',
                    keyAbility: 'BIO',
                    modifier: 17,
                    abilityMod: 1,
                    ranks: 12,
                    miscMod: 4,
                },
                {
                    isClassSkill: false,
                    name: 'Class Action Treaty Protocol',
                    keyAbility: 'SOV',
                    modifier: 9,
                    abilityMod: 3,
                    ranks: 6,
                    miscMod: 0,
                },
                {
                    isClassSkill: true,
                    name: 'Outcast Sanctuary Healing',
                    keyAbility: 'CHR',
                    modifier: 8,
                    abilityMod: 0,
                    ranks: 5,
                    miscMod: 3,
                },
                {
                    isClassSkill: false,
                    name: 'Direct Blackmail Dominance',
                    keyAbility: 'SOV',
                    modifier: 5,
                    abilityMod: 3,
                    ranks: 2,
                    miscMod: 0,
                },
                {
                    isClassSkill: true,
                    name: 'Quantum Database Intercept',
                    keyAbility: 'ARC',
                    modifier: 21,
                    abilityMod: 1,
                    ranks: 15,
                    miscMod: 5,
                },
                {
                    isClassSkill: true,
                    name: 'Seawater Acoustic scouting',
                    keyAbility: 'CHR',
                    modifier: 10,
                    abilityMod: 0,
                    ranks: 8,
                    miscMod: 2,
                },
                {
                    isClassSkill: true,
                    name: 'Corporate Network Breach',
                    keyAbility: 'ATM',
                    modifier: 14,
                    abilityMod: 2,
                    ranks: 12,
                    miscMod: 0,
                },
            ],
            saving_throws: [
                'Brine Vapor Dissipation Fail-Safe',
                'Sovereign Executive Leverage Guard',
            ],
            armor: ['Rusted Sea-wall Fortified Shielding'],
            weapons: [
                'High-Voltage EMP Harpoons',
                'Pneumatic Micro-Darts',
                'Scrambler Bolt Carbines',
            ],
            tools: [
                'Submarine Fiber Siphons',
                'Outcast Bio-feedback Readers',
                'Network Cartography Laptops',
            ],
            languages: [
                'Outcast Dock Binary Slang',
                'Corporate Mainframe Root-Dialects',
            ],
            loreCards: [
                {
                    cardId: 'lore_card_1',
                    type: 'HAZARD',
                    skillName: 'CORPORATE_PATROL',
                    modifier: 'HIGH RISK',
                    subtitle: 'Coastal executive drone sweeps and scans:',
                    description:
                        "Aura Towers' defensive sweep lasers continuously scan the shoreline slums, threatening outcasts and exposing hidden Nadir siphoning conduits.",
                    footer: '[CORE SECURITY] +12 Stealth Rating',
                },
                {
                    cardId: 'lore_card_2',
                    type: 'ANOMALY',
                    skillName: 'DESPAIR_HARVEST',
                    modifier: 'HIGH INTENSITY',
                    subtitle: 'Cognitive Outcast Despair Siphoning:',
                    description:
                        'By tracking the biological distress metrics of the coastal outcasts, Nadir compiles high-density biometric encryption keys that cannot be traced by any corporate scanner.',
                    footer: '[BIO-METRIC MONITOR] +12 Despair Sync',
                },
            ],
            loreRegisters: {
                savingThrowsHeader:
                    'DATABASE DECRYPTION (+8) & CORPORATE LEVERAGE (+11)',
                savingThrowsText:
                    'Protects intelligence logs from remote mainframe deletion and repels deep quantum spyware sweeps launched by executive syndicates.',
                toolsHeader:
                    'COGNITIVE DECRYPTION TERMINALS, OCEANIC WIRE WIREYARDS',
                toolsText:
                    'Includes submarine fiber tapping equipment, bio-metric feedback monitors, and remote sound-beam lasers to map corporate penthouses.',
                languagesHeader: 'OUTCAST CHAT SLANG & EXECUTIVE BOARD CODES',
                languagesText:
                    'Used to translate slang among beachside outcasts and break the highly encrypted financial jargon used by corrupt CEOs.',
                combatHeader: 'Nadir Countermeasures | Coastal Jamming Pylons',
                combatText:
                    'Maintains an active network of sea-wall radio jamming towers to scramble incoming CEO corporate security forces and drone swarms.',
            },
        },
        spellcasting: {
            sources: [
                {
                    source: 'Underground Intercept Aura: Brine Whispers',
                    ability: 'Sovereign Influence',
                    cantrips: [
                        'Signal Echo',
                        'Underbelly Whispers',
                        'Ghost Hologram',
                        'Brine Hum',
                    ],
                    known_spells: [
                        'Financial Mainframe Storm',
                        'Outcast Siphon Shield',
                        'CEO Asset Drain',
                        'Seaside Smog Evade',
                        'Brine Flood',
                        'Sub-marine Network Gate',
                        'Targeted Leaks',
                        'Mainframe Crash',
                        'Biometric Encryption',
                    ],
                },
            ],
        },
        current: {
            xp: 355000, // Hours operational
            currentHp: 162, // Sub-dock integrity %
            temporaryHp: 0, // Auxiliary backup power
            usedHitDice: { d8: 0, d6: 0 },
            deathSaves: { successes: 0, failures: 0 },
            conditions: [],
            exhaustionLevel: 0, // Heat buildup
            inspiration: false, // Connection sync status
            activeEffects: [],
            usedResources: { 'Database Decrypts': 0, 'Signal Intercepts': 0 },
            usedSpellSlots: {
                level_1: 0,
                level_2: 0,
                level_3: 0,
                level_4: 0,
                level_5: 0,
                level_6: 0,
                level_7: 0,
                level_8: 0,
                level_9: 0,
            },
            usedItemCharges: {},
            inventory: {
                currency: { cp: 450, sp: 200, gp: 14500, pp: 150 }, // cp=Corporate Paper, sp=Siphoned Silver, gp=Gold Credits, pp=Premium Passports
                items: {
                    monolith_pylon: {
                        item_id: 'submarine_fiber_tap_pylon',
                        quantity: 1,
                    },
                    resonance_siphon: {
                        item_id: 'outcast_despair_siphon',
                        quantity: 1,
                    },
                    seismic_tracker: {
                        item_id: 'ceo_blackmail_ledger',
                        quantity: 1,
                    },
                },
                loadout: {
                    worn: ['monolith_pylon'],
                    held: {
                        main_hand: 'resonance_siphon',
                        off_hand: 'seismic_tracker',
                    },
                    attuned_items: ['monolith_pylon'],
                },
            },
        },
        capabilities: [
            {
                category: 'GEOGRAPHY',
                skillAffiliation: 'Coastal Infiltration',
                rank: 2,
                effectName: 'Submarine Anchor',
                effectDescription:
                    'System core is immune to coastal jamming fields; Nadir field agents gain +1d20 on evasion and stealth saves near sea-walls.',
            },
            {
                category: 'ANOMALY',
                skillAffiliation: 'Despair Siphoning',
                rank: 3,
                effectName: 'Despair Feedback Boost',
                effectDescription:
                    'Draws extra biometric siphoning capacity when slums are under corporate sweeps, overcharging the decryption submodules.',
            },
        ],
        registries: [
            {
                nodeId: 'REGISTRY_NODE_01',
                title: 'ACTIVE UNDERGROUND NETWORKS',
                items: [
                    {
                        title: 'RED TIDE LABOUR RESISTANCE',
                        description:
                            'A loose collection of dockworkers and black-market hackers organizing strikes against Aura Shipping CEOs.',
                    },
                    {
                        title: 'SILT SHORE OUTCAST CLANS',
                        description:
                            'Downtrodden coastal refugees living in trashy shoreline shantytowns, siphoned by Nadir to evade corporate AI sweeps.',
                    },
                ],
            },
            {
                nodeId: 'REGISTRY_NODE_02',
                title: 'TARGETED EXECUTIVE CONCERNS',
                items: [
                    {
                        title: 'THE PACIFIC APEX GROUP',
                        description:
                            'The corrupt coastal construction cartel responsible for evicting thousands of outcasts from the beaches.',
                    },
                    {
                        title: 'CHRONOS LOGISTICS EXEC BOARD',
                        description:
                            'Shipping executives laundering blood money through under-dock smuggling channels.',
                    },
                ],
            },
        ],
        arsenal: {
            weapons: [
                {
                    weaponId: 'coastal_jamming_tower',
                    name: 'Coastal Jamming Tower Array',
                    atkBonus: '+9',
                    damage: '2d8 + 6 (kinetic / electromagnetic shock)',
                    critical: '19-20 / x3',
                    range: '250 ft / 800 ft',
                    weight: '1.2 Tons',
                    type: 'Vigilante Signal Countermeasure',
                    size: 'Medium',
                    specialProperties:
                        'Blinds incoming corporate security vehicles and yacht auto-pilots, scrambling executive drone fleets.',
                },
            ],
            ammunition: [
                {
                    ammoId: 'emp_cells',
                    label: 'EMP Discharger Capacitor Pack',
                    capacity: 12,
                    currentCount: 9,
                    lines: [
                        '9x Active High-Voltage EMP Charges',
                        '3x Depleted Backup Cores',
                    ],
                },
            ],
        },
        outfitting: [
            {
                pieceId: 'nadir_cloaking_net',
                name: 'Vapor-Silt Cloaking Mesh',
                location: 'Sub-dock Chassis Outer Shell',
                type: 'Signal Absorptive Grid',
                equipBonus: '+5 Defense AC',
                isProficient: true,
                penalty: 'None',
                weight: '45 lbs',
                speed: 'No speed loss',
                size: 'Medium',
                maxDex: 'No limit',
                specialProperties:
                    'Absorbs thermal and radar scans from beachside corporate patrol boats.',
            },
        ],
        psychology: {
            diagnostics: {
                insanity: 7, // Corporate pressure %
                corruption: 5, // Outcast despair sync %
                synchronicity: 9, // Nadir Mainframe Sync %
                inspiration: 6, // Blackmail leverage capacity %
            },
            supplies: {
                waterWine: 4, // Desalinized beach water
                rations: 6, // Outcast survival nutrient blocks
                feed: 3, // Underbelly emergency medical packs
                stabilizers: 5, // Encrypted signal nodes
                bioOil: 4, // Submarine hydraulic lubes
                weldingSlag: 2, // Seawall structural concrete & steel
            },
            manifestations:
                'Increasing beachside corporate sweeps near Dock 7; several Outcasts have gone missing from the slums. Siphoned despair levels are surging.',
            operativeNotes: {
                column1:
                    'We have successfully siphoned the bio-metric despair signals from the outer sea-wall shantytown. This provides a clean, untraceable encryption tunnel directly into the executive penthouses of Aura Marina.',
                column2:
                    "Warning: Corporate CEOs have hired 'Aegis Security' to raid the seaside docks. Ensure seawall jamming arrays are fully operational, and keep the blackmail ledgers ready for rapid public leak if executive drones breach Sector 4.",
            },
            actions: [
                {
                    actionId: 'ACT_1',
                    name: 'Scramble Security Signals',
                    type: 'Half',
                },
                {
                    actionId: 'ACT_2',
                    name: 'Harvest Despair Bio-Metrics',
                    type: 'Varies',
                },
                {
                    actionId: 'ACT_3',
                    name: 'Execute CEO Blackmail Leak',
                    type: 'Full',
                },
                {
                    actionId: 'ACT_4',
                    name: 'Evacuate Slum Informants',
                    type: 'Half',
                },
                {
                    actionId: 'ACT_5',
                    name: 'Scuttle Sub-dock Mainframe',
                    type: 'Half',
                },
            ],
        },
    },
    {
        meta: {
            character_id: 'tempest-ridge-rift',
            user_id: 'usr_analyst_marcus',
            schemaVersion: '5.1',
            active_sources: ['NADIR_INFRA_V4', 'SEAWALL_SURVEILLANCE_2026'],
            createdAt: '2024-03-20T11:00:00Z',
            updatedAt: '2026-07-05T14:30:00Z',
        },
        identity: {
            name: 'Executive Blackmail Terminal',
            alignment: 'Anti-Corporate Sabotage',
            background: 'Penthouse Suite Interception',
            species: 'Quantum Cognitive Mirror',
        },
        description: {
            age: 4,
            height: 'Coverage: 450 meters (Penthouse Roof)',
            weight: 'Terminal Core: 1.8 Metric Tons',
            eyes: 'Primary Star Class: Quantum laser microphones',
            skin: 'Crust bedrock bedrock: Carbon-weave optical cloaking & ocean-glass shielding',
            hair: 'Atmosphere composition: Liquid-nitrogen coastal vapor heatsinks',
            nationality: 'Golden Coast Executive Sector',
        },
        personality: {
            traits: 'Constant high-velocity salt breezes. Overlooks pristine private beaches masking the extreme corporate exploitation below. Intense political drama in beachfront corporate offices.',
            ideals: 'Strategic Yields: Offshore tax evasion logs, CEO security passwords, and secret coastal relocation schedules.',
            bonds: "Boundary Regions: Suspended directly above the 'Aura Towers' executive penthouses; wired to dockside hacker grids.",
            flaws: 'Planar fractures: Highly sensitive to coastal salt storms and military-grade wireless sweep scramblers.',
            familyHistory:
                "Geological & Cataclysm Logs: Installed in secret during the Coastal Rezoning Act of '73. Operates entirely by routing through the biometric despair signatures of evicted families.",
        },
        vitalRecords: {
            gender: 'Chief Architect Marcus Crane',
            placeOfBirth: 'PACIFIC ABYSS HIGH MONITOR TOWERS',
            dateOfBirth: 'Epoch III, Cycle 22',
            employerAffiliation: 'NADIR VIGILANTE SYNDICATE',
            nationality: 'Golden Coast Executive Sector',
        },
        notes: 'A high-elevation quantum interceptor positioned right above the pristine beaches of Aura Marina. Harnesses the localized bio-signal despair emitted from evicted coastal outcasts to create an un-decryptable, decentralized network mask. Gathers extensive evidence of human exploitation, insider trading, and corporate hits, executing systemic justice against key CEOs.',
        definition: {
            abilityScoreGeneration: {
                method: 'PointBuy',
                scores: {
                    Strength: 8, // Skyscraper wind shear resistance
                    Dexterity: 16, // High-frequency packet transmission speed
                    Constitution: 14, // High-altitude marine weather endurance
                    Intelligence: 18, // Quantum encryption codebreaking power
                    Wisdom: 10, // Signal feedback delay
                    Charisma: 12, // Boardroom leverage index
                },
                magicScores: {
                    FORC: 'gale force signal power',
                    FRIC: 'wind slipstream bypass',
                    SPED: 'gigabit packet speed',
                    MASS: 'aerodynamic carbon weight',
                    BEIN: 'biometric distress pulse',
                    CTRL: 'penthouse database breach',
                    RSLV: 'cables tension hum',
                    WITS: 'quick signal decrypt',
                    TUDE: 'salty coastal breeze',
                    VIZN: 'horizon laser path',
                    POST: 'skyscraper balance',
                    STYL: 'polished glass facade',
                    KOUD: 'high atmosphere fog',
                    GRIT: 'salt storm erosion',
                    BYTE: 'high-frequency bandwidth',
                    FLOW: 'marine jetstream routing',
                },
            },
            progression: {
                '1': {
                    class: 'High-Elevation Signal Interceptor',
                    choices: [
                        {
                            type: 'Aerodynamic Wave Diverter',
                            values: [
                                'Salt Storms',
                                'Police Swat Helicopters',
                                'High-Altitude Jamming',
                            ],
                        },
                    ],
                },
            },
        },
        proficiencies: {
            skills: [
                {
                    name: 'Skyline Infiltration',
                    source: 'Infiltration Protocol',
                    modifier: 'proficient',
                },
                {
                    name: 'Acoustic Laser Intercept',
                    source: 'Eavesdropping',
                    modifier: 'expertise',
                },
            ],
            detailedSkills: [
                {
                    isClassSkill: true,
                    name: 'Pneumatic Slipstream Tuning',
                    keyAbility: 'ATM',
                    modifier: 6,
                    abilityMod: 3,
                    ranks: 3,
                    miscMod: 0,
                },
                {
                    isClassSkill: true,
                    name: 'CEO Leverage Bargaining',
                    keyAbility: 'SOV',
                    modifier: 1,
                    abilityMod: 1,
                    ranks: 0,
                    miscMod: 0,
                },
                {
                    isClassSkill: false,
                    name: 'Outcast signal bluffing',
                    keyAbility: 'SOV',
                    modifier: 4,
                    abilityMod: 1,
                    ranks: 3,
                    miscMod: 0,
                },
                {
                    isClassSkill: false,
                    name: 'Skyscraper Exterior Climbing',
                    keyAbility: 'TCT',
                    modifier: -1,
                    abilityMod: -1,
                    ranks: 0,
                    miscMod: 0,
                },
                {
                    isClassSkill: true,
                    name: 'Bio-metric Distress Monitoring',
                    keyAbility: 'BIO',
                    modifier: 10,
                    abilityMod: 2,
                    ranks: 8,
                    miscMod: 0,
                },
            ],
            saving_throws: [
                'Brine Vapor Dissipation Fail-Safe',
                'Sovereign Executive Leverage Guard',
            ],
            armor: ['High-Altitude Aerodynamic Protective Shielding'],
            weapons: ['Laser Dazzler Sentries', 'Pneumatic Dart-Injectors'],
            tools: ['Laser Microphones', 'Coastal Frequency Scramblers'],
            languages: [
                'Outcast Dock Binary Slang',
                'Corporate Mainframe Root-Dialects',
            ],
            loreCards: [
                {
                    cardId: 'lore_card_1',
                    type: 'HAZARD',
                    skillName: 'PENTHOUSE_SWEEP',
                    modifier: 'CLASS V',
                    subtitle: 'Corporate Anti-Wiretap Frequency Sweeps:',
                    description:
                        'Boardroom bodyguards regularly sweep Aura Towers with high-voltage electromagnetic disruptors to detect and burn out eavesdropping mirrors.',
                    footer: '[THREAT SHIELD] Active Anti-Scrambling',
                },
            ],
            loreRegisters: {
                savingThrowsHeader:
                    'DATABASE DECRYPTION (+6) & CORPORATE LEVERAGE (+8)',
                savingThrowsText:
                    'High processing speed allows rapid database wiping before decryption sweeps, while quantum mirrors protect the Outcast despair feeds.',
                toolsHeader: 'LASER MICROPHONES, SKYSCRAPER CLAMPING GEAR',
                toolsText:
                    'Includes remote light-beam sound decoders, frequency spectrum analyzers, and silent wind-anchored kinetic harnesses.',
                languagesHeader: 'EXECUTIVE CODES & DOCK BINARY',
                languagesText:
                    'Used to parse offshore bank transfer memos, secret mergers, and target schedules, translating them into tactical action orders.',
                combatHeader: 'SIGNAL DISTORTION SHIELDING',
                combatText:
                    'Equipped with Faraday grids and active decoy emitters to redirect incoming SWAT tracking systems.',
            },
        },
        spellcasting: {
            sources: [
                {
                    source: 'High-Altitude Intercept Aura: Sky Laser',
                    ability: 'Quantum Output',
                    cantrips: [
                        'Laser Scan',
                        'Wind Intercept',
                        'Frequency Hum',
                        'Static Snicker',
                    ],
                    known_spells: [
                        'Corporate Signal Burnout',
                        'Atmospheric Decoy Shield',
                        'CEO Offshore Drain',
                        'Laser Tap Overcharge',
                    ],
                },
            ],
        },
        current: {
            xp: 180000,
            currentHp: 112,
            temporaryHp: 15,
            usedHitDice: { d8: 1 },
            deathSaves: { successes: 0, failures: 0 },
            conditions: [],
            exhaustionLevel: 1, // High temperature buildup
            inspiration: true,
            activeEffects: ['HIGH_STATIC_CHARGE'],
            usedResources: { 'Laser Taps': 1 },
            usedSpellSlots: {
                level_1: 1,
                level_2: 0,
                level_3: 0,
                level_4: 0,
                level_5: 0,
                level_6: 0,
                level_7: 0,
                level_8: 0,
                level_9: 0,
            },
            usedItemCharges: {},
            inventory: {
                currency: { cp: 120, sp: 50, gp: 3400, pp: 20 },
                items: {
                    storm_spire: {
                        item_id: 'high_altitude_laser_mic',
                        quantity: 1,
                    },
                    ozone_siphon: { item_id: 'coastal_scrambler', quantity: 1 },
                },
                loadout: {
                    worn: ['storm_spire'],
                    held: { main_hand: 'ozone_siphon', off_hand: '' },
                    attuned_items: ['storm_spire'],
                },
            },
        },
        capabilities: [
            {
                category: 'ATMOSPHERE',
                skillAffiliation: 'Wave Interception',
                rank: 4,
                effectName: 'Wind Slipstream Transmission',
                effectDescription:
                    'Ignores stormy maritime signal interference; siphons wind pressure to accelerate decryption speeds.',
            },
        ],
        registries: [
            {
                nodeId: 'REGISTRY_NODE_01',
                title: 'ACTIVE UNDERGROUND NETWORKS',
                items: [
                    {
                        title: 'AURA TOWERS INFILTRATORS',
                        description:
                            'A clandestine network of service workers and janitors inside executive buildings transmitting physical credentials to Nadir.',
                    },
                ],
            },
        ],
        arsenal: {
            weapons: [
                {
                    weaponId: 'laser_scrambler',
                    name: 'Sunder Laser Scrambler',
                    atkBonus: '+9',
                    damage: '2d12 + 4 (kinetic/electric)',
                    critical: '19-20 / x3',
                    range: '300 ft / 1200 ft',
                    weight: '1200 lbs',
                    type: 'Laser Sentry',
                    size: 'Large',
                    specialProperties:
                        'Launches high-intensity light beams to burn optic sensors of incoming Aegis security helicopters.',
                },
            ],
            ammunition: [
                {
                    ammoId: 'laser_slugs',
                    label: 'Optical Disruption Batteries',
                    capacity: 20,
                    currentCount: 12,
                    lines: ['12x Charged Argon Cells', 'Empty extra rack'],
                },
            ],
        },
        outfitting: [
            {
                pieceId: 'wind_pylon_shield',
                name: 'Slipstream Signal Deflector',
                location: 'Terminal Pinnacle Chassis',
                type: 'Deflector Shield',
                equipBonus: '+8 AC',
                isProficient: true,
                penalty: 'None',
                weight: '150 lbs',
                speed: 'No penalty',
                size: 'Medium',
                maxDex: 'No Max',
                specialProperties:
                    'Increases structural defense values against heavy anti-vigilante projectile rounds.',
            },
        ],
        psychology: {
            diagnostics: {
                insanity: 3,
                corruption: 2,
                synchronicity: 9,
                inspiration: 7,
            },
            supplies: {
                waterWine: 2,
                rations: 4,
                feed: 0,
                stabilizers: 5,
                bioOil: 3,
                weldingSlag: 2,
            },
            manifestations:
                'Operational security is stable. Salt storm grit is slightly taxing high-altitude thermal fans.',
            operativeNotes: {
                column1:
                    'The laser tap arrays are recording private communications from the Apex Shipping Boardroom. The evidence of intentional ocean-bed pollution and forced slum clearance is indisputable.',
                column2:
                    'Alert: Keep the decoy emitters active during the high-voltage salt storm. Any stray RF emission could pinpoint the terminal to corporate security drones.',
            },
            actions: [
                {
                    actionId: 'ACT_1',
                    name: 'Fortify Laser Shields',
                    type: 'Half',
                },
                {
                    actionId: 'ACT_2',
                    name: 'Siphon Boardroom Audio',
                    type: 'Varies',
                },
                {
                    actionId: 'ACT_3',
                    name: 'Deploy Fake RF Decoys',
                    type: 'Full',
                },
            ],
        },
    },
]
