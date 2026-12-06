/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { CharacterRecord } from './types'

export const DEFAULT_SUBJECTS: CharacterRecord[] = [
    {
        meta: {
            character_id: 'bleak-sough-basin',
            user_id: 'usr_engineer_01',
            schemaVersion: '5.1',
            active_sources: ['LEXICON_V3', 'LEY_MAPS_2026'],
            createdAt: '2024-03-19T10:00:00Z',
            updatedAt: '2026-07-05T14:30:00Z',
        },
        identity: {
            name: 'Sough-Basin Resonator V3',
            alignment: 'Entropic Arcane',
            background: 'Silt Peat Forge',
            species: 'Sovereign Relic Catalyst',
        },
        description: {
            age: 1400, // Operational cycles
            height: 'Length: 15.4 meters',
            weight: 'Mass: 120 Metric Tons',
            eyes: 'Output: Acidic Plasma Arc',
            skin: 'Chassis: Volatile Basalt & Peat-Fossilized Wood fiber',
            hair: 'Nanite Active Coolants: Glow-lichen bio-fluid',
            nationality: 'Chronos Central Axis',
        },
        personality: {
            traits: 'Highly volatile environmental atmosphere with heavy silt pressure. Shifting quicksands make surface travel unpredictable. Localized mana geysers occur at twilight.',
            ideals: 'Resource Yields: Abundant fungal spores, ancient redwood, and high sulfur reserves.',
            bonds: 'Local Landmarks: Anchored to the elder Singing Willow; bordered on the west by Oakhaven frontier walls.',
            flaws: 'Territorial Vulnerabilities: Weak planar barriers, highly acidic water table, and prone to sudden magic backlashes.',
            familyHistory:
                "Geological Record: Formed during the '68 Sector Collapse when the central axis rift tore the swamp bedrock. Raised tectonic activity has created sub-surface magma channels. Highly unstable.",
        },
        vitalRecords: {
            gender: 'Grand Architect Charity', // Primary Designer
            placeOfBirth: 'BLEAK SOUGH FABRICATION FORGE', // Fabrication Core
            dateOfBirth: 'Epoch II, Cycle 45', // Ignition Date
            employerAffiliation: 'CHRONOS SYSTEMS - LOGISTICS', // Licensing Syndicate
            nationality: 'Chronos Central Axis', // Manufacturing Grid
        },
        notes: 'An ancient marsh-attuned core resonator infused with volatile underground ley-lines that conduct raw, untamed magic. Navigated by river-runner caravans who harvest rare spore spores and secure safe passage through the unstable silt. Controlled by ancient swamp wardens who stabilize the rifts through acoustic focal harmonics.',
        definition: {
            abilityScoreGeneration: {
                method: 'PointBuy',
                scores: {
                    Strength: 12, // TECTONIC FORCE (TCT)
                    Dexterity: 14, // ATMOSPHERIC FLOW (ATM)
                    Constitution: 13, // BIOTIC INTEGRITY (BIO)
                    Intelligence: 11, // ARCANE INFUSION (ARC)
                    Wisdom: 10, // CHRONO RECOIL (CHR)
                    Charisma: 16, // SOVEREIGN INFLUENCE (SOV)
                },
                magicScores: {
                    FORC: 'seismic rumble',
                    FRIC: 'silt friction',
                    SPED: 'wind velocity',
                    MASS: 'marsh density',
                    BEIN: 'living swamp',
                    CTRL: 'rift containment',
                    RSLV: 'ley-line hum',
                    WITS: 'geyser activity',
                    TUDE: 'acidic mist',
                    VIZN: 'swamp fog',
                    POST: 'unstable terrain',
                    STYL: 'organic moss',
                    KOUD: 'spore cloud',
                    GRIT: 'quicksilt grit',
                    BYTE: 'chrono flux',
                    FLOW: 'sough currents',
                },
            },
            progression: {
                '1': {
                    class: 'Mire Calibration Unit',
                    choices: [
                        {
                            type: 'Sub-harmonic Fissure Dampener',
                            values: [
                                'Planar Fissures',
                                'Silt Quicksand',
                                'Toxic Mists',
                            ],
                        },
                        {
                            type: 'Power-Core Feed',
                            value: 'Peat-Muck Heart',
                        },
                    ],
                },
                '2': {
                    class: 'Rift Containment Chamber',
                    choices: [
                        {
                            type: 'Resonance Extractor',
                            value: 'Wild Arcane Siphon',
                        },
                        {
                            type: 'Venting Protocol',
                            value: 'Mana Geyser',
                        },
                    ],
                },
            },
        },
        proficiencies: {
            skills: [
                {
                    name: 'Silt Navigation',
                    source: 'Terrain: Peat Mire',
                    modifier: 'expertise',
                },
                {
                    name: 'Ecosystem Healing',
                    source: 'Terrain: Peat Mire',
                    modifier: 'expertise',
                },
                {
                    name: 'Acoustic Tuning',
                    source: 'Stabilizer: Harmonics',
                    modifier: 'expertise',
                },
                {
                    name: 'Rift Infiltration',
                    source: 'Stabilizer: Harmonics',
                    modifier: 'expertise',
                },
                {
                    name: 'Peat Balancing',
                    source: 'Traversal: Root Walk',
                    modifier: 'proficient',
                },
                {
                    name: 'Horizon Surveillance',
                    source: 'Traversal: Root Walk',
                    modifier: 'proficient',
                },
            ],
            detailedSkills: [
                {
                    isClassSkill: true,
                    name: 'Sough-Mire Calibration',
                    keyAbility: 'ATM',
                    modifier: 14,
                    abilityMod: 2,
                    ranks: 10,
                    fill: 2,
                    miscMod: 2,
                } as any,
                {
                    isClassSkill: true,
                    name: 'Flux Bartering',
                    keyAbility: 'SOV',
                    modifier: 8,
                    abilityMod: 3,
                    ranks: 5,
                    miscMod: 0,
                },
                {
                    isClassSkill: false,
                    name: 'Signal Bluffing',
                    keyAbility: 'SOV',
                    modifier: 8,
                    abilityMod: 3,
                    ranks: 4,
                    miscMod: 1,
                },
                {
                    isClassSkill: true,
                    name: 'Sub-bedrock Sheering',
                    keyAbility: 'TCT',
                    modifier: 7,
                    abilityMod: 1,
                    ranks: 8,
                    miscMod: -2,
                },
                {
                    isClassSkill: true,
                    name: 'Planar Pulse Focus',
                    keyAbility: 'BIO',
                    modifier: 17,
                    abilityMod: 1,
                    ranks: 12,
                    miscMod: 4,
                },
                {
                    isClassSkill: false,
                    name: 'Coven Treaty Protocol',
                    keyAbility: 'SOV',
                    modifier: 9,
                    abilityMod: 3,
                    ranks: 6,
                    miscMod: 0,
                },
                {
                    isClassSkill: true,
                    name: 'Organic Matrix Healing',
                    keyAbility: 'CHR',
                    modifier: 8,
                    abilityMod: 0,
                    ranks: 5,
                    miscMod: 3,
                },
                {
                    isClassSkill: false,
                    name: 'Direct Overload Dominance',
                    keyAbility: 'SOV',
                    modifier: 5,
                    abilityMod: 3,
                    ranks: 2,
                    miscMod: 0,
                },
                {
                    isClassSkill: true,
                    name: 'Quantum Ley-Lore',
                    keyAbility: 'ARC',
                    modifier: 21,
                    abilityMod: 1,
                    ranks: 15,
                    miscMod: 5,
                },
                {
                    isClassSkill: true,
                    name: 'Acoustic scouting',
                    keyAbility: 'CHR',
                    modifier: 10,
                    abilityMod: 0,
                    ranks: 8,
                    miscMod: 2,
                },
                {
                    isClassSkill: true,
                    name: 'Rift Infiltration',
                    keyAbility: 'ATM',
                    modifier: 14,
                    abilityMod: 2,
                    ranks: 12,
                    miscMod: 0,
                },
                {
                    isClassSkill: false,
                    name: 'Silt Navigation',
                    keyAbility: 'ATM',
                    modifier: 5,
                    abilityMod: 2,
                    ranks: 3,
                    miscMod: 0,
                },
                {
                    isClassSkill: true,
                    name: 'Resource Prospecting',
                    keyAbility: 'ARC',
                    modifier: 13,
                    abilityMod: 1,
                    ranks: 10,
                    miscMod: 2,
                },
                {
                    isClassSkill: false,
                    name: 'Planar Tuning',
                    keyAbility: 'CHR',
                    modifier: 4,
                    abilityMod: 0,
                    ranks: 4,
                    miscMod: 0,
                },
                {
                    isClassSkill: true,
                    name: 'Mana Siphoning',
                    keyAbility: 'ARC',
                    modifier: 18,
                    abilityMod: 1,
                    ranks: 14,
                    miscMod: 3,
                },
                {
                    isClassSkill: false,
                    name: 'Horizon Surveillance',
                    keyAbility: 'CHR',
                    modifier: 8,
                    abilityMod: 0,
                    ranks: 6,
                    miscMod: 2,
                },
                {
                    isClassSkill: true,
                    name: 'Atmospheric Survival',
                    keyAbility: 'CHR',
                    modifier: 24,
                    abilityMod: 0,
                    ranks: 18,
                    miscMod: 6,
                },
            ],
            saving_throws: [
                'Thermal Flow Fail-Safe',
                'Spectral Attunement Guard',
            ],
            armor: ['Silt Deflector Shielding'],
            weapons: [
                'Redwood Tesla Beams',
                'Pulse Needles',
                'Pneumatic Bolters',
            ],
            tools: [
                'Resonance Siphons',
                'Calibration Harps',
                'Cartography Nodes',
            ],
            languages: ['Aethelgard Core Protocol', 'Ancient Root-Glyphs'],
            loreCards: [
                {
                    cardId: 'lore_card_1',
                    type: 'HAZARD',
                    skillName: 'SILT_QUICKSAND',
                    modifier: 'CLASS IV',
                    subtitle: 'Silt Mud Suction & Pressure:',
                    description:
                        'Understanding the complex silt channels allows regional scouts to safely avoid shifting quicksand and avoid sudden environmental collapses.',
                    footer: '[CORE CALIBRATION] +12 Traversal Rating',
                },
                {
                    cardId: 'lore_card_2',
                    type: 'ANOMALY',
                    skillName: 'LEYLINE_FLUX',
                    modifier: 'HIGH INTENSITY',
                    subtitle: 'Mana Geysers & Spectral Backlashes:',
                    description:
                        'Twilight triggers massive ley-line fluctuations in the central mire, producing beautiful but lethal glowing mists that corrupt raw technology.',
                    footer: '[ARCANE MONITOR] +12 Ley-line Resonance',
                },
            ],
            loreRegisters: {
                savingThrowsHeader: 'THERMAL FLOW (+8) & SPECTRAL (+11)',
                savingThrowsText:
                    'Thermal flow stability prevents sudden thermal surges and internal gas explosions, while spectral attunement defends against outer-planar signals.',
                toolsHeader: 'RESONANCE COMPILER, SEISMIC CARTOGRAPHY PROBES',
                toolsText:
                    'Includes localized harmonic stabilizers to pacify erratic core outputs, and deep radar probes to survey peat silt composition.',
                languagesHeader: 'TRADE BINARY SLANG & DRUIDIC ROOT-GLYPHS',
                languagesText:
                    'Used to decipher ancient warning monoliths left behind by previous civilizations near the deep rifts.',
                combatHeader:
                    'Sentinel Fortifications | Tesla Beams & Pneumatic Arrays',
                combatText:
                    'Encircled by sub-surface defense pylons and fortified laser sentries to repel hostile planar spawns.',
            },
        },
        spellcasting: {
            sources: [
                {
                    source: 'Catalyst Aura: Sough Whispers',
                    ability: 'Spectral Attunement',
                    cantrips: [
                        'Echoing Resonance',
                        'Peat Whispers',
                        'Minor Mirage',
                        'Static Hum',
                    ],
                    known_spells: [
                        'Spectral Aurora Storm',
                        'Mending Mist',
                        'Volt Cascade Storm',
                        'Atmospheric Fog Rift',
                        'Spore Bloom',
                        'Planar Barrier',
                        'Lesser Restoration',
                        'Entropic Collapse',
                        'Leyline Unification',
                    ],
                },
            ],
        },
        current: {
            xp: 355000, // Operational life hours
            currentHp: 162, // Chassis Coherence %
            temporaryHp: 0, // Emergency Barrier Capacity
            usedHitDice: { d8: 0, d6: 0 },
            deathSaves: { successes: 0, failures: 0 },
            conditions: [],
            exhaustionLevel: 0, // Overheat Thermal wear
            inspiration: false, // Phase Attunement Status
            activeEffects: [],
            usedResources: { 'Energy Overloads': 0, 'Harmonic Intercepts': 0 },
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
                currency: { cp: 450, sp: 200, gp: 14500, pp: 150 }, // cp=Carbon, sp=Silicon, gp=Gold Batteries, pp=Plasma Packs
                items: {
                    monolith_pylon: {
                        item_id: 'living_redwood_tesla_pylon',
                        quantity: 1,
                    },
                    resonance_siphon: {
                        item_id: 'wind_resonance_siphon',
                        quantity: 1,
                    },
                    seismic_tracker: {
                        item_id: 'seismic_cartography_tracker',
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
                skillAffiliation: 'Tectonic Stability',
                rank: 2,
                effectName: 'Seismic Grounding',
                effectDescription:
                    'Territory is immune to earthquake effects; regional defenders gain +1d20 on athletic saving checks.',
            },
            {
                category: 'ANOMALY',
                skillAffiliation: 'Arcane Weave',
                rank: 3,
                effectName: 'Mana Bloom',
                effectDescription:
                    'Draws extra ley-line power at sunset, overcharging defense arrays with chaotic lightning effects.',
            },
        ],
        registries: [
            {
                nodeId: 'REGISTRY_NODE_01',
                title: 'ACTIVE FABRICATION LAB NETWORKS',
                items: [
                    {
                        title: 'OAKHAVEN WARDEN ARSENALS',
                        description:
                            'A regiment of elite rangers stationed at the western borders who monitor miasma leaks.',
                    },
                    {
                        title: 'SILT-RUNNER MERCHANTS GUILD',
                        description:
                            'A nomadic trade caravan traveling across the peat walkways to trade raw minerals and spores.',
                    },
                ],
            },
            {
                nodeId: 'REGISTRY_NODE_02',
                title: 'CONTROLLING COVEN SYNDICATES',
                items: [
                    {
                        title: 'THE THIRD AUTHORITY',
                        description:
                            'An enigmatic governing council monitoring magical fluctuations across the continental rifts.',
                    },
                    {
                        title: 'THE GEOMANCERS CIRCLE',
                        description:
                            'A private guild of cartographers studying tectonic fault lines and drafting secret leyline charts.',
                    },
                ],
            },
        ],
        arsenal: {
            weapons: [
                {
                    weaponId: 'redwood_tesla_battery',
                    name: 'Redwood Tesla Pylon',
                    atkBonus: '+8',
                    damage: '1d10 + 5 (lightning)',
                    critical: '20 / x2',
                    range: '120 ft / 360 ft',
                    weight: '800 lbs',
                    type: 'Heavy Siege / Energy',
                    size: 'Large',
                    specialProperties:
                        'Overcharges with electricity during storms, chaining lightning onto multiple target zones.',
                },
            ],
            ammunition: [
                {
                    ammoId: 'ammo_pylon_charges',
                    label: 'Pylon Power Core Pack',
                    capacity: 10,
                    currentCount: 8,
                    lines: [
                        '8x Liquid Plasma Batteries',
                        '2x Depleted Uranium Anchors',
                    ],
                },
            ],
        },
        outfitting: [
            {
                pieceId: 'shield_dome_alpha',
                name: 'Dome Deflector Field',
                location: 'Central Chassis Hub',
                type: 'Energy Deflector',
                equipBonus: '+4 AC',
                isProficient: true,
                penalty: 'None',
                weight: '120 lbs',
                speed: 'No penalty',
                size: 'Large',
                maxDex: 'No Max',
                specialProperties:
                    'Absorbs incoming explosive projectiles and plasma beams.',
            },
        ],
        psychology: {
            diagnostics: {
                insanity: 6, // Reactor Instability %
                corruption: 4, // Nanite Decay %
                synchronicity: 8, // Phase Attunement %
                inspiration: 5, // Output Siphon Efficiency %
            },
            supplies: {
                waterWine: 3, // Heavy Coolant (Liters)
                rations: 5, // Backup Core Batteries
                feed: 0, // Auxiliary Reactor Fuel
                stabilizers: 2, // Anti-Entropy Crystals
                bioOil: 4, // Bio-Synth Lubricants
                weldingSlag: 0, // Spare Alloy Plates
            },
            manifestations:
                'Slight reactor core micro-fluctuations among the silt channels due to increasing miasma leaks near Sector 4.',
            operativeNotes: {
                column1:
                    'Geological analysis detects deep tectonic activity below the Peat Basin. The planar barrier remains thin but stable, with standard containment pylons operating at 87% efficiency.',
                column2:
                    'Minor leyline spikes registered around 1800 hours. Recommended precaution: keep anti-entropy crystals charged and warn miners of potential wild magic discharges.',
            },
            actions: [
                { actionId: 'ACT_1', name: 'Fortify Defenses', type: 'Half' },
                { actionId: 'ACT_2', name: 'Siphon Ley-line', type: 'Varies' },
                { actionId: 'ACT_3', name: 'Overcharge Reactor', type: 'Full' },
                { actionId: 'ACT_4', name: 'Redeploy Garrison', type: 'Half' },
                {
                    actionId: 'ACT_5',
                    name: 'Discharge Sentry Arrays',
                    type: 'Half',
                },
            ],
        },
    },
    {
        meta: {
            character_id: 'tempest-ridge-rift',
            user_id: 'usr_engineer_02',
            schemaVersion: '5.1',
            active_sources: ['LEXICON_V3', 'LEY_MAPS_2026'],
            createdAt: '2024-03-20T11:00:00Z',
            updatedAt: '2026-07-05T14:30:00Z',
        },
        identity: {
            name: 'Tempest Ridge Rift Coil',
            alignment: 'Militarized Kinetic',
            background: 'Pneumatic Peak Hub',
            species: 'Wind-Slipstream Capacitor',
        },
        description: {
            age: 850,
            height: 'Length: 2.4 meters',
            weight: 'Mass: 45 Metric Tons',
            eyes: 'Output: Ozone Arcing Discharge',
            skin: 'Chassis: Highly Conductive Basalt & Pure Copper veins',
            hair: 'Nanite Active Coolants: Static-convecting moss heatsinks',
            nationality: 'Sector 9 Atmospheric Alliance',
        },
        personality: {
            traits: 'Constant pneumatic wind blasts and extreme lightning activity. Air pressure shifts dynamically, triggering electric storms at random.',
            ideals: 'Resource Yields: High atmospheric kinetic energy, raw copper ores, and condensed ozone gas.',
            bonds: 'Local Landmarks: Centered on the sky-shattering Storm Spire pinnacle; bordered by vertical sheer cliffs.',
            flaws: 'Territorial Vulnerabilities: Extreme altitude exposure, frequent magnetic storms rendering scanners useless.',
            familyHistory:
                'Geological Record: Created during the Great Pneumatic Separation. The high concentration of sub-surface copper attracts heavy lightning arcs.',
        },
        vitalRecords: {
            gender: 'Warden Commander Gale',
            placeOfBirth: 'ATMOSPHERIC RESEARCH HUB 9',
            dateOfBirth: 'Epoch II, Cycle 92',
            employerAffiliation: 'FRINGE RESEARCH COUNCIL',
            nationality: 'Sector 9 Atmospheric Alliance',
        },
        notes: 'A high-altitude pneumatic charging station plagued by perpetual lightning storms and high-velocity wind slipstreams. Local pneumatic labs siphon wind energy to power border deflection shields. Controlled by order-bound storm wardens who enforce severe containment zones around the energy rifts.',
        definition: {
            abilityScoreGeneration: {
                method: 'PointBuy',
                scores: {
                    Strength: 8, // Kinetic Force
                    Dexterity: 16, // Thermal Flow
                    Constitution: 14, // Structural Integrity
                    Intelligence: 18, // Quantum Output
                    Wisdom: 10, // Chrono Resonance
                    Charisma: 12, // Spectral Attunement
                },
                magicScores: {
                    FORC: 'gale force blue',
                    FRIC: 'unfettered slipstream',
                    SPED: 'lightning fast',
                    MASS: 'hollow cloud',
                    BEIN: 'tempestuous spark',
                    CTRL: 'vacuum vortex',
                    RSLV: 'static hum',
                    WITS: 'quick thunder',
                    TUDE: 'ozone crackle',
                    VIZN: 'storm horizon',
                    POST: 'buoyant hover',
                    STYL: 'aerodynamic slate',
                    KOUD: 'thunderhead',
                    GRIT: 'swirling dust',
                    BYTE: 'high frequency',
                    FLOW: 'jetstream flow',
                },
            },
            progression: {
                '1': {
                    class: 'Static Wind Charging Core',
                    choices: [
                        {
                            type: 'Aerodynamic Diverter',
                            values: [
                                'Gale Blasts',
                                'Basalt Landslides',
                                'Lightning Strikes',
                            ],
                        },
                    ],
                },
            },
        },
        proficiencies: {
            skills: [
                {
                    name: 'Silt Navigation',
                    source: 'Terrain: Peak',
                    modifier: 'proficient',
                },
                {
                    name: 'Atmospheric Survival',
                    source: 'Terrain: Peak',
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
                    name: 'Energy Bartering',
                    keyAbility: 'SOV',
                    modifier: 1,
                    abilityMod: 1,
                    ranks: 0,
                    miscMod: 0,
                },
                {
                    isClassSkill: false,
                    name: 'Signal Fake bluff',
                    keyAbility: 'SOV',
                    modifier: 4,
                    abilityMod: 1,
                    ranks: 3,
                    miscMod: 0,
                },
                {
                    isClassSkill: false,
                    name: 'Sheer Wall Climbing',
                    keyAbility: 'TCT',
                    modifier: -1,
                    abilityMod: -1,
                    ranks: 0,
                    miscMod: 0,
                },
                {
                    isClassSkill: true,
                    name: 'Planar Signal Lock',
                    keyAbility: 'BIO',
                    modifier: 10,
                    abilityMod: 2,
                    ranks: 8,
                    miscMod: 0,
                },
            ],
            saving_throws: [
                'Thermal Flow Fail-Safe',
                'Quantum Attunement Shield',
            ],
            armor: ['Heavy Deflection Protective Housing'],
            weapons: ['Sunder Rail Sentries', 'Pulse Needles'],
            tools: ['Thermal Scanners', 'Ozone Regulators'],
            languages: ['Aethelgard Core Protocol', 'Auran Wind-Glyphs'],
            loreCards: [
                {
                    cardId: 'lore_card_1',
                    type: 'HAZARD',
                    skillName: 'STATIC_STORM',
                    modifier: 'CLASS V',
                    subtitle: 'Perpetual Lightning Cascades:',
                    description:
                        'High metallic basalt bedrock acts as a massive copper rod, channeling multi-million volt discharge events onto defense grids.',
                    footer: '[WEATHER ALARM] Red Alert Level',
                },
            ],
            loreRegisters: {
                savingThrowsHeader: 'THERMAL FLOW (+6) & QUANTUM (+8)',
                savingThrowsText:
                    'High thermal flow allows the capacitor to vent excess kinetic friction seamlessly, while quantum arrays absorb the heavy static feedback loop.',
                toolsHeader:
                    'ATMOSPHERIC BAROMETERS, HEAVY EARTHING CONDUCTOR REELS',
                toolsText:
                    'Includes localized wind gauges to calibrate intake dampers, and heavy grounding rods to dissipate stray power surges.',
                languagesHeader: 'AURAN GLYPHS & SKY SIGNALS',
                languagesText:
                    'Deciphered from high-altitude signal beacons that broadcast meteorological updates across the ridge network.',
                combatHeader: 'STATIC DISCHARGE SHIELDING',
                combatText:
                    'Equipped with Faraday cage grounding spikes and lightning rod arrays to disperse high-voltage electrical storms.',
            },
        },
        spellcasting: {
            sources: [
                {
                    source: 'Catalyst Aura: Tempest Call',
                    ability: 'Quantum Output',
                    cantrips: [
                        'Ozone Shield',
                        'Gust Blast',
                        'Shock Arcing',
                        'Wind Whistle',
                    ],
                    known_spells: [
                        'Volt Cascade Storm',
                        'Atmospheric Fog Rift',
                        'Wind Wall',
                        'Static Repulsion Sphere',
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
            exhaustionLevel: 1, // Thermal wear level
            inspiration: true,
            activeEffects: ['HIGH_STATIC_CHARGE'],
            usedResources: { 'Ozone Siphons': 1 },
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
                        item_id: 'storm_spire_lightning_conductor',
                        quantity: 1,
                    },
                    ozone_siphon: {
                        item_id: 'pneumatic_ozone_regulator',
                        quantity: 1,
                    },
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
                skillAffiliation: 'Atmospheric Flow',
                rank: 4,
                effectName: 'Wind Slipstream',
                effectDescription:
                    'Ignores wind resistance penalties; siphons wind speed to increase defense barrier charge speeds.',
            },
        ],
        registries: [
            {
                nodeId: 'REGISTRY_NODE_01',
                title: 'ACTIVE FABRICATION LAB NETWORKS',
                items: [
                    {
                        title: 'PNEUMATIC RESEARCH LAB 9',
                        description:
                            'High-altitude scientific station siphoning static discharge to power the Sector 9 grid.',
                    },
                ],
            },
        ],
        arsenal: {
            weapons: [
                {
                    weaponId: 'sunder_railgun',
                    name: 'Sunder Rail Battery',
                    atkBonus: '+9',
                    damage: '2d12 + 4 (kinetic/electric)',
                    critical: '19-20 / x3',
                    range: '300 ft / 1200 ft',
                    weight: '1200 lbs',
                    type: 'Siege Railgun',
                    size: 'Large',
                    specialProperties:
                        'Launches high-density copper shells backed by raw capacitor arcs.',
                },
            ],
            ammunition: [
                {
                    ammoId: 'rail_slugs',
                    label: 'Basalt-Encased Copper Slugs',
                    capacity: 20,
                    currentCount: 12,
                    lines: [
                        '12x Static-Charged Basalt Slugs',
                        'Empty extra rack',
                    ],
                },
            ],
        },
        outfitting: [
            {
                pieceId: 'wind_pylon_shield',
                name: 'Slipstream Deflection Barrier',
                location: 'Ridge Pinnacle Chassis',
                type: 'Deflector Shield',
                equipBonus: '+8 AC',
                isProficient: true,
                penalty: 'None',
                weight: '150 lbs',
                speed: 'No penalty',
                size: 'Medium',
                maxDex: 'No Max',
                specialProperties:
                    'Increases structural defense values against long-range ballistic slugs.',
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
                'Perfect stabilizer cohesion; slight mechanical friction in wind turbines due to intense grit-storms.',
            operativeNotes: {
                column1:
                    'Wind harvesting facilities are siphoning wind energy at historical maximums. Static containment grids are solid.',
                column2:
                    'Severe lightning warning active for the next 48 hours. Ensure grounding lines are clear of carbon build-up.',
            },
            actions: [
                { actionId: 'ACT_1', name: 'Fortify Defenses', type: 'Half' },
                { actionId: 'ACT_2', name: 'Siphon Ley-line', type: 'Varies' },
                { actionId: 'ACT_3', name: 'Overcharge Reactor', type: 'Full' },
            ],
        },
    },
]
